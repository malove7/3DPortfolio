# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server (exposed on all network interfaces via --host)
npm run build     # Type-check with tsc then bundle with Vite
npm run lint      # Run ESLint
npm run preview   # Preview production build locally
```

There are no tests in this project.

## Architecture

This is a React + TypeScript + Vite portfolio site. The central feature is an interactive 3D character rendered with Three.js that animates as the user scrolls and moves their mouse.

### Entry flow

`App.tsx` wraps everything in `LoadingProvider` (which shows a loading screen while the 3D model loads), then lazy-loads `MainContainer` and `CharacterModel` in parallel.

### Two parallel rendering layers

1. **DOM layer** — `MainContainer` renders all page sections (`Landing`, `About`, `WhatIDo`, `Career`, `Work`, `TechStack`, `Contact`) inside GSAP's `ScrollSmoother` wrapper (`#smooth-wrapper > #smooth-content`). On desktop (>1024px), the 3D character floats fixed above the DOM; on mobile it's embedded inside `Landing`.

2. **WebGL layer** — `src/components/Character/Scene.tsx` creates a raw Three.js `WebGLRenderer` (no R3F), appends its canvas to a ref div, and runs its own `requestAnimationFrame` loop. The character's head bone (`spine006`) tracks the mouse on every frame.

### 3D model pipeline

The GLTF model is stored encrypted at `public/models/character.enc`. On load, `utils/decrypt.ts` fetches it and decrypts it using AES-CBC (key: `"MyCharacter12"`, derived via SHA-256) with the Web Crypto API, creates a blob URL, then feeds it to `GLTFLoader` with Draco compression (`/draco/` decoder served from `public/draco/`). `public/models/encrypt.cjs` is the companion script used to encrypt the model file.

### Animation system

Animations are split across two files:

- **`src/components/utils/GsapScroll.ts`** — GSAP `ScrollTrigger` timelines that move the camera, rotate the character, and show/hide DOM sections as the user scrolls. `setCharTimeline` handles the character/camera; `setAllTimeline` handles other sections (Career, etc.).
- **`src/components/Character/utils/animationUtils.ts`** — character-specific GSAP animations (idle typing loop, intro sequence, hover effects). Uses bone names from `src/data/boneData.ts`.
- **`src/components/utils/initialFX.ts`** — fires once after loading completes; runs GSAP `SplitText` entrance animations on landing text.

### GSAP plugins

The project uses `gsap-trial` for `SplitText` and `ScrollSmoother` — **these cannot be used on a publicly hosted site**. For deployment, replace `gsap-trial` with Club GSAP plugins. See https://gsap.com/docs/v3/Installation/.

### Responsive behavior

`MainContainer` tracks `window.innerWidth > 1024` (desktop breakpoint). The 3D character and `TechStack` section are desktop-only. Many GSAP timelines in `GsapScroll.ts` and `animationUtils.ts` also branch on this same 1024px breakpoint.

### Context

`src/context/LoadingProvider.tsx` exposes `useLoading()` — provides `isLoading`, `setIsLoading`, and `setLoading(percent)`. The `Loading` component reads `percent` to show a progress indicator. `Scene.tsx` drives this via `setProgress` from `Loading.tsx`.
