import React, { forwardRef } from 'react';
import { DepthOfField } from '@react-three/postprocessing';

export const DOF = forwardRef(({ focusDistance = 8.0, performanceTier }, ref) => {
  // DOF requires rendering a secondary depth buffer and running blur kernels,
  // which can heavily impact FPS on non-high-end GPUs.
  if (performanceTier < 2) return null;

  return (
    <DepthOfField
      ref={ref}
      focusDistance={focusDistance} // normalized camera z distance
      focalLength={0.02} // depth focus zone
      bokehScale={5.0} // blur sizing
      height={480} // resolution target for post buffers
    />
  );
});

DOF.displayName = 'DOF';
