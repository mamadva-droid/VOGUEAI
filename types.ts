
export type Language = 'en' | 'ru';

export interface FashionSettings {
  background: string;
  lighting: string;
  emotion: string;
  action: string;
  userPrompt: string;
  modelAge: string;
  modelBuild: string;
  modelHeight: string;
}

export interface GeneratedImage {
  id: string;
  url: string;
  pose: string;
}

export interface Session {
  id: string;
  timestamp: number;
  images: GeneratedImage[];
  settings: FashionSettings;
}

export interface SelectionOption {
  id: string;
  label: string;
  description?: string;
}
