import * as THREE from 'three';
import { products } from './data';

export type WatchState = {
  progress: number;
  index: number;
  x: number;
  y: number;
  z: number;
  scale: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  pointerX: number;
  pointerY: number;
  colors: Record<'case' | 'strap' | 'accent' | 'circle' | 'backdrop', THREE.Color>;
};

const first = products[0].colors;

export const watchState: WatchState = {
  progress: 0,
  index: 0,
  x: -1.2,
  y: 0,
  z: 0,
  scale: 1.12,
  rotX: 0.04,
  rotY: 0.05,
  rotZ: -0.03,
  pointerX: 0,
  pointerY: 0,
  colors: {
    case: new THREE.Color(first.case),
    strap: new THREE.Color(first.strap),
    accent: new THREE.Color(first.accent),
    circle: new THREE.Color(first.circle),
    backdrop: new THREE.Color(first.backdrop),
  },
};

export const colorKeys = ['case', 'strap', 'accent', 'circle', 'backdrop'] as const;

export function resetWatchState(index = 0) {
  const product = products[index];
  const pose = targetPose(index, isCompact());
  watchState.index = index;
  watchState.x = pose.x;
  watchState.y = pose.y;
  watchState.z = pose.z;
  watchState.scale = pose.scale;
  watchState.rotX = pose.rotX;
  watchState.rotY = pose.rotY;
  watchState.rotZ = pose.rotZ;
  colorKeys.forEach((key) => watchState.colors[key].set(product.colors[key]));
}

function isCompact() {
  return typeof window !== 'undefined' && window.innerWidth <= 900;
}

export function targetPose(index: number, compact: boolean) {
  const product = products[index];
  if (compact) {
    return {
      x: 0,
      y: 0.65,
      z: 0,
      scale: 0.86,
      rotX: 0.03,
      rotY: 0.03,
      rotZ: -0.03,
    };
  }
  return {
    x: product.side === 'left' ? -1.2 : 1.6,
    y: 0,
    z: 0,
    scale: 1.12,
    rotX: 0.04,
    rotY: 0.05,
    rotZ: -0.03,
  };
}

export function setProgress(progress: number) {
  watchState.progress = progress;
}
