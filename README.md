# problesk

Landing website for ProBlesk, a household chemicals shop. React + TypeScript + Vite, no extra runtime dependencies.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

## Structure

- `src/hooks/useSlider.ts` — full-screen slide navigation (mouse wheel, touch swipe, keyboard arrows / PageUp / PageDown / Home / End). Elements marked `data-scroll` scroll natively first; the slide changes once they reach their edge.
- `src/sections/` — `Hero`, `Products`, `Partnership`, `Contacts`
- `src/components/` — header, side pager, cart drawer, SVG product illustrations, logo
- `src/data/products.ts` — categories, products (English + Russian text), prices and the `CURRENCY` code
- `src/i18n.ts` — every interface string in Russian and English. Russian is the default (`DEFAULT_LANG`); the EN / RU button in the header switches language and the choice is remembered in the browser
- `src/theme.ts` — light / dark theme. Light is the default (`DEFAULT_THEME`); the sun / moon button in the header switches it and the choice is remembered. A small script in `index.html` applies a saved dark theme before the first paint, so the page never flashes the wrong colours
- `src/index.css` — all styles. Colours are variables: the light theme is in `:root`, the dark theme in `:root[data-theme='dark']`. The crystal-blue accent comes in four variables — `--accent` (lines, marks and text on the page), `--accent-fill` (buttons, badges, chips), `--on-accent` (text on those fills) and `--accent-on-fg` (button hover)

## Fitting every screen

Each slide is a CSS size container (`container: slide / size`), so type, spacing and pictures scale with the real slide size (`cqw` / `cqh` units) and `@container` rules switch layouts:

- wide screens — two columns;
- portrait phones and tall narrow screens (`max-width: 600px` or aspect ratio ≤ 4:5) — one column;
- short landscape screens (`max-height: 560px`) — secondary text hidden.

In the product block the menu shows as many whole sections as fit (all four on large screens); the tabs choose which section is in view. On phones one section is shown at a time.

Product images are drawn as SVG line art (`ProductArt`). To use photos, add an `image` field to `Product` and render an `<img>` in `Products.tsx` instead.
