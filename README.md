# Fizz Folk

A marketing and e-commerce website for **Fizz Folk**, a fictional small-batch craft soda brand. The site reflects the brand's core identity: seasonal, small-batch botanical sodas made from whole ingredients — "soda the way nature intended."

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + inline CSS-in-JS for design system |
| Fonts | Cormorant (serif display) + Jost (body) via Google Fonts |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000`. If using the Netlify CLI for full platform emulation:

```bash
netlify dev
```

This starts at `http://localhost:8888` with Netlify edge functions and environment emulation.

## Project Structure

```
src/
├── data/products.ts       # Fizz Folk flavor catalog (4 seasonal flavors)
├── routes/
│   ├── __root.tsx         # Root layout, meta tags, font imports
│   ├── index.tsx          # Marketing home page
│   └── products/$productId.tsx  # Individual flavor detail page
├── styles.css             # Global styles, Tailwind, brand CSS variables
public/
└── fizz-folk-logo.png     # Brand logo (extracted from brand assets)
```

## Brand Design System

The site uses a dark luxury editorial aesthetic matching the Fizz Folk brand identity:

- **Background**: `#0f1621` (dark slate)
- **Gold**: `#c8a040` (primary accent, from logo)
- **Cream**: `#f0e8d6` (primary text)
- **Muted**: `#9a8c78` (secondary text)

Each flavor has its own color gradient and accent color representing its botanical character.
