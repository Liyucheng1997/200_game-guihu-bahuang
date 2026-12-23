// 地形高度场（CPU 与 GPU 共用）：悬浮于云海的仙山台地 + 蜿蜒溪流
import * as THREE from 'three';
import { fbm, smooth, lerp, clamp, noise2 } from '../core/util.js';
import { G, WORLD } from '../render/ink.js';

export const ARENA_R = 86, WATER_Y = -0.42;
let ox = 3.7, oz = 8.1, riverA = 1;
export function seedTerrain(s) { ox = 3.7 + s * 41.3; oz = 8.1 + s * 17.9; riverA = s % 2 ? -1 : 1; }
export const riverX = (z) => riverA * (26 * Math.sin(z * 0.026 + 0.9) + 9 * Math.sin(z * 0.067 + 2) + 12);
export function riverDist(x, z) { const dx = riverX(z + 0.5) - riverX(z - 0.5); return Math.abs(x - riverX(z)) / Math.sqrt(1 + dx * dx); }
export const rimAt = (x, z) => ARENA_R + 5 + (noise2(Math.atan2(z, x) * 5 + 40, ox) - 0.5) * 12;

export function rawHeight(x, z) {
  const r = Math.hypot(x, z);
  let h = 0.25 + Math.pow(fbm(x * 0.022 + ox, z * 0.022 + oz, 3), 1.5) * 3.4;
  h = lerp(0.5, h, smooth(9, 24, r));
  h = lerp(-0.85, h, smooth(2.6, 9, riverDist(x, z)));
  const o = r - rimAt(x, z);
  if (o > 0) h -= smooth(0, 16, o) * 30 + o * 0.25 - fbm(x * 0.09, z * 0.09, 3) * Math.min(9, o * 0.8);
  return h;
}
const N = 512; const data = new Float32Array(N * N);
export function buildHeight() {
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) data[j * N + i] = rawHeight(((i + 0.5) / N - 0.5) * WORLD, ((j + 0.5) / N - 0.5) * WORLD);
  G.uHeight.value?.dispose?.();
  const t = new THREE.DataTexture(data, N, N, THREE.RedFormat, THREE.FloatType);
  t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; G.uHeight.value = t;
}
/** 双线性取高（与 GPU 采样一致） */
export function heightAt(x, z) {
  const u = clamp((x / WORLD + 0.5) * N - 0.5, 0, N - 1.001), v = clamp((z / WORLD + 0.5) * N - 0.5, 0, N - 1.001);
  const i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * N + i;
  return (data[k] * (1 - a) + data[k + 1] * a) * (1 - b) + (data[k + N] * (1 - a) + data[k + N + 1] * a) * b;
}
/** 站立高度：在水中时踩在浅水里 */
export const standY = (x, z) => Math.max(heightAt(x, z), WATER_Y - 0.28);
