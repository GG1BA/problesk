import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Header } from './components/Header';
import { Pager } from './components/Pager';
import { CartDrawer, type CartLine } from './components/CartDrawer';
import { Hero } from './sections/Hero';
import { Products } from './sections/Products';
import { Partnership } from './sections/Partnership';
import { Contacts, type Topic } from './sections/Contacts';
import { useSlider } from './hooks/useSlider';
import type { Product } from './data/products';
import { dictionaries, I18nContext, readStoredLang, storeLang, type Lang } from './i18n';
import { applyTheme, readStoredTheme, storeTheme, type Theme } from './theme';

const SLIDE_KEYS = ['home', 'products', 'partners', 'contacts'];

export default function App() {
  const [lang, setLangState] = useState<Lang>(readStoredLang);
  const [theme, setTheme] = useState<Theme>(readStoredTheme);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [topic, setTopic] = useState<Topic>('order');
  const [toast, setToast] = useState<{ id: number; product: Product } | null>(null);
  const { index, goTo } = useSlider(SLIDE_KEYS.length, { enabled: !cartOpen });

  const t = dictionaries[lang];
  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    storeLang(next);
  }, []);
  const i18n = useMemo(() => ({ lang, t, setLang }), [lang, t, setLang]);

  useEffect(() => applyTheme(theme), [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === 'light' ? 'dark' : 'light';
      applyTheme(next, true);
      storeTheme(next);
      return next;
    });
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [lang, t]);

  const addToCart = useCallback((product: Product) => {
    setCart((lines) => {
      const found = lines.find((l) => l.product.id === product.id);
      return found
        ? lines.map((l) => (l === found ? { ...l, qty: l.qty + 1 } : l))
        : [...lines, { product, qty: 1 }];
    });
    setToast({ id: Date.now(), product });
  }, []);

  const changeQty = useCallback((id: string, delta: number) => {
    setCart((lines) =>
      lines.map((l) => (l.product.id === id ? { ...l, qty: l.qty + delta } : l)).filter((l) => l.qty > 0),
    );
  }, []);

  const closeCart = useCallback(() => setCartOpen(false), []);
  const count = cart.reduce((n, l) => n + l.qty, 0);

  const slides: ReactNode[] = [
    <Hero
      key="hero"
      onOrder={() => goTo(1)}
      onPartners={() => {
        setTopic('partnership');
        goTo(2);
      }}
    />,
    <Products key="products" onAdd={addToCart} />,
    <Partnership
      key="partners"
      onApply={() => {
        setTopic('partnership');
        goTo(3);
      }}
    />,
    <Contacts key="contacts" topic={topic} onTopicChange={setTopic} />,
  ];

  return (
    <I18nContext.Provider value={i18n}>
      <Header active={index} cartCount={count} theme={theme} onToggleTheme={toggleTheme} onNavigate={goTo} onCart={() => setCartOpen(true)} />

      <main className="viewport">
        <div className="track" style={{ transform: `translate3d(0, ${(-index * 100) / SLIDE_KEYS.length}%, 0)` }}>
          {slides.map((content, i) => (
            <section
              key={SLIDE_KEYS[i]}
              className={`slide${i === index ? ' is-active' : ''}${i < index ? ' is-above' : ''}`}
              aria-label={t.slides[i]}
              inert={i !== index}
            >
              <div className="slide__inner" data-scroll>
                {content}
              </div>
            </section>
          ))}
        </div>
      </main>

      <Pager active={index} onNavigate={goTo} />

      {toast && (
        <div
          className="toast"
          key={toast.id}
          role="status"
          onAnimationEnd={(e) => e.target === e.currentTarget && setToast(null)}
        >
          <span className="toast__dot" />
          {t.cart.added(toast.product.text[lang].name)}
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        lines={cart}
        onClose={closeCart}
        onChangeQty={changeQty}
        onOrder={() => setCart([])}
      />
    </I18nContext.Provider>
  );
}
