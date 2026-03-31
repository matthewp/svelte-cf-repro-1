import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  output: 'server',
  adapter: cloudflare({
    platformProxy: {
      configPath: './wrangler.jsonc',
    },
  }),
  integrations: [svelte()],
  server: {
    port: 8833
  }
});
