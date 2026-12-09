import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

function generateOgManifestPlugin() {
  return {
    name: 'hdc-generate-og-manifest',
    closeBundle() {
      const manifestPath = path.resolve('dist/.vite/manifest.json')
      if (!fs.existsSync(manifestPath)) return

      const raw = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
      const entries = Object.entries(raw)
        .filter(([, val]) => val && val.file && /\.(webp|jpe?g|png)$/i.test(val.file))
        .map(([srcKey, val]) => ({
          key: srcKey.replace(/\\/g, '/'),
          url: '/' + String(val.file).replace(/^\/+/, '')
        }))
        .sort((a, b) => a.key.localeCompare(b.key, undefined, { numeric: true, sensitivity: 'base' }))

      const seniorCouples = {}
      const juniorCouples = {}
      const events = {}
      const routes = {
        '/facilities/harmony-hall': Array.from({ length: 9 }, (_, i) => `/images/harmony-hall/hall-${String(i + 1).padStart(2, '0')}.jpg`)
      }

      const addToMap = (map, key, url) => {
        if (!map[key]) map[key] = []
        if (!map[key].includes(url)) map[key].push(url)
      }

      const EVENT_FOLDER_TO_SLUG = {
        '05.12.2026': '05-dec-2026',
        '03.12.2026': '03-dec-2026',
        '02.12.2026': '02-dec-2026',
        '28.11.2026': '28-nov-2026',
        '24.11.2026': '24-nov-2026',
        '23.11.2026': '23-nov-2026',
        '22.11.2026': '22-nov-2026',
        '17.11.2026': '17-nov-2026',
        '16.11.2026': '16-nov-2026',
        '15.11.2026': '15-nov-2026',
        '14.11.2026': '14-nov-2026',
        '12.11.2026': '12-nov-2026',
        '07.11.2026': '07-nov-2026',
        '03.11.2026': '03-nov-2026',
        '01.11.2026': '01-nov-2026'
      }

      const ROUTE_FOLDER_RULES = [
        { match: 'assets/images/restaurant-cafe/lertek/', routes: ['/restaurant-cafe/lertek', '/facilities/lertek'] },
        { match: 'assets/images/pillars/', routes: ['/pillars'] },
        { match: 'assets/images/leaders/', routes: ['/overview/structure'] },
        { match: 'assets/images/structure/', routes: ['/overview/structure'] },
        { match: 'assets/images/khmer-house/', routes: ['/accommodation/khmer-house'] },
        { match: 'assets/images/chic-house/', routes: ['/accommodation/chic-house'] },
        { match: 'assets/images/french-house/', routes: ['/accommodation/french-house'] },
        { match: 'assets/images/japanese-house/', routes: ['/accommodation/japanese-house'] },
        { match: 'assets/images/longvek-house/', routes: ['/accommodation/longvek-house'] },
        { match: 'assets/images/shore-cafe/', routes: ['/restaurant-cafe/shore-cafe', '/facilities/cafe'] },
        { match: 'assets/images/lotus-pond/', routes: ['/restaurant-cafe/lotus-pond', '/facilities/restaurant'] },
        { match: 'assets/images/hall/', routes: ['/facilities/meeting-hall'] },
        { match: 'assets/images/korsala/', routes: ['/facilities/koh-slaket', '/facilities'] }
      ]

      // 1. Senior couples primary & extra photos first, then quotes
      for (const { key, url } of entries) {
        const mPrimary = key.match(/assets\/images\/kou-prengpret\/couple-(\d+)(?:-\d+)?\.webp$/i)
        if (mPrimary) {
          addToMap(seniorCouples, String(parseInt(mPrimary[1], 10)), url)
          continue
        }
        const mJunior = key.match(/assets\/images\/kou-prengpret-junior\/couple-(\d+)(?:-\d+)?\.webp$/i)
        if (mJunior) {
          addToMap(juniorCouples, String(parseInt(mJunior[1], 10)), url)
          continue
        }
        const mEvent = key.match(/assets\/images\/main events\/([^/]+)\//i)
        if (mEvent) {
          const slug = EVENT_FOLDER_TO_SLUG[mEvent[1]]
          if (slug) addToMap(events, slug, url)
        }
        for (const rule of ROUTE_FOLDER_RULES) {
          if (key.includes(rule.match)) {
            for (const r of rule.routes) addToMap(routes, r, url)
          }
        }
      }

      // Append Senior couple dictionary quote cards after couple portraits
      for (const { key, url } of entries) {
        const mQuote = key.match(/assets\/images\/kou-prengpret\/quotes\/quote-(\d+)-\d+\.webp$/i)
        if (mQuote) {
          addToMap(seniorCouples, String(parseInt(mQuote[1], 10)), url)
        }
      }

      // Default covers for couple listing pages
      if (seniorCouples['0']?.length) routes['/kou-prengpret/activities'] = [seniorCouples['0'][0]]
      if (juniorCouples['1']?.length) routes['/kou-prengpret/junior-couples'] = [juniorCouples['1'][0]]

      const outPath = path.resolve('api/og-manifest.json')
      fs.writeFileSync(
        outPath,
        JSON.stringify({ seniorCouples, juniorCouples, events, routes }, null, 2),
        'utf8'
      )
      console.log(
        `[hdc-og-manifest] Wrote api/og-manifest.json (${Object.keys(seniorCouples).length} senior couples, ${Object.keys(juniorCouples).length} junior couples, ${Object.keys(events).length} events, ${Object.keys(routes).length} routes)`
      )
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), generateOgManifestPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 5200,
    host: true,
  },
  build: {
    manifest: true,
    // Split node_modules into a separate cached vendor chunk
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
      },
    },
    // Inline assets smaller than 4KB as base64 (saves HTTP requests)
    assetsInlineLimit: 4096,
    // Minify CSS in production
    cssMinify: true,
  },
})
