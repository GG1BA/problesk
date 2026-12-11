import { createContext, useContext } from 'react';

export type Lang = 'en' | 'ru';
export const LANGS: Lang[] = ['en', 'ru'];
export const LOCALES: Record<Lang, string> = { en: 'en-US', ru: 'ru-RU' };
export const LANG_STORAGE_KEY = 'problesk-lang';
/** Language shown on the first visit, before the visitor picks one with the EN / RU button */
export const DEFAULT_LANG: Lang = 'ru';

const en = {
  meta: {
    title: 'ProBlesk — household chemicals',
    description: 'ProBlesk — household chemicals for kitchen, laundry, bathroom and every surface.',
  },
  slides: ['Home', 'Products', 'Partners', 'Contacts'],
  header: {
    toTop: 'ProBlesk — to the top',
    sections: 'Sections',
    slides: 'Slides',
    switchLang: 'Switch language to Russian',
    themeDark: 'Switch to dark theme',
    themeLight: 'Switch to light theme',
  },
  cart: {
    label: 'Cart',
    aria: (n: number) => `Cart, ${n} items`,
    close: 'Close cart',
    thanksTitle: 'Thank you!',
    thanksText: 'Your order is received. Our manager will call you within 15 minutes to confirm delivery.',
    continue: 'Continue',
    emptyTitle: 'Empty for now.',
    emptyText: 'Pick something from the catalogue — it will show up here.',
    total: 'Total',
    order: 'Order',
    fewer: (name: string) => `Fewer: ${name}`,
    more: (name: string) => `More: ${name}`,
    added: (name: string) => `${name} — added to cart`,
  },
  hero: {
    eyebrow: 'Household chemicals · since 2011',
    title: 'Clean',
    title2: 'that',
    accent: 'shines.',
    lead: 'Concentrated formulas for the kitchen, laundry, bathroom and every surface in between. Made to work — designed to stay out of the way.',
    order: 'Order',
    partners: 'For partners',
    stats: [
      ['120+', 'products'],
      ['48h', 'delivery'],
      ['0%', 'phosphates'],
    ] as [string, string][],
    scroll: 'Scroll',
    ring: 'PROBLESK • HOUSEHOLD CHEMICALS • PROBLESK • HOUSEHOLD CHEMICALS •',
  },
  products: {
    categoriesLabel: 'Product categories',
    categories: { kitchen: 'Kitchen', laundry: 'Laundry', bathroom: 'Bathroom', surfaces: 'Surfaces' },
    tags: { bestseller: 'Bestseller', new: 'New' },
    units: { ml: 'ml', l: 'L', pcs: 'pcs', kg: 'kg' },
    add: 'Add to cart',
    added: 'Added ✓',
    packaging: (label: string) => `${label} packaging`,
  },
  partners: {
    eyebrow: 'For business',
    title: 'Partnership',
    accent: 'solutions',
    offers: [
      {
        title: 'Wholesale',
        text: 'Factory prices from 50 units, flexible payment terms and a personal manager.',
        note: 'up to −35%',
      },
      {
        title: 'Retail chains',
        text: 'Planograms, POS materials and promo support for every store in the network.',
        note: 'from 10 stores',
      },
      {
        title: 'HoReCa & cleaning',
        text: 'Professional 5 L and 10 L canisters, dosing systems and staff training.',
        note: 'pro formulas',
      },
      {
        title: 'Private label',
        text: 'Your brand on our formulas: recipe tuning, packaging design and certification.',
        note: 'from 3 000 pcs',
      },
    ],
    ctaStrong: '300+ partners',
    ctaText: 'across the country already work with us. Get the wholesale price list in one day.',
    cta: 'Become a partner',
  },
  contacts: {
    eyebrow: 'Contacts',
    title: 'Let’s make it',
    accent: 'shine.',
    phone: 'Phone',
    email: 'Email',
    address: 'Office & warehouse',
    addressValue: '12 Industrial Ave, Building 3',
    hours: 'Hours',
    hoursValue: 'Mon–Fri, 9:00–19:00',
    topicLabel: 'Topic',
    topics: { order: 'Order', partnership: 'Partnership', other: 'Other' },
    name: 'Name',
    contact: 'Phone or email',
    message: 'Message',
    send: 'Send',
    sentTitle: 'Message sent.',
    sentText: 'We’ll get back to you within one working day.',
    again: 'New message',
    footer: 'Household chemicals',
  },
};

export type Dict = typeof en;

