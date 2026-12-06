import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Preload } from '@react-three/drei';
import {
  Bloom,
  EffectComposer,
  N8AO,
  Vignette,
} from '@react-three/postprocessing';
import { RingAura, WatchModel } from './WatchModel';
import { watchState } from '../lib/watchState';

function Lighting() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <spotLight
        position={[8, 8, 8]}
        angle={0.18}
        penumbra={1}
        intensity={1.2}
        castShadow
      />
      <spotLight
        position={[-6, 4, 6]}
        angle={0.25}
        penumbra={0.8}
        intensity={0.4}
      />
      <pointLight position={[-8, -8, -6]} intensity={0.3} />
    </>
  );
}

export function WatchStage({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      watchState.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      watchState.pointerY = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointer);
    return () => window.removeEventListener('pointermove', onPointer);
  }, []);

  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0, 10], fov: 35 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          onReady();
        }}
      >
        <Suspense fallback={null}>
          <Lighting />
          <Environment preset="city" />
          <RingAura />
          <WatchModel />
          <ContactShadows
            position={[0, -2.8, 0]}
            opacity={0.35}
            scale={12}
            blur={2.5}
            far={5}
          />
          <Preload all />
          <EffectComposer multisampling={0}>
            <N8AO aoRadius={0.8} intensity={1.5} />
            <Bloom
              intensity={0.4}
              luminanceThreshold={0.4}
              luminanceSmoothing={0.9}
              height={300}
              mipmapBlur
            />
            <Vignette offset={0.1} darkness={0.9} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
