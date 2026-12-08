# NOYZ home page

A one-page fragrance storefront: a React "Forge" hero (mood picker, product tray, lineup dock)
inside a static HTML page (mood cards, bestsellers, Mylk de Parfum, scent library, quiz, footer).
Prices are in Indian rupees.

## Just look at it

Open `dist/index.html` in a browser. Everything (code, styles, hero images) is inside that one file;
it needs an internet connection only for the fonts and the product photos.

## Work on it

Needs Node.js 20 or newer.

```
npm install
npm run dev      # live preview at http://localhost:5173
npm run build    # writes the single-file site to dist/index.html
```

## Where things are

| File | What it holds |
| --- | --- |
| `index.html` | The page: header, every section below the hero, its CSS and script (products, prices, quiz) |
| `src/components/noyz-hero.tsx` | The hero's content: products, moods, copy, colours, effects |
| `src/components/ui/forge-hardware-hero.tsx` | The reusable hero component (shadcn-style, in `components/ui`) |
| `src/assets/hero/` | The tray photo and the bottle cut-outs |
| `src/index.css` | Tailwind setup for the hero |
