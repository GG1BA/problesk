import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { ProductArt } from '../components/ProductArt';
import { categories, formatPrice, formatVolume, products, type CategoryId, type Product } from '../data/products';
import { useI18n } from '../i18n';
import { d, isNarrowScreen } from '../utils';

interface Props {
  onAdd: (product: Product) => void;
}

export function Products({ onAdd }: Props) {
  const { t, lang } = useI18n();
  const [selected, setSelected] = useState<Product>(products[0]);
  const [activeCat, setActiveCat] = useState<CategoryId>(categories[0]);
  const [added, setAdded] = useState(false);
  /** Space in the menu block and the height of each section, to show only whole sections that fit */
  const [fit, setFit] = useState<{ avail: number; heights: number[] } | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1400);
    return () => window.clearTimeout(timer);
  }, [added]);

  // Decide whether the full, sectioned list fits without scrolling
  useLayoutEffect(() => {
    const list = listRef.current;
    const measure = measureRef.current;
    if (!list || !measure) return;
    const check = () =>
      setFit(
        isNarrowScreen()
          ? null
          : {
              avail: list.clientHeight,
              heights: Array.from(measure.children, (el) => (el as HTMLElement).offsetHeight),
            },
      );
    const observer = new ResizeObserver(check);
    observer.observe(list);
    observer.observe(measure);
    window.addEventListener('resize', check);
    check();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', check);
    };
  }, []);

  const text = selected.text[lang];
  const visible = visibleSections(activeCat, fit);
  const showAll = visible.length > 1;
  // spread rows over leftover space (each row grows by up to 10px top and bottom)
  let rowExtra = 0;
  if (fit) {
    const used = visible.reduce((sum, c) => sum + fit.heights[categories.indexOf(c)], 0);
    const rows = products.filter((p) => visible.includes(p.category)).length;
    rowExtra = Math.max(0, Math.min(10, Math.floor((fit.avail - used - 2) / (rows * 2))));
  }

  const renderSection = (c: CategoryId, interactive: boolean) => (
    <section
      key={interactive && !showAll ? `${c}-solo` : c}
      className={`catalog__section${interactive && showAll && c === activeCat ? ' is-active' : ''}`}
    >
      <h3 className="catalog__heading">
        <span>{String(categories.indexOf(c) + 1).padStart(2, '0')}</span>
        {t.products.categories[c]}
      </h3>
      <ul>
        {products
          .filter((p) => p.category === c)
          .map((p) => (
            <li key={p.id}>
              <button
                className={`item${p.id === selected.id ? ' is-selected' : ''}`}
                tabIndex={interactive ? undefined : -1}
                onClick={() => {
                  setSelected(p);
                  setActiveCat(p.category);
                  setAdded(false);
                }}
              >
                <span className="item__name">
                  <span>{p.text[lang].name}</span>
                  {p.tag && <em>{t.products.tags[p.tag]}</em>}
                </span>
                <span className="item__vol">{formatVolume(p.volume, lang, t)}</span>
                <span className="item__price">{formatPrice(p.price, lang)}</span>
              </button>
            </li>
          ))}
      </ul>
    </section>
  );

  return (
    <div className="products">
      {/* Left: selected product */}
      <article className="showcase frame reveal" style={d(0)}>
        <div className="showcase__meta">
          <span className="eyebrow">{t.products.categories[selected.category]}</span>
          {selected.tag && <span className="tag">{t.products.tags[selected.tag]}</span>}
        </div>
        <div className="showcase__stage" key={selected.id}>
          <div className="showcase__circle" />
          <ProductArt
            shape={selected.shape}
            label={text.label}
            ariaLabel={t.products.packaging(text.name)}
            className="showcase__art"
          />
        </div>
        <div className="showcase__info" key={`${selected.id}-info`}>
          <div className="showcase__titles">
            <h2 className="showcase__name">{text.name}</h2>
            <p className="showcase__desc muted">{text.description}</p>
          </div>
          <div className="showcase__buy">
            <div className="price">
              <span className="muted">{formatVolume(selected.volume, lang, t)}</span>
              <strong>{formatPrice(selected.price, lang)}</strong>
            </div>
            <button
              className={`btn btn--accent${added ? ' is-done' : ''}`}
              onClick={() => {
                onAdd(selected);
                setAdded(true);
              }}
            >
              {added ? t.products.added : t.products.add}
            </button>
          </div>
        </div>
      </article>

      {/* Right: menu block — nav on top, list split into sections */}
      <div className={`catalog frame reveal${showAll ? ' is-all' : ' is-tabs'}`} style={d(1)}>
        <nav className="catalog__nav" aria-label={t.products.categoriesLabel}>
          {categories.map((c) => (
            <button
              key={c}
              className={`catalog__tab${c === activeCat ? ' is-active' : ''}`}
              aria-pressed={c === activeCat}
              onClick={() => setActiveCat(c)}
            >
              {t.products.categories[c]}
            </button>
          ))}
        </nav>
        <div className="catalog__list" ref={listRef}>
          <div style={{ '--row-extra': `${rowExtra}px` } as CSSProperties}>
            {visible.map((c) => renderSection(c, true))}
          </div>
          {/* invisible copy of the full list, used to check whether it fits */}
          <div className="catalog__measure" ref={measureRef} aria-hidden="true" inert>
            {categories.map((c) => renderSection(c, false))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Picks the run of whole sections that fits the menu block: always contains the active
 * category, extends forward first, then backward. One section on phones.
 */
function visibleSections(active: CategoryId, fit: { avail: number; heights: number[] } | null): CategoryId[] {
  const a = categories.indexOf(active);
  if (!fit || fit.heights.length !== categories.length) return [active];
  const { avail, heights } = fit;
  let start = a;
  let end = a;
  let used = heights[a];
  while (end + 1 < categories.length && used + heights[end + 1] <= avail + 1) used += heights[++end];
  while (start > 0 && used + heights[start - 1] <= avail + 1) used += heights[--start];
  return categories.slice(start, end + 1);
}
