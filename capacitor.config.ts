import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.legalai.app',
  appName: 'LEGAL AI',
  webDir: 'dist',

  plugins: {
    CapacitorHttp: {
      enabled: true
    }
  }
};

export default config;
