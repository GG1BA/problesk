import { ProductArt } from '../components/ProductArt';
import { Spark } from '../components/Logo';
import { useI18n } from '../i18n';
import { d } from '../utils';

interface Props {
  onOrder: () => void;
  onPartners: () => void;
}

export function Hero({ onOrder, onPartners }: Props) {
  const { t } = useI18n();
  const h = t.hero;

  return (
    <div className="hero">
      <div className="hero__text">
        <p className="eyebrow reveal" style={d(0)}>
          {h.eyebrow}
        </p>
        <h1 className="hero__title reveal" style={d(1)}>
          {h.title}
          <br />
          {h.title2} <span className="accent">{h.accent}</span>
        </h1>
        <p className="hero__lead reveal" style={d(2)}>
          {h.lead}
        </p>
        <div className="hero__actions reveal" style={d(3)}>
          <button className="btn btn--accent" onClick={onOrder}>
            {h.order}
          </button>
          <button className="btn btn--ghost" onClick={onPartners}>
            {h.partners}
          </button>
        </div>
        <dl className="stats reveal" style={d(4)}>
          {h.stats.map(([value, label]) => (
            <div key={label}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="hero__visual reveal" style={d(2)}>
        <div className="hero__orb">
          <svg className="hero__ring" viewBox="0 0 400 400" aria-hidden="true">
            <defs>
              <path id="ring-path" d="M200 200 m-170 0 a170 170 0 1 1 340 0 a170 170 0 1 1 -340 0" />
            </defs>
            <circle cx="200" cy="200" r="196" fill="none" stroke="currentColor" strokeOpacity="0.35" />
            <text fontFamily="Unbounded, sans-serif" fontSize="13" letterSpacing="5" fill="currentColor">
              <textPath href="#ring-path" textLength="1064" lengthAdjust="spacing">
                {h.ring}
              </textPath>
            </text>
          </svg>
          <ProductArt shape="spray" label="PRO" ariaLabel={t.products.packaging('ProBlesk')} className="hero__art" />
          <Spark className="hero__spark hero__spark--1" />
          <Spark className="hero__spark hero__spark--2" />
        </div>
      </div>

      <div className="scroll-hint" aria-hidden="true">
        <span>{h.scroll}</span>
        <i />
      </div>
    </div>
  );
}
