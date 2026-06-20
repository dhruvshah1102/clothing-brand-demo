# LA — Himalayan Craft Brand Website Context & Development Guide

Welcome! This file provides context, architectural decisions, and custom animation configurations for **LA**, a premium, minimalist, editorial website prototype built for a Himalayan craft brand.

---

## 1. What is this Website?
**LA** is a high-end showcase website presenting handmade textiles, dhurries, and lifestyle objects co-created with the indigenous Lepcha communities in Dzongu, North Sikkim. Backed by the UNDP (United Nations Development Programme) India under the Creative Mountain Economy model, the project focuses on sustainability, luxury, and heritage craft preservation.

The design utilizes a clean, modern editorial layout (serif headings, uppercase trackings, wide layouts, and rich image assets) paired with premium, custom micro-interactions.

---

## 2. Core Tech Stack
- **Framework**: Next.js 16.2.9 (using Turbopack in development)
- **Runtime & UI**: React 19.2.4 & React DOM 19.2.4
- **Styling**: Tailwind CSS v4 (with custom tokens in `globals.css`)
- **Animations**: Framer Motion 12.40.0
- **Smooth Scrolling**: Lenis 1.3.23
- **Icons**: Lucide React 1.21.0

---

## 3. Development Commands

### Start Local Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Run Production Server Locally
```bash
npm start
```

### Linting
```bash
npm run lint
```

---

## 4. Key Implementation Details & Custom Mechanisms

### 4.1. The Unified Smooth Scroll (Lenis Instance)
- **Location**: [SmoothScroll.tsx](file:///c:/Lucide%20Tech/clothing-brand-demo/src/components/SmoothScroll.tsx)
- **Mechanism**: The Lenis scroll instance is initialized inside a mounting `useEffect` and exposed globally as `(window as any).lenisInstance`.
- **Usage**:
  All scroll triggers (Navbar links, Collections catalog redirect, Footer scrolling, Hero down chevron) invoke `window.lenisInstance.scrollTo(target, { duration: 2.2 })` rather than native HTML `scrollIntoView()`. This prevents physics conflicts with Lenis and guarantees a smooth, unified easing curve across the site.
  - *Example fallback*: If Lenis is missing, it gracefully falls back to `target.scrollIntoView({ behavior: 'smooth' })`.

### 4.2. Premium Single-Run Loader Sequence
- **Location**: [Loader.tsx](file:///c:/Lucide%20Tech/clothing-brand-demo/src/components/Loader.tsx) and [page.tsx](file:///c:/Lucide%20Tech/clothing-brand-demo/src/app/page.tsx)
- **Structure**: Runs on the user's first load of the session (checks `sessionStorage` for `la_intro_played`).
- **Timeline Stages**:
  1. **Logo Intro** (`0.0s` - `0.9s`): Centered wordmark "LA" displays for `0.2s`, fades out over `0.13s`, followed by a deliberate `0.57s` blank white breathing space.
  2. **Carousel Flood-In** (`0.9s` - `4.1s`): A horizontal strip of 5 cards grow from a hairline sliver (`0.13vw`) to full size (`6.67vw` each) sequentially over `1.9s`. Bounded images cycle rapidly like a slot machine. A edge-gradient CSS mask softens the boundaries. Holds static for `1.3s`.
  3. **The Bloom** (`4.1s` - `5.77s`):
     - **Swell** (`4.1s` - `4.47s`): Bounding container swells to `1.3` scale over `0.37s`.
     - **Zoom** (`4.47s` - `5.27s`): Center card detaches and scales up to `94vw` / `94vh` over `0.8s` (using cubic-bezier ease `[0.25, 0.1, 0.25, 1.0]`) while outer cards fade, blur, and drift away.
     - **Bleed** (`5.27s` - `5.77s`): Remaining borders shrink to full-bleed (`100vw` / `100vh`) and scale to `1.05` over `0.5s` (ease: `"easeOut"`).
  4. **Text Reveal & Hold** (`5.77s` - `7.51s`): Hero background holds static at `1.05` scale. Tagline and wordmark (matching the Hero section coordinates exactly) fade in over `0.5s`.
  5. **Auto-Proceed & Exit** (`7.51s`): `onClose()` triggers. The loader wrapper in `page.tsx` executes a slow `1.2s` fade-out (`opacity: 1` to `0` with ease `[0.25, 0.1, 0.25, 1.0]`), while `#main-content` transitions to `opacity: 1` over `1.2s` in CSS.

### 4.3. Pre-Hydration Flash (FOUC) Prevention
- To prevent Next.js from flashing the Hero section briefly during client hydration before mounting the loader:
  1. A blocking inline script is placed in the `<head>` of [layout.tsx](file:///c:/Lucide%20Tech/clothing-brand-demo/src/app/layout.tsx):
     ```javascript
     if (typeof window !== 'undefined' && sessionStorage.getItem('la_intro_played') === 'true') {
       document.documentElement.classList.add('intro-played');
     }
     ```
  2. CSS rules in [globals.css](file:///c:/Lucide%20Tech/clothing-brand-demo/src/app/globals.css) enforce `opacity: 0` on `#main-content` unless `.intro-played` is on `<html>`:
     ```css
     html:not(.intro-played) #main-content {
       opacity: 0;
       pointer-events: none;
     }
     html.intro-played #main-content {
       opacity: 1;
       pointer-events: auto;
       transition: opacity 1.2s cubic-bezier(0.25, 0.1, 0.25, 1.0);
     }
     ```
  3. The `<html>` element in [layout.tsx](file:///c:/Lucide%20Tech/clothing-brand-demo/src/app/layout.tsx) includes `suppressHydrationWarning` to suppress hydration mismatch logs caused by injecting this class server-side vs client-side.

### 4.4. Mobile Layout & Responsiveness Guidelines
- **Hero Title**: Font sized responsively (`text-7xl sm:text-8xl md:text-[11rem]`) to fit small viewports without horizontal wrap. Flanking horizontal rules in the sub-tagline are hidden on mobile using Tailwind utilities (`hidden sm:inline-block`).
- **Sub-Collections Grid**: Hover cards do not work well on touch interfaces. On mobile, once scroll progress begins (`scrollYProgress > 0.08`), collection card text (Title, Tagline, Info) fades in and stays visible permanently. A bottom-aligned dark gradient mask provides readability over the image.
- **Craft Section**: Large team photo has `rounded-2xl` borders, matching the brand's layout pattern.
- **Footer Contact Form**: A 2-column minimalist layout on desktop that collapses to 1-column on mobile.

---

## 5. Coding & Compiling Rules for Future Agents
1. **Next.js 16 Deprecations**: Avoid deprecated syntax. Always check `node_modules/next/dist/docs/` when unsure.
2. **Framer Motion Type Casts**: In Next.js 16/Turbopack, passing complex transition objects (like eases with number arrays mixed with strings) to motion elements can trigger strict TypeScript compiler complaints. Always cast custom transition values as `as any` (e.g. `transition={getCard2Transition() as any}`) to ensure compilation.
3. **Keep Animations Smooth**: When editing the loader timeline, ensure the duration of animations inside `getCard2Transition()` matches the stage time durations in the `useEffect` timeout triggers to prevent static frames or jumpy glitches.
