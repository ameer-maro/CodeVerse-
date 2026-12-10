<p align="center"><img src="public/codeverse-mark-animated.svg" width="72" alt="Animated CodeVerse cube logo" /></p>

# CodeVerse

**Every line builds a universe.** CodeVerse turns a public GitHub repository into an interactive, procedural 3D city. Repository facts come from GitHub's public REST API; the scene is generated in the browser with React Three Fiber.

![CodeVerse cinematic experience](public/codeverse-tour.gif)

The animation records browser captures of the landing page and repository explorer. The current site includes the real-time tower construction introduction.

### Screenshots

| Cinematic landing page | Live repository explorer |
| --- | --- |
| ![CodeVerse landing page](public/codeverse-preview.jpg) | ![CodeVerse repository explorer](public/codeverse-explorer.jpg) |

## What works

- Cinematic, responsive landing page with a procedural Three.js city, orbital ring, star field, architectural windows, bloom, fog and lighting.
- Interactive live-code wallpaper using one Canvas 2D layer: pointer-activated source fragments, fading trails, touch ripples, subtle links and particles, with adaptive density and reduced-motion support.
- Eight-second rendered tower construction intro with foundation strike, staged steel/glass assembly, city awakening, skip/replay, muted sound cue and reduced-motion bypass.
- Dark and light theme switch with saved preference.
- Smooth Lenis scrolling and GSAP ScrollTrigger section choreography.
- Public GitHub repository validation, metadata, languages and recursive file tree retrieval.
- Repository-derived procedural city layout with deterministic file placement, file-size-based height, and extension color mapping.
- Explorer file search and extension filter, file selection, source preview for files up to 120 KB, GitHub file links, repository stats and language breakdown.
- Camera orbit controls, scene reset, fullscreen, screenshot action, responsive explorer panels, reduced motion styling.
- On-demand recent commits and contributor lists retrieved from GitHub. Selecting a commit loads its actual tree and reconstructs the city.
- Clear handling for invalid or unavailable repositories, GitHub rate limits, oversized source previews and GitHub's truncated recursive tree responses.

The explorer now places files in deterministic folder districts, resolves links from imports in retrieved source files, and can load historical commit trees on demand. Repository comparison and full added/removed particle transitions are not implemented yet. The construction chapter uses five real-time 3D stages with reversible scroll-driven floor assembly. The introduction and hero also use real-time 3D. Recent commit messages and public contributors are retrieved on demand. A truncated GitHub tree is marked as incomplete. No repository metrics are fabricated.

## Architecture

```mermaid
flowchart LR
  UI[React UI] --> API[GitHub REST API]
  API --> META[Repository metadata]
  API --> TREE[Default branch recursive tree]
  API --> SRC[Selected source file]
  META --> MODEL[Deterministic repository model]
  TREE --> MODEL
  MODEL --> R3F[React Three Fiber scene]
  R3F --> THREE[Three.js materials, geometry and lighting]
  SCROLL[Lenis scroll] --> GSAP[GSAP ScrollTrigger]
  GSAP --> UI
```

### Scene mapping

| Repository data | City representation |
|---|---|
| File | Building |
| File size | Building height (bounded for the scene) |
| File extension | Emissive building color |
| Parent folder and stable path | Reproducible district and building position |
| Selected file | Highlighted structure and source panel |

## Stack

![React](https://img.shields.io/badge/React-2024D8?logo=react&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Three.js](https://img.shields.io/badge/Three.js-black?logo=threedotjs&logoColor=white) ![R3F](https://img.shields.io/badge/React_Three_Fiber-000000?logo=react&logoColor=white) ![GSAP](https://img.shields.io/badge/GSAP-88CE02?logo=greensock&logoColor=black) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)

## Run locally

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

The app uses unauthenticated GitHub REST endpoints in the browser. GitHub applies unauthenticated rate limits, so busy periods may temporarily prevent repository retrieval. No access token is stored or required.

## Vercel

Import the repository as a Vite project. Vercel detects the build command `npm run build` and output directory `dist`; no server-side secrets are required.

## Developer

Created by [Ameer Marwan](https://github.com/ameer-maro).
