uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;
uniform float uSize;
uniform float uIntroProgress;

attribute vec3 aRandom; // [phase, speed, seed]
attribute float aLayer; // 0: Core, 1: Glow, 2: Atmosphere

varying vec3 vPosition;
varying float vLayer;
varying float vDepth;
varying float vAlpha;

// Simplex 3D noise generator (Ashima Arts)
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

float snoise(vec3 v){
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 =   v - i + dot(i, C.xxx) ;

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - D.yyy;

  i = mod(i, 289.0 ); 
  vec4 p = permute( permute( permute( 
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

  float n_ = 1.0/7.0;
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                dot(p2,x2), dot(p3,x3) ) );
}

// Curl noise vector function
vec3 curlNoise(vec3 p_pos, float time) {
  float e = 0.08;
  float dx = snoise(p_pos + vec3(e, 0.0, 0.0) + time) - snoise(p_pos - vec3(e, 0.0, 0.0) + time);
  float dy = snoise(p_pos + vec3(0.0, e, 0.0) + time) - snoise(p_pos - vec3(0.0, e, 0.0) + time);
  float dz = snoise(p_pos + vec3(0.0, 0.0, e) + time) - snoise(p_pos - vec3(0.0, 0.0, e) + time);
  return normalize(vec3(dy - dz, dz - dx, dx - dy));
}

// Rotation matrix utility
mat3 rotationY(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat3(
    c, 0.0, -s,
    0.0, 1.0, 0.0,
    s, 0.0, c
  );
}

void main() {
  vLayer = aLayer;
  
  // Base sphere rotation
  // Rotates with time, scroll progress, and mouse parallax
  float angle = uTime * 0.06 + uScroll * 1.5 + uMouse.x * 0.15;
  mat3 rotMatrix = rotationY(angle);
  vec3 rotatedPos = rotMatrix * position;

  // Add layer-specific breathing and displacements
  float pulse = sin(uTime * aRandom.y + aRandom.x * 6.28) * 0.5 + 0.5;
  float noiseIntensity = 0.0;
  float curlIntensity = 0.0;

  if (aLayer == 0.0) {
    // Core layer: very stable, tight pulse
    noiseIntensity = 0.02 + pulse * 0.01;
  } else if (aLayer == 1.0) {
    // Glow layer: medium pulse
    noiseIntensity = 0.05 + pulse * 0.03;
    curlIntensity = 0.02 * pulse;
  } else {
    // Atmosphere layer: high noise, swirling particles
    noiseIntensity = 0.12 + pulse * 0.08;
    curlIntensity = 0.15 + pulse * 0.05;
  }

  // Calculate displacements
  vec3 noiseVec = vec3(
    snoise(rotatedPos * 1.5 + vec3(uTime * 0.2)),
    snoise(rotatedPos * 1.5 + vec3(uTime * 0.2 + 50.0)),
    snoise(rotatedPos * 1.5 + vec3(uTime * 0.2 + 100.0))
  );

  vec3 curlVec = curlNoise(rotatedPos * 2.0, uTime * 0.15);

  vec3 displacedPos = rotatedPos + noiseVec * noiseIntensity + curlVec * curlIntensity;

  // Track coordinates for fragment shading
  vPosition = displacedPos;

  // Projection
  vec4 mvPosition = modelViewMatrix * vec4(displacedPos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  // Depth for size attenuation & alpha blending
  vDepth = -mvPosition.z;

  // Point size calculation based on distance, layer, and pulse
  float baseSize = uSize;
  if (aLayer == 0.0) baseSize *= 0.55;
  else if (aLayer == 1.0) baseSize *= 1.2;
  else baseSize *= 1.5;

  // Attenuate point size by distance
  gl_PointSize = baseSize * (300.0 / -mvPosition.z);
  
  // Dynamic breathing size modulation
  gl_PointSize *= (0.75 + pulse * 0.25);

  // Prevent particles from being completely microscopic
  gl_PointSize = max(gl_PointSize, 1.0);

  // Fade out during initial load transition
  vAlpha = smoothstep(0.0, 0.5, uIntroProgress - aRandom.x * 0.3);
}
