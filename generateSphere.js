/**
 * Generates particles distributed evenly on a sphere using the Fibonacci Sphere algorithm.
 * Distributes particles into 3 layers: Core, Glow, and Atmosphere.
 * 
 * @param {number} count Total number of particles to generate.
 * @param {number} radius Base radius of the sphere.
 * @returns {object} Buffers for particle positions, random phases/seeds, and layers.
 */
export function generateFibonacciSphere(count, radius = 1) {
  const positions = new Float32Array(count * 3);
  const randoms = new Float32Array(count * 3); // [phase, speed, seed]
  const layers = new Float32Array(count); // 0: Core, 1: Glow, 2: Atmosphere

  const offset = 2 / count;
  const increment = Math.PI * (3 - Math.sqrt(5)); // Golden angle

  for (let i = 0; i < count; i++) {
    // Fibonacci distribution
    const y = i * offset - 1 + offset / 2;
    const r = Math.sqrt(1 - y * y);
    const phi = i * increment;

    const x = Math.cos(phi) * r;
    const z = Math.sin(phi) * r;

    // Distribute indices to layers
    // Layer 1: Core (dense, smaller radius)
    // Layer 2: Glow (middle, standard radius)
    // Layer 3: Atmosphere (outer shell, slightly expanded)
    let layer = 0;
    let layerScale = 1.0;

    const pct = i / count;
    if (pct < 0.45) {
      // 45% core particles
      layer = 0;
      layerScale = 0.88 + Math.random() * 0.12;
    } else if (pct < 0.8) {
      // 35% glow particles
      layer = 1;
      layerScale = 1.0 + Math.random() * 0.08;
    } else {
      // 20% atmosphere particles
      layer = 2;
      layerScale = 1.12 + Math.random() * 0.15;
    }

    positions[i * 3] = x * radius * layerScale;
    positions[i * 3 + 1] = y * radius * layerScale;
    positions[i * 3 + 2] = z * radius * layerScale;

    // Random phase, speed, and rotation factor
    randoms[i * 3] = Math.random(); // Phase offset
    randoms[i * 3 + 1] = 0.4 + Math.random() * 1.6; // Oscillation speed multiplier
    randoms[i * 3 + 2] = Math.random() * 100.0; // Random seed for noise variation

    layers[i] = layer;
  }

  return { positions, randoms, layers };
}
