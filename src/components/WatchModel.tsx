import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { products } from '../lib/data';
import { drawFace } from '../lib/face';

const SCREEN_DATES = [
  new Date(2026, 6, 8, 12, 38, 0),
  new Date(2024, 2, 7, 10, 56, 0),
  new Date(2026, 0, 12, 9, 24, 0),
  new Date(2025, 4, 3, 14, 7, 0),
  new Date(2024, 10, 8, 22, 15, 0),
];

import {
  createMetalTexture,
  createScreenTexture,
  createStrapTexture,
} from '../lib/textures';
import { watchState } from '../lib/watchState';

const NO_FRAME = 1 / 24;

function useMaterials() {
  const textures = useMemo(
    () => ({
      metal: createMetalTexture(),
      strap: createStrapTexture(),
      screen: createScreenTexture(),
    }),
    [],
  );

  const materials = useMemo(() => {
    const metal = new THREE.MeshPhysicalMaterial({
      color: watchState.colors.case,
      metalness: 1,
      roughness: 0.28,
      roughnessMap: textures.metal,
      bumpMap: textures.metal,
      bumpScale: 0.001,
      clearcoat: 0.6,
      clearcoatRoughness: 0.15,
      envMapIntensity: 1.4,
    });
    const darkMetal = new THREE.MeshPhysicalMaterial({
      color: '#0a0a0a',
      metalness: 0.9,
      roughness: 0.5,
    });
    const strap = new THREE.MeshPhysicalMaterial({
      color: watchState.colors.strap,
      map: textures.strap,
      metalness: 0.08,
      roughness: 0.92,
      roughnessMap: textures.strap,
      bumpMap: textures.strap,
      bumpScale: 0.004,
      clearcoat: 0.08,
    });
    const screen = new THREE.MeshBasicMaterial({
      map: textures.screen,
      toneMapped: false,
    });
    return { metal, darkMetal, strap, screen };
  }, [textures]);

  useEffect(
    () => () => {
      Object.values(materials).forEach((material) => material.dispose());
      Object.values(textures).forEach((texture) => texture.dispose());
    },
    [materials, textures],
  );

  return { textures, materials };
}

