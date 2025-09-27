// API Configuration for different environments
const config = {
  development: {
    API_BASE_URL: 'http://localhost:3000',
  },
  production: {
    API_BASE_URL: process.env.NODE_ENV === 'production' 
      ? '/api' // Use relative path for Vercel
      : 'http://localhost:3000',
  }
};

const environment = process.env.NODE_ENV || 'development';
export const API_CONFIG = config[environment] || config.development;

export default API_CONFIG;