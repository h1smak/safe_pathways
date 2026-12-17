import { defineConfig } from 'vite';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Logos stay in public/ so partners can replace them without changing imports.
const publicDir = resolve('public');
const logos = [
  'logo.svg', 'dut_logo.svg', 'favicon.svg',
  ...readdirSync(resolve(publicDir, 'images/partners'))
    .filter(name => /\.(png|svg|webp|jpe?g)$/i.test(name))
    .map(name => `images/partners/${name}`),
];
const logoVersions = Object.fromEntries(logos.map(path => [
  path,
  createHash('sha256').update(readFileSync(resolve(publicDir, path))).digest('hex').slice(0, 16),
]));

export default defineConfig({
  base: '/safe_pathways/',
  define: {
    __LOGO_VERSIONS__: JSON.stringify(logoVersions),
    'import.meta.env.VITE_FAVICON_VERSION': JSON.stringify(logoVersions['favicon.svg']),
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});
