import { useMemo, useState } from 'react';
import { AuthStack } from './AuthStack';
import {
  DevNavigationPreviewContext,
  type DevNavigationPreviewControls,
} from './DevNavigationPreviewContext';
import { MainStack } from './MainStack';

export function RootNavigator() {
  // Temporary Phase 04.B DEV-only preview switch (separate from auth state; removed in Phase 05).
  const [showDevMainPreview, setShowDevMainPreview] = useState(false);

  const devPreviewControls = useMemo<DevNavigationPreviewControls | null>(() => {
    if (!__DEV__) {
      return null;
    }

    return {
      openMainPreview: () => setShowDevMainPreview(true),
      closeMainPreview: () => setShowDevMainPreview(false),
    };
  }, []);

  if (!__DEV__) {
    return <AuthStack />;
  }

  return (
    <DevNavigationPreviewContext.Provider value={devPreviewControls}>
      {showDevMainPreview ? <MainStack /> : <AuthStack />}
    </DevNavigationPreviewContext.Provider>
  );
}
