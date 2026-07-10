# YourCompany — Chemical & Cosmetic Solutions

A responsive, client-facing company profile website for a B2B chemical and cosmetic raw-material supplier. The site is built as a static React + Vite application, styled with Tailwind CSS, and configured for Vercel.

## Run locally

Requirements: Node.js 22 and npm.

```bash
npm install
npm run dev
```

Vite will print the local URL in your terminal. Open that URL in a browser when you are ready.

## Production build

```bash
npm run build
npm run preview
```

The production bundle is written to `dist/`.

## Deploy to Vercel

### Option 1: Vercel dashboard

1. Push this folder to a Git repository.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel detects the included `vercel.json` configuration.
4. Deploy. The build command is `npm run build` and the output directory is `dist`.

### Option 2: Vercel CLI

```bash
npx vercel
npx vercel --prod
```

Vercel's deployment hostname is injected automatically into the social metadata during its build. For a custom domain or another hosting provider, provide the public site URL when building:

```bash
VITE_SITE_URL=https://www.yourcompany.com npm run build
```

Update the placeholder company name, contact details, metrics, certification scope, and `yourcompany.com` entries before a real production launch.

## Included interactions

- Sticky desktop navigation with a product dropdown
- Responsive mobile navigation with an expandable product menu
- Smooth section navigation and active-section feedback
- Chemical, cosmetic, and all-product filters
- Clickable product cards with accessible detail dialogs
- Clickable certification cards with document-request actions
- Reusable inquiry form in both the page and a dialog
- Required-field and email validation with inline errors
- Simulated submission, loading state, form reset, and success confirmation
- Keyboard-friendly dialogs, escape-to-close, focus management, and reduced-motion support

## Project structure

```text
src/
  components/   Page sections, navigation, form, and reusable dialog
  data/         Product, service, certification, and company content
  App.jsx       Page composition and interaction state
  index.css     Tailwind import and shared design styles
public/
  images/       Local website photography
  og.png        Social sharing card
vercel.json     Vercel build configuration
```

## Photography credits

- Hero laboratory/cosmetic image: [Ana Frontzek on Pexels](https://www.pexels.com/photo/a-bottle-of-skin-care-cream-on-a-white-surface-28117003/)
- Cosmetic formulation image: [Jonathan Borba on Pexels](https://www.pexels.com/photo/hands-in-gloves-holding-tube-and-spoon-with-cream-15831825/)
- Industrial facility image: [Theo Marjoram on Unsplash](https://unsplash.com/photos/modern-industrial-building-exterior-with-loading-docks-V2GZeHNwP5w)
- Laboratory quality-control image: [Nathan Rimoux on Unsplash](https://unsplash.com/photos/laboratory-glassware-is-seen-in-a-scientific-experiment-H_w_0xZwZ0w)

The social preview card in `public/og.png` is an original project asset.
# Company-Profile-Demo-Sol
