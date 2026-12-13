<h1 align="center">Independence Day Digital Card</h1>
<p align="center">An animated, mobile-first digital profile card with a glassmorphism UI, tricolour accents and a shareable QR code.</p>

<p align="center">
  <a href="https://github.com/ahmad2techmaestro/independence-day-card/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/ahmad2techmaestro/independence-day-card/actions/workflows/ci.yml/badge.svg"></a>
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white">
  <img alt="Framer Motion" src="https://img.shields.io/badge/Framer%20Motion-13-0055FF">
</p>

## Features

- Glass-style profile card with photo, role and one-tap contact rows (copy / call / email / WhatsApp)
- Social links: LinkedIn, GitHub, Instagram, X, WhatsApp
- Animated flag, rotating Ashoka Chakra, floating particles and a pointer-driven 3D tilt + spotlight
- Scannable QR code of the card URL, with Share and Copy Link actions and toast feedback
- Respects `prefers-reduced-motion`; tilt/parallax are disabled on touch devices
- Open Graph / Twitter meta tags for rich link previews

## Tech stack

| Area | Tools |
| ---- | ----- |
| UI | React 19, Framer Motion, react-icons, qrcode.react |
| Build | Vite 8 with `@vitejs/plugin-react` |
| Lint / CI | Oxlint, GitHub Actions (`npm ci`, lint, build) |

## Project structure

```
src/
├── components/   BrandPanel, ProfileHeader, ContactList, SocialLinks, QRCodeCard,
│                 ActionBar, AnimatedFlag, AshokaChakra, Background, Particles, Toast, GlassCard
├── hooks/        useCopyToClipboard, useMagnetic, usePointerTilt, usePointerParallax
├── data/         profile.js  (all personal details live here)
├── config.js     CARD_URL (deployed URL used for QR / share)
├── App.jsx, main.jsx, index.css
public/           favicon + og-preview.jpg
```

## Getting started

```sh
npm install
npm run dev       # http://localhost:5173
npm run lint
npm run build     # outputs dist/
npm run preview
```

### Make it your own

1. Edit `src/data/profile.js` (name, role, phone, email, links) and replace `src/assets/profile-photo.jpg`.
2. Set `CARD_URL` in `src/config.js` to your deployed address (otherwise the current page URL is used).
3. Update the absolute `og:image` URL in `index.html` after deploying.

Any static host works (Vercel, Netlify, GitHub Pages) with build command `npm run build` and output directory `dist`.

## Screenshots

_Add desktop and mobile screenshots here (`docs/`)._

## Roadmap

- Light theme toggle
- vCard (.vcf) download button
- Multi-language greeting (English / Hindi / Urdu)

## Credits

Designed and built by Shah Ahmad Raza. Scaffolded from the official Vite React template; fonts (Fraunces, Manrope, Space Grotesk) are loaded from Google Fonts under the SIL OFL.
