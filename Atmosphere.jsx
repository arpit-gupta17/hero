import React, { useRef } from 'react';
import { extend, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { AtmosphereMaterial } from '../../materials/AtmosphereMaterial';
import { globalAnimationState } from '../../hooks/useHeroAnimation';

extend({ AtmosphereMaterial });

export default function Atmosphere() {
  const innerRef = useRef();
  const outerRef = useRef();

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    const scroll = globalAnimationState.scrollProgress;
    
    if (innerRef.current) {
      innerRef.current.uniforms.uTime.value = elapsed;
      innerRef.current.uniforms.uScroll.value = scroll;
    }
    
    if (outerRef.current) {
      outerRef.current.uniforms.uTime.value = elapsed;
      outerRef.current.uniforms.uScroll.value = scroll;
    }
  });

  return (
    <group>
      {/* Shell 1: Inner volumetric atmosphere glow (dense, bright blue) */}
      <mesh>
        <sphereGeometry args={[1.04, 64, 64]} />
        <atmosphereMaterial
          ref={innerRef}
          uColor={new THREE.Color('#38bdf8')}
          uGlowPower={4.0}
          uGlowCoefficient={0.25}
        />
      </mesh>

      {/* Shell 2: Outer atmospheric rim aura glow (soft, cosmic violet-blue) */}
      <mesh>
        <sphereGeometry args={[1.18, 64, 64]} />
        <atmosphereMaterial
          ref={outerRef}
          uColor={new THREE.Color('#8b5cf6')}
          uGlowPower={6.0}
          uGlowCoefficient={0.1}
        />
      </mesh>
    </group>
  );
}
