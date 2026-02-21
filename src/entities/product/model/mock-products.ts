import type { Product } from './types';

export const mockProducts: Product[] = [
  {
    id: 'runner-lite',
    title: 'Кроссовки Runner Lite',
    description: 'Легкие кроссовки для ежедневных прогулок и тренировок.',
    price: 6490,
    category: 'Обувь',
    imageUrl: 'https://placehold.co/600x400/e9f5ff/1a3c5a?text=Runner+Lite',
  },
  {
    id: 'street-hoodie',
    title: 'Худи Street Mode',
    description: 'Худи из плотного хлопка с мягким внутренним слоем.',
    price: 4990,
    category: 'Одежда',
    imageUrl: 'https://placehold.co/600x400/fff4e6/4e2f12?text=Street+Mode',
  },
  {
    id: 'urban-bag',
    title: 'Рюкзак Urban Bag',
    description: 'Городской рюкзак с отделением под ноутбук 16".',
    price: 5790,
    category: 'Аксессуары',
    imageUrl: 'https://placehold.co/600x400/f3f0ff/2d1b69?text=Urban+Bag',
  },
  {
    id: 'sound-go',
    title: 'Наушники Sound Go',
    description: 'Беспроводные наушники с активным шумоподавлением.',
    price: 8990,
    category: 'Электроника',
    imageUrl: 'https://placehold.co/600x400/e9fff3/0f3d2e?text=Sound+Go',
  },
  {
    id: 'smart-watch-v',
    title: 'Смарт-часы V5',
    description: 'Мониторинг активности, пульса и сна с автономностью до 7 дней.',
    price: 10990,
    category: 'Электроника',
    imageUrl: 'https://placehold.co/600x400/fff0f3/5a1a2e?text=Watch+V5',
  },
  {
    id: 'desk-lamp-air',
    title: 'Лампа Desk Air',
    description: 'Настольная LED-лампа с 3 режимами температуры света.',
    price: 3290,
    category: 'Дом',
    imageUrl: 'https://placehold.co/600x400/f2fff2/1f3f1f?text=Desk+Air',
  },
];
