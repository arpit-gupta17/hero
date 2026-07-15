import React, { useRef, useMemo } from 'react';
import { extend, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TunnelMaterial } from '../../materials/TunnelMaterial';
import { generateTunnel } from '../../utils/generateTunnel';
import { globalAnimationState } from '../../hooks/useHeroAnimation';

extend({ TunnelMaterial });

export default function WireTunnel({ performanceTier }) {
  const pointsRef = useRef();
  const materialRef = useRef();

  // Scale down spline elements on low performance tiers to ensure high frame rates
  const { splineCount, pointsPerSpline } = useMemo(() => {
    if (performanceTier === 0) return { splineCount: 80, pointsPerSpline: 120 };  // Mobile
    if (performanceTier === 1) return { splineCount: 30, pointsPerSpline: 60 }; // Tablet
    return { splineCount: 250, pointsPerSpline: 200 };                            // Desktop
  }, [performanceTier]);

  // Compute spline coordinates and attributes
  const { positions, progress, splineIds, randoms } = useMemo(() => {
    return generateTunnel(splineCount, pointsPerSpline, 1.6); // 1.6 is the Earth's radius
  }, [splineCount, pointsPerSpline]);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = elapsed;
      materialRef.current.uniforms.uScroll.value = globalAnimationState.scrollProgress;
      
      // Pass mouse coordinates
      materialRef.current.uniforms.uMouse.value.x = globalAnimationState.mousePos.x;
      materialRef.current.uniforms.uMouse.value.y = globalAnimationState.mousePos.y;

      // Intro progression sequence
      materialRef.current.uniforms.uTunnelProgress.value = globalAnimationState.tunnelIntro;
    }

    // Scroll animation: shift tunnel along with Earth
    if (pointsRef.current) {
      const sp = globalAnimationState.scrollProgress;
      const posY = THREE.MathUtils.lerp(0.0, 1.8, Math.min(sp * 1.5, 1.0));
      pointsRef.current.position.y = posY;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-progress"
          args={[progress, 1]}
        />
        <bufferAttribute
          attach="attributes-splineId"
          args={[splineIds, 1]}
        />
        <bufferAttribute
          attach="attributes-randoms"
          args={[randoms, 3]}
        />
      </bufferGeometry>
      <tunnelMaterial
        ref={materialRef}
        uTunnelColor={new THREE.Color('#38bdf8')} // Cyber blue energy color
      />
    </points>
  );
}
