import { useI18n } from '../i18n';
import { d } from '../utils';

interface Props {
  onApply: () => void;
}

export function Partnership({ onApply }: Props) {
  const { t } = useI18n();
  const p = t.partners;

  return (
    <div className="partners">
      <div className="section-head">
        <p className="eyebrow reveal" style={d(0)}>
          {p.eyebrow}
        </p>
        <h2 className="section-title reveal" style={d(1)}>
          {p.title} <span className="accent">{p.accent}</span>
        </h2>
      </div>

      <div className="offers">
        {p.offers.map((o, i) => (
          <article key={i} className="offer frame reveal" style={d(i + 2)}>
            <span className="offer__num">{String(i + 1).padStart(2, '0')}</span>
            <h3>{o.title}</h3>
            <p className="muted">{o.text}</p>
            <span className="offer__note">{o.note}</span>
          </article>
        ))}
      </div>

      <div className="partners__cta frame reveal" style={d(6)}>
        <p>
          <strong>{p.ctaStrong}</strong> {p.ctaText}
        </p>
        <button className="btn btn--accent" onClick={onApply}>
          {p.cta}
        </button>
      </div>
    </div>
  );
}
