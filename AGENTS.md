# AGENTS.md — Fizz Folk

This document describes the project architecture and conventions for AI agents working on the Fizz Folk codebase.

## Project Overview

A marketing and e-commerce website for the fictional craft soda brand **Fizz Folk**. The brand identity is dark, luxury-editorial with artisan/earthy warmth. Key concepts: seasonal scarcity (500 bottles/batch), whole ingredients, anti-big-soda stance, batch collector culture. Built with TanStack Start and deployed on Netlify.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + inline CSS-in-JS for design system |
| Fonts | Cormorant (serif display) + Jost (body) via Google Fonts |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
├── data/
│   └── products.ts         # Product catalog. All 4 flavor objects live here.
├── routes/
│   ├── __root.tsx          # Root shell: meta tags, Google Fonts link, body wrapper
│   ├── index.tsx           # Full marketing home page (hero + flavors + story + process + CTA + footer)
│   └── products/
│       └── $productId.tsx  # Flavor detail page with tasting notes, provenance, purchase block
├── styles.css              # Tailwind import + Google Fonts @import + CSS variables + grain overlay
public/
├── fizz-folk-logo.png      # Brand logo (gold metallic script, dark slate bg)
└── favicon.ico
```

## Key Design Decisions

### Typography
- **Cormorant** (serif, italic-forward): all headlines, display, flavor names, prices
- **Jost** (geometric sans, weight 300): body copy, labels, all-caps utility text
- Google Fonts CDN loaded via `@import` in `styles.css`

### Color System (CSS variables in `styles.css`)
- `--ff-dark`: `#0f1621` — main page background
- `--ff-gold`: `#c8a040` — primary accent (from logo)
- `--ff-cream`: `#f0e8d6` — headline text
- `--ff-cream-muted`: `#9a8c78` — body text
- Each Product has its own `cardGradient`, `accent`, and `accentDim` for per-flavor theming

### Styling Approach
- Tailwind CSS is imported but most component styling uses inline `style` props for design-system precision
- The grain overlay is a CSS `body::before` pseudo-element with an SVG data URI — applied at `z-index: 9999` and `pointer-events: none`
- CSS `@keyframes pulse` is injected via a `<style>` tag inside the component

### Product Data Schema
All flavor data lives in `src/data/products.ts`. The `Product` interface includes:
- `cardGradient`, `accent`, `accentDim` — per-flavor visual identity
- `notes: { nose, palate, finish }` — wine-style tasting notes
- `batchNumber`, `bottlesPerBatch`, `bottlesRemaining` — scarcity/collector fields
- `origin`, `ingredients` — transparency/provenance fields

## Routing
TanStack Router with file-based routing:
- `/` → `src/routes/index.tsx` (marketing home)
- `/products/:id` → `src/routes/products/$productId.tsx` (flavor detail)

Product IDs are numeric (1–4) matching the array in `products.ts`.

## Brand Voice Conventions
When writing copy for this site, follow the Fizz Folk brand voice:
- Short, punchy sentences. Periods are grounding.
- Never use: "wellness," "detox," "superfood," "artisanal," "curated," "synergy"
- Use: "batch," "harvest," "steeping," "sediment," "whole ingredients," "press"
- Scarcity is natural, not manufactured: "The frost is coming." not "Limited time offer!"
- Zero ironic distance — sincerity about the craft is the whole point

## Non-Obvious Decisions
- **No Header component**: Nav is duplicated inline in `index.tsx` and `$productId.tsx` — this keeps each page self-contained and avoids shared layout state coupling for this simple two-route site
- **Inline style over CSS modules**: Chosen for design precision; exact values are readable and co-located with the component that uses them
- **SVG botanical illustrations**: Inline in JSX (not image files) so they inherit the `accent` color from product data dynamically
