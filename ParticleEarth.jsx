import React, { useRef, useMemo } from 'react';
import { extend, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { EarthMaterial } from '../../materials/EarthMaterial';
import { generateFibonacciSphere } from '../../utils/generateSphere';
import { globalAnimationState } from '../../hooks/useHeroAnimation';

extend({ EarthMaterial });

export default function ParticleEarth({ performanceTier }) {
  const pointsRef = useRef();
  const materialRef = useRef();

  // 1. Determine particle count dynamically based on the performance tier / device
  const particleCount = useMemo(() => {
    if (performanceTier === 0) return 7000;  // Mobile
    if (performanceTier === 1) return 7000; // Tablet/Laptop Low
    // Standard Desktop (tier 2)
    return 40000;
  }, [performanceTier]);

  // 2. Generate Fibonacci sphere attributes
  const { positions, randoms, layers } = useMemo(() => {
    return generateFibonacciSphere(particleCount, 1.6); // Base sphere radius 1.6
  }, [particleCount]);

  // 3. Keep uniforms updated on every frame loop
  useFrame(({ clock }) => {
    if (materialRef.current) {
      const elapsed = clock.getElapsedTime();
      materialRef.current.uniforms.uTime.value = elapsed;
      materialRef.current.uniforms.uScroll.value = globalAnimationState.scrollProgress;
      
      // Interpolate mouse parallax
      materialRef.current.uniforms.uMouse.value.x = globalAnimationState.mousePos.x;
      materialRef.current.uniforms.uMouse.value.y = globalAnimationState.mousePos.y;

      // Intro progress sequence
      materialRef.current.uniforms.uIntroProgress.value = globalAnimationState.earthIntro;
    }

    // Scroll animation: Earth scales down and moves upward
    // Progress range [0, 1]
    if (pointsRef.current) {
      const sp = globalAnimationState.scrollProgress;
      
      // When user scrolls, shrink Earth scale from 1.0 down to 0.45,
      // and translate its Y position upward from 0.0 to 1.8
      const scale = THREE.MathUtils.lerp(1.0, 0.45, Math.min(sp * 1.5, 1.0));
      const posY = THREE.MathUtils.lerp(0.0, 1.8, Math.min(sp * 1.5, 1.0));

      pointsRef.current.scale.set(scale, scale, scale);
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
          attach="attributes-aRandom"
          args={[randoms, 3]}
        />
        <bufferAttribute
          attach="attributes-aLayer"
          args={[layers, 1]}
        />
      </bufferGeometry>
      <earthMaterial
        ref={materialRef}
        uSize={performanceTier === 0 ? 8.0 : 12.0} // Thinner particles on mobile
        uCoreColor={new THREE.Color('#03102c')}      // Deep blue core
        uGlowColor={new THREE.Color('#38bdf8')}      // Cyber cyan
        uAtmosphereColor={new THREE.Color('#7c3aed')} // Radiant violet
      />
    </points>
  );
}
