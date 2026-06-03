// Mouse — tracks normalized mouse/touch position across the viewport.
// Values range from -1 to 1 (x: left→right, y: bottom→top).
import * as THREE from "three/webgpu";
import { Experience } from "./Experience";

export class Mouse {
  constructor() {
    this.experience = Experience.getInstance();
    this.instance = new THREE.Vector2(0, 0);
    this.init();
  }

  init() {
    window.addEventListener("mousemove", (e) => {
      this.instance.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.instance.y = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    window.addEventListener("touchmove", (e) => {
      if (this.experience.isDraggingSlider) return;
      const touch = e.touches[0];
      this.instance.x = (touch.clientX / window.innerWidth) * 2 - 1;
      this.instance.y = -(touch.clientY / window.innerHeight) * 2 + 1;
    });

    window.addEventListener("touchstart", (e) => {
      if (this.experience.isDraggingSlider) return;
      const touch = e.touches[0];
      this.instance.x = (touch.clientX / window.innerWidth) * 2 - 1;
      this.instance.y = -(touch.clientY / window.innerHeight) * 2 + 1;
    });
  }
}
