import type { Locale, LocaleChoice } from '../types';

export interface Translations {
  pageTitle: string;
  heroAlt: string;
  defaultWish: string;
  scanToCreate: string;
  playFullScreen: string;
  exitFullScreen: string;
  handGestures: string;
  playMusic: string;
  pauseMusic: string;
  hideSnow: string;
  showSnow: string;
  fireworks: string;
  noFireworks: string;
  hideText: string;
  showText: string;
  festivals: string;
  fullScreen: string;
  creator: string;
  languageLabel: string;
  browserLanguage: string;
  sceneTab: string;
  treeTab: string;
  hint: string;
  toPrefix: string;
  fromPrefix: string;
  sceneSnowfall: string;
  sceneFireside: string;
  sceneAurora: string;
  sceneNightTrain: string;
  sceneLighthouse: string;
  sceneCandyland: string;
  sceneCarousel: string;
  sceneSnowCastle: string;
  treeClassic: string;
  treeFrost: string;
  treeVelvet: string;
  treeMoonlight: string;
  treeGingerbread: string;
  treePolaris: string;
  treeNebula: string;
  closeGift: string;
  createCardTitle: string;
  scanPrompt: string;
  waitingPhone: string;
  editOnDevice: string;
  copyLink: string;
  linkCopied: string;
  pairNote: string;
  editorTitle: string;
  labelScene: string;
  labelTree: string;
  labelTo: string;
  placeholderTo: string;
  labelFrom: string;
  placeholderFrom: string;
  labelWish: string;
  placeholderWish: string;
  labelPhotos: string;
  addPhoto: string;
  removePhoto: string;
  privacyNote: string;
  previewCard: string;
  sendCard: string;
  backToQr: string;
  resetCard: string;
  close: string;
  photosOnTree: string;
  cardReadyToast: string;
  handGuideTitle: string;
  handG1Title: string;
  handG1Desc: string;
  handG2Title: string;
  handG2Desc: string;
  handG3Title: string;
  handG3Desc: string;
  handG4Title: string;
  handG4Desc: string;
  handG5Title: string;
  handG5Desc: string;
  handPrivacy: string;
  startCamera: string;
  stopCamera: string;
  cameraUnavailable: string;
  cameraDenied: string;
  cameraActive: string;
  springTitle: string;
  springDays: string;
  springHours: string;
  springMinutes: string;
  springSeconds: string;
  springYearPrefix: string;
  springSound: string;
  springMusic: string;
  springExpand: string;
  springPreview: string;
  springBackCountdown: string;
  springHappyNewYear: string;
  springSubWish: string;
  springFirecrackerTip: string;
  springEnvelopeTip: string;
  springFortunes: string[];
  zodiacs: Record<string, string>;
}

