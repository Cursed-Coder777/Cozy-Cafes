// Preloader — manages the loading screen overlay and progress bars.
// Listens to resource loading progress and hides when ready.
import * as THREE from "three/webgpu";
import { EventEmitter } from "events";
import { Experience } from "./Experience";
import gsap from "gsap";

export class Preloader extends EventEmitter {
  constructor() {
    super();
    this.experience = Experience.getInstance();
    this.resources = this.experience.resources;

    this.preloaders = document.querySelectorAll(".preloader");
    this.progressBars = document.querySelectorAll(".preloader__progress-bar");
    this.slider = document.getElementById("compare-slider__line");

    // Wire up resource events
    this.resources.on("progress", (value) => {
      this.onLoad(value);
    });

    this.resources.on("ready", () => {
      this.playOutro();
    });
  }

  // Update progress bar widths (0-100%)
  onLoad(value) {
    this.progressBars.forEach((bar) => {
      bar.style.width = `${Math.round(value * 100)}%`;
    });
  }

  // Fade out preloader and slider line after a 1s delay
  playOutro() {
    gsap.to([...this.preloaders], {
      opacity: 0,
      duration: 0.5,
      delay: 1,
      overwrite: true,
      onComplete: () => {
        this.preloaders.forEach((p) => p.remove());
      },
    });

    gsap.to(this.slider, {
      opacity: 0,
      duration: 0.5,
      delay: 1,
      overwrite: true,
      onComplete: () => {
        this.slider.remove();
      },
    });
  }
}
