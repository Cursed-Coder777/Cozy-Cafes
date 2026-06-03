// Camera setup — creates a perspective camera mounted on a camera rig group.
// The rig sits in scene A (shared by both scenes) with a fixed rotation.
import * as THREE from "three/webgpu";
import { Experience } from "./Experience";
import { OrbitControls } from "three/examples/jsm/Addons.js";

export class Camera {
  constructor() {
    this.experience = Experience.getInstance();
    this.init();
  }

  init() {
    // Perspective camera with 38° FOV
    this.instance = new THREE.PerspectiveCamera(
      38,
      this.experience.sizes.aspect,
      0.1,
      1000,
    );

    // Camera rig — a Group that the camera is attached to.
    // The rig moves horizontally for scroll; the camera itself has parallax offsets.
    this.cameraRig = new THREE.Group();
    this.cameraRig.position.set(
      14.34083105685984,
      1.901879757652369,
      1.2686006038571627,
    );
    this.instance.position.set(0, 0, 0);
    this.cameraRig.rotation.y = Math.PI / 2;

    this.cameraRig.add(this.instance);
    this.experience.sceneA.add(this.cameraRig);
  }

  setOrbitControls() {
    this.controls = new OrbitControls(this.instance, this.experience.canvasElement);
    this.controls.enableDamping = true;
    this.controls.target.set(
      0.4051429723729012,
      1.3590488890595496,
      1.0787116613594163,
    );
  }

  resize() {
    this.instance.aspect = this.experience.sizes.aspect;
    this.instance.updateProjectionMatrix();
  }

  update() {
    if (this.controls) this.controls.update();
  }
}
