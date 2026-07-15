import React from 'react';
import CameraRig from './CameraRig';
import MouseRig from './MouseRig';
import ParticleEarth from './ParticleEarth';
import WireTunnel from './WireTunnel';
import Atmosphere from './Atmosphere';
import PostProcessing from './PostProcessing';


export default function HeroScene({ performanceTier }) {

  return (
    <>
      {/* 1. Camera & Mouse Control Rigs */}
      <CameraRig />
      <MouseRig />

      {/* 2. Cinematic Lighting */}
      <ambientLight intensity={0.4} color="#0c1020" />
      
      {/* Cyan key directional light from the front-right */}
      <directionalLight 
        position={[6, 3, 5]} 
        intensity={2.2} 
        color="#38bdf8" 
      />
      
      {/* Deep purple fill point light from the bottom-left */}
      <pointLight 
        position={[-6, -4, -3]} 
        intensity={2.8} 
        color="#7c3aed" 
      />
      
      {/* Strong back rim light (sky blue) facing towards camera to illuminate atmospheric edges */}
      <directionalLight 
        position={[0, 0, -8]} 
        intensity={4.5} 
        color="#38bdf8" 
      />

      {/* 3. Renderable WebGL Meshes */}
      <group position={[0, 0, 0]}>
        <ParticleEarth performanceTier={performanceTier} />
        <WireTunnel performanceTier={performanceTier} />
        <Atmosphere />
      </group>

      {/* 4. GPU Post-processing Pipeline */}
   
<PostProcessing performanceTier={performanceTier} />

</>
);
}