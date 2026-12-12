// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://dicquemare-solution.fr',
  devToolbar: { enabled: false },
  // Local only. Other machines reach the preview through `tailscale serve` (tailnet-only HTTPS).
  server: { host: '127.0.0.1', port: 4321 },
  vite: {
    server: { allowedHosts: ['mac-mini-server', '.ts.net', 'localhost'] },
  },
});
