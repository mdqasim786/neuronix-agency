# Neuronix Tech Labs — Design System

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| Black | `#000000` | Navbar, footer, service cards, CTA sections, text, vision card |
| White | `#FFFFFF` | Page/section backgrounds, text on dark |
| Cream | `#F7F2D4` | Buttons, accent bars, decorative orbs, hover borders, stats on dark |
| Cream hover | `#E8DDB5` | Button hover state |
| Cream tint | `#F5F2E8` | Testimonials section background |
| Off-white | `#F9F9F9` | Contact form section |
| Gray | `#6B7280` | Secondary/muted text (light bg) |
| Dark gray | `#9CA3AF` | Muted text on black backgrounds |
| Light gray | `#F2F2F2` | Mockup chrome, separator lines |

### Tailwind config keys

```js
primary: "#f7f2d4",
secondary: "#000000",
tertiary: "#ffffff",
```

### CSS custom properties

```css
--bg-primary: #ffffff;
--text-primary: #000000;
--accent-primary: #f7f2d4;
```

## Typography

| Token | Font | Usage |
|-------|------|-------|
| `font-sans` | Plus Jakarta Sans | Body text, card headings, buttons |
| `font-syne` | Syne | Section headings, hero headline, display text |
| `font-mono` | JetBrains Mono | Tags, labels, code |

### Type scale

```
Hero headline:  font-syne text-[clamp(2.1rem,5.8vw,4.1rem)] font-bold tracking-[-0.03em]
Section h2:     font-syne text-[clamp(28px,4.5vw,48px)] font-bold tracking-[-0.03em]
Section label:  font-semibold text-xs tracking-[0.2em] uppercase
Body:           text-base md:text-lg leading-relaxed text-[#6B7280]
```

## Images

All images use **WebP** format for performance:

| File | Size | Usage |
|------|------|-------|
| `/logo.webp` | 68KB | Navbar (`h-12`), Footer (`h-20` with `-ml-4/6`) |
| `/aboutus.webp` | 93KB | Home About section (`aspect-[3/4]`, object-cover, lazy loaded) |
| `/favicon.webp` | 29KB | Browser favicon + apple touch icon |

## Component Patterns

### PageHero (inner pages)
```
relative min-h-screen flex items-center bg-[#000000] -mt-24
```
Full viewport black hero with cream blur orbs, gradient overlay. Content has `pt-24` to offset navbar.

### Home Hero
```
relative min-h-screen flex flex-col bg-white mt-0 items-center
```
Centered layout with:
- Pill badge: "Pakistan-based Technology Agency" (rounded-full, border)
- Large heading (clamp fluid), cream underline accent on "actually needs."
- Two CTA buttons (black + cream)
- Trust indicators: No templates, Direct communication, Pakistan-based

### Service cards (home)
```
bg-[#000000] border border-[#FFFFFF]/10 rounded-xl p-6 overflow-hidden
```
Cream top border bar (`h-1 bg-[#F7F2D4]`), white text, hover lifts.

### About section (home)
Two-column layout (`lg:grid-cols-2`):
- **Left**: Heading, description, 3 inline stats (Projects Delivered, Years, Satisfaction), "More About Us" button
- **Right**: `aspect-[3/4]` image (`/aboutus.webp`, rounded-2xl, object-cover), "Pakistan-based" black badge overlapping bottom-right

### Vision card (About page)
```
relative bg-[#000000] rounded-2xl p-8 md:p-12
```
Black card with cream glow orbs, vision statement, supporting text, 3 centered stats (50+ Projects, 5+ Years, 98% Satisfaction) with cream numbers on border-top divider.

### Testimonials marquee
CSS marquee with duplicated card set (5 testimonials × 2 = 10 cards):
- `animation: marquee 60s linear infinite`
- `will-change: transform; transform: translateZ(0)` for GPU acceleration
- Cards: 350-400px wide, white bg, rounded-xl, `px-6 md:px-8 pt-5 pb-3`
- Internal spacing: avatar `mb-3`, heading `mb-1`, body `mb-3`

