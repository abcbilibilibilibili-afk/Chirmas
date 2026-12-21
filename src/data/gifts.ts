import type { FloatingGiftConfig, GroundGiftSlot, Locale } from '../types';

export interface ToyDefinition {
  id: string;
  names: Record<Locale, string>;
}

export const TOYS: ToyDefinition[] = [
  { id: 'reindeer', names: { en: 'Red-nosed reindeer', zh: '红鼻子驯鹿', ja: '赤鼻のトナカイ', ko: '빨간 코 루돌프', es: 'Reno de nariz roja', fr: 'Renne au nez rouge', pt: 'Rena de nariz vermelho' } },
  { id: 'gingerbread', names: { en: 'Gingerbread man', zh: '姜饼小人', ja: 'ジンジャーマン', ko: '진저브레드 맨', es: 'Hombre de jengibre', fr: 'Bonhomme de pain d’épice', pt: 'Biscoito de gengibre' } },
  { id: 'snowglobe', names: { en: 'Snow globe', zh: '水晶雪球', ja: 'スノードーム', ko: '스노우볼', es: 'Bola de nieve', fr: 'Boule à neige', pt: 'Globo de neve' } },
  { id: 'nutcracker', names: { en: 'Nutcracker soldier', zh: '胡桃夹子士兵', ja: 'くるみ割り人形', ko: '호두까기 병정', es: 'Soldado cascanueces', fr: 'Casse-noisette', pt: 'Soldado quebra-nozes' } },
  { id: 'bell', names: { en: 'Golden sleigh bell', zh: '金色雪橇铃', ja: '黄金のソリの鈴', ko: '황금 썰매 종', es: 'Cascabel dorado', fr: 'Grelot doré', pt: 'Sino dourado' } },
  { id: 'teddy', names: { en: 'Plush teddy bear', zh: '绒绒小熊', ja: 'テディベア', ko: '곰 인형', es: 'Osito de peluche', fr: 'Ours en peluche', pt: 'Ursinho de pelúcia' } },
  { id: 'candycane', names: { en: 'Candy cane bundle', zh: '双色拐杖糖', ja: 'キャンディケイン', ko: '사탕 지팡이', es: 'Bastones de caramelo', fr: 'Sucre d’orge', pt: 'Bengalas doces' } },
  { id: 'musicbox', names: { en: 'Starlight music box', zh: '星光八音盒', ja: '星屑のオルゴール', ko: '별빛 오르골', es: 'Caja de música estelar', fr: 'Boîte à musique étoilée', pt: 'Caixinha de música' } },
  { id: 'castle', names: { en: 'Mini snow castle', zh: '迷你冰雪城堡', ja: '小さな雪の城', ko: '미니 눈의 성', es: 'Castillo de nieve', fr: 'Mini château de neige', pt: 'Castelo de neve' } },
  { id: 'mittens', names: { en: 'Cozy wool mittens', zh: '暖心毛线手套', ja: 'あったか手袋', ko: '포근한 털장갑', es: 'Manoplas de lana', fr: 'Moufles en laine', pt: 'Luvas de lã' } },
  { id: 'cocoa', names: { en: 'Hot cocoa mug', zh: '热可可马克杯', ja: 'ホットココア', ko: '핫초코 머그', es: 'Taza de chocolate', fr: 'Chocolat chaud', pt: 'Chocolate quente' } },
  { id: 'snowflake', names: { en: 'Crystal snowflake', zh: '冰晶雪花', ja: 'クリスタル雪の結晶', ko: '크리스탈 눈꽃', es: 'Copo de cristal', fr: 'Flocon de cristal', pt: 'Floco de cristal' } },
  { id: 'horse', names: { en: 'Wooden rocking horse', zh: '木质摇摇马', ja: '木馬', ko: '목마', es: 'Caballito balancín', fr: 'Cheval à bascule', pt: 'Cavalinho de balanço' } },
  { id: 'train', names: { en: 'Polar express train', zh: '极地小火车', ja: '雪国の機関車', ko: '북극 열차', es: 'Tren polar', fr: 'Train polaire', pt: 'Expresso polar' } },
  { id: 'cupcake', names: { en: 'Frosted cupcake', zh: '霜糖纸杯蛋糕', ja: 'カップケーキ', ko: '프로스팅 컵케이크', es: 'Cupcake nevado', fr: 'Cupcake givré', pt: 'Cupcake nevado' } },
  { id: 'watch', names: { en: 'Golden pocket watch', zh: '金色怀表', ja: '金の懐中時計', ko: '황금 회중시계', es: 'Reloj de bolsillo', fr: 'Montre à gousset', pt: 'Relógio de bolso' } },
  { id: 'polarbear', names: { en: 'Polar bear cub', zh: '小白熊玩偶', ja: 'シロクマの子', ko: '아기 북극곰', es: 'Oso polar', fr: 'Ourson polaire', pt: 'Urso polar' } },
  { id: 'lantern', names: { en: 'Star lantern', zh: '暖星提灯', ja: '星のランタン', ko: '별 등불', es: 'Farol estelar', fr: 'Lanterne étoilée', pt: 'Lanterna estelar' } },
  { id: 'stocking', names: { en: 'Velvet stocking', zh: '丝绒圣诞袜', ja: 'ベルベットの靴下', ko: '벨벳 양말', es: 'Bota de terciopelo', fr: 'Chaussette en velours', pt: 'Meia de veludo' } },
  { id: 'wreath', names: { en: 'Wreath charm', zh: '冬青花环', ja: 'クリスマスリース', ko: '홀리 리스', es: 'Corona navideña', fr: 'Couronne de Noël', pt: 'Guirlanda de Natal' } },
  { id: 'crane', names: { en: 'Origami crane', zh: '祈愿千纸鹤', ja: '折り鶴', ko: '종이학', es: 'Grulla de origami', fr: 'Grue en origami', pt: 'Tsuru de origami' } },
  { id: 'prism', names: { en: 'Moonbeam prism', zh: '月光棱镜', ja: '月光のプリズム', ko: '달빛 프리즘', es: 'Prisma lunar', fr: 'Prisme lunaire', pt: 'Prisma lunar' } },
  { id: 'cookies', names: { en: 'Cinnamon cookie jar', zh: '肉桂曲奇罐', ja: 'クッキージャー', ko: '쿠키 병', es: 'Tarro de galletas', fr: 'Bocal à biscuits', pt: 'Pote de biscoitos' } },
  { id: 'pony', names: { en: 'Carousel pony', zh: '旋转木马', ja: 'メリーゴーランドの木馬', ko: '회전목마', es: 'Poni del carrusel', fr: 'Poney du carrousel', pt: 'Pônei do carrossel' } },
];

