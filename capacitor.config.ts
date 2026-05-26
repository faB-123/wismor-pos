import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.wismor.pos',
  appName: 'Wismor POS',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  }
};

export default config;