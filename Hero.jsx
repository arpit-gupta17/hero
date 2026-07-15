import React from 'react';
import { Canvas } from '@react-three/fiber';
import HeroScene from './HeroScene';
import HeroText from './HeroText';

export default function Hero({ performanceTier, isIntroComplete }) {
  return (
    <section className="hero" aria-label="Introduction">
      {/* Fixed R3F Canvas wrapper */}
      <div className="canvas-container">
        <Canvas
          gl={{
            antialias: false,
            powerPreference: 'high-performance',
            alpha: true,
            stencil: false,
            depth: true
          }}
          dpr={performanceTier === 2 ? [1, 2] : [1, 1.5]} // Dynamic DPR targeting
          camera={{ fov: 45, near: 0.1, far: 50, position: [3, -10, 18] }}
        >
          <HeroScene performanceTier={performanceTier} />
        </Canvas>
      </div>

      {/* Hero text copy animation overlay */}
      <HeroText isIntroComplete={isIntroComplete} />
    </section>
  );
}
