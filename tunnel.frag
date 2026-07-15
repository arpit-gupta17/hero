uniform float uTime;
uniform float uScroll;
uniform vec3 uTunnelColor;

varying float vProgress;
varying float vSplineId;
varying float vDepth;
varying vec3 vRandoms;
varying float vAlpha;

void main() {
  // Circular point shape
  vec2 pc = gl_PointCoord - vec2(0.5);
  float dist = length(pc);

  if (dist > 0.5) {
    discard;
  }

  float glow = smoothstep(0.5, 0.0, dist);
  glow = pow(glow, 1.5);

  // Compute flowing wave progress
  // Every spline flows at a slightly different speed (based on randoms.x)
  // and has a random initial phase offset (based on randoms.z)
  float speed = 0.25 + vRandoms.x * 0.18;
  float flowProgress = fract(vProgress - uTime * speed + vRandoms.z);

  // Pulse "heads" and "trails" along the splines
  // Create a sharp high-intensity head and a fading trail
  float headGlow = smoothstep(0.08, 0.0, flowProgress); // Sharp front
  float trailGlow = smoothstep(0.4, 0.08, flowProgress) * 0.35; // Soft trailing tail
  
  float flowIntensity = headGlow + trailGlow;

  // Add a very subtle static wireframe background glow so the tunnel structure is always visible
  float staticGlow = 0.045 * (1.0 - vProgress); // Fades out as it converges to Earth

  // Combine intensities
  float finalGlow = (flowIntensity * 0.95 + staticGlow);

  // Deep blue gradient fading out at both ends of the tunnel
  // Converges at Earth (progress=1.0) and starts far away (progress=0.0)
  float boundaryFade = smoothstep(0.0, 0.15, vProgress) * smoothstep(1.0, 0.85, vProgress);

  // Scroll transition: tunnel dissolves rapidly
  float scrollFade = clamp(1.0 - uScroll * 3.5, 0.0, 1.0);

  // Combine opacities
  float alpha = glow * finalGlow * boundaryFade * vAlpha * scrollFade;

  if (alpha < 0.015) {
    discard;
  }

  // Energy color (neon cyan-blue)
  vec3 neonBlue = mix(uTunnelColor, vec3(0.6, 0.9, 1.0), headGlow * 0.6);

  gl_FragColor = vec4(neonBlue, alpha);
}
