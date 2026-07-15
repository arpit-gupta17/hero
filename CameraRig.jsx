import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { globalAnimationState } from '../../hooks/useHeroAnimation';

export default function CameraRig() {
  useFrame(({ camera, clock }) => {
    const elapsed = clock.getElapsedTime();

    // 1. Base values driven by GSAP intro/scroll timelines
    const basePX = globalAnimationState.cameraPos.x;
    const basePY = globalAnimationState.cameraPos.y;
    const basePZ = globalAnimationState.cameraPos.z;

    // 2. Add subtle organic camera breathing oscillation (sin/cos loops)
    const breathIntensity = 0.05;
    const breathX = Math.sin(elapsed * 0.8) * breathIntensity;
    const breathY = Math.cos(elapsed * 0.6) * breathIntensity;

    // 3. Add smooth mouse parallax offsets (interpolated in useMouseParallax)
    const mouseIntensity = 0.65;
    const mouseX = globalAnimationState.mousePos.x * mouseIntensity;
    const mouseY = globalAnimationState.mousePos.y * mouseIntensity;

    // 4. Combine into final position
    camera.position.x = basePX + mouseX + breathX;
    camera.position.y = basePY + mouseY + breathY;
    camera.position.z = basePZ;

    // 5. Compute lookAt target
    // Pivot camera target slightly with mouse to add a strong depth parallax look
    const targetX = globalAnimationState.cameraTarget.x + mouseX * 0.3;
    const targetY = globalAnimationState.cameraTarget.y + mouseY * 0.3;
    const targetZ = globalAnimationState.cameraTarget.z;

    camera.lookAt(targetX, targetY, targetZ);
  });

  return null;
}