const EN: Translations = {
  pageTitle: 'Noël · Christmas card',
  heroAlt: 'Merry Christmas',
  defaultWish: 'Wishing you peace and joy',
  scanToCreate: 'Scan to create',
  playFullScreen: 'Play full screen',
  exitFullScreen: 'Exit full screen',
  handGestures: 'Hand gestures',
  playMusic: 'Play music',
  pauseMusic: 'Pause music',
  hideSnow: 'Hide snow',
  showSnow: 'Show snow',
  fireworks: 'Fireworks',
  noFireworks: 'No fireworks',
  hideText: 'Hide text',
  showText: 'Show text',
  festivals: 'Festivals',
  fullScreen: 'Full screen',
  creator: 'Creator',
  languageLabel: 'Language',
  browserLanguage: 'Browser language',
  sceneTab: 'Scene',
  treeTab: 'Tree',
  hint: 'Swipe to turn · Open gifts · Pop candy',
  toPrefix: 'To',
  fromPrefix: 'From',
  sceneSnowfall: 'Snowfall',
  sceneFireside: 'Fireside',
  sceneAurora: 'Aurora',
  sceneNightTrain: 'Night train',
  sceneLighthouse: 'Lighthouse',
  sceneCandyland: 'Candyland',
  sceneCarousel: 'Carousel',
  sceneSnowCastle: 'Snow Castle',
  treeClassic: 'Classic',
  treeFrost: 'Frost',
  treeVelvet: 'Velvet',
  treeMoonlight: 'Moonlight',
  treeGingerbread: 'Gingerbread',
  treePolaris: 'Polaris',
  treeNebula: 'Rose star',
  closeGift: 'Close gift',
  createCardTitle: 'Create a card',
  scanPrompt: 'Scan the QR code to open this card on your phone',
  waitingPhone: 'Share link updates live when you edit this card',
  editOnDevice: 'Edit on this device',
  copyLink: 'Copy link',
  linkCopied: 'Link copied',
  pairNote: 'Card settings are encoded directly into the share URL — no account or cloud upload needed.',
  editorTitle: 'Customize your card',
  labelScene: 'Scene',
  labelTree: 'Tree',
  labelTo: 'To',
  placeholderTo: 'Recipient',
  labelFrom: 'From',
  placeholderFrom: 'Your name',
  labelWish: 'Christmas wishes',
  placeholderWish: 'Wishing you peace and joy',
  labelPhotos: 'Photos',
  addPhoto: 'Add photo',
  removePhoto: 'Remove',
  privacyNote: 'Photos are compressed locally on your device and hung on the tree as Polaroid ornaments.',
  previewCard: 'Preview',
  sendCard: 'Send card',
  backToQr: 'Show QR',
  resetCard: 'Reset',
  close: 'Close',
  photosOnTree: 'Photos on the tree',
  cardReadyToast: 'Card updated — share link & QR are ready!',
  handGuideTitle: 'Hand gestures',
  handG1Title: 'Move your palm',
  handG1Desc: 'Star follows',
  handG2Title: 'Turn your wrist',
  handG2Desc: 'Turn the tree',
  handG3Title: 'Wave side to side',
  handG3Desc: 'Light the tree',
  handG4Title: 'Aim until framed',
  handG4Desc: 'Hold to open a gift',
  handG5Title: 'Clench in open space',
  handG5Desc: 'Scatter sparks and gifts',
  handPrivacy: 'Tracks motion on this device only. Video is never saved or uploaded.',
  startCamera: 'Start camera',
  stopCamera: 'Stop camera',
  cameraUnavailable: 'Camera is unavailable in this browser or context.',
  cameraDenied: 'Camera permission was declined.',
  cameraActive: 'Tracking live',
  springTitle: 'Lunar New Year',
  springDays: 'Days',
  springHours: 'Hours',
  springMinutes: 'Minutes',
  springSeconds: 'Seconds',
  springYearPrefix: 'Year of the',
  springSound: 'Sound',
  springMusic: 'Music',
  springExpand: 'Expand',
  springPreview: 'Preview',
  springBackCountdown: 'Countdown',
  springHappyNewYear: 'Happy Lunar New Year',
  springSubWish: 'May warmth, fortune, and gentle light fill every season ahead',
  springFirecrackerTip: 'Tap firecrackers to ignite',
  springEnvelopeTip: 'Tap red envelopes for blessings',
  springFortunes: [
    'Peace & harmony all year long',
    'Boundless joy & bright horizons',
    'Good health & warm reunions',
    'May every wish bloom in spring',
    'Abundant blessings & serene days',
    'Golden luck following every step',
  ],
  zodiacs: {
    Horse: 'Horse',
    Sheep: 'Sheep',
    Monkey: 'Monkey',
    Rooster: 'Rooster',
    Dog: 'Dog',
    Pig: 'Pig',
    Rat: 'Rat',
    Ox: 'Ox',
    Tiger: 'Tiger',
    Rabbit: 'Rabbit',
    Dragon: 'Dragon',
    Snake: 'Snake',
  },
};

