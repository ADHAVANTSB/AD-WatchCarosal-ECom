import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  Environment,
  Lightformer,
  Preload,
} from '@react-three/drei';
import {
  Bloom,
  EffectComposer,
  Vignette,
} from '@react-three/postprocessing';
import { RingAura, WatchModel } from './WatchModel';
import { watchState } from '../lib/watchState';

function Lighting() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <spotLight
        position={[4, 6, 8]}
        angle={0.45}
        penumbra={0.8}
        intensity={55}
        color="#fff6ed"
      />
      <spotLight
        position={[-6, 1, 4]}
        angle={0.6}
        penumbra={1}
        intensity={28}
        color="#9fb6ff"
      />
      <pointLight position={[2, -3, 5]} intensity={9} color="#ff9c8a" />
      <directionalLight position={[0, 4, 6]} intensity={0.7} />
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#ffffff"
          scale={[9, 4, 1]}
          position={[0, 5, -6]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#ffd6c4"
          scale={[4, 9, 1]}
          position={[-6, 1, 2]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#e8f1ff"
          scale={[2, 8, 1]}
          position={[6, 0, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color="#ffffff"
          scale={8}
          position={[0, -6, -3]}
          target={[0, 0, 0]}
        />
      </Environment>
    </>
  );
}

export function WatchStage({ onReady }: { onReady?: () => void }) {
  useEffect(() => {
    const handlePointer = (event: PointerEvent) => {
      watchState.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      watchState.pointerY = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', handlePointer, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointer);
  }, []);

  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 35 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          onReady?.();
        }}
      >
        <Suspense fallback={null}>
          <Lighting />
          <RingAura />
          <WatchModel />
          <Preload all />
          <EffectComposer multisampling={0}>
            <Bloom
              intensity={0.55}
              luminanceThreshold={0.38}
              luminanceSmoothing={0.8}
              mipmapBlur
            />
            <Vignette eskil={false} offset={0.12} darkness={0.78} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
