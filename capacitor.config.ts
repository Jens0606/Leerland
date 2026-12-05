import type { CapacitorConfig } from '@capacitor/cli';

// The Android app wraps the same web app (built into dist-app/).
const config: CapacitorConfig = {
  appId: 'io.github.jens0606.leerland',
  appName: 'Leerland',
  webDir: 'dist-app',
};

export default config;
