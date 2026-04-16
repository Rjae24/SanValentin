export interface LotteryCard {
  id: number;
  title: string;
  icon: string; // Emoji or SVG path identifier
  memory: string;
  theme: 'harry' | 'greys' | 'vampire' | 'love' | 'food';
}

export interface Sticker {
  id: number;
  type: 'arepa' | 'wand' | 'stethoscope' | 'cat' | 'heart';
  x: number;
  y: number;
  rotation: number;
}