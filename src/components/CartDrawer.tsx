import { useCallback, useEffect, useState } from 'react';
import { formatPrice, formatVolume, type Product } from '../data/products';
import { useI18n } from '../i18n';

export interface CartLine {
  product: Product;
  qty: number;
}

interface Props {
  open: boolean;
  lines: CartLine[];
  onClose: () => void;
  onChangeQty: (id: string, delta: number) => void;
  onOrder: () => void;
}

export function CartDrawer({ open, lines, onClose, onChangeQty, onOrder }: Props) {
  const { t, lang } = useI18n();
  const [ordered, setOrdered] = useState(false);
  const total = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

  const close = useCallback(() => {
    onClose();
    // reset the "thank you" screen once the panel has slid away
    window.setTimeout(() => setOrdered(false), 700);
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  return (
    <div className={`drawer${open ? ' is-open' : ''}`} aria-hidden={!open} inert={!open}>
      <div className="drawer__backdrop" onClick={close} />
      <aside className="drawer__panel" role="dialog" aria-label={t.cart.label}>
        <div className="drawer__head">
          <h2>{t.cart.label}</h2>
          <button className="icon-btn" onClick={close} aria-label={t.cart.close}>
            ×
          </button>
        </div>

        {ordered ? (
          <div className="drawer__empty">
            <p className="drawer__big">{t.cart.thanksTitle}</p>
            <p>{t.cart.thanksText}</p>
            <button className="btn btn--ghost" onClick={close}>
              {t.cart.continue}
            </button>
          </div>
        ) : lines.length === 0 ? (
          <div className="drawer__empty">
            <p className="drawer__big">{t.cart.emptyTitle}</p>
            <p>{t.cart.emptyText}</p>
          </div>
        ) : (
          <>
            <ul className="drawer__list" data-scroll>
              {lines.map(({ product, qty }) => {
                const name = product.text[lang].name;
                return (
                  <li key={product.id} className="drawer__line">
                    <div>
                      <p className="drawer__name">{name}</p>
                      <p className="muted">
                        {formatVolume(product.volume, lang, t)} · {formatPrice(product.price, lang)}
                      </p>
                    </div>
                    <div className="qty">
                      <button onClick={() => onChangeQty(product.id, -1)} aria-label={t.cart.fewer(name)}>
                        −
                      </button>
                      <span>{qty}</span>
                      <button onClick={() => onChangeQty(product.id, 1)} aria-label={t.cart.more(name)}>
                        +
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="drawer__foot">
              <div className="drawer__total">
                <span>{t.cart.total}</span>
                <strong>{formatPrice(total, lang)}</strong>
              </div>
              <button
                className="btn btn--accent btn--wide"
                onClick={() => {
                  onOrder();
                  setOrdered(true);
                }}
              >
                {t.cart.order}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