export function RingAura() {
  const ring = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const mesh = ring.current;
    if (!mesh) return;
    mesh.position.set(
      watchState.x,
      watchState.y + Math.sin(t * 0.3) * 0.03,
      -2,
    );
    mesh.rotation.z = t * 0.06;
    mesh.scale.setScalar(1 + Math.sin(t * 0.35) * 0.03);
    material.current?.color.copy(watchState.colors.circle);
  });

  return (
    <mesh ref={ring} position={[-1.2, 0, -2]} renderOrder={-2}>
      <ringGeometry args={[2.6, 3.8, 64]} />
      <meshBasicMaterial
        ref={material}
        color={watchState.colors.circle}
        transparent
        opacity={0.1}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

const POINTER = { x: 0, y: 0 };

export function WatchModel() {
  const group = useRef<THREE.Group>(null);
  const { textures, materials } = useMaterials();
  const lastDraw = useRef(0);
  const target = useMemo(() => new THREE.Euler(), []);

  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      POINTER.x = (event.clientX / window.innerWidth) * 2 - 1;
      POINTER.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointer);
    return () => window.removeEventListener('pointermove', onPointer);
  }, []);

  useEffect(() => {
    const canvas = textures.screen.image as HTMLCanvasElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawFace(ctx, products[0], 0, SCREEN_DATES[0], 0);
    textures.screen.needsUpdate = true;
  }, [textures]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const mesh = group.current;
    if (!mesh) return;

    target.set(
      watchState.rotX + POINTER.y * 0.15,
      watchState.rotY + Math.sin(t * 0.4) * 0.03 + POINTER.x * 0.15,
      watchState.rotZ,
    );
    const ease = 1 - Math.pow(0.92, Math.min(delta, 0.1) * 60);
    mesh.rotation.x += (target.x - mesh.rotation.x) * ease;
    mesh.rotation.y += (target.y - mesh.rotation.y) * ease;
    mesh.rotation.z += (target.z - mesh.rotation.z) * ease;
    mesh.position.set(
      watchState.x,
      watchState.y + Math.sin(t * 0.5) * 0.04,
      watchState.z,
    );
    mesh.scale.setScalar(watchState.scale);

    materials.metal.color.copy(watchState.colors.case);
    materials.strap.color.copy(watchState.colors.strap);

    if (t - lastDraw.current > NO_FRAME) {
      lastDraw.current = t;
      const index = Math.min(
        products.length - 1,
        Math.max(0, Math.round(watchState.progress * (products.length - 1))),
      );
      const canvas = textures.screen.image as HTMLCanvasElement;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        drawFace(ctx, products[index], index, SCREEN_DATES[index], t);
        textures.screen.needsUpdate = true;
      }
    }
  });

  return (
    <group
      ref={group}
      position={[watchState.x, watchState.y, watchState.z]}
      rotation={[watchState.rotX, watchState.rotY, watchState.rotZ]}
      scale={watchState.scale}
    >
      <group rotation={[Math.PI / 2, 0, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[1.5, 1.5, 0.38, 64]} />
          <primitive object={materials.metal} attach="material" />
        </mesh>

        <mesh position={[0, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.46, 0.08, 16, 64]} />
          <primitive object={materials.metal} attach="material" />
        </mesh>
        <mesh position={[0, 0.21, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.39, 0.04, 16, 64]} />
          <primitive object={materials.darkMetal} attach="material" />
        </mesh>

        <mesh position={[0, 0.215, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.36, 64]} />
          <primitive object={materials.screen} attach="material" />
        </mesh>

        <mesh position={[1.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.18, 0.18, 0.28, 16]} />
          <primitive object={materials.metal} attach="material" />
        </mesh>
        <mesh
          position={[1.35, 0, 0.65]}
          rotation={[0, Math.PI / 6, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.1, 0.1, 0.18, 32]} />
          <primitive object={materials.metal} attach="material" />
        </mesh>
        <mesh
          position={[1.35, 0, -0.65]}
          rotation={[0, -Math.PI / 6, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.1, 0.1, 0.18, 32]} />
          <primitive object={materials.metal} attach="material" />
        </mesh>

        <RoundedBox
          args={[1.15, 0.28, 0.38]}
          radius={0.05}
          smoothness={4}
          position={[0, 0, 1.58]}
          castShadow
        >
          <primitive object={materials.metal} attach="material" />
        </RoundedBox>
        <RoundedBox
          args={[1.15, 0.28, 0.38]}
          radius={0.05}
          smoothness={4}
          position={[0, 0, -1.58]}
          castShadow
        >
          <primitive object={materials.metal} attach="material" />
        </RoundedBox>

        <group position={[0, 0, -1.78]}>
          <RoundedBox args={[1.05, 0.09, 2.4]} radius={0.04} smoothness={4} castShadow>
            <primitive object={materials.strap} attach="material" />
          </RoundedBox>
          <RoundedBox
            args={[1.05, 0.09, 1.9]}
            radius={0.04}
            smoothness={4}
            position={[0, -0.18, -1.15]}
            rotation={[-Math.PI / 8, 0, 0]}
            castShadow
          >
            <primitive object={materials.strap} attach="material" />
          </RoundedBox>
        </group>
        <group position={[0, 0, 1.78]}>
          <RoundedBox args={[1.05, 0.09, 2.4]} radius={0.04} smoothness={4} castShadow>
            <primitive object={materials.strap} attach="material" />
          </RoundedBox>
          <RoundedBox
            args={[1.05, 0.09, 1.9]}
            radius={0.04}
            smoothness={4}
            position={[0, -0.18, 1.15]}
            rotation={[Math.PI / 8, 0, 0]}
            castShadow
          >
            <primitive object={materials.strap} attach="material" />
          </RoundedBox>
        </group>
      </group>
    </group>
  );
}
