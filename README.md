# Raghad Alamoudi - Portfolio

Single page portfolio site. React + Vite, plain CSS Modules, no UI dependencies.

## Run it

```bash
npm install
npm run dev
```

Build with `npm run build`, preview the build with `npm run preview`.

## Deploying to Vercel

Vercel detects Vite automatically. Framework preset `Vite`, build command
`npm run build`, output directory `dist`. No environment variables are needed.

## Where things live

```
src/
  data/            All content. Edit here, not in the components.
    profile.js         Name, title, subtitle, about text, contact links
    projects.js        The 5 project cards
    experience.js      Timeline entries, most recent first
    certifications.js  Credential cards
    navLinks.js        Nav anchors
    recommendations.js Empty until the section goes live
  components/      One folder per section, each with its own CSS module
  hooks/           useTheme, useReveal, useCursorGlow
  styles/global.css  Design tokens, reset, buttons, tags, reveal classes
```

Every color comes from a CSS variable defined in `styles/global.css`, split
by `html[data-theme='light']` and `html[data-theme='dark']`. Changing a brand
color means editing one line, not hunting through components.

## Animation

All reveals use Framer Motion. Shared variants live in `src/motion/variants.js`,
and every scroll-triggered element uses `viewportConfig`, which sets
`once: false` so things re-animate when you scroll back up.

One rule worth keeping: put `whileInView` on compact elements, not on wrappers
taller than the viewport. Because `once: false` also re-hides an element when it
leaves, a tall wrapper can fade itself out while the reader is still inside it.

## Card previews

Four cards use real screenshots in `public/previews/` (resized to 1200px wide,
JPEG). Olist uses a hand-built SVG visual from
`components/Projects/ProjectPreview.jsx`. A card shows screenshots whenever
`images` is set in `data/projects.js` and falls back to the `preview` SVG
variant otherwise. More than one entry in `images` turns the preview into a
dot-indicator carousel.

The unused SVG variants (bars, dashboard, pipeline, router) are kept on purpose:
deleting an `images` entry restores that project's SVG preview with no other
change.

## Things to finish

- **The CV.** The hero's "Download CV" button points at
  `/Raghad-Alamoudi-CV.pdf`, which does not exist yet. Drop the PDF into
  `public/` under exactly that name and the button starts working. Until then
  it 404s, so this is the one thing to fix before sharing the site.
- `src/data/projects.js`: the Saudi Labor Market card has an `[nbviewer link]`
  entry with `href: null`. It renders as a dashed pending pill until a real
  URL is filled in.
- The Recommendations section is written and styled but switched off. See the
  comment block at the top of `src/App.jsx` for the three steps to enable it.
