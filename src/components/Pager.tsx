import { useI18n } from '../i18n';

interface Props {
  active: number;
  onNavigate: (index: number) => void;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Side dots + slide counter */
export function Pager({ active, onNavigate }: Props) {
  const { t } = useI18n();
  const slides = t.slides;
  return (
    <>
      <nav className="pager" aria-label={t.header.slides}>
        {slides.map((title, i) => (
          <button
            key={i}
            className={`pager__dot${i === active ? ' is-active' : ''}`}
            onClick={() => onNavigate(i)}
            aria-label={title}
          >
            <span className="pager__title">{title}</span>
          </button>
        ))}
      </nav>
      <div className="counter" aria-hidden="true">
        <span className="counter__current" key={active}>
          {pad(active + 1)}
        </span>
        <span className="counter__bar">
          <span style={{ transform: `scaleY(${(active + 1) / slides.length})` }} />
        </span>
        <span className="counter__total">{pad(slides.length)}</span>
      </div>
    </>
  );
}