### Page content cards (About/Services/Work pages)
Alternating `bg-[#000000]` and `bg-white` cards with matching border/text.

### Buttons

| Style | Classes |
|-------|---------|
| Cream primary | `bg-[#F7F2D4] hover:bg-[#E8DDB5] text-[#000000] font-bold px-6 py-3.5 rounded-full text-sm` |
| Black primary | `bg-[#000000] hover:bg-[#1A1A1A] text-[#FFFFFF] font-bold px-8 py-4 rounded-full` |
| Outline | `border border-[#000000]/10 hover:border-[#000000] hover:bg-[#000000] hover:text-[#FFFFFF] text-[#000000] font-medium px-6 py-3.5 rounded-full` |

### Privacy Policy / Terms pages
Content styled as: `max-w-3xl mx-auto px-6` with white bg, `space-y-10` sections, each with `font-syne` heading + `text-[#6B7280]` body.

## Navigation

### Navbar
- Sticky: `sticky top-4 z-50 pt-2`, `rounded-xl` container
- Background: `bg-[#000000]` with `backdrop-blur-xl`
- Logo: `/logo.webp`, `h-12`
- Links: white, cream CTA button
- Order: Home, About, Services, Work, Contact

### Footer
- Background: `bg-[#000000]` with "NEURONIX" watermark (8% opacity)
- Layout: Flex — brand (`h-20` logo + tagline) left, columns right
- Columns: Social (SVG icons, vertical `space-y-4`), Pages (filtered, no Home), Legal
- Social icons: GitHub, LinkedIn, Instagram, Facebook (official SVGs, 20×20)
- Contact row: Email + WhatsApp click-to-copy, copyright

## Performance Optimizations

- Images converted to **WebP** (93KB / 29KB / 68KB — ~95% size reduction)
- Marquee uses `will-change: transform` + `translateZ(0)` for GPU compositing
- `loading="lazy"` on below-fold images (aboutus.webp, footer logo)
- Blur effects removed from hero orbs (cream background only)
- `pointer-events-none` on decorative elements

## Page Section Order

### Home
1. **Hero** — White bg, cream tint gradient, centered headline + CTA + trust badges
2. **About** — 2-column: text + stats | image + badge
3. **Services** — Black cards with cream top bars
4. **Testimonials** — Cream tint bg `#F5F2E8`, CSS marquee loop
5. **CTA/SectionCTA** — Black bg, white text, cream button
6. **FAQ** — Accordion
7. **Footer** — Black bg, watermark, social SVGs, legal pages

### About (inner)
1. **PageHero** — Black full-viewport hero
2. **Our Story** — White bg, centered text
3. **Our Vision** — Black card with stats
4. **Global Reach** — Alternating black/white cards
5. **SectionCTA** — Black CTA

### Services, Work, Contact
1. **PageHero** — Black full-viewport hero
2. **Content sections** — Alternating black/white card layouts
3. **SectionCTA** — Black CTA

### Privacy Policy / Terms & Conditions
1. **PageHero** — Black full-viewport hero
2. **Content** — White bg, heading + body sections, `max-w-3xl`

## Animations

| Animation | Duration | Usage |
|-----------|----------|-------|
| Framer Motion fade up | 0.4-0.6s | Section entrance, staggered on cards |
| Marquee translateX | 60s linear | Testimonials infinite scroll |
| `hover:scale-[1.02]` | 300ms | Button hover lift |
| `hover:-translate-y-0.5` | 500ms | Card hover lift |
| `active:scale-95` | — | Button press feedback |

## Interactive Behaviors

- **Navbar**: `sticky top-4 z-50`, glass border, mobile hamburger menu
- **Contact**: Click-to-copy email/WhatsApp, form with toast notification
- **FAQ Accordion**: Click to open/close, AnimatePresence transitions
- **Testimonials**: CSS marquee, continuous right-to-left scroll, pauses on hover (future)
