<p align="right"><a href="./README.md">中文</a> | <strong>English</strong></p>

# Edgar’s Portfolio

> An interactive 3D developer portfolio built with **React 19, React Three Fiber, Three.js, GSAP, and Vite**. Walk down a hand-painted corridor to explore the About, Gallery, Studio, and Contact rooms.

Edgar (张万江) adapted this site from an open-source portfolio template by [Tomasz “ITom” Szmajda](https://itomdev.com). The site’s writing, featured projects, and personal information have been replaced with Edgar’s own material.

## ✨ Technology

- **React 19 and React Router v7** provide the application framework and synchronize the URL with the current 3D room.
- **React Three Fiber and Three.js** render the walkable corridor, rooms, and hand-painted textures.
- **@react-three/drei and postprocessing** handle camera controls, post-processing, and performance monitoring.
- **GSAP and ScrollTrigger** drive scroll-based storytelling, paint-reveal transitions, and card flips.
- **Vite 7** provides the build system and development server.
- **Sanity** is an optional headless CMS. The app uses local `FALLBACK` data when Sanity is not configured.

## 🚀 Run locally

```bash
# 1. Install dependencies (Node.js 20+ required)
npm install

# 2. Start the development server
npm run dev

# 3. Build and preview the production version
npm run build
npm run preview
```

The high-resolution hand-painted textures can make the first local load slower. Use `build` and `preview` to assess loading times and performance.

## 🗂️ Project layout

```
src/
├── components/canvas/        # 3D scenes (corridor, four rooms, background)
│   ├── corridor/             # Walkable corridor, doors, hero text
│   ├── rooms/                # About / Gallery / Studio / Contact
│   └── shaders/              # Custom GLSL, including the paint-reveal effect
├── components/ui/            # DOM overlays for navigation, map, audio, and accessibility
├── context/                  # Global state for scenes, audio, and achievements
├── hooks/                    # useDocumentMeta, useSanityData, and other hooks
├── i18n/                     # Chinese and English localization
└── config/                   # Sanity configuration and texture preload list
```

## 📦 Featured projects

The portfolio features projects from Edgar’s public GitHub account. [github.com/Edgarzwj](https://github.com/Edgarzwj)

- **一太刀 One Strike** is a mobile browser game about a samurai, with pixel art inspired by ink painting.
- **deaify** is an algorithm-focused toolkit for refining AI-generated code and text.
- **novel-to-script** adapts novels into screenplays using AI.
- **flowboard** is a single-file, dependency-free whiteboard for real-time collaboration.
- **Workhour Ledger** is a single-file offline tool for tracking expenses and calculating effective hourly pay.
- **Speech Atlas** is a learning path for automatic speech recognition.

## 🛰️ Deployment

The production build consists of static files. Deploy it to a static host such as GitHub Pages, Vercel, Netlify, or an object storage service.

## ⚠️ Copyright and assets

- The code is under the MIT license. See `LICENSE`.
- **Tomasz Szmajda owns the copyright to the template’s hand-painted textures, illustrations, and 3D assets.** Edgar supplied the site’s writing, featured projects, and personal information. This repository is intended for adaptation and study. Replace the template assets with your own before displaying the portfolio publicly or using it for a commercial presentation.
