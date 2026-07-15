import * as THREE from 'three';
import atmosphereVert from '../shaders/atmosphere.vert?raw';
import atmosphereFrag from '../shaders/atmosphere.frag?raw';

export class AtmosphereMaterial extends THREE.ShaderMaterial {
  constructor() {
    super({
      vertexShader: atmosphereVert,
      fragmentShader: atmosphereFrag,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide, // Back side rendering creates volumetric halo depth
      depthWrite: false,
      uniforms: {
        uColor: { value: new THREE.Color('#38bdf8') },
        uGlowPower: { value: 4.5 },
        uGlowCoefficient: { value: 0.15 },
        uTime: { value: 0.0 },
        uScroll: { value: 0.0 }
      }
    });
  }

  // Uniform getter/setter bridges
  get uColor() { return this.uniforms.uColor.value; }
  set uColor(v) { this.uniforms.uColor.value = v; }

  get uGlowPower() { return this.uniforms.uGlowPower.value; }
  set uGlowPower(v) { this.uniforms.uGlowPower.value = v; }

  get uGlowCoefficient() { return this.uniforms.uGlowCoefficient.value; }
  set uGlowCoefficient(v) { this.uniforms.uGlowCoefficient.value = v; }

  get uTime() { return this.uniforms.uTime.value; }
  set uTime(v) { this.uniforms.uTime.value = v; }

  get uScroll() { return this.uniforms.uScroll.value; }
  set uScroll(v) { this.uniforms.uScroll.value = v; }
}
