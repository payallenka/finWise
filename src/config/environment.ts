// Gemini API Key
export const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyC6KWZu8OEaV2vZteFUVhLgTJ-I4CKSPFY';
/**
 * Environment Configuration for API endpoints
 * Modify this file based on your testing environment
 */


export const ENV_CONFIG = {
  API_URLS: {
    ANDROID_EMULATOR: 'http://172.16.31.183:3000/api',
    IOS_SIMULATOR: 'http://localhost:3000/api',
    PHYSICAL_DEVICE: 'http://172.16.31.183:3000/api',
    LOCALHOST: 'http://localhost:3000/api',
    PRODUCTION: 'https://your-production-api.com/api'
  },
  CURRENT_ENV: 'PHYSICAL_DEVICE',
  ENABLE_API_LOGGING: true,
  ENABLE_NETWORK_TIMEOUT: false
};

// Get the current API URL based on environment
export const getCurrentApiUrl = (): string => {
  const url = ENV_CONFIG.API_URLS[ENV_CONFIG.CURRENT_ENV as keyof typeof ENV_CONFIG.API_URLS];
  
  if (ENV_CONFIG.ENABLE_API_LOGGING) {
    console.log(`[ENV] Using API URL for ${ENV_CONFIG.CURRENT_ENV}: ${url}`);
  }
  
  return url;
};
