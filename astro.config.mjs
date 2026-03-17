import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Replace this with your actual custom domain
  site: 'https://is-dev.in',
  build: {
    // 'directory' is the optimal format for Cloudflare Pages CDN caching and clean URLs
    format: 'directory'
  }
});
