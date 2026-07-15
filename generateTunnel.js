import * as THREE from 'three';

/**
 * Generates 250 Catmull-Rom splines, each with 200 points, converging towards the Earth.
 * Packs positions, progression values, spline IDs, and random variables into arrays for the GPU.
 * 
 * @param {number} splineCount Number of splines to generate (default 250)
 * @param {number} pointsPerSpline Number of sample points per spline (default 200)
 * @param {number} earthRadius Radius of the target Earth sphere
 * @returns {object} Buffers ready for THREE.BufferGeometry
 */
export function generateTunnel(splineCount = 250, pointsPerSpline = 200, earthRadius = 1.0) {
  const totalPoints = splineCount * pointsPerSpline;
  const positions = new Float32Array(totalPoints * 3);
  const progress = new Float32Array(totalPoints); // 0.0 at start, 1.0 at earth surface
  const splineIds = new Float32Array(totalPoints); // Index of spline [0, splineCount - 1]
  const randoms = new Float32Array(totalPoints * 3); // Random properties

  for (let s = 0; s < splineCount; s++) {
    // Determine start and end points for the spline
    // Start far in the distance, distributed in a funnel/ring shape
    const startAngle = Math.random() * Math.PI * 2;
    const startRadius = 6.0 + Math.random() * 8.0; // Funnel start radius
    const startZ = -15.0 - Math.random() * 15.0; // Start z-depth behind the sphere
    const startX = Math.cos(startAngle) * startRadius;
    const startY = Math.sin(startAngle) * startRadius;

    // End point lies on the surface of the Earth
    // Distribute them evenly or converging towards the poles/back of the globe
    const endAngle = Math.random() * Math.PI * 2;
    const endPhi = Math.acos((Math.random() * 2) - 1); // spherical distribution
    
    // We want the splines to converge to the back/center of the Earth
    const endX = Math.sin(endPhi) * Math.cos(endAngle) * earthRadius;
    const endY = Math.sin(endPhi) * Math.sin(endAngle) * earthRadius;
    const endZ = Math.cos(endPhi) * earthRadius;

    // Create 4 control points for a curved path
    const p0 = new THREE.Vector3(startX * 1.5, startY * 1.5, startZ - 5);
    const p1 = new THREE.Vector3(startX, startY, startZ);
    // Midpoints that add curvature variation
    const midAngle = startAngle + (Math.random() - 0.5) * Math.PI * 0.5;
    const midRadius = startRadius * 0.4 + Math.random() * 1.5;
    const midZ = startZ * 0.4;
    const p2 = new THREE.Vector3(
      Math.cos(midAngle) * midRadius,
      Math.sin(midAngle) * midRadius,
      midZ
    );
    const p3 = new THREE.Vector3(endX, endY, endZ);

    // Create Catmull-Rom curve
    const curve = new THREE.CatmullRomCurve3([p0, p1, p2, p3]);
    const sampledPoints = curve.getPoints(pointsPerSpline - 1); // sampled points

    // Populate buffers
    for (let p = 0; p < pointsPerSpline; p++) {
      const idx = s * pointsPerSpline + p;
      const point = sampledPoints[Math.min(p, sampledPoints.length - 1)];

      positions[idx * 3] = point.x;
      positions[idx * 3 + 1] = point.y;
      positions[idx * 3 + 2] = point.z;

      progress[idx] = p / (pointsPerSpline - 1);
      splineIds[idx] = s;

      // Random parameters per spline/point
      randoms[idx * 3] = Math.random(); // random speed offset
      randoms[idx * 3 + 1] = Math.random(); // size multiplier
      randoms[idx * 3 + 2] = Math.random() * Math.PI * 2; // phase offset
    }
  }

  return { positions, progress, splineIds, randoms };
}