const ZH: Translations = {
  pageTitle: 'Noël · 圣诞贺卡',
  heroAlt: '圣诞快乐',
  defaultWish: '愿你平安喜乐，万事胜意',
  scanToCreate: '扫码定制贺卡',
  playFullScreen: '全屏播放',
  exitFullScreen: '退出全屏',
  handGestures: '手势互动',
  playMusic: '播放音乐',
  pauseMusic: '暂停音乐',
  hideSnow: '关闭飘雪',
  showSnow: '开启飘雪',
  fireworks: '开启烟花',
  noFireworks: '关闭烟花',
  hideText: '隐藏文字',
  showText: '显示文字',
  festivals: '节日',
  fullScreen: '全屏展示',
  creator: '作者',
  languageLabel: '语言',
  browserLanguage: '跟随浏览器',
  sceneTab: '背景',
  treeTab: '树款',
  hint: '滑动旋转 · 点击拆礼 · 戳破糖果',
  toPrefix: '致',
  fromPrefix: '来自',
  sceneSnowfall: '静谧落雪',
  sceneFireside: '暖炉小屋',
  sceneAurora: '极光雪原',
  sceneNightTrain: '雪夜列车',
  sceneLighthouse: '冬夜灯塔',
  sceneCandyland: '糖果小镇',
  sceneCarousel: '旋转木马',
  sceneSnowCastle: '冰雪城堡',
  treeClassic: '经典松针',
  treeFrost: '霜雪冷杉',
  treeVelvet: '丝绒玫瑰',
  treeMoonlight: '月光星树',
  treeGingerbread: '姜饼甜心',
  treePolaris: '北极星光',
  treeNebula: '玫瑰星云',
  closeGift: '收好礼物',
  createCardTitle: '定制专属贺卡',
  scanPrompt: '使用手机扫描二维码，即可打开这张贺卡',
  waitingPhone: '编辑后分享链接与二维码将实时更新',
  editOnDevice: '在此设备上编辑',
  copyLink: '复制链接',
  linkCopied: '已复制链接',
  pairNote: '贺卡内容直接编码在链接中，无需登录或上传到服务器。',
  editorTitle: '编辑圣诞贺卡',
  labelScene: '背景',
  labelTree: '树款',
  labelTo: '收件人',
  placeholderTo: 'Ta 的名字',
  labelFrom: '寄件人',
  placeholderFrom: '你的名字',
  labelWish: '圣诞祝福',
  placeholderWish: '愿你平安喜乐，万事胜意',
  labelPhotos: '树上照片',
  addPhoto: '上传照片',
  removePhoto: '移除',
  privacyNote: '照片仅在本地压缩，并以拍立得挂饰的形式挂在圣诞树上。',
  previewCard: '预览贺卡',
  sendCard: '生成并分享',
  backToQr: '查看二维码',
  resetCard: '恢复默认',
  close: '关闭',
  photosOnTree: '树上的回忆照片',
  cardReadyToast: '贺卡已更新，可复制链接或扫码分享！',
  handGuideTitle: '手势互动',
  handG1Title: '移动手掌',
  handG1Desc: '星光随之游走',
  handG2Title: '左右摆动手腕',
  handG2Desc: '旋转圣诞树',
  handG3Title: '快速挥手',
  handG3Desc: '点亮整棵树',
  handG4Title: '悬停在礼物上',
  handG4Desc: '自动打开惊喜礼物',
  handG5Title: '在空白处轻握挥动',
  handG5Desc: '散落星火与礼花',
  handPrivacy: '仅在本地设备检测画面动态，视频不会被保存或上传。',
  startCamera: '开启摄像头',
  stopCamera: '关闭摄像头',
  cameraUnavailable: '当前环境不支持调用摄像头。',
  cameraDenied: '已拒绝摄像头权限。',
  cameraActive: '实时追踪中',
  springTitle: '新春倒计时',
  springDays: '天',
  springHours: '时',
  springMinutes: '分',
  springSeconds: '秒',
  springYearPrefix: '农历',
  springSound: '音效',
  springMusic: '音乐',
  springExpand: '全屏',
  springPreview: '预览新春',
  springBackCountdown: '返回倒计时',
  springHappyNewYear: '新春快乐',
  springSubWish: '岁岁平安，喜乐安康，灯火可亲',
  springFirecrackerTip: '点击鞭炮点燃新春',
  springEnvelopeTip: '点击红包领取祝福',
  springFortunes: [
    '岁岁常欢愉，年年皆胜意',
    '星河长明，所愿皆成',
    '阖家安康，灯火可亲',
    '喜乐长安，万物可期',
    '金玉满堂，好运连连',
    '吉星高照，前程似锦',
  ],
  zodiacs: {
    Horse: '马',
    Sheep: '羊',
    Monkey: '猴',
    Rooster: '鸡',
    Dog: '狗',
    Pig: '猪',
    Rat: '鼠',
    Ox: '牛',
    Tiger: '虎',
    Rabbit: '兔',
    Dragon: '龙',
    Snake: '蛇',
  },
};