const ru: Dict = {
  meta: {
    title: 'ProBlesk — бытовая химия',
    description: 'ProBlesk — бытовая химия для кухни, стирки, ванной и любых поверхностей.',
  },
  slides: ['Главная', 'Продукция', 'Партнёрам', 'Контакты'],
  header: {
    toTop: 'ProBlesk — в начало',
    sections: 'Разделы',
    slides: 'Слайды',
    switchLang: 'Переключить язык на английский',
    themeDark: 'Включить тёмную тему',
    themeLight: 'Включить светлую тему',
  },
  cart: {
    label: 'Корзина',
    aria: (n: number) => `Корзина, товаров: ${n}`,
    close: 'Закрыть корзину',
    thanksTitle: 'Спасибо!',
    thanksText: 'Заказ принят. Менеджер перезвонит в течение 15 минут, чтобы подтвердить доставку.',
    continue: 'Продолжить',
    emptyTitle: 'Пока пусто.',
    emptyText: 'Выберите что-нибудь в каталоге — товар появится здесь.',
    total: 'Итого',
    order: 'Заказать',
    fewer: (name: string) => `Меньше: ${name}`,
    more: (name: string) => `Больше: ${name}`,
    added: (name: string) => `${name} — в корзине`,
  },
  hero: {
    eyebrow: 'Бытовая химия · с 2011 года',
    title: 'Чистота,',
    title2: 'что',
    accent: 'сияет.',
    lead: 'Концентрированные средства для кухни, стирки, ванной и всех поверхностей между ними. Работают на результат — и не бросаются в глаза.',
    order: 'Заказать',
    partners: 'Партнёрам',
    stats: [
      ['120+', 'товаров'],
      ['48 ч', 'доставка'],
      ['0%', 'фосфатов'],
    ],
    scroll: 'Листайте',
    ring: 'PROBLESK • БЫТОВАЯ ХИМИЯ • PROBLESK • БЫТОВАЯ ХИМИЯ •',
  },
  products: {
    categoriesLabel: 'Категории товаров',
    categories: { kitchen: 'Кухня', laundry: 'Стирка', bathroom: 'Ванная', surfaces: 'Уборка' },
    tags: { bestseller: 'Хит', new: 'Новинка' },
    units: { ml: 'мл', l: 'л', pcs: 'шт', kg: 'кг' },
    add: 'В корзину',
    added: 'Добавлено ✓',
    packaging: (label: string) => `Упаковка: ${label}`,
  },
  partners: {
    eyebrow: 'Для бизнеса',
    title: 'Решения',
    accent: 'для партнёров',
    offers: [
      {
        title: 'Опт',
        text: 'Заводские цены от 50 единиц, гибкие условия оплаты и персональный менеджер.',
        note: 'до −35%',
      },
      {
        title: 'Торговые сети',
        text: 'Планограммы, POS-материалы и промо-поддержка для каждого магазина сети.',
        note: 'от 10 магазинов',
      },
      {
        title: 'HoReCa и клининг',
        text: 'Профессиональные канистры 5 и 10 л, дозирующие системы и обучение персонала.',
        note: 'проф. формулы',
      },
      {
        title: 'Собственная марка',
        text: 'Ваш бренд на наших формулах: доработка рецептуры, дизайн упаковки и сертификация.',
        note: 'от 3 000 шт',
      },
    ],
    ctaStrong: 'Более 300 партнёров',
    ctaText: 'по всей стране уже работают с нами. Оптовый прайс-лист — за один день.',
    cta: 'Стать партнёром',
  },
  contacts: {
    eyebrow: 'Контакты',
    title: 'Наведём',
    accent: 'блеск.',
    phone: 'Телефон',
    email: 'Почта',
    address: 'Офис и склад',
    addressValue: 'Промышленный пр-т, 12, стр. 3',
    hours: 'Часы работы',
    hoursValue: 'Пн–Пт, 9:00–19:00',
    topicLabel: 'Тема',
    topics: { order: 'Заказ', partnership: 'Партнёрство', other: 'Другое' },
    name: 'Имя',
    contact: 'Телефон или почта',
    message: 'Сообщение',
    send: 'Отправить',
    sentTitle: 'Сообщение отправлено.',
    sentText: 'Мы ответим в течение одного рабочего дня.',
    again: 'Новое сообщение',
    footer: 'Бытовая химия',
  },
};

export const dictionaries: Record<Lang, Dict> = { en, ru };

export interface I18n {
  lang: Lang;
  t: Dict;
  setLang: (lang: Lang) => void;
}

export const I18nContext = createContext<I18n>({ lang: DEFAULT_LANG, t: dictionaries[DEFAULT_LANG], setLang: () => {} });

export const useI18n = () => useContext(I18nContext);

export function readStoredLang(): Lang {
  try {
    const v = localStorage.getItem(LANG_STORAGE_KEY);
    if (v === 'en' || v === 'ru') return v;
  } catch {
    /* storage unavailable */
  }
  return DEFAULT_LANG;
}

export function storeLang(lang: Lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    /* storage unavailable */
  }
}
