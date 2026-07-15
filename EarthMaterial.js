import * as THREE from 'three';
import earthVert from '../shaders/earth.vert?raw';
import earthFrag from '../shaders/earth.frag?raw';

export class EarthMaterial extends THREE.ShaderMaterial {
  constructor() {
    super({
      vertexShader: earthVert,
      fragmentShader: earthFrag,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0.0 },
        uMouse: { value: new THREE.Vector2(0.0, 0.0) },
        uScroll: { value: 0.0 },
        uSize: { value: 12.0 },
        uIntroProgress: { value: 0.0 },
        uCoreColor: { value: new THREE.Color('#051336') },
        uGlowColor: { value: new THREE.Color('#38bdf8') },
        uAtmosphereColor: { value: new THREE.Color('#8b5cf6') }
      }
    });
  }

  // Uniform getter/setter bridges for compatibility with both R3F JSX props
  // and direct property access patterns
  get uTime() { return this.uniforms.uTime.value; }
  set uTime(v) { this.uniforms.uTime.value = v; }

  get uScroll() { return this.uniforms.uScroll.value; }
  set uScroll(v) { this.uniforms.uScroll.value = v; }

  get uSize() { return this.uniforms.uSize.value; }
  set uSize(v) { this.uniforms.uSize.value = v; }

  get uIntroProgress() { return this.uniforms.uIntroProgress.value; }
  set uIntroProgress(v) { this.uniforms.uIntroProgress.value = v; }

  get uMouse() { return this.uniforms.uMouse.value; }
  set uMouse(v) { this.uniforms.uMouse.value = v; }

  get uCoreColor() { return this.uniforms.uCoreColor.value; }
  set uCoreColor(v) { this.uniforms.uCoreColor.value = v; }

  get uGlowColor() { return this.uniforms.uGlowColor.value; }
  set uGlowColor(v) { this.uniforms.uGlowColor.value = v; }

  get uAtmosphereColor() { return this.uniforms.uAtmosphereColor.value; }
  set uAtmosphereColor(v) { this.uniforms.uAtmosphereColor.value = v; }
}
