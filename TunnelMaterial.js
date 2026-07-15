import * as THREE from 'three';
import tunnelVert from '../shaders/tunnel.vert?raw';
import tunnelFrag from '../shaders/tunnel.frag?raw';

export class TunnelMaterial extends THREE.ShaderMaterial {
  constructor() {
    super({
      vertexShader: tunnelVert,
      fragmentShader: tunnelFrag,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0.0 },
        uMouse: { value: new THREE.Vector2(0.0, 0.0) },
        uScroll: { value: 0.0 },
        uTunnelProgress: { value: 0.0 },
        uTunnelColor: { value: new THREE.Color('#38bdf8') }
      }
    });
  }

  // Uniform getter/setter bridges
  get uTime() { return this.uniforms.uTime.value; }
  set uTime(v) { this.uniforms.uTime.value = v; }

  get uScroll() { return this.uniforms.uScroll.value; }
  set uScroll(v) { this.uniforms.uScroll.value = v; }

  get uTunnelProgress() { return this.uniforms.uTunnelProgress.value; }
  set uTunnelProgress(v) { this.uniforms.uTunnelProgress.value = v; }

  get uMouse() { return this.uniforms.uMouse.value; }
  set uMouse(v) { this.uniforms.uMouse.value = v; }

  get uTunnelColor() { return this.uniforms.uTunnelColor.value; }
  set uTunnelColor(v) { this.uniforms.uTunnelColor.value = v; }
}
