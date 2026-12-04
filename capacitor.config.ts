import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.ultimatepool3d.game',
  appName: 'ULTIMATE POOL 3D',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    // Keep assets 100% local in the APK while matching the Cloudflare Worker's allowed Origin.
    hostname: 'abdelhaqelhafidy41-ops.github.io',
  },
  android: {
    allowMixedContent: false,
    backgroundColor: '#090d11',
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1400,
      launchAutoHide: true,
      backgroundColor: '#090d11',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
    },
    StatusBar: {
      overlaysWebView: true,
      style: 'DARK',
      backgroundColor: '#090d11',
    },
  },
};

export default config;
