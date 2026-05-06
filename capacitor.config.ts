import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.legalai.app',
  appName: 'LEGAL AI',
  webDir: 'dist',
  server: {
    url: 'http://localhost:5174',
    cleartext: true
  },
  plugins: {
    CapacitorHttp: {
      enabled: true
    }
  }
};

export default config;
