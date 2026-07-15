uniform vec3 uColor;
uniform float uGlowPower;
uniform float uGlowCoefficient;
uniform float uTime;
uniform float uScroll;

varying vec3 vNormal;
varying vec3 vViewPosition;

void main() {
  vec3 normal = normalize(vNormal);
  vec3 viewDir = normalize(vViewPosition);

  // Compute Fresnel rim glow (glow is higher where the normal is perpendicular to camera view)
  float intensity = pow(uGlowCoefficient - dot(normal, viewDir), uGlowPower);

  // Volumetric blue glow breathing animation
  float breathing = sin(uTime * 1.2) * 0.12 + 0.88;
  intensity *= breathing;

  // Scroll transition: fade out glow when moving to Insights
  float scrollFade = clamp(1.0 - uScroll * 1.8, 0.0, 1.0);
  intensity *= scrollFade;

  // Render glow color
  gl_FragColor = vec4(uColor, intensity);
}
