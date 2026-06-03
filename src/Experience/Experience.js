// Orchestrator — singleton that initializes all systems: scenes, time, camera, renderer,
// controls, raycaster, resources, preloader, world, and starts the update/resize loops.
import * as THREE from "three/webgpu";
import { Time } from "./Utils/Time";
import { Sizes } from "./Utils/Sizes";
import { Camera } from "./Camera";
import { Renderer } from "./Renderer";
import { World } from "./World/World";
import { Resources } from "./Utils/Resources";
import { Controls } from "./Controls";
import { Mouse } from "./Mouse";
import { Raycaster } from "./Raycaster";
import { Device } from "./Utils/Device";
import { Preloader } from "./Preloader";
import { CompareSlider } from "./CompareSlider";

export class Experience {
  // Singleton accessor — returns the single instance or creates one
  static getInstance() {
    return Experience.instance;
  }

  constructor() {
    if (Experience.instance) return Experience.instance;
    Experience.instance = this;
    this.init();
  }

  async init() {
    this.canvasElement = document.getElementById("experience-canvas");
    this.isDraggingSlider = false;

    // Two scenes: A = Chad (left), B = Capybara (right)
    this.sceneA = new THREE.Scene();
    this.sceneB = new THREE.Scene();

    // Initialize all systems in dependency order
    this.time = new Time();           // RAF loop
    this.device = new Device();       // Mobile detection
    this.sizes = new Sizes();         // Window resize
    this.camera = new Camera();       // Perspective camera on rig
    this.renderer = new Renderer();   // WebGPU renderer (must await init)
    this.mouse = new Mouse();         // Mouse/touch position
    this.controls = new Controls();   // Scroll/mouse parallax
    this.raycaster = new Raycaster(); // Click/hover interaction
    await this.renderer.init();

    this.compareSlider = new CompareSlider(); // Split-screen slider UI
    this.resources = new Resources();         // Asset loader
    this.preloader = new Preloader();         // Loading screen
    this.world = new World();                 // Scene content (waits for resources)

    // Wire up the main loop and resize handler
    this.time.on("update", () => { this.update(); });
    this.sizes.on("resize", () => { this.resize(); });
  }

  resize() {
    this.camera.resize();
    this.renderer.resize();
  }

  update() {
    this.world.update();
    this.renderer.update();
    this.camera.update();
    this.raycaster.update();
    this.controls.update();
  }
}
