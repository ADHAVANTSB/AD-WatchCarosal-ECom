import * as THREE from 'three';
import { products } from './data';

export type ColorKey = 'case' | 'strap' | 'accent' | 'circle' | 'backdrop';

type WatchColors = Record<ColorKey, THREE.Color>;

export type Point = { x: number; y: number; z: number };
export type Rotation = { x: number; y: number; z: number };

export const colorKeys: ColorKey[] = [
  'case',
  'strap',
  'accent',
  'circle',
  'backdrop',
];

function productColors(index: number): WatchColors {
  const colors = products[index].colors;
  return {
    case: new THREE.Color(colors.case),
    strap: new THREE.Color(colors.strap),
    accent: new THREE.Color(colors.accent),
    circle: new THREE.Color(colors.circle),
    backdrop: new THREE.Color(colors.backdrop),
  };
}

export const watchState = {
  progress: 0,
  index: 0,
  x: -1.2,
  y: 0,
  z: 0,
  scale: 1,
  rotX: 0,
  rotY: 0,
  rotZ: 0,
  pointerX: 0,
  pointerY: 0,
  colors: productColors(0),
};

export function isCompact() {
  return window.innerWidth <= 768;
}
export function targetPose(index: number, compact = isCompact()) {
  const product = products[index];
  const n = index + 1;
  return {
    x: compact ? 0 : product.side === 'left' ? -1.2 : 1.6,
    y: compact ? 0.75 : 0,
    z: 0,
    scale: compact ? 0.85 : 1,
    rotX: 0.08 + Math.sin(n * 1.3) * 0.08,
    rotY:
      (product.side === 'left' ? -0.25 : 0.25) +
      Math.cos(n * 0.9) * 0.12,
    rotZ: 0,
  };
}

export function resetWatchState(index = 0) {
  const pose = targetPose(index);
  const colors = productColors(index);
  watchState.index = index;
  watchState.x = pose.x;
  watchState.y = pose.y;
  watchState.z = pose.z;
  watchState.scale = pose.scale;
  watchState.rotX = pose.rotX;
  watchState.rotY = pose.rotY;
  watchState.rotZ = pose.rotZ;
  colorKeys.forEach((key) => watchState.colors[key].copy(colors[key]));
}

export function setProgress(progress: number) {
  const clamped = Math.min(1, Math.max(0, progress));
  watchState.progress = clamped;
  watchState.index = Math.round(clamped * (products.length - 1));
}
