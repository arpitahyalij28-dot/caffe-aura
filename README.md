# Caffè Aura

> **A Little Escape in Every Cup.**  
> Portfolio demo website for an international specialty coffee house, built with React, Vite, Tailwind CSS v3, GSAP (with ScrollTrigger), and Lucide React.

---

## Features

- **Code-generated ~5s SVG coffee intro** with ceramic cup & saucer, tapered espresso pour, rising coffee level, thick layered crema foam, bubbles, latte-art heart, staggered steam wisps, Playfair Display brand reveal, Skip button, `sessionStorage` replay guard, `prefers-reduced-motion` support, and a **layered liquid wavy exit curtain**.
- **Full responsive main website** with smooth scrolling, sticky navigation bar, mobile drawer, and scroll-triggered editorial motion:
  1. **Hero (`#home`)** — editorial layout, coffee photography, subtle ambient drift & parallax, View Menu & Reserve a Table CTAs.
  2. **Our Story (`#story`)** — overlapping dual imagery, brand narrative, and 3 craft pillars.
  3. **Menu (`#menu`)** — animated category filter tabs (`Hot Coffee`, `Cold Coffee`, `Bakery & Desserts`, `Food`) with 21 priced items (`₹`).
  4. **Signature Collection (`#signature`)** — dark espresso contrast band with alternating editorial showcases (`Aura Special Latte`, `Golden Caramel Frappe`, `Midnight Mocha`).
  5. **Gallery (`#gallery`)** — asymmetric bento grid with hover zoom and keyboard-accessible lightbox (`Escape`, `ArrowLeft`, `ArrowRight`).
  6. **Reviews (`#reviews`)** — testimonial carousel clearly labeled **Sample demo reviews**.
  7. **Reservation (`#reservation`)** — validated table booking demo form with inline errors and confirmation message (`Demo form: no real booking is made.`).
  8. **Contact (`#contact`)** — fictional demo address, opening hours, demo phone/email, Lucide social links, and a stylized map placeholder.
  9. **Footer** — espresso brand footer with quick links and demo disclosure.

---

## Local Setup

### Prerequisites
- Node.js 18+ (tested with Node 24)
- npm

### Install & Run
```bash
npm install
npm run dev
```

*(On Windows PowerShell where script execution is restricted, use `npm.cmd install` and `npm.cmd run dev`.)*

### Production Build
```bash
npm run build
npm run preview
```

### Replay the Intro Animation
The intro plays once per browser session via `sessionStorage`. To replay it in the same tab, run this in DevTools Console and refresh:
```js
sessionStorage.removeItem('caffe-aura-intro-seen');
location.reload();
```

---

## How to Customize

### 1. Edit Menu Items, Categories & Prices
Open [`src/data/menu.js`](src/data/menu.js):
- Update `MENU_CATEGORIES` to rename, reorder, or add category tabs.
- Edit any entry in `MENU_ITEMS` (`name`, `description`, `price`, `category`, `image`, `alt`). Prices are formatted automatically with `₹`.

### 2. Swap Images
All Unsplash image URLs live in `src/data/` so you never have to dig through JSX components:
- Hero photos: [`src/data/hero.js`](src/data/hero.js)
- Story photos: [`src/data/story.js`](src/data/story.js)
- Menu cards: [`src/data/menu.js`](src/data/menu.js)
- Signature Collection: [`src/data/signature.js`](src/data/signature.js)
- Gallery bento grid: [`src/data/gallery.js`](src/data/gallery.js)

Every image uses `src/components/SmartImage.jsx` for lazy loading and automatically displays a warm beige fallback block if a URL fails to load.

### 3. Edit Brand Details, Reviews & Contact Info
- Brand name, tagline, demo address, hours, phone, email, and social links: [`src/data/brand.js`](src/data/brand.js)
- Navigation links: [`src/data/navigation.js`](src/data/navigation.js)
- Signature drinks: [`src/data/signature.js`](src/data/signature.js)
- Sample guest reviews: [`src/data/reviews.js`](src/data/reviews.js)

### 4. Change Brand Colors & Fonts
Open [`tailwind.config.js`](tailwind.config.js):
```js
colors: {
  espresso: '#2B1E1A',
  'warm-cream': '#F5EFE6',
  caramel: '#B47A45',
  beige: '#D8C3A5',
  'soft-white': '#FFFDF9',
},
fontFamily: {
  display: ['"Playfair Display"', 'Georgia', 'serif'],
  sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
},
```
Also update the Google Fonts `<link>` in [`index.html`](index.html) and custom gradient hex values in [`src/index.css`](src/index.css) if you change the base palette.

---

## Project Structure
```text
src/
  assets/          Static local assets
  components/      CoffeeIntro, CeramicCupSvg, Navbar, SmartImage, SectionHeader, Button, Lightbox
  data/            Editable content & image URLs (brand, navigation, hero, story, menu, signature, gallery, reviews)
  hooks/           useIntroSession, usePrefersReducedMotion, useScrollLock, useScrollAnimations
  sections/        Hero, Story, Menu, Signature, Gallery, Reviews, Reservation, Contact, Footer
```

---

## Accessibility & Performance
- Respects `prefers-reduced-motion` across both the intro animation and all scroll/hover/carousel transitions.
- Semantic HTML landmarks, ARIA tablist/tabpanel/dialog roles, inline form error associations (`aria-invalid`, `aria-describedby`), visible focus rings, and keyboard-navigable lightbox/tabs.
- Images use `loading="lazy"` (except priority hero image) and graceful fallback blocks.
- Minimal dependencies: `react`, `react-dom`, `gsap`, `lucide-react`.

> **Demo Disclaimer:** Caffè Aura is a fictional portfolio demo. The address, phone number, email, reviews, and reservation submissions are for demonstration purposes only.
