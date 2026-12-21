import type { TreeMeta, TreeStyle } from '../types';

export const TREES: TreeMeta[] = [
  {
    id: 'classic',
    key: 'treeClassic',
    kind: 'pine',
    giftScale: 1,
    floorGlow: 'rgba(255, 207, 120, 0.36)',
    topperGlow: 'rgba(255, 226, 138, 0.72)',
    giftPalette: 'classic',
  },
  {
    id: 'frost',
    key: 'treeFrost',
    kind: 'pine',
    giftScale: 1,
    floorGlow: 'rgba(138, 209, 255, 0.38)',
    topperGlow: 'rgba(198, 240, 255, 0.78)',
    giftPalette: 'frost',
  },
  {
    id: 'velvet',
    key: 'treeVelvet',
    kind: 'pine',
    giftScale: 1,
    floorGlow: 'rgba(255, 168, 202, 0.36)',
    topperGlow: 'rgba(255, 198, 220, 0.72)',
    giftPalette: 'velvet',
    mascot: 'teddy',
  },
  {
    id: 'moonlight',
    key: 'treeMoonlight',
    kind: 'particle',
    giftScale: 1,
    floorGlow: 'rgba(255, 219, 132, 0.42)',
    topperGlow: 'rgba(255, 232, 160, 0.85)',
    giftPalette: 'moonlight',
  },
  {
    id: 'gingerbread',
    key: 'treeGingerbread',
    kind: 'pine',
    giftScale: 1,
    floorGlow: 'rgba(255, 191, 110, 0.40)',
    topperGlow: 'rgba(255, 214, 140, 0.75)',
    giftPalette: 'gingerbread',
    mascot: 'gingerbread',
  },
  {
    id: 'polaris',
    key: 'treePolaris',
    kind: 'particle',
    giftScale: 0.71,
    floorGlow: 'rgba(92, 225, 255, 0.40)',
    topperGlow: 'rgba(145, 242, 255, 0.88)',
    giftPalette: 'polaris',
  },
  {
    id: 'nebula',
    key: 'treeNebula',
    kind: 'particle',
    giftScale: 0.71,
    floorGlow: 'rgba(255, 128, 196, 0.38)',
    topperGlow: 'rgba(255, 178, 224, 0.86)',
    giftPalette: 'nebula',
  },
];

export function getTreeById(id: TreeStyle): TreeMeta {
  return TREES.find((t) => t.id === id) ?? TREES[0];
}
