# ANVAYA — Standalone Cinematic Presentation

A completely independent, standalone cinematic technology explainer web application for **ANVAYA** (Seva First Innovation Challenge).

## Stack
- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- Framer Motion
- Lucide Icons

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Optional Local Voice-Over Audio
By default, the presentation uses browser Web Speech API text-to-speech with synchronized captions. To use custom pre-recorded narration audio, place MP3 files at:
`public/audio/scene-01.mp3` through `public/audio/scene-13.mp3`.

## Independent Static Deployment
The `dist/` directory is completely self-contained with relative asset paths (`base: './'`) and SPA routing fallback (`public/_redirects`), ready for any static hosting platform (Netlify, Cloudflare Pages, Vercel, GitHub Pages, or an S3/Nginx static bucket).
