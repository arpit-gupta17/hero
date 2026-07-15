import React from 'react';
import { EffectComposer } from '@react-three/postprocessing';

export function Composer({ children, performanceTier }) {
  // Disable composer entirely on low-end devices for max performance
  if (performanceTier === 0) return <>{children}</>;

  return (
    <EffectComposer
      multisampling={performanceTier === 2 ? 8 : 4} // Lower MSAA on mid tier
      disableNormalPass={true}
      stencilBuffer={false}
    >
      {children}
    </EffectComposer>
  );
}
