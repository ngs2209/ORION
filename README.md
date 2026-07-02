# Orion Technologies — Website

Production-ready React/TypeScript website for **Orion Technologies** ("Excellent Transmission
Solution"), a Hosur-based manufacturer of conveyor idlers, rollers, drum pulleys, and gear-box
drive units. Content and specifications were sourced directly from the company's product
brochure (idler/pulley specs, belt size chart, contact details, OEM partner brands).

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (navy + cyan brand theme in `src/styles/index.css`)
- Framer Motion (scroll reveals, stagger, page transitions, accordion, carousel)
- **Three.js** — custom WebGL hero scene (`src/components/three/RollerScene.tsx`): a 3D
  conveyor roller that auto-rotates, tilts toward the mouse, and spins faster on scroll;
  respects `prefers-reduced-motion` and is lazy-loaded so it only ships on the homepage
- React Router DOM — multi-page site (Home / Products / About / Contact) with animated route
  transitions and scroll-to-top on navigation
- Lenis (smooth scrolling)
- Lucide React + React Icons
- React Helmet Async (SEO meta, Open Graph, Twitter Card, JSON-LD)

## Pages

| Route       | Description                                                              |
|-------------|---------------------------------------------------------------------------|
| `/`         | Hero (3D scene), stats, features, product highlights, partner brands, about, testimonials, FAQ, CTA |
| `/products` | Full product range, idler & pulley specifications, belt/roller size chart |
| `/about`    | Company background, manufacturing scope, location                       |
| `/contact`  | Contact form with floating labels, validation, and real company details |

## Project structure

```
src/
 ├── components/
 │    ├── ui/           Button (magnetic hover), FloatingInput
 │    ├── layout/       Navbar (scroll-aware), Footer
 │    ├── animations/   FadeIn, Stagger, SplitText, PageTransition
 │    ├── three/        RollerScene (Three.js hero visual)
 │    ├── common/       LoadingScreen, Skeleton, SEO, ScrollToTop
 │    └── sections/     Hero, Stats, Features, Products, Partners, About,
 │                      Testimonials, FAQ, CTA, Contact
 ├── pages/             HomePage, ProductsPage, AboutPage, ContactPage
 ├── hooks/             useLenis, useScrollDirection
 ├── context/           ThemeContext (dark/light)
 ├── data/              company.ts — single source of truth for all company/product content
 └── App.tsx            Router + global providers
```

## Company details (from brochure)

- **Factory:** # 5/299, Vasantham Nagar, Begapalli, Hosur - 635 126
- **Phone:** 87540 19904 / 94435 57145
- **Email:** oriontech48@gmail.com
- **Web:** www.oriontechnologies.net.in
- **Products:** Impact Idlers, Nylon Carrying Idlers, Garland Idlers, All Type Rollers, Drum
  Tyre Gear Box, Drum Pulleys, Chillargi Chemical Supply
- **OEM drive-component partners referenced:** Siemens, ABB, Bharat Bijlee, Fenner, Crompton
  Greaves, Bonfiglioli, TGPL, Premium, JK Fenner (listed as text badges — trademarked logos were
  not reproduced as images)

All editable in one place: `src/data/company.ts`.

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build locally
npm run lint       # oxlint
```

## Deployment

**Vercel**
```bash
npm i -g vercel
vercel --prod
```

**Netlify**
```bash
npm run build
netlify deploy --prod --dir=dist
```

## Notes on assets

The brochure images supplied (factory photos, product close-ups, brand logos) are raster
photographs/trademarked logos and were not embedded as image files; their content was instead
read and converted into structured data (specs, copy, brand names) and used to populate the new
component-based design. Drop real product photography into `Hero.tsx`, `Products.tsx`, and
`About.tsx` (replacing the gradient placeholder blocks) for a fully branded visual match.
# ORION
