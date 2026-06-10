export interface Poem {
  title: string;
  author: string;
  dynasty: string;
  paragraphs: string[];
  notes?: string[];
}

export type ThemeName = 'default' | 'dark' | 'sepia' | 'blush' | 'stone';

export type InkwashBgName = 'none' | 'classic' | 'sunset' | 'bamboo' | 'misty';

export interface CardConfig {
  theme: ThemeName;
  showPinyin: boolean;
  fontFamily: 'sans' | 'serif';
  inkwashBg?: InkwashBgName;
  inkwashOpacity?: number; // 0 to 1 value
}
