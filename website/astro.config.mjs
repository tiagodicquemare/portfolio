// @ts-check
import { defineConfig } from 'astro/config';

// One project, two sites sharing the design system (tokens, fonts, logo, icons):
//   - freelance portfolio (default)        src/        -> dist/         -> https://tiago.dicquemare-solution.fr
//   - studio / agency (SITE_TARGET=studio) studio/src/ -> dist-studio/  -> https://dicquemare-solution.fr
const studio = process.env.SITE_TARGET === 'studio';

// https://astro.build/config
export default defineConfig({
  site: studio ? 'https://dicquemare-solution.fr' : 'https://tiago.dicquemare-solution.fr',
  srcDir: studio ? './studio/src' : './src',
  publicDir: studio ? './studio/public' : './public',
  outDir: studio ? './dist-studio' : './dist',
  devToolbar: { enabled: false },
  // Local only. Other machines reach the preview through `tailscale serve` (tailnet-only HTTPS).
  server: { host: '127.0.0.1', port: studio ? 4322 : 4321 },
  vite: {
    server: { allowedHosts: ['mac-mini-server', '.ts.net', 'localhost'] },
  },
});
