import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { products } from '../lib/data';
import { drawFace } from '../lib/face';
import {
  createMetalTexture,
  createScreenTexture,
  createStrapTexture,
} from '../lib/textures';
import { watchState } from '../lib/watchState';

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
      color: '#1a1a1a',
      metalness: 1,
      roughness: 0.2,
      roughnessMap: textures.metal,
      clearcoat: 0.5,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.5,
    });
    const strap = new THREE.MeshPhysicalMaterial({
      color: '#0e0e0e',
      map: textures.strap,
      metalness: 0.18,
      roughness: 0.52,
      clearcoat: 0.14,
      clearcoatRoughness: 0.6,
    });
    const accent = new THREE.MeshStandardMaterial({
      color: '#ff6b6b',
      emissive: '#ff6b6b',
      emissiveIntensity: 0.55,
      metalness: 0.2,
      roughness: 0.3,
    });
    const screen = new THREE.MeshBasicMaterial({
      map: textures.screen,
      toneMapped: false,
    });
    const glass = new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      metalness: 0,
      roughness: 0.04,
      transparent: true,
      opacity: 0.025,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      depthWrite: false,
    });
    const shadow = new THREE.MeshBasicMaterial({
      color: '#000000',
      transparent: true,
      opacity: 0.5,
    });

    return { metal, strap, accent, screen, glass, shadow };
  }, [textures]);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((material) => material.dispose());
      Object.values(textures).forEach((texture) => texture.dispose());
    };
  }, [materials, textures]);

  return { textures, materials };
}

export function WatchModel() {
  const { textures, materials } = useMaterials();
  const group = useRef<THREE.Group>(null);
  const lastDraw = useRef(0);

  useFrame((state) => {
    if (!group.current) return;
    const time = state.clock.elapsedTime;
    const pointer = watchState;

    group.current.position.set(
      watchState.x,
      watchState.y + Math.sin(time * 0.72) * 0.075,
      watchState.z,
    );
    group.current.scale.setScalar(watchState.scale);
    group.current.rotation.set(
      watchState.rotX + Math.sin(time * 0.43) * 0.022 + pointer.pointerY * 0.07,
      watchState.rotY +
        Math.sin(time * 0.31) * 0.018 +
        pointer.pointerX * 0.14,
      watchState.rotZ + Math.sin(time * 0.5) * 0.015,
    );

    materials.metal.color.copy(watchState.colors.case);
    materials.strap.color.copy(watchState.colors.strap);
    materials.accent.color.copy(watchState.colors.accent);
    materials.accent.emissive.copy(watchState.colors.accent);

    const index = Math.max(
      0,
      Math.min(
        products.length - 1,
        Math.round(watchState.progress * (products.length - 1)),
      ),
    );

    if (time - lastDraw.current > 1 / 24) {
      const canvas = textures.screen.image as HTMLCanvasElement;
      const ctx = canvas.getContext('2d');
      if (canvas.width !== 1024) {
        canvas.width = 1024;
        canvas.height = 1024;
      }
      if (ctx) {
        drawFace(ctx, products[index], index, new Date(), time);
        textures.screen.needsUpdate = true;
      }
      lastDraw.current = time;
    }
  });

  return (
    <group ref={group}>
      {/* Straps sit behind the case like a real integrated bracelet. */}
      <RoundedBox
        args={[1.36, 2.85, 0.25]}
        radius={0.075}
        smoothness={4}
        position={[0, 2.5, -0.2]}
        material={materials.strap}
      />
      <RoundedBox
        args={[1.36, 2.85, 0.25]}
        radius={0.075}
        smoothness={4}
        position={[0, -2.5, -0.2]}
        material={materials.strap}
      />

      {[1.62, 2.37, 3.12].map((y) => (
        <RoundedBox
          key={`top-${y}`}
          args={[1.4, 0.23, 0.3]}
          radius={0.05}
          smoothness={3}
          position={[0, y, -0.19]}
          material={materials.strap}
        />
      ))}
      {[-1.62, -2.45, -3.2].map((y) => (
        <RoundedBox
          key={`bottom-${y}`}
          args={[1.4, 0.23, 0.3]}
          radius={0.05}
          smoothness={3}
          position={[0, y, -0.19]}
          material={materials.strap}
        />
      ))}

      {/* Case + lugs */}
      <RoundedBox
        args={[1.15, 0.58, 0.45]}
        radius={0.1}
        smoothness={4}
        position={[0, 1.37, -0.04]}
        material={materials.metal}
      />
      <RoundedBox
        args={[1.15, 0.58, 0.45]}
        radius={0.1}
        smoothness={4}
        position={[0, -1.37, -0.04]}
        material={materials.metal}
      />
      <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.metal}>
        <cylinderGeometry args={[1.4, 1.4, 0.46, 96]} />
      </mesh>
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 0.02]}
        material={materials.shadow}
      >
        <cylinderGeometry args={[1.435, 1.435, 0.36, 96]} />
      </mesh>

      <mesh position={[0, 0, 0.238]} material={materials.metal}>
        <torusGeometry args={[1.33, 0.072, 24, 128]} />
      </mesh>

      {/* Crown and lower pusher */}
      <mesh
        position={[1.47, 0.2, 0]}
        rotation={[0, 0, Math.PI / 2]}
        material={materials.metal}
      >
        <cylinderGeometry args={[0.14, 0.14, 0.26, 32]} />
      </mesh>
      <mesh
        position={[1.61, 0.2, 0]}
        rotation={[0, 0, Math.PI / 2]}
        material={materials.accent}
      >
        <cylinderGeometry args={[0.055, 0.055, 0.02, 24]} />
      </mesh>
      <mesh
        position={[1.46, -0.36, -0.03]}
        rotation={[0, 0, Math.PI / 2]}
        material={materials.metal}
      >
        <cylinderGeometry args={[0.075, 0.075, 0.12, 24]} />
      </mesh>

      {/* Screen and glass */}
      <mesh position={[0, 0, 0.245]} material={materials.screen}>
        <circleGeometry args={[1.28, 128]} />
      </mesh>
      <mesh position={[0, 0, 0.259]} material={materials.glass}>
        <circleGeometry args={[1.27, 128]} />
      </mesh>
      <mesh position={[0, 0, 0.252]} material={materials.accent}>
        <torusGeometry args={[1.285, 0.007, 8, 128]} />
      </mesh>

      {/* Subtle speaker slot on the left flank */}
      <mesh position={[-1.405, -0.42, 0]} material={materials.shadow}>
        <boxGeometry args={[0.012, 0.1, 0.02]} />
      </mesh>
    </group>
  );
}

export function RingAura() {
  const mesh = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state) => {
    if (!mesh.current || !material.current) return;
    const time = state.clock.elapsedTime;
    mesh.current.position.set(
      watchState.x,
      watchState.y + Math.sin(time * 0.72) * 0.03,
      -1.8,
    );
    mesh.current.rotation.z = time * 0.06;
    const pulse = 1 + Math.sin(time * 0.35) * 0.03;
    mesh.current.scale.setScalar(pulse);
    material.current.color.copy(watchState.colors.circle);
  });

  return (
    <mesh ref={mesh} position={[0, 0, -1.8]} renderOrder={-2}>
      <ringGeometry args={[2.6, 3.8, 128]} />
      <meshBasicMaterial
        ref={material}
        color="#ffb3b3"
        transparent
        opacity={0.1}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}
