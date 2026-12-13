import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Many official wiki skill, sequence, and weapon PNGs retain literal percent
 * sequences in their filenames on disk (e.g. `Skill_Warrior%27s_Blade.png`).
 * Vite's dev server URL-decodes incoming paths, causing 404s for these files.
 * This middleware re-encodes literal `%` segments when the raw filename exists.
 */
function literalPercentAssetPlugin(): Plugin {
  const assetsRoot = path.resolve(process.cwd(), 'src', 'assets')
  return {
    name: 'literal-percent-asset-middleware',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const rawUrl = req.url
        if (!rawUrl || !rawUrl.startsWith('/src/assets/') || !rawUrl.includes('%')) {
          return next()
        }
        const queryIdx = rawUrl.indexOf('?')
        const rawPath = queryIdx >= 0 ? rawUrl.slice(0, queryIdx) : rawUrl
        const query = queryIdx >= 0 ? rawUrl.slice(queryIdx) : ''

        try {
          const decodedCandidate = path.resolve(process.cwd(), '.' + decodeURIComponent(rawPath))
          if (decodedCandidate.startsWith(assetsRoot + path.sep) && fs.existsSync(decodedCandidate)) {
            return next()
          }
        } catch {
          // Malformed percent sequence; fall through to literal lookup.
        }

        const literalRel = rawPath.replace(/%20/gi, ' ')
        const literalCandidate = path.resolve(process.cwd(), '.' + literalRel)
        if (literalCandidate.startsWith(assetsRoot + path.sep) && fs.existsSync(literalCandidate)) {
          const encodedPath = literalRel
            .split('/')
            .map(segment => (segment ? encodeURIComponent(segment) : ''))
            .join('/')
          req.url = encodedPath + query
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [literalPercentAssetPlugin(), react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('tesseract.js')) return 'vendor-ocr'
            if (id.includes('/react/') || id.includes('\\react\\') || id.includes('react-dom') || id.includes('scheduler')) {
              return 'vendor-react'
            }
          }
          if (/[/\\]src[/\\][^/\\]+Reference\.ts$/.test(id)) return 'character-references'
          if (/[/\\]src[/\\](data|echoData|weaponData|sonataData|roverData)\.ts$/.test(id)) return 'catalog-data'
          return undefined
        },
      },
    },
  },
})