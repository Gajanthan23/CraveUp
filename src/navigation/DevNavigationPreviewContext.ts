import { createContext, useContext } from 'react';

export type DevNavigationPreviewControls = {
  openMainPreview: () => void;
  closeMainPreview: () => void;
};

/**
 * Temporary Phase 04.B development-only navigation preview context.
 * Strictly separate from authentication state, disabled in release builds (`!__DEV__`),
 * and scheduled for removal in Phase 05 when real auth-state gating is implemented.
 */
export const DevNavigationPreviewContext = createContext<DevNavigationPreviewControls | null>(null);

export function useDevNavigationPreview(): DevNavigationPreviewControls | null {
  return useContext(DevNavigationPreviewContext);
}
