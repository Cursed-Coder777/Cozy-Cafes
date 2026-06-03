# Project: Alpha Chad's Cozy Cafes

## Tech Stack
- Three.js v0.183.2 (WebGPU) with TSL shaders
- Vite v8 (build tool)
- GSAP v3.14 (animations)
- Howler v2.2 (audio)
- ES modules (type: "module" in package.json)

## Architecture
- Singleton pattern: `Experience.getInstance()` returns the single Experience instance
- Event-driven: Time emits "update", Sizes emits "resize", Resources emits "progress"/"ready"
- Two scenes (sceneA = Chad, sceneB = Capybara) rendered to separate render targets
- Custom TSL compositor combines them with split-screen slider effect

## Key Modules
- `src/main.js` — entry point, creates `new Experience()`
- `src/Experience/Experience.js` — orchestrator that initializes all systems
- `src/Experience/Renderer.js` — WebGPU renderer with compositor shader
- `src/Experience/World/ChadCafe.js` — left scene objects and logic
- `src/Experience/World/CapybaraCafe.js` — right scene objects and logic
- `src/Experience/World/NightMode.js` — day/night toggle
- `src/Experience/World/Music.js` — audio playback

## Conventions
- Imports use `"three/webgpu"` not `"three"`
- TSL nodes imported from `"three/tsl"`
- Classes use `static getInstance()` for singleton access
- camelCase naming for methods and variables
- CSS custom properties for theming (day-theme/night-theme)

## Dev Commands
```bash
npm run dev      # Start dev server (--host flag)
npm run build    # Production build
npm run preview  # Preview build
```

## Build Output
- Output goes to `dist/` (handled by Vite)

## Notes
- WebGPU renderer requires browser support
- Draco compression for GLB models (decoder in `/public/draco/`)
- Social links may need updating to actual profiles
