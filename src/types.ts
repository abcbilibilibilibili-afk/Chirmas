export type SceneId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type TreeStyle =
  | 'classic'
  | 'frost'
  | 'velvet'
  | 'moonlight'
  | 'gingerbread'
  | 'polaris'
  | 'nebula';

export type Locale = 'en' | 'zh' | 'ja' | 'ko' | 'es' | 'fr' | 'pt';
export type LocaleChoice = 'auto' | Locale;

export interface SceneMeta {
  id: SceneId;
  key: string;
  kind: 'image' | 'canvas';
  image?: string;
  thumb?: string;
  accent: string;
}

export interface TreeMeta {
  id: TreeStyle;
  key: string;
  kind: 'pine' | 'particle';
  giftScale: number;
  floorGlow: string;
  topperGlow: string;
  giftPalette: 'classic' | 'frost' | 'velvet' | 'moonlight' | 'gingerbread' | 'polaris' | 'nebula';
  mascot?: 'teddy' | 'gingerbread';
}

export interface GroundGiftSlot {
  id: number;
  left: number; // % within tree stage box
  top: number;  // % within tree stage box
  size: number; // relative px factor
  variant: number;
  z: number;
  toyIndex: number;
  tilt: number;
}

export interface FloatingGiftConfig {
  id: number;
  layer: 'far' | 'near';
  left: number; // vw %
  top: number;  // vh %
  size: number; // px
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
  variant: number;
  toyIndex: number;
}

export interface CardConfig {
  scene: SceneId;
  tree: TreeStyle;
  to: string;
  from: string;
  wish: string;
  photos: string[]; // compressed data URLs (max 3)
  updatedAt?: number;
}

export interface AppState {
  localeChoice: LocaleChoice;
  locale: Locale;
  scene: SceneId;
  tree: TreeStyle;
  musicPlaying: boolean;
  snowVisible: boolean;
  fireworksVisible: boolean;
  textHidden: boolean;
  immersive: boolean;
  card: CardConfig;
  treeLitCount: number;
  activeTab: 'scene' | 'tree';
}
