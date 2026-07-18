# Synapse — Design System & Figma Integration Rules

Static fintech marketing site implemented from the Figma file **"My instagram posts"** (`LEeY27TrG1edYCghsTVTA1`, desktop page node `355-25870`). No framework, no build step. Local preview: `python3 -m http.server 4321` → http://localhost:4321.

## 1. Token Definitions

All tokens are CSS custom properties in `styles.css` `:root` — there is no transformation system; use the variables directly, never raw values:

```css
:root {
  --bg: #171717;            /* page background */
  --card: #1c1c1c;          /* raised card surface (pricing/FAQ rows use #262626) */
  --card-deep: #171717;     /* inset surfaces inside cards */
  --line: rgba(163, 163, 163, 0.14);  /* hairline — rails, borders, dividers */
  --line-strong: #262626;   /* stronger border on interactive chrome */
  --white: #ffffff;
  --gray: #a4a4a4;          /* body text on dark */
  --gray-dim: #7a7a7a;      /* meta text, icons at rest */
  --blue: #335cff;          /* brand accent; pricing accent is #4C81FF */
  --green: #1fc16b;
  --font-head: "TWK Lausanne", "Instrument Sans", "Inter", sans-serif;
  --font-body: "Inter", sans-serif;
  --container: 1238px;      /* content column between the rails */
}
```

Radii: buttons 12px (nav buttons 10px), cards/images 12–16px, badges 9px, pills 999px. Figma-sourced cards (pricing, FAQ rows) are **square** — don't add radius the design doesn't have.

## 2. Component Library

No JS components — reusable **CSS classes + copy-paste HTML blocks**. The canon lives in `styles.css` (section-commented) and the four pages:

- Chrome (duplicated per page — **keep in sync manually across `index.html`, `pricing.html`, `blog.html`, `post.html`**): banner, sticky nav + `.nav-drop`/`.drop-panel` dropdown, footer (CTA + bar + mosaic canvas).
- Primitives: `.btn` (+`-white/-dark/-ghost/-lg`), `.badge-pill`, `.link-white`, `.arrow-ne` inline SVG.
- Sections: `.steps-*` widgets, `.fcard`, `.t-card` carousel, `.p-card` (+`.p-featured` glow treatment), `.faq-item` accordion, `.blog-card`, `.cmp-table`.
- Behaviour: one IIFE in `script.js`, each feature block **null-guarded** so the same file runs on every page. Blog content is a data store: `posts.js` (`window.POSTS`) rendered by `post.html?p=<slug>`.

## 3. Frameworks & Libraries

None. Vanilla HTML/CSS/JS. External: Google Fonts (Inter, Instrument Sans — TWK Lausanne is a local/fallback stack) and Remix Icon CDN. No bundler; files are edited in place.

## 4. Asset Management

Everything in `assets/`, referenced relatively (`assets/foo.png`).

- **Figma exports via REST** (`curl -H "X-Figma-Token: …" https://api.figma.com/v1/images/...`). The working token is user-provided (see memory; recoverable by grepping transcripts for `figd_`). The Figma MCP servers do NOT have access to this file — use REST.
- **CRITICAL — alpha-baked exports**: mosaic/texture nodes (`band-mosaic.png`, `pic-mosaic.png`, `strip-mosaic.png`) have their Figma fill-opacity (12%/8%) baked into the PNG alpha (peak alpha ~4/255). Draw them as-is over `#171717`; **never apply CSS opacity on top** (double-discounts to invisible). To increase presence, stack passes (multi-background ×4 for strips; canvas passes in `setupMosaicGlow`).
- Photos come from Unsplash direct URLs (`images.unsplash.com/photo-…?w=800&h=400&fit=crop&auto=format&q=80`) curled into `assets/` — never hotlinked.
- `glow.png` (node 394-3744) is THE glow asset: peak alpha ~12%, so `.glow` renders it as 3 stacked backgrounds.

## 5. Icon System

