import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Effects from "./PostProcessingEffects";
import { globalAnimationState } from "../../hooks/useHeroAnimation";

export default function PostProcessing({ performanceTier }) {
  const bloomRef = useRef();
  const dofRef = useRef();
  const chromaticOffset = useMemo(() => new THREE.Vector2(0.0016, 0.0016), []);

  useFrame(() => {
    if (bloomRef.current) {
      bloomRef.current.intensity = globalAnimationState.bloomIntensity;
    }
    if (dofRef.current) {
      dofRef.current.focusDistance = globalAnimationState.focusDistance;
    }
  });

  if (!Effects || performanceTier === 0) return null;

  return (
    <Effects
      performanceTier={performanceTier}
      bloomRef={bloomRef}
      dofRef={dofRef}
      chromaticOffset={chromaticOffset}
    />
  );
}
