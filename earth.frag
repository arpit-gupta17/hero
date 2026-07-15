uniform vec3 uCoreColor;
uniform vec3 uGlowColor;
uniform vec3 uAtmosphereColor;
uniform float uTime;
uniform float uScroll;

varying vec3 vPosition;
varying float vLayer;
varying float vDepth;
varying float vAlpha;

void main() {
  // Make the point circular and apply soft falloff
  vec2 pc = gl_PointCoord - vec2(0.5);
  float dist = length(pc);
  
  if (dist > 0.5) {
    discard;
  }
  
  // Exponential glow profile for soft particles
  float glowIntensity = smoothstep(0.5, 0.1, dist);
  glowIntensity = pow(glowIntensity, 1.8);

  // Core, Glow, and Atmosphere layer colors
  vec3 color = vec3(0.0);
  float layerAlpha = 1.0;

  if (vLayer == 0.0) {
    // Dense core (deep violet-blue)
    color = uCoreColor;
    layerAlpha = 0.85;
  } else if (vLayer == 1.0) {
    // Glow layer (vibrant blue)
    color = uGlowColor;
    layerAlpha = 0.55;
  } else {
    // Atmosphere layer (ambient sky-blue/purple)
    color = uAtmosphereColor;
    layerAlpha = 0.35;
  }

  // Calculate spherical Fresnel (glow stronger on the outer edges)
  // vPosition is displaced but roughly centered at 0,0,0
  vec3 normal = normalize(vPosition);
  vec3 viewDir = vec3(0.0, 0.0, 1.0); // Simple forward camera projection vector
  float ndotv = max(dot(normal, viewDir), 0.0);
  float fresnel = pow(1.0 - ndotv, 3.0); // High power for sharp rim glow

  // Edge enhancement
  color += uAtmosphereColor * fresnel * 1.5;

  // Attenuate alpha based on depth
  // Fade out back-side particles to create depth layering
  float depthFade = smoothstep(5.0, 1.5, normal.z); // Fade back-facing particles
  
  // Pulse opacity over time
  float pulse = sin(uTime * 2.0 + vPosition.x * 2.0) * 0.15 + 0.85;

  // Scroll fade: fade out Earth glow when scrolling down
  float scrollFade = clamp(1.0 - uScroll * 1.8, 0.05, 1.0);

  // Combine opacities
  float finalAlpha = glowIntensity * layerAlpha * depthFade * pulse * vAlpha * scrollFade;

  // Prevent drawing completely transparent pixels to save fill rate
  if (finalAlpha < 0.01) {
    discard;
  }

  gl_FragColor = vec4(color, finalAlpha);
}
