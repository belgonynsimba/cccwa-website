import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readdirSync, statSync, unlinkSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

// Multi-page static site: every *.html file in the project root becomes a page.
const root = import.meta.dirname
const outDir = resolve(root, 'dist')
const input = Object.fromEntries(
  readdirSync(root).filter((f) => f.endsWith('.html')).map((f) => [f.replace(/\.html$/, ''), resolve(root, f)]),
)

// The project lives in a OneDrive folder. Deleting and recreating a folder
// quickly makes OneDrive rename it ("assets 2", "dist 2"), which breaks the
// build. So the output folder is never emptied; instead, after each build we
// delete only the stale files (never folders) from dist/assets.
function removeStaleAssets() {
  const written = new Set()
  return {
    name: 'remove-stale-assets',
    apply: 'build',
    generateBundle(_, bundle) { Object.keys(bundle).forEach((f) => written.add(f)) },
    writeBundle() {
      const dir = join(outDir, 'assets')
      let files = []
      try { files = readdirSync(dir) } catch { return }
      for (const f of files) {
        const path = join(dir, f)
        if (statSync(path).isFile() && !written.has(relative(outDir, path))) unlinkSync(path)
      }
    },
  }
}

// base: './' emits relative asset paths so the built site works from any
// static host location (domain root, subfolder, or GitHub Pages project URL).
export default defineConfig({
  base: './',
  plugins: [react(), removeStaleAssets()],
  build: { outDir, emptyOutDir: false, rollupOptions: { input } },
})