- **Remix Icon** classes (`ri-*-line` / `ri-*-fill`) for all UI icons; colored via `color`, sized via `font-size`.
- Checks are `ri-checkbox-circle-fill` in `#4c81ff`.
- `assets/sparkle.svg` is the exact Figma "+" export (367-46738): **27×27 canvas, cross centred at (10.5, 10.5)** — the rest is shadow room. Position with `-10.5px` offsets so the cross lands on grid intersections; `script.js` injects 8 (steps) + 20 (features).
- Arrow-northeast is an inline `<svg class="arrow-ne">` snippet, stroked with `currentColor`.

## 6. Styling Approach

- One global stylesheet `styles.css`, flat kebab-case class names scoped by section prefix (`.p-*` pricing, `.t-*` testimonial, `.faq-*`, `.blog-*`, `.cmp-*`, `.footer-*`). No CSS modules/preprocessors.
- **Layout system**: every section runs full-bleed with left/right **rail lines** on a centred `min(var(--container), 100% - 40px)` column (`.bordered` = left/right only; sections carry full-bleed `border-top/bottom` hairlines). Left-aligned section text shares a **60px inset** from the container (tablet 32px, mobile 20px — user-specified). Desktop section rhythm is **80px** top/bottom. Divider strips are 32px `.mosaic-strip` bands.
- Glows: each section's design has one `image 147` node (small rect + 350–500px layer blur) → implemented as a `.glow` div positioned so `glow.png`'s core (centre of 897×798) sits at the design's rect centre.
- Breakpoints: `@media (max-width: 1100px)` tablet, `(max-width: 640px)` mobile. Stacked card grids **fill the container width** — never re-add centred max-width caps.
- Motion: all in one block behind `prefers-reduced-motion` — body fade page-in (0.3s, opacity only), `.reveal`/`.in` IntersectionObserver scroll reveals (stagger = `i*90ms` on reveal **descendants** of a group), button hover lift, and Framer-style smooth wheel scrolling (lerp intensity **0.16**, native scrollTo per rAF). Transform on `body` is forbidden (breaks the sticky nav). **Never add page-exit fades** — the user rejected the blank-screen delay as bad UX. All left-aligned section headers share the same left inset (60px desktop).
- Specificity trap: links inside `.nav-links` inherit its pill rule — scope overrides like `.drop-panel .drop-item`.

## 7. Project Structure

```
ynapse webste/
├── index.html      # landing: hero, brands, steps, features, testimonial, pricing, FAQ
├── pricing.html    # page hero, plans, brands, compare table, FAQ
├── blog.html       # blog index: hero, filter tabs, card grid
├── post.html       # article template (renders from posts.js via ?p=slug)
├── posts.js        # window.POSTS content store (the future CMS surface)
├── script.js       # single guarded IIFE: noise tile, sparkles, mosaic cursor-glow,
│                   # hero tabs, ticker, carousel, billing toggle, FAQ, blog filter,
│                   # post renderer, motion, banner, burger
├── styles.css      # tokens + all components + responsive + motion
└── assets/         # Figma exports, Unsplash photos, brand SVGs, avatars
```

## Figma → Code Working Rules (learned, enforced by the user)

1. **Section-by-section approval**: build one section, show a verified browser screenshot, wait.
2. **Surgical edits only** — touch exactly what was asked; never regress prior work.
3. **References are layout-only**: when the user shares another product's design, take the skeleton, write OUR copy and use OUR system ("don't copy all, ours not theirs").
4. Fetch node JSON for geometry (positions/fills/strokes are truth); **don't trust Figma canvas screenshots** — giant blurs preview as psychedelic rings and 2%-alpha textures as bright bands; the API render is ground truth.
5. Typography law: TWK Lausanne ONLY for hero h1 (50/55 w500), section h2s (40/48 w400), logo (18 w400). Everything else Inter (quote 34.5 w500, money figures w500).
6. Hidden Figma layers (`visible: false`) are intentionally off — do not implement them.
7. Verify every change with Playwright (`NODE_PATH="../animation/node_modules" node <script>`): screenshots at 1440/768/390, zero horizontal overflow, zero console errors, and exercise the interaction you touched.
8. Dates in content are **2026**. Copyright is "© 2026 Synapse".
