
import { SelectionOption } from './types';

export const TRANSLATIONS = {
  en: {
    title: 'VOGUE AI STUDIO',
    generate: 'Generate Collection',
    generating: 'Generating',
    sourceRefs: 'Source References',
    minRequired: 'Min 2 Required',
    modelPhoto: 'Model Reference',
    clothingRow: 'Clothing Items',
    accessoryRow: 'Accessories',
    age: 'Model Age',
    build: 'Build',
    height: 'Height',
    creativeDir: 'Creative Direction',
    promptPlaceholder: 'Describe specific details...',
    studioSettings: 'Studio Settings',
    location: 'Location',
    lighting: 'Lighting',
    mood: 'Mood',
    activity: 'Activity',
    catalogPreview: 'Catalog Preview',
    batchAssets: 'Batch Collection: 7 Assets',
    readyMsg: 'Ready for generation',
    readyDesc: 'Upload references to start the shoot.',
    download: 'Download Asset',
    history: 'Shoot History',
    noHistory: 'No sessions yet',
    newSession: 'New Session',
    dropFiles: 'Drop files here',
    clickUpload: 'Click or drag',
    clothLabel: (n: number) => `Cloth ${n}`,
    accLabel: (n: number) => `Acc ${n}`
  },
  ru: {
    title: 'VOGUE AI СТУДИЯ',
    generate: 'Создать коллекцию',
    generating: 'Генерация',
    sourceRefs: 'Исходные референсы',
    minRequired: 'Мин. 2 фото',
    modelPhoto: 'Фото модели',
    clothingRow: 'Модели одежды',
    accessoryRow: 'Аксессуары',
    age: 'Возраст модели',
    build: 'Полнота',
    height: 'Рост',
    creativeDir: 'Креативное направление',
    promptPlaceholder: 'Опишите детали материала, макияжа или декораций...',
    studioSettings: 'Настройки студии',
    location: 'Локация',
    lighting: 'Освещение',
    mood: 'Эмоция',
    activity: 'Действие',
    catalogPreview: 'Превью каталога',
    batchAssets: 'Коллекция: 7 кадров',
    readyMsg: 'Готов к съемке',
    readyDesc: 'Загрузите референсы, чтобы начать генерацию коллекции.',
    download: 'Скачать фото',
    history: 'История съемок',
    noHistory: 'История пуста',
    newSession: 'Новая съемка',
    dropFiles: 'Перетащите файлы сюда',
    clickUpload: 'Нажмите или перетяните',
    clothLabel: (n: number) => `Одежда ${n}`,
    accLabel: (n: number) => `Аксессуар ${n}`
  }
};

export const AGE_OPTIONS = ['16-19', '20-27', '30+', '40+', '50+', '60+'];

export const BUILD_OPTIONS = [
  { id: 'thin', en: 'Thin', ru: 'Худенькая' },
  { id: 'slender', en: 'Slender', ru: 'Стройная' },
  { id: 'full', en: 'Full', ru: 'Полная' }
];

export const HEIGHT_OPTIONS = [
  { id: 'short', en: 'Short', ru: 'Низкая' },
  { id: 'medium', en: 'Medium', ru: 'Средний' },
  { id: 'tall', en: 'Tall', ru: 'Высокая' }
];

export const BACKGROUNDS: SelectionOption[] = [
  { id: 'studio-white', label: 'Minimalist Studio', description: 'Clean white space' },
  { id: 'parisian-street', label: 'Parisian Street', description: 'Urban chic' },
  { id: 'industrial-loft', label: 'Industrial Loft', description: 'Raw textures' },
  { id: 'luxury-boutique', label: 'Luxury Boutique', description: 'Elegant mirrors' },
  { id: 'tropical-garden', label: 'Tropical Garden', description: 'Lush greenery' },
  { id: 'neon-city', label: 'Neon Cyberpunk', description: 'Futuristic vibes' }
];

export const LIGHTING_OPTIONS: SelectionOption[] = [
  { id: 'soft-box', label: 'Soft Box', description: 'Flattering studio' },
  { id: 'golden-hour', label: 'Golden Hour', description: 'Warm sunlight' },
  { id: 'dramatic-rim', label: 'Dramatic Rim', description: 'High contrast' },
  { id: 'neon-wash', label: 'Neon Wash', description: 'Vibrant colors' },
  { id: 'high-key', label: 'High Key', description: 'Bright & clean' }
];

export const EMOTIONS: SelectionOption[] = [
  { id: 'chic-neutral', label: 'Chic Neutral', description: 'Standard vogue' },
  { id: 'joyful-smile', label: 'Joyful Smile', description: 'Warm approach' },
  { id: 'confident-fierce', label: 'Confident', description: 'Runway look' },
  { id: 'thoughtful-dreamy', label: 'Dreamy', description: 'Introspective' }
];

export const ACTIONS: SelectionOption[] = [
  { id: 'walking', label: 'Walking', description: 'Movement' },
  { id: 'standing-still', label: 'Standing', description: 'Static pose' },
  { id: 'adjusting-outfit', label: 'Adjusting', description: 'Interactive' },
  { id: 'looking-away', label: 'Looking Away', description: 'Candid' }
];

export const CATALOG_POSES = [
  'Full body front view, hands at sides',
  'Three-quarter profile, looking over shoulder',
  'Dynamic walking pose towards camera',
  'Close-up detail shot of the upper torso and shoulders',
  'Relaxed seated pose on a minimalist stool',
  'Full body BACK VIEW, showcasing the rear design and fit of the clothing',
  'MACRO DETAIL: Extreme close-up of the fabric texture, stitching, and material quality'
];