const JA: Translations = {
  ...EN,
  pageTitle: 'Noël · クリスマスカード',
  heroAlt: 'メリークリスマス',
  defaultWish: '穏やかで喜びあふれるクリスマスを',
  scanToCreate: 'QRで作成',
  playFullScreen: '全画面再生',
  exitFullScreen: '全画面を終了',
  handGestures: 'ハンド操作',
  playMusic: '音楽を再生',
  pauseMusic: '音楽を停止',
  hideSnow: '雪を止める',
  showSnow: '雪を降らせる',
  fireworks: '花火',
  noFireworks: '花火を消す',
  hideText: '文字を隠す',
  showText: '文字を表示',
  festivals: '季節行事',
  fullScreen: '全画面',
  creator: '作者',
  languageLabel: '言語',
  browserLanguage: 'ブラウザ言語',
  sceneTab: '背景',
  treeTab: 'ツリー',
  hint: 'スワイプで回転 · ギフトを開く · キャンディを弾く',
  toPrefix: 'To',
  fromPrefix: 'From',
  sceneSnowfall: '雪の森',
  sceneFireside: '暖炉の夜',
  sceneAurora: 'オーロラ',
  sceneNightTrain: '夜行列車',
  sceneLighthouse: '灯台',
  sceneCandyland: 'お菓子の町',
  sceneCarousel: 'メリーゴーランド',
  sceneSnowCastle: '雪の城',
  treeClassic: 'クラシック',
  treeFrost: 'フロスト',
  treeVelvet: 'ベルベット',
  treeMoonlight: '月光',
  treeGingerbread: 'ジンジャー',
  treePolaris: 'ポラリス',
  treeNebula: 'ローズスター',
  closeGift: '閉じる',
  createCardTitle: 'カードを作成',
  editOnDevice: 'この端末で編集',
  copyLink: 'リンクをコピー',
  linkCopied: 'コピーしました',
  editorTitle: 'カードをカスタマイズ',
  previewCard: 'プレビュー',
  sendCard: 'カードを送る',
  handGuideTitle: 'ハンドジェスチャー',
  startCamera: 'カメラを開始',
  stopCamera: 'カメラを停止',
  springTitle: '春節カウントダウン',
  springDays: '日',
  springHours: '時間',
  springMinutes: '分',
  springSeconds: '秒',
  springPreview: 'お祝いプレビュー',
  springHappyNewYear: '春節おめでとう',
  zodiacs: { Horse: '午', Sheep: '未', Monkey: '申', Rooster: '酉', Dog: '戌', Pig: '亥', Rat: '子', Ox: '丑', Tiger: '寅', Rabbit: '卯', Dragon: '辰', Snake: '巳' },
};

