# Rishi Pandey — Interactive 3D Coastal Metropolis Portfolio

A full-screen cinematic 3D frame-sequence developer portfolio for **Rishi Pandey** (Full Stack Developer • B.Tech CSE), built with **React + Vite**, **GSAP + ScrollTrigger**, **Framer Motion**, and a custom **1,790-frame WebP sprite-sheet rendering engine**.

## Key Features
- **Continuous Opening Video Loader**: Plays the coastal boulevard entry video until all sprite-sheet assets reach `100%`.
- **Unified 60fps Frame-Sequence Engine (`FrameSequenceStage`)**: Renders 1,790 frames packed into 448 `2x2` WebP sprite sheets (`public/sequence/`) with a bounded LRU sheet cache and priority stale-dropping queue.
- **Stabilized 5-Second Ambient City Loop**: Helicopter, road traffic, bay boats, and terrace holograms animate continuously while building hotspots (`SKILLS`, `ABOUT ME`, `PROJECTS`, `CONTACT`) remain locked to their exact illuminated text labels.
- **Slow Cinematic Building Zoom & Chronological Scroll Journey**: Clicking any city landmark zooms smoothly into its close-up frame before opening its section; scrolling follows the full video sequence through the night rooftop infinity pool and clickable `LET'S BUILD SOMETHING GREAT` social hologram (`GitHub`, `LinkedIn`, `Email`).
- **Verified Profile & Projects**: Populated strictly from Rishi Pandey's resume and GitHub repositories (`SkinAI`, `SmartCredit`, `HireSense AI`, `EduPredict`, `Smart Research Paper Analyzer`, `TrustDesk AI`, and more).

## Run Locally
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```
