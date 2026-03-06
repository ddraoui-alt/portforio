// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Enable static output for optimal Vercel deployment
  output: 'static',
  
  // Site configuration for SEO
  site: 'https://douae-portfolio.vercel.app',
  
  // Image optimization settings
  image: {
    remotePatterns: [{ protocol: 'https' }],
  },
});