const KO: Translations = {
  ...EN,
  pageTitle: 'Noël · 크리스마스 카드',
  heroAlt: '메리 크리스마스',
  defaultWish: '평안하고 기쁨 가득한 크리스마스 되세요',
  scanToCreate: 'QR로 만들기',
  playFullScreen: '전체화면 재생',
  exitFullScreen: '전체화면 종료',
  handGestures: '손 제스처',
  playMusic: '음악 재생',
  pauseMusic: '음악 일시정지',
  hideSnow: '눈 숨기기',
  showSnow: '눈 내리기',
  fireworks: '불꽃놀이',
  noFireworks: '불꽃놀이 끄기',
  hideText: '문구 숨기기',
  showText: '문구 보기',
  festivals: '축제',
  fullScreen: '전체화면',
  creator: '제작자',
  languageLabel: '언어',
  browserLanguage: '브라우저 언어',
  sceneTab: '배경',
  treeTab: '트리',
  hint: '드래그로 회전 · 선물 열기 · 사탕 터뜨리기',
  sceneSnowfall: '눈 내리는 밤',
  sceneFireside: '벽난로',
  sceneAurora: '오로라',
  sceneNightTrain: '야간 열차',
  sceneLighthouse: '등대',
  sceneCandyland: '캔디랜드',
  sceneCarousel: '회전목마',
  sceneSnowCastle: '눈의 성',
  treeClassic: '클래식',
  treeFrost: '프로스트',
  treeVelvet: '벨벳',
  treeMoonlight: '달빛',
  treeGingerbread: '진저브레드',
  treePolaris: '북극성',
  treeNebula: '로즈 스타',
  closeGift: '닫기',
  editOnDevice: '이 기기에서 편집',
  copyLink: '링크 복사',
  linkCopied: '복사됨',
  previewCard: '미리보기',
  sendCard: '카드 보내기',
  springDays: '일',
  springHours: '시간',
  springMinutes: '분',
  springSeconds: '초',
  springPreview: '미리보기',
  springHappyNewYear: '새해 복 많이 받으세요',
  zodiacs: { Horse: '말', Sheep: '양', Monkey: '원숭이', Rooster: '닭', Dog: '개', Pig: '돼지', Rat: '쥐', Ox: '소', Tiger: '호랑이', Rabbit: '토끼', Dragon: '용', Snake: '뱀' },
};

const ES: Translations = {
  ...EN,
  pageTitle: 'Noël · Tarjeta de Navidad',
  heroAlt: 'Feliz Navidad',
  defaultWish: 'Te deseo paz y mucha alegría',
  scanToCreate: 'Crear con QR',
  playFullScreen: 'Pantalla completa',
  handGestures: 'Gestos',
  playMusic: 'Reproducir',
  pauseMusic: 'Pausar música',
  hideSnow: 'Ocultar nieve',
  showSnow: 'Mostrar nieve',
  fireworks: 'Fuegos',
  noFireworks: 'Sin fuegos',
  hideText: 'Ocultar texto',
  showText: 'Mostrar texto',
  festivals: 'Festivales',
  fullScreen: 'Pantalla completa',
  creator: 'Creador',
  languageLabel: 'Idioma',
  browserLanguage: 'Idioma del navegador',
  sceneTab: 'Escena',
  treeTab: 'Árbol',
  hint: 'Desliza para girar · Abre regalos · Revienta dulces',
  sceneSnowfall: 'Nevada',
  sceneFireside: 'Chimenea',
  sceneAurora: 'Aurora',
  sceneNightTrain: 'Tren nocturno',
  sceneLighthouse: 'Faro',
  sceneCandyland: 'Dulcevilla',
  sceneCarousel: 'Carrusel',
  sceneSnowCastle: 'Castillo',
  closeGift: 'Cerrar regalo',
  editOnDevice: 'Editar aquí',
  copyLink: 'Copiar enlace',
  linkCopied: 'Enlace copiado',
  previewCard: 'Vista previa',
  sendCard: 'Enviar tarjeta',
  springDays: 'Días',
  springHours: 'Horas',
  springMinutes: 'Min',
  springSeconds: 'Seg',
  springPreview: 'Vista previa',
  springHappyNewYear: 'Feliz Año Nuevo Lunar',
};

