import React, { forwardRef } from 'react';
import { Bloom as PostBloom } from '@react-three/postprocessing';
import { KernelSize } from 'postprocessing';

export const Bloom = forwardRef(({ intensity = 1.0, performanceTier }, ref) => {
  if (performanceTier === 0) return null;

  return (
    <PostBloom
      ref={ref}
      intensity={intensity}
      luminanceThreshold={0.05} // Lower threshold makes glowing particle halos prominent
      luminanceSmoothing={0.9}
      mipmapBlur={true}
      kernelSize={KernelSize.LARGE}
    />
  );
});

Bloom.displayName = 'Bloom';

