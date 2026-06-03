// Device — detects mobile devices via user agent string.
// Used by Controls to disable mouse parallax on touch devices.
import * as THREE from "three/webgpu";

export class Device {
  constructor() {
    this.isMobileDevice = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    );
  }
}
