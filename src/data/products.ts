import { LOCALES, type Dict, type Lang } from '../i18n';

export type CategoryId = 'kitchen' | 'laundry' | 'bathroom' | 'surfaces';
export type Shape = 'spray' | 'bottle' | 'jug' | 'pump' | 'box';
export type Unit = 'ml' | 'l' | 'pcs' | 'kg';
export type TagId = 'bestseller' | 'new';

export interface ProductText {
  name: string;
  /** Short word printed on the packaging drawing */
  label: string;
  description: string;
}

export interface Product {
  id: string;
  category: CategoryId;
  shape: Shape;
  price: number;
  volume: [number, Unit];
  tag?: TagId;
  text: Record<Lang, ProductText>;
}

export const CURRENCY = 'USD';

export const formatPrice = (value: number, lang: Lang) =>
  new Intl.NumberFormat(LOCALES[lang], { style: 'currency', currency: CURRENCY }).format(value);

export const formatVolume = ([amount, unit]: [number, Unit], lang: Lang, t: Dict) =>
  `${amount.toLocaleString(LOCALES[lang])} ${t.products.units[unit]}`;

export const categories: CategoryId[] = ['kitchen', 'laundry', 'bathroom', 'surfaces'];

export const products: Product[] = [
  // Kitchen
  {
    id: 'degreaser-pro',
    category: 'kitchen',
    shape: 'spray',
    price: 6.9,
    volume: [500, 'ml'],
    tag: 'bestseller',
    text: {
      en: {
        name: 'Degreaser Pro',
        label: 'DEGREASE',
        description: 'Cuts through burnt-on fat on stoves, hoods and tiles in under a minute. No scrubbing, no streaks.',
      },
      ru: {
        name: 'Антижир Про',
        label: 'АНТИЖИР',
        description: 'Растворяет пригоревший жир на плитах, вытяжках и кафеле меньше чем за минуту. Без трения и разводов.',
      },
    },
  },
  {
    id: 'dish-gel-citrus',
    category: 'kitchen',
    shape: 'bottle',
    price: 4.5,
    volume: [1, 'l'],
    text: {
      en: {
        name: 'Dish Gel Citrus',
        label: 'DISH',
        description: 'Concentrated dishwashing gel with a fresh citrus note. One drop per sink, gentle on hands.',
      },
      ru: {
        name: 'Гель для посуды Цитрус',
        label: 'ПОСУДА',
        description: 'Концентрированный гель для мытья посуды со свежей цитрусовой ноткой. Капля на раковину, бережно к рукам.',
      },
    },
  },
  {
    id: 'oven-foam',
    category: 'kitchen',
    shape: 'spray',
    price: 7.4,
    volume: [450, 'ml'],
    text: {
      en: {
        name: 'Oven Cleaner Foam',
        label: 'OVEN',
        description: 'Thick active foam that clings to vertical surfaces and dissolves carbon deposits overnight.',
      },
      ru: {
        name: 'Пена для духовки',
        label: 'ДУХОВКА',
        description: 'Плотная активная пена держится на вертикальных поверхностях и растворяет нагар за ночь.',
      },
    },
  },
  {
    id: 'dishwasher-tabs',
    category: 'kitchen',
    shape: 'box',
    price: 12.9,
    volume: [60, 'pcs'],
    text: {
      en: {
        name: 'Dishwasher Tabs 60',
        label: 'TABS',
        description: 'All-in-one tablets with salt and rinse aid. Spotless glasses even on short programmes.',
      },
      ru: {
        name: 'Таблетки для ПММ, 60',
        label: 'ТАБЛЕТКИ',
        description: 'Таблетки «всё в одном» с солью и ополаскивателем. Чистые бокалы даже на коротких программах.',
      },
    },
  },
  // Laundry
  {
    id: 'laundry-gel-color',
    category: 'laundry',
    shape: 'jug',
    price: 14.9,
    volume: [3, 'l'],
    tag: 'new',
    text: {
      en: {
        name: 'Laundry Gel Color',
        label: 'COLOR',
        description: 'Keeps colours bright for 60+ washes. Works from 20 °C, rinses out completely.',
      },
      ru: {
        name: 'Гель для стирки Колор',
        label: 'КОЛОР',
        description: 'Сохраняет яркость цвета больше 60 стирок. Работает от 20 °C и полностью выполаскивается.',
      },
    },
  },
  {
    id: 'washing-powder-white',
    category: 'laundry',
    shape: 'box',
    price: 11.5,
    volume: [4.5, 'kg'],
    text: {
      en: {
        name: 'Washing Powder White',
        label: 'WHITE',
        description: 'Oxygen-boosted powder for whites, towels and bedding. 75 washes per box.',
      },
      ru: {
        name: 'Порошок для белого',
        label: 'БЕЛОЕ',
        description: 'Порошок с активным кислородом для белых вещей, полотенец и постельного белья. 75 стирок в коробке.',
      },
    },
  },
  {
    id: 'softener-cotton',
    category: 'laundry',
    shape: 'jug',
    price: 6.8,
    volume: [2, 'l'],
    text: {
      en: {
        name: 'Fabric Softener Cotton',
        label: 'SOFT',
        description: 'Light cotton scent, anti-static effect and easier ironing.',
      },
      ru: {
        name: 'Кондиционер Хлопок',
        label: 'МЯГКОСТЬ',
        description: 'Лёгкий аромат хлопка, антистатический эффект и простое глажение.',
      },
    },
  },
  {
    id: 'stain-remover-oxy',
    category: 'laundry',
    shape: 'bottle',
    price: 5.9,
    volume: [750, 'ml'],
    text: {
      en: {
        name: 'Stain Remover Oxy',
        label: 'OXY',
        description: 'Pre-treat wine, grass, coffee and grease. Chlorine-free and safe for colours.',
      },
      ru: {
        name: 'Пятновыводитель Окси',
        label: 'ОКСИ',
        description: 'Для пятен от вина, травы, кофе и жира. Без хлора, безопасен для цветного.',
      },
    },
  },
  // Bathroom
  {
    id: 'limescale-remover',
    category: 'bathroom',
    shape: 'spray',
    price: 5.4,
    volume: [750, 'ml'],
    tag: 'bestseller',
    text: {
      en: {
        name: 'Limescale Remover',
        label: 'LIME',
        description: 'Removes limescale and soap scum from taps, glass and tiles. Leaves a protective shine.',
      },
      ru: {
        name: 'Антиналёт',
        label: 'НАЛЁТ',
        description: 'Удаляет известковый и мыльный налёт со смесителей, стекла и плитки. Оставляет защитный блеск.',
      },
    },
  },
  {
    id: 'toilet-gel-ultra',
    category: 'bathroom',
    shape: 'bottle',
    price: 3.9,
    volume: [750, 'ml'],
    text: {
      en: {
        name: 'Toilet Gel Ultra',
        label: 'ULTRA',
        description: 'Thick gel with an angled neck that reaches under the rim. Disinfects 99.9% of germs.',
      },
      ru: {
        name: 'Гель для унитаза Ультра',
        label: 'УЛЬТРА',
        description: 'Густой гель с изогнутым носиком достаёт под ободок. Уничтожает 99,9% микробов.',
      },
    },
  },
  {
    id: 'hand-soap-mint',
    category: 'bathroom',
    shape: 'pump',
    price: 3.2,
    volume: [500, 'ml'],
    text: {
      en: {
        name: 'Hand Soap Mint',
        label: 'MINT',
        description: 'Creamy liquid soap with mint and glycerin. Cleans without drying the skin.',
      },
      ru: {
        name: 'Жидкое мыло Мята',
        label: 'МЯТА',
        description: 'Кремовое жидкое мыло с мятой и глицерином. Очищает, не пересушивая кожу.',
      },
    },
  },
  {
    id: 'mold-stop',
    category: 'bathroom',
    shape: 'spray',
    price: 6.2,
    volume: [500, 'ml'],
    text: {
      en: {
        name: 'Mold Stop',
        label: 'MOLD',
        description: 'Eliminates black mould on grout and silicone and prevents it from coming back.',
      },
      ru: {
        name: 'Антиплесень',
        label: 'ПЛЕСЕНЬ',
        description: 'Удаляет чёрную плесень со швов и силикона и не даёт ей вернуться.',
      },
    },
  },
  // Surfaces
  {
    id: 'glass-shine',
    category: 'surfaces',
    shape: 'spray',
    price: 3.7,
    volume: [500, 'ml'],
    text: {
      en: {
        name: 'Glass Shine',
        label: 'GLASS',
        description: 'Streak-free clean for windows, mirrors and screens. Dries in seconds.',
      },
      ru: {
        name: 'Блеск для стёкол',
        label: 'СТЕКЛО',
        description: 'Чистота без разводов для окон, зеркал и экранов. Высыхает за секунды.',
      },
    },
  },
  {
    id: 'floor-cleaner-pine',
    category: 'surfaces',
    shape: 'jug',
    price: 13.4,
    volume: [5, 'l'],
    text: {
      en: {
        name: 'Floor Cleaner Pine',
        label: 'FLOOR',
        description: 'No-rinse formula for tile, laminate and stone. 200 buckets per canister.',
      },
      ru: {
        name: 'Средство для пола Хвоя',
        label: 'ПОЛ',
        description: 'Не требует смывания: для плитки, ламината и камня. 200 вёдер из одной канистры.',
      },
    },
  },
  {
    id: 'multi-surface',
    category: 'surfaces',
    shape: 'spray',
    price: 4.8,
    volume: [750, 'ml'],
    text: {
      en: {
        name: 'Multi-Surface',
        label: 'MULTI',
        description: 'One spray for countertops, tables, appliances and plastic. Neutral pH.',
      },
      ru: {
        name: 'Универсальное средство',
        label: 'УНИВЕРСАЛ',
        description: 'Один спрей для столешниц, столов, техники и пластика. Нейтральный pH.',
      },
    },
  },
  {
    id: 'wood-polish',
    category: 'surfaces',
    shape: 'pump',
    price: 7.9,
    volume: [300, 'ml'],
    text: {
      en: {
        name: 'Wood Care Polish',
        label: 'WOOD',
        description: 'Natural wax polish that feeds wood, hides micro-scratches and repels dust.',
      },
      ru: {
        name: 'Полироль для дерева',
        label: 'ДЕРЕВО',
        description: 'Натуральная восковая полироль питает дерево, скрывает микроцарапины и отталкивает пыль.',
      },
    },
  },
];
