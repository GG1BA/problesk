import { useState, type FormEvent } from 'react';
import { useI18n } from '../i18n';
import { d } from '../utils';

const YEAR = new Date().getFullYear();
const TOPICS = ['order', 'partnership', 'other'] as const;

export type Topic = (typeof TOPICS)[number];

interface Props {
  topic: Topic;
  onTopicChange: (topic: Topic) => void;
}

export function Contacts({ topic, onTopicChange }: Props) {
  const { t } = useI18n();
  const c = t.contacts;
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <div className="contacts">
      <div className="contacts__info">
        <p className="eyebrow reveal" style={d(0)}>
          {c.eyebrow}
        </p>
        <h2 className="section-title reveal" style={d(1)}>
          {c.title} <span className="accent">{c.accent}</span>
        </h2>
        <dl className="contacts__list reveal" style={d(2)}>
          <div>
            <dt>{c.phone}</dt>
            <dd>
              <a href="tel:+10000000000">+1 (000) 000-00-00</a>
            </dd>
          </div>
          <div>
            <dt>{c.email}</dt>
            <dd>
              <a href="mailto:hello@problesk.example">hello@problesk.example</a>
            </dd>
          </div>
          <div>
            <dt>{c.address}</dt>
            <dd>{c.addressValue}</dd>
          </div>
          <div>
            <dt>{c.hours}</dt>
            <dd>{c.hoursValue}</dd>
          </div>
        </dl>
      </div>

      <form className="form frame reveal" style={d(3)} onSubmit={submit}>
        {sent ? (
          <div className="form__done">
            <p className="drawer__big">{c.sentTitle}</p>
            <p className="muted">{c.sentText}</p>
            <button type="button" className="btn btn--ghost" onClick={() => setSent(false)}>
              {c.again}
            </button>
          </div>
        ) : (
          <>
            <div className="chips" role="radiogroup" aria-label={c.topicLabel}>
              {TOPICS.map((id) => (
                <button
                  type="button"
                  key={id}
                  role="radio"
                  aria-checked={topic === id}
                  className={`chip${topic === id ? ' is-active' : ''}`}
                  onClick={() => onTopicChange(id)}
                >
                  {c.topics[id]}
                </button>
              ))}
            </div>
            <label className="field">
              <span>{c.name}</span>
              <input name="name" required autoComplete="name" />
            </label>
            <label className="field">
              <span>{c.contact}</span>
              <input name="contact" required autoComplete="email" />
            </label>
            <label className="field">
              <span>{c.message}</span>
              <textarea name="message" rows={2} />
            </label>
            <button className="btn btn--accent btn--wide" type="submit">
              {c.send}
            </button>
          </>
        )}
      </form>

      <footer className="footer reveal" style={d(4)}>
        <span>© {YEAR} ProBlesk</span>
        <span>{c.footer}</span>
      </footer>
    </div>
  );
}