export const GROUND_GIFTS: GroundGiftSlot[] = [
  { id: 1, left: 22.1, top: 82.2, size: 0.92, variant: 0, z: 2, toyIndex: 0, tilt: -5 },
  { id: 2, left: 29.2, top: 85.4, size: 1.05, variant: 1, z: 4, toyIndex: 2, tilt: 3 },
  { id: 3, left: 36.8, top: 80.5, size: 1.18, variant: 2, z: 1, toyIndex: 3, tilt: -2 },
  { id: 4, left: 42.6, top: 86.4, size: 1.0, variant: 3, z: 5, toyIndex: 5, tilt: 4 },
  { id: 5, left: 49.5, top: 83.0, size: 1.24, variant: 4, z: 3, toyIndex: 7, tilt: -1 },
  { id: 6, left: 56.8, top: 86.8, size: 0.96, variant: 5, z: 5, toyIndex: 10, tilt: 5 },
  { id: 7, left: 62.5, top: 80.9, size: 1.15, variant: 6, z: 1, toyIndex: 12, tilt: -3 },
  { id: 8, left: 68.8, top: 85.2, size: 1.08, variant: 7, z: 4, toyIndex: 13, tilt: 2 },
  { id: 9, left: 75.8, top: 82.8, size: 0.95, variant: 8, z: 2, toyIndex: 16, tilt: -4 },
  { id: 10, left: 25.5, top: 79.0, size: 0.78, variant: 9, z: 0, toyIndex: 6, tilt: -6 },
  { id: 11, left: 33.4, top: 87.9, size: 0.80, variant: 10, z: 6, toyIndex: 1, tilt: 2 },
  { id: 12, left: 47.2, top: 88.1, size: 0.78, variant: 11, z: 6, toyIndex: 14, tilt: -3 },
  { id: 13, left: 60.2, top: 88.0, size: 0.82, variant: 12, z: 6, toyIndex: 17, tilt: 4 },
  { id: 14, left: 78.8, top: 85.8, size: 0.76, variant: 13, z: 5, toyIndex: 19, tilt: -2 },
];

export const FLOATING_GIFTS: FloatingGiftConfig[] = [
  { id: 101, layer: 'far', left: 19, top: 21, size: 34, duration: 9.4, delay: -1.2, driftX: 12, driftY: 16, variant: 2, toyIndex: 4 },
  { id: 102, layer: 'far', left: 46, top: 14, size: 30, duration: 11.2, delay: -4.1, driftX: -10, driftY: 18, variant: 7, toyIndex: 8 },
  { id: 103, layer: 'far', left: 63, top: 16, size: 36, duration: 10.1, delay: -2.8, driftX: 14, driftY: 12, variant: 1, toyIndex: 11 },
  { id: 104, layer: 'far', left: 86, top: 25, size: 32, duration: 12.0, delay: -6.3, driftX: -12, driftY: 15, variant: 5, toyIndex: 15 },
  { id: 105, layer: 'far', left: 14, top: 61, size: 30, duration: 9.8, delay: -3.5, driftX: 10, driftY: 14, variant: 9, toyIndex: 18 },
  { id: 106, layer: 'near', left: 57, top: 44, size: 42, duration: 8.6, delay: -0.9, driftX: 16, driftY: 18, variant: 0, toyIndex: 9 },
  { id: 107, layer: 'near', left: 91, top: 53, size: 40, duration: 9.2, delay: -3.1, driftX: -14, driftY: 16, variant: 4, toyIndex: 20 },
  { id: 108, layer: 'near', left: 26, top: 68, size: 38, duration: 8.9, delay: -5.4, driftX: 12, driftY: 15, variant: 6, toyIndex: 21 },
  { id: 109, layer: 'near', left: 82, top: 12, size: 38, duration: 10.4, delay: -2.0, driftX: -12, driftY: 14, variant: 11, toyIndex: 22 },
  { id: 110, layer: 'near', left: 41, top: 73, size: 36, duration: 9.5, delay: -4.7, driftX: 11, driftY: 13, variant: 13, toyIndex: 23 },
];
