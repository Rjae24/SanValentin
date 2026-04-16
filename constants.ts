import { LotteryCard } from './types';

export const LOTTERY_CARDS: LotteryCard[] = [
  {
    id: 1,
    title: "La Arepa",
    icon: "🫓",
    memory: "Como aquella vez que comimos arepas juntos y te manchaste la nariz. ¡Eres hermosa!",
    theme: 'food'
  },
  {
    id: 2,
    title: "El Gato Negro",
    icon: "🐈‍⬛",
    memory: "Nuestro espíritu animal. Misteriosos, elegantes y siempre juntos.",
    theme: 'love'
  },
  {
    id: 3,
    title: "El Mago",
    icon: "⚡",
    memory: "Nuestra magia es más fuerte que cualquier hechizo de Hogwarts.",
    theme: 'harry'
  },
  {
    id: 4,
    title: "Elena Gilbert",
    icon: "🧛‍♀️",
    memory: "Un amor eterno, como en The Vampire Diaries, pero sin el drama (espero).",
    theme: 'vampire'
  },
  {
    id: 5,
    title: "La Doctora",
    icon: "🩺",
    memory: "Tú curas todos mis males con solo una sonrisa. Mi Grey particular.",
    theme: 'greys'
  },
  {
    id: 6,
    title: "El Journal",
    icon: "📔",
    memory: "4 años llenando páginas de nuestra historia. Y faltan muchas más.",
    theme: 'love'
  },
  {
    id: 7,
    title: "El Bowling",
    icon: "🎳",
    memory: "Nuestras competencias donde siempre terminamos riendo. ¡Eres mi strike favorito!",
    theme: 'love'
  },
  {
    id: 8,
    title: "Bruno Mars",
    icon: "🎤",
    memory: "Nuestra banda sonora. Eres asombrosa, tal como eres. Just the way you are.",
    theme: 'love'
  },
  {
    id: 9,
    title: "Posaposa",
    icon: "🦋",
    memory: "Tu apodo favorito. Mi pequeña mariposa que llena todo de color.",
    theme: 'love'
  }
];

export const MATCH_ITEMS = [
  { id: 'cat', icon: '🐈‍⬛', color: 'bg-slate-800' },
  { id: 'heart', icon: '❤️', color: 'bg-red-400' },
  { id: 'wand', icon: '⚡', color: 'bg-yellow-400' },
  { id: 'steth', icon: '🩺', color: 'bg-blue-300' },
  { id: 'arepa', icon: '🫓', color: 'bg-orange-200' },
  { id: 'butterfly', icon: '🦋', color: 'bg-pink-300' },
];