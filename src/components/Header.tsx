import { Logo } from './Logo';
import { LANGS, useI18n } from '../i18n';
import type { Theme } from '../theme';

interface Props {
  active: number;
  cartCount: number;
  onNavigate: (index: number) => void;
  onCart: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ active, cartCount, onNavigate, onCart, theme, onToggleTheme }: Props) {
  const { t, lang, setLang } = useI18n();

  return (
    <header className="header">
      <Logo onClick={() => onNavigate(0)} label={t.header.toTop} />
      <nav className="header__nav" aria-label={t.header.sections}>
        {t.slides.map((title, i) => (
          <button
            key={i}
            className={`header__link${i === active ? ' is-active' : ''}`}
            onClick={() => onNavigate(i)}
            aria-current={i === active ? 'true' : undefined}
          >
            {title}
          </button>
        ))}
      </nav>
      <div className="header__tools">
        <button
          className="theme-btn"
          onClick={onToggleTheme}
          aria-label={theme === 'light' ? t.header.themeDark : t.header.themeLight}
          title={theme === 'light' ? t.header.themeDark : t.header.themeLight}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" key={theme}>
            {theme === 'light' ? (
              <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            ) : (
              <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
              </g>
            )}
          </svg>
        </button>
        <button
          className="lang"
          onClick={() => setLang(lang === 'en' ? 'ru' : 'en')}
          aria-label={t.header.switchLang}
          title={t.header.switchLang}
        >
          {LANGS.map((l) => (
            <span key={l} className={l === lang ? 'is-active' : undefined}>
              {l.toUpperCase()}
            </span>
          ))}
        </button>
        <button className="cart-btn" onClick={onCart} aria-label={t.cart.aria(cartCount)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 4h2.5l2.2 11h10.6L20.5 7H7" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="9" cy="19" r="1.4" fill="currentColor" />
            <circle cx="17" cy="19" r="1.4" fill="currentColor" />
          </svg>
          <span className="cart-btn__label">{t.cart.label}</span>
          <span className={`cart-btn__count${cartCount > 0 ? ' is-full' : ''}`} key={cartCount}>
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  );
}
