import * as THREE from 'three';

function canvasTexture(
  size: number,
  draw: (ctx: CanvasRenderingContext2D, size: number) => void,
  repeat: [number, number] = [1, 1],
) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) draw(ctx, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeat[0], repeat[1]);
  texture.needsUpdate = true;
  return texture;
}

export function createMetalTexture() {
  return canvasTexture(
    512,
    (ctx, size) => {
      ctx.fillStyle = '#777777';
      ctx.fillRect(0, 0, size, size);
      for (let index = 0; index < 6000; index += 1) {
        const alpha = Math.random() * 0.12;
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.fillRect(
          Math.random() * size,
          Math.random() * size,
          1 + Math.random() * 3,
          1,
        );
      }
      for (let index = 0; index < 26; index += 1) {
        const y = (index / 26) * size + Math.random() * 3;
        ctx.fillStyle = `rgba(0,0,0,${0.02 + Math.random() * 0.06})`;
        ctx.fillRect(0, y, size, 1 + Math.random() * 2);
      }
    },
    [3, 1],
  );
}

export function createStrapTexture() {
  return canvasTexture(
    512,
    (ctx, size) => {
      const gradient = ctx.createLinearGradient(0, 0, size, 0);
      gradient.addColorStop(0, '#262626');
      gradient.addColorStop(0.11, '#4d4d4d');
      gradient.addColorStop(0.45, '#898989');
      gradient.addColorStop(0.62, '#5a5a5a');
      gradient.addColorStop(1, '#242424');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);

      for (let index = 0; index < 8500; index += 1) {
        const x = Math.random() * size;
        const y = Math.random() * size;
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.06})`;
        ctx.fillRect(x, y, 1, 1 + Math.random() * 3);
      }
      for (let y = 0; y < size; y += 24) {
        ctx.fillStyle = 'rgba(0,0,0,0.14)';
        ctx.fillRect(0, y, size, 1);
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 2;
      ctx.strokeRect(2, 2, size - 4, size - 4);
    },
    [1, 4],
  );
}

export function createScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#080808';
    ctx.fillRect(0, 0, 1024, 1024);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}
