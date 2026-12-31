// Builds the Tasky app (a checkout of teamblinto/tasky-app) into public/app,
// which the hero loads in a frame. See README.md in this folder.
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { defineConfig, normalizePath } from 'vite'
import react from '@vitejs/plugin-react'

if (!process.env.TASKY_APP) throw new Error('Set TASKY_APP to a checkout of teamblinto/tasky-app with its packages installed.')
const APP = normalizePath(path.resolve(process.env.TASKY_APP))
const SRC = `${APP}/src/`
const here = (f) => normalizePath(fileURLToPath(new URL(f, import.meta.url)))
const appRequire = createRequire(`${APP}/package.json`)

const guest = {
  name: 'tasky-as-guest',
  enforce: 'pre',
  transform(code, id) {
    const file = normalizePath(id.split('?')[0])
    if (!file.startsWith(SRC) || !/\.jsx?$/.test(file)) return
    const out = code
      .replace(/\bwindow\.(location|history|localStorage|sessionStorage)\b/g, '__env.$1')
      .replace(/(?<![\w.$])location\.href\b/g, '__env.location.href')
      .replace(/(["'`])\/(avatars\/|tasky-logo\.svg)/g, '$1./$2') // files sit next to index.html, not at the site's root
      .replace(/addEventListener\("beforeunload"/g, 'addEventListener("tasky-never"') // no "Leave site?" on the marketing page
    if (out === code) return
    return { code: `${out}\nimport * as __env from ${JSON.stringify(here('./env.js'))};\n`, map: null }
  },
}

export default defineConfig({
  root: here('.'),
  base: './',
  publicDir: `${APP}/public`,
  plugins: [guest, react()],
  css: { postcss: { plugins: [appRequire('@tailwindcss/postcss')({ base: APP })] } },
  resolve: {
    alias: [
      { find: '@/components/DemoControls', replacement: here('./DemoControls.jsx') },
      { find: /^@\//, replacement: SRC },
      { find: 'next/navigation', replacement: here('./next-navigation.js') },
      { find: 'next/link', replacement: here('./next-link.jsx') },
      { find: /^(react|react-dom)(?=\/|$)/, replacement: `${APP}/node_modules/$1` },
    ],
  },
  build: { outDir: here('../public/app'), emptyOutDir: true, sourcemap: false, chunkSizeWarningLimit: 4000 },
})