const FR: Translations = {
  ...EN,
  pageTitle: 'Noël · Carte de Noël',
  heroAlt: 'Joyeux Noël',
  defaultWish: 'Que la paix et la joie vous accompagnent',
  scanToCreate: 'Créer via QR',
  playFullScreen: 'Plein écran',
  handGestures: 'Gestes',
  playMusic: 'Musique',
  pauseMusic: 'Pause musique',
  hideSnow: 'Masquer neige',
  showSnow: 'Afficher neige',
  fireworks: 'Feux d’artifice',
  noFireworks: 'Sans feux',
  hideText: 'Masquer texte',
  showText: 'Afficher texte',
  festivals: 'Fêtes',
  fullScreen: 'Plein écran',
  creator: 'Créateur',
  languageLabel: 'Langue',
  browserLanguage: 'Langue du navigateur',
  sceneTab: 'Scène',
  treeTab: 'Sapin',
  hint: 'Glissez pour tourner · Ouvrez les cadeaux · Éclatez les bonbons',
  sceneSnowfall: 'Chute de neige',
  sceneFireside: 'Cheminée',
  sceneAurora: 'Aurore',
  sceneNightTrain: 'Train de nuit',
  sceneLighthouse: 'Phare',
  sceneCandyland: 'Pays sucré',
  sceneCarousel: 'Carrousel',
  sceneSnowCastle: 'Château',
  closeGift: 'Fermer',
  editOnDevice: 'Éditer ici',
  copyLink: 'Copier le lien',
  linkCopied: 'Lien copié',
  previewCard: 'Aperçu',
  sendCard: 'Envoyer',
  springDays: 'Jours',
  springHours: 'Heures',
  springMinutes: 'Min',
  springSeconds: 'Sec',
  springPreview: 'Aperçu',
  springHappyNewYear: 'Bonne Année Lunaire',
};

const PT: Translations = {
  ...EN,
  pageTitle: 'Noël · Cartão de Natal',
  heroAlt: 'Feliz Natal',
  defaultWish: 'Desejo paz, luz e muita alegria',
  scanToCreate: 'Criar com QR',
  playFullScreen: 'Tela cheia',
  handGestures: 'Gestos',
  playMusic: 'Tocar música',
  pauseMusic: 'Pausar música',
  hideSnow: 'Ocultar neve',
  showSnow: 'Mostrar neve',
  fireworks: 'Fogos',
  noFireworks: 'Sem fogos',
  hideText: 'Ocultar texto',
  showText: 'Mostrar texto',
  festivals: 'Festivais',
  fullScreen: 'Tela cheia',
  creator: 'Criador',
  languageLabel: 'Idioma',
  browserLanguage: 'Idioma do navegador',
  sceneTab: 'Cena',
  treeTab: 'Árvore',
  hint: 'Deslize para girar · Abra presentes · Estoure doces',
  sceneSnowfall: 'Neve',
  sceneFireside: 'Lareira',
  sceneAurora: 'Aurora',
  sceneNightTrain: 'Trem noturno',
  sceneLighthouse: 'Farol',
  sceneCandyland: 'Doce Natal',
  sceneCarousel: 'Carrossel',
  sceneSnowCastle: 'Castelo',
  closeGift: 'Fechar',
  editOnDevice: 'Editar aqui',
  copyLink: 'Copiar link',
  linkCopied: 'Link copiado',
  previewCard: 'Visualizar',
  sendCard: 'Enviar cartão',
  springDays: 'Dias',
  springHours: 'Horas',
  springMinutes: 'Min',
  springSeconds: 'Seg',
  springPreview: 'Prévia',
  springHappyNewYear: 'Feliz Ano Novo Lunar',
};

export const I18N: Record<Locale, Translations> = {
  en: EN,
  zh: ZH,
  ja: JA,
  ko: KO,
  es: ES,
  fr: FR,
  pt: PT,
};

export const LOCALE_OPTIONS: Array<{ value: LocaleChoice; label: string }> = [
  { value: 'auto', label: 'Browser language' },
  { value: 'en', label: 'English' },
  { value: 'zh', label: '简体中文' },
  { value: 'ja', label: '日本語' },
  { value: 'ko', label: '한국어' },
  { value: 'es', label: 'Español' },
  { value: 'fr', label: 'Français' },
  { value: 'pt', label: 'Português' },
];

export function resolveLocale(choice: LocaleChoice): Locale {
  if (choice !== 'auto') return choice;
  const nav = (navigator.language || 'en').toLowerCase();
  if (nav.startsWith('zh')) return 'zh';
  if (nav.startsWith('ja')) return 'ja';
  if (nav.startsWith('ko')) return 'ko';
  if (nav.startsWith('es')) return 'es';
  if (nav.startsWith('fr')) return 'fr';
  if (nav.startsWith('pt')) return 'pt';
  return 'en';
}

export function t(locale: Locale): Translations {
  return I18N[locale] ?? EN;
}
