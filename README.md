# Meera Works — Responsive Marketing Landing Page

A mobile-first, single-page React landing page for Meera Works, built with Vite and Tailwind CSS. The implementation follows the supplied brand specification, approved copy, and desktop/mobile design references.

## Features

- Responsive header with an accessible mobile navigation toggle
- Hero section with approved marketing copy and supplied workspace illustration
- Three feature cards rendered from the supplied content data
- Semantic `header`, `nav`, `main`, `section`, `article`, and `footer` elements
- Keyboard-visible focus states and reduced-motion support
- Anchor navigation for Home, Features, and About
- No external trackers, registration integration, or third-party assets

## Requirements

- Node.js 22 LTS (or a compatible current Node.js release)
- npm

## Install and run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Project structure

```text
src/
  App.jsx
  content.json
  main.jsx
  styles.css
public/
  assets/
    logo.svg
    workspace.svg
```

## Dependencies

- React 18.3.1
- React DOM 18.3.1
- Vite 5.4.21
- Tailwind CSS 3.4.17
- PostCSS 8.4.49
- Autoprefixer 10.4.20

## Notes

The site is a static marketing landing page. No registration, checkout, backend, analytics, or external asset integration is included in the supplied brief.
