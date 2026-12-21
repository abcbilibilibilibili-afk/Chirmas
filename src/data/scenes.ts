import type { SceneMeta } from '../types';
import bg1Url from '../assets/scenes/bg1.webp';
import bg2Url from '../assets/scenes/bg2.webp';
import bg3Url from '../assets/scenes/bg3.webp';

export const SCENES: SceneMeta[] = [
  { id: 1, key: 'sceneSnowfall', kind: 'image', image: './scenes/1.webp', thumb: bg1Url, accent: '#9bc4f2' },
  { id: 2, key: 'sceneFireside', kind: 'image', image: './scenes/2.webp', thumb: bg2Url, accent: '#f3b26c' },
  { id: 3, key: 'sceneAurora', kind: 'image', image: './scenes/3.webp', thumb: bg3Url, accent: '#5ae6c6' },
  { id: 4, key: 'sceneNightTrain', kind: 'canvas', accent: '#f2ca7e' },
  { id: 5, key: 'sceneLighthouse', kind: 'canvas', accent: '#ffd38a' },
  { id: 6, key: 'sceneCandyland', kind: 'canvas', accent: '#ffa7be' },
  { id: 7, key: 'sceneCarousel', kind: 'canvas', accent: '#f7c572' },
  { id: 8, key: 'sceneSnowCastle', kind: 'canvas', accent: '#b7dcff' },
];

export function getSceneById(id: number): SceneMeta {
  return SCENES.find((s) => s.id === id) ?? SCENES[0];
}
