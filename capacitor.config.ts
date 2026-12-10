import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.atlantis.rescue.vr',
  appName: 'Atlantis Rescue VR',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    cleartext: false,
  },
  android: {
    allowMixedContent: false,
    backgroundColor: '#040b14',
    webContentsDebuggingEnabled: false,
  },
};

export default config;
