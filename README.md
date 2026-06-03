# Alpha Chad's Cozy Cafes

A 3D interactive portfolio website built with Three.js (WebGPU), featuring a split-screen comparison slider showcasing two stylized 3D café scenes.

**[Live Site](https://alpha-chads-cozy-cafes.vercel.app/)** | **[Tutorial](https://youtu.be/rcts2vez3vA)**

![Page screenshot](public/media/og-image.webp)

## Overview

This is a concept portfolio website created with Blender and Three.js. It presents two parallel 3D scenes (Chad's Cafe and Capybara's Cafe) side by side with a draggable comparison slider. Users can scroll horizontally through the street, interact with clickable objects, toggle day/night mode, and play music.

## Tech Stack

| Technology | Purpose |
|---|---|
| **Three.js** (v0.183.2) | 3D rendering engine with WebGPU backend |
| **Three TSL** | Shader language used for compositor effects (wave distortion, halftone vignette) and cone light volumes |
| **Vite** (v8) | Build tool and dev server |
| **GSAP** (v3.14.2) | Animations (light fades, object scaling, trailer reveals, preloader) |
| **Howler** (v2.2.4) | Audio playback for background music |
| **lil-gui** | Debug panel for lighting controls (disabled in production) |
| **Blender** | 3D modeling — both cafe scenes created in Blender (`.glb` with Draco compression) |

## Project Structure

```
src/
  main.js                        — Entry point, creates the Experience singleton
  style.css                      — Global styles (UI panels, modals, slider, preloader, night toggle)
  styles/fonts.css               — @font-face declarations for custom fonts
  Experience/
    Experience.js                — Core orchestrator (scenes, camera, renderer, controls, world)
    Camera.js                    — Perspective camera on a camera rig
    Renderer.js                  — WebGPU renderer with custom TSL compositor (split-screen, wave distortion, halftone)
    Controls.js                  — Horizontal scroll/touch navigation + mouse parallax
    Mouse.js                     — Unified mouse/touch position tracking
    Raycaster.js                 — Click/hover interaction system for raycaster objects
    CompareSlider.js             — Draggable split-line between the two scenes
    Preloader.js                 — Loading screen with progress bars
    Utils/
      Time.js                    — RequestAnimationFrame loop emitting "update" events, live clock display
      Sizes.js                   — Window resize tracking emitting "resize" events
      Resources.js               — Asset loading manager (GLB models, textures)
      Loaders.js                 — GLTF + DRACO + ImageBitmap loader setup
      Device.js                  — Mobile device detection via user agent
      assets.js                  — Asset manifest (paths for models, textures)
    World/
      World.js                   — Worlds init after resources load, delegates to ChadCafe & CapybaraCafe
      ChadCafe.js                — Left scene: cafe with animated car, spotlights, trail reveals, interactive objects
      CapybaraCafe.js            — Right scene: cafe with sun/moon rotation, background orb, interactive objects
      NightMode.js               — Day/night toggle logic (lighting, colors, UI)
      Music.js                   — Audio playback with speaker bounce animation
```

## Features

- **Split-screen comparison** — Draggable slider between two 3D scenes with custom TSL wave distortion and halftone vignette
- **Horizontal scroll navigation** — Scroll or touch-drag to move the camera through the café street
- **Mouse parallax** — Subtle camera rotation following mouse movement
- **Interactive raycaster objects** — Clickable elements that open modals, trigger animations, play music, or open external links
- **Day/Night toggle** — Smoothly transitions lighting colors, intensities, sun/moon positions, and UI theme
- **Animated car** — A car drives through Chad's scene with rotating wheels and headlight cone volumes
- **Trail reveals** — Sequential 3D trail markers appear/disappear based on scroll progress
- **Music system** — Toggle background music with speaker bounce animation
- **Live clock** — Displays current time in both panels

## Interactive Objects

| Object | Action |
|---|---|
| Music troll | Toggle music playback |
| Beast Mode / Capybara | Play scale-up animation |
| Project modals | Open info modals with project descriptions |
| Social links (Chad side) | Open Instagram, Twitter/X, YouTube (set to your profiles) |
| Capybara contact links | Instagram, Twitter/X, YouTube |

## Day/Night Theme

Click the toggle switch in either panel to switch between day and night modes. This changes:
- Ambient and directional light colors/intensities
- Sun position and target
- Background sky color
- UI modal and preloader colors
- Slider line and handle colors
- Cafe-specific elements (spotlights, headlights, sun/moon rotation)

## Credits

- [Music - Let's Get it On](https://youtu.be/x6QZn9xiuOE)
- [Music - Cartoon](https://youtu.be/isGaq0fvCCI)
- [Fonts - Blambot](https://blambot.com/)
- [Bruno Simon's Three.js Journey Course](https://threejs-journey.com/)

## Development

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
```

## Notes

- Online 3D compression tools may alter object scale values — verify after compression
- Extra renderer `init()` call in Experience.js (referenced in README)

## Areas for Improvement

- Better animations and interactions
- Performance monitoring
- Instancing repetitive geometry (fences, lights, building segments)
