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
      const routes = {}

      const addToMap = (map, key, url) => {
        if (!map[key]) map[key] = []
        if (!map[key].includes(url)) map[key].push(url)
      }

      const EVENT_FOLDER_TO_SLUG = {
        '01.01.2027': '01-jan-2027',
        '31.12.2026': '31-dec-2026',
        '27.12.2026': '27-dec-2026',
        '24.12.2026': '24-dec-2026',
        '21.12.2026': '21-dec-2026',
        '17.12.2026': '17-dec-2026',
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
        '01.11.2026': '01-nov-2026',
        '25.09.2026': '25-sep-2026'
      }

      // Build 28-nov-2026 in the exact 7-folder sequence used by MainEventsView.vue
      const NOV28_ORDERED_FOLDERS = [
        '28.11.2026-preah-thong',
        '28.11.2026',
        '28.11.2026-soat-mon',
        '28.11.2026-kroung-pealy',
        '28.11.2026-gate-opening',
        '28.11.2026-phka-sla',
        '28.11.2026-hair-styling'
      ]
      const nov28ByFolder = Object.fromEntries(NOV28_ORDERED_FOLDERS.map(f => [f, []]))

      // 1. Senior couples, Junior couples, and Main Events photos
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
          const folder = mEvent[1]
          if (nov28ByFolder[folder]) {
            nov28ByFolder[folder].push(url)
          } else {
            const slug = EVENT_FOLDER_TO_SLUG[folder]
            if (slug) addToMap(events, slug, url)
          }
        }
      }
      events['28-nov-2026'] = NOV28_ORDERED_FOLDERS.flatMap(f => nov28ByFolder[f])

      // Append Senior couple dictionary quote cards after portraits
      for (const { key, url } of entries) {
        const mQuote = key.match(/assets\/images\/kou-prengpret\/quotes\/quote-(\d+)-\d+\.webp$/i)
        if (mQuote) {
          addToMap(seniorCouples, String(parseInt(mQuote[1], 10)), url)
        }
      }

      // 2. Automatically map EVERY route & alias in src/router/index.js to its exact view images & title
      const routerPath = path.resolve('src/router/index.js')
      if (fs.existsSync(routerPath)) {
        const routerSrc = fs.readFileSync(routerPath, 'utf8')

        // Extract routeTitles map: Key: 'Title' or Key: "Title with 'apostrophe'"
        const routeTitles = {}
        const titleBlockMatch = routerSrc.match(/const\s+routeTitles\s*=\s*\{([\s\S]*?)\};/)
        if (titleBlockMatch) {
          const titleRe = /^\s*([A-Za-z0-9_]+)\s*:\s*(?:"([^"]+)"|'([^']+)')/gm
          let tm
          while ((tm = titleRe.exec(titleBlockMatch[1])) !== null) {
            routeTitles[tm[1]] = tm[2] || tm[3] || ''
          }
        }

        // Helper: collect all real image assets imported by a manifest chunk (recursively, skipping shared app/menu chunks)
        const IGNORED_CHUNK_RE = /^(index\.html|_vendor-|_useLanguage-|_GalleryPhotoModal-|_CouplePhotoModal-|_BaseModal-|_Select-|_LeftSidebar-|_RightSidebar-|_facilityMenus-|_FacilityMenuSection-)/i
        const IGNORED_IMG_RE = /(logo|favicon|apple-touch|pwa-|og-image|placeholder)/i

        const collectAssetsForChunk = (chunkKey, visited = new Set()) => {
          if (!chunkKey || visited.has(chunkKey) || IGNORED_CHUNK_RE.test(chunkKey)) return []
          visited.add(chunkKey)
          const chunk = raw[chunkKey]
          if (!chunk) return []
          const imgs = []
          // First traverse non-shared imports (so slide-1 chunks imported before slide-2 stay in order)
          if (Array.isArray(chunk.imports)) {
            for (const imp of chunk.imports) {
              if (!IGNORED_CHUNK_RE.test(imp)) {
                imgs.push(...collectAssetsForChunk(imp, visited))
              }
            }
          }
          if (Array.isArray(chunk.assets)) {
            for (const a of chunk.assets) {
              if (/\.(webp|jpe?g|png)$/i.test(a) && !IGNORED_IMG_RE.test(a)) {
                imgs.push('/' + String(a).replace(/^\/+/, ''))
              }
            }
          }
          return imgs
        }

        // Convert a Vite import.meta.glob pattern relative to sfcDirPosix into a RegExp matching manifest keys
        const globToRegex = (posixPattern) => {
          const escaped = posixPattern
            .replace(/[.+^${}()|[\]\\]/g, '\\$&')
            .replace(/\*\*/g, '::DOUBLE_STAR::')
            .replace(/\*/g, '[^/]*')
            .replace(/::DOUBLE_STAR::/g, '.*')
          return new RegExp('^' + escaped + '$', 'i')
        }

        // Extract every route object with path + optional alias + name + component import
        const routeBlockRe = /\{[^{}]*path\s*:\s*["']([^"']+)["'][^{}]*component\s*:\s*\(\)\s*=>\s*import\(["']([^"']+)["']\)[^{}]*\}/g
        let rm
        while ((rm = routeBlockRe.exec(routerSrc)) !== null) {
          const block = rm[0]
          const mainPath = rm[1]
          const relImport = rm[2]
          if (mainPath.includes(':') || mainPath === '/') continue

          const nameMatch = block.match(/name\s*:\s*["']([^"']+)["']/)
          const routeName = nameMatch ? nameMatch[1] : ''
          const title = routeTitles[routeName] || ''

          const allPaths = [mainPath]
          const aliasMatch = block.match(/alias\s*:\s*\[([^\]]+)\]/)
          if (aliasMatch) {
            const aliasRe = /["']([^"']+)["']/g
            let am
            while ((am = aliasRe.exec(aliasMatch[1])) !== null) {
              if (!am[1].includes(':')) allPaths.push(am[1])
            }
          }

          // Resolve '../views/...' -> 'src/views/...'
          const manifestKey = path.posix.normalize(path.posix.join('src/router', relImport))
          const sfcOrderedImgs = []
          const pushImg = (list, url) => {
            if (url && !list.includes(url)) list.push(url)
          }

          // 1. Scan the Vue SFC directly FIRST so gallery/import order matches exact DOM display order
          const sfcAbsPath = path.resolve(manifestKey)
          if (fs.existsSync(sfcAbsPath)) {
            const sfcSrc = fs.readFileSync(sfcAbsPath, 'utf8')
            const sfcDirPosix = path.posix.dirname(manifestKey)

            const varToUrl = {}
            const importedInOrder = []
            const impImgRe = /import\s+(\w+)\s+from\s+['"]([^'"]+\.(?:webp|jpe?g|png))['"]/gi
            let im
            while ((im = impImgRe.exec(sfcSrc)) !== null) {
              const varName = im[1]
              const relImg = im[2]
              if (IGNORED_IMG_RE.test(relImg)) continue
              const assetKey = relImg.startsWith('@/')
                ? 'src/' + relImg.slice(2)
                : path.posix.normalize(path.posix.join(sfcDirPosix, relImg))
              const entry = raw[assetKey]
              if (entry?.file) {
                const url = '/' + String(entry.file).replace(/^\/+/, '')
                varToUrl[varName] = url
                importedInOrder.push(url)
              }
            }

            // If the SFC defines galleryImages = [...] or photos = [...], honor its exact array order first
            const galleryArrMatch = sfcSrc.match(/const\s+(?:galleryImages|photos)\s*=\s*\[([\s\S]*?)\];/)
            if (galleryArrMatch) {
              const arrBody = galleryArrMatch[1]
              const tokenRe = /['"](\/images\/[^'"]+\.(?:webp|jpe?g|png))['"]|\b([A-Za-z_$][\w$]*)\b/g
              let tm
              while ((tm = tokenRe.exec(arrBody)) !== null) {
                if (tm[1]) {
                  if (!IGNORED_IMG_RE.test(tm[1]) && fs.existsSync(path.resolve('public', tm[1].replace(/^\/+/, '')))) {
                    pushImg(sfcOrderedImgs, tm[1])
                  }
                } else if (tm[2] && varToUrl[tm[2]]) {
                  pushImg(sfcOrderedImgs, varToUrl[tm[2]])
                }
              }
            }

            // Append remaining static SFC imports in exact source order
            for (const url of importedInOrder) {
              pushImg(sfcOrderedImgs, url)
            }

            // Resolve any import.meta.glob(...) patterns in source key natural order
            const globRe = /import\.meta\.glob\(\s*['"]([^'"]+)['"]/g
            let gm
            while ((gm = globRe.exec(sfcSrc)) !== null) {
              const rawGlob = gm[1]
              const normalizedGlob = rawGlob.startsWith('@/')
                ? 'src/' + rawGlob.slice(2)
                : path.posix.normalize(path.posix.join(sfcDirPosix, rawGlob))
              const re = globToRegex(normalizedGlob)
              const matched = entries.filter(e => re.test(e.key) && !IGNORED_IMG_RE.test(e.key))
              for (const m of matched) {
                pushImg(sfcOrderedImgs, m.url)
              }
            }

            // Append public /images/... references in source order
            const pubImgRe = /['"](\/images\/[^'"]+\.(?:webp|jpe?g|png))['"]/gi
            let pm
            while ((pm = pubImgRe.exec(sfcSrc)) !== null) {
              const pubPath = pm[1]
              if (!IGNORED_IMG_RE.test(pubPath) && fs.existsSync(path.resolve('public', pubPath.replace(/^\/+/, '')))) {
                pushImg(sfcOrderedImgs, pubPath)
              }
            }
          }

          // 2. Only fall back to compiled chunk asset traversal if the SFC had no direct image imports/globs
          let uniqueImgs = sfcOrderedImgs
          if (uniqueImgs.length === 0) {
            uniqueImgs = Array.from(new Set(collectAssetsForChunk(manifestKey))).sort((a, b) =>
              a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
            )
          }

          for (const p of allPaths) {
            routes[p] = {
              title,
              images: uniqueImgs
            }
          }
        }
      }

      // Override /overview/structure with exact DOM display order using 1200x630 landscape OG cards (so faces are never cropped on Facebook)
      const resolveAsset = (srcKey) => {
        const entry = raw[srcKey]
        return entry?.file ? '/' + String(entry.file).replace(/^\/+/, '') : ''
      }
      routes['/overview/structure'] = {
        title: routes['/overview/structure']?.title || 'Organizational Structure | HDC',
        images: [
          '/images/og/leaders/member-7.jpg',
          '/images/og/leaders/member-1.jpg',
          '/images/og/leaders/member-6.jpg',
          '/images/og/leaders/member-2.jpg',
          '/images/og/leaders/member-3.jpg',
          '/images/og/leaders/member-4.jpg',
          '/images/og/leaders/member-5.jpg'
        ]
      }

      // Override /overview/president & /overview with 1200x630 landscape OG card for President
      routes['/overview/president'] = {
        title: routes['/overview/president']?.title || "President's Message | HDC",
        images: ['/images/og/leaders/member-1.jpg']
      }
      routes['/overview'] = {
        title: routes['/overview']?.title || 'Overview | HDC',
        images: ['/images/og/leaders/member-1.jpg']
      }

      // Map individual /overview/biography/:slug routes to each leader's 1200x630 landscape OG portrait card
      const biographyRouteMap = [
        {
          paths: ['/overview/biography', '/overview/biography/founder'],
          title: 'លោក ពេជ្រ ចិត្រា (Mr. PICH CHETRA) — ស្ថាបនិក និងប្រធានក្រុមប្រឹក្សាភិបាល | HDC',
          desc: 'លោក ពេជ្រ ចិត្រា ជាសហគ្រិន ផលិតករ អ្នកជំរុញការអភិវឌ្ឍសង្គម និងពិធីករជនជាតិខ្មែរ ដែលមានបទពិសោធន៍វិជ្ជាជីវៈជាង ៣០ ឆ្នាំ។',
          img: '/images/og/leaders/founder.jpg'
        },
        {
          paths: ['/overview/biography/co-founder-president', '/overview/biography/president'],
          title: 'លោកស្រី ច័ន្ទ ដាវី (Mrs. CHAN DAVY) — សហស្ថាបនិក និងអគ្គនាយិកា | HDC',
          desc: 'លោកស្រី ច័ន្ទ ដាវី គឺជាសហគ្រិន និងថ្នាក់ដឹកនាំប្រតិបត្តិជនជាតិខ្មែរ ដែលមានបទពិសោធន៍វិជ្ជាជីវៈជាង ៣០ ឆ្នាំ។',
          img: '/images/og/leaders/member-1.jpg'
        },
        {
          paths: ['/overview/biography/board-senior-business-advisor', '/overview/biography/senior-business-advisor'],
          title: 'លោកស្រី ស៊ុំ ស៊ីណែត (Mrs. SYNETH SOUM) — សមាជិកក្រុមប្រឹក្សាភិបាល និងទីប្រឹក្សាជាន់ខ្ពស់ផ្នែកធុរកិច្ច | HDC',
          desc: 'លោកស្រី ស៊ុំ ស៊ីណែត ជាអ្នកដឹកនាំធុរកិច្ច អ្នកត្រួសត្រាយផ្លូវផ្នែកធនធានមនុស្ស និងជាទីប្រឹក្សាយុទ្ធសាស្ត្រ ដែលមានបទពិសោធន៍ជាង ៣០ ឆ្នាំ។',
          img: '/images/og/leaders/member-4.jpg'
        },
        {
          paths: ['/overview/biography/board-legal-advisor', '/overview/biography/legal-advisor'],
          title: 'សារី បុត្រចរិយា (SARY BOTHCHAKRYA) — សមាជិកក្រុមប្រឹក្សាភិបាល និងទីប្រឹក្សាច្បាប់ | HDC',
          desc: 'សារី បុត្រចរិយា គឺជាមេធាវីកម្ពុជា ដែលមានបទពិសោធន៍វិជ្ជាជីវៈផ្នែកច្បាប់ជាង ១០ ឆ្នាំ។',
          img: '/images/og/leaders/member-2.jpg'
        },
        {
          paths: ['/overview/biography/board-sg-spokesperson', '/overview/biography/spokesperson'],
          title: 'លោកស្រី ឌុច លីនដា (Mrs. DUCH LINDA) — សមាជិកក្រុមប្រឹក្សាភិបាល អគ្គលេខាធិការ និងអ្នកនាំពាក្យ | HDC',
          desc: 'លោកស្រី ឌុច លីនដា ជាសហគ្រិន និងថ្នាក់ដឹកនាំស្ថាប័ន ដែលមានបទពិសោធន៍វិជ្ជាជីវៈចម្រុះជាង ៣០ ឆ្នាំ។',
          img: '/images/og/leaders/member-6.jpg'
        },
        {
          paths: ['/overview/biography/board-ceo', '/overview/biography/ceo'],
          title: 'លោកជំទាវ ឌី រដ្ឋា (H.E. DY RATHA) — សមាជិកក្រុមប្រឹក្សាភិបាល និងនាយិកាប្រតិបត្តិ | HDC',
          desc: 'លោកជំទាវ ឌី រដ្ឋា ជាថ្នាក់ដឹកនាំប្រតិបត្តិ អ្នកគ្រប់គ្រងផ្នែកអប់រំ និងជាសហគ្រិនកម្ពុជា ដែលមានបទពិសោធន៍ជិត ៣០ ឆ្នាំ។',
          img: '/images/og/leaders/member-3.jpg'
        },
        {
          paths: ['/overview/biography/board-director-community-development', '/overview/biography/board-community-development'],
          title: 'លោកស្រី ពុធ មរកត (Mrs. PUTH MORKOTH) — សមាជិកក្រុមប្រឹក្សាភិបាល និងនាយិកាអភិវឌ្ឍន៍សហគមន៍ | HDC',
          desc: 'លោកស្រី ពុធ មរកត ជានាយិកាអភិវឌ្ឍន៍សហគមន៍ និងជាសមាជិកក្រុមប្រឹក្សាភិបាលនៃមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)។',
          img: '/images/og/leaders/member-5.jpg'
        }
      ]
      for (const b of biographyRouteMap) {
        for (const p of b.paths) {
          routes[p] = { title: b.title, desc: b.desc, images: [b.img] }
        }
      }

      // Override /overview/core-values with exact DOM display order (Main diagram #1, then Banners #1..#9)
      const coreValuesKmImgs = [
        'src/assets/images/core-values/main-core-kh.webp',
        ...Array.from({ length: 9 }, (_, i) => `src/assets/images/core-values/banner-kh-${i + 1}.webp`)
      ].map(resolveAsset).filter(Boolean)
      const coreValuesEnImgs = [
        'src/assets/images/core-values/main-core-en.webp',
        ...Array.from({ length: 9 }, (_, i) => `src/assets/images/core-values/banner-en-${i + 1}.webp`)
      ].map(resolveAsset).filter(Boolean)

      if (coreValuesKmImgs.length) {
        routes['/overview/core-values'] = {
          title: routes['/overview/core-values']?.title || 'Core Values | HDC',
          images: coreValuesKmImgs,
          imagesEn: coreValuesEnImgs
        }
      }

      // Override Harmony Hall with public JPEG OG images (1200px JPEG for maximum Facebook compatibility)
      routes['/facilities/harmony-hall'] = {
        title: 'សាលសុខដុមរមនា (Harmony Hall) | KouPrenGPret HDC',
        images: Array.from({ length: 9 }, (_, i) => `/images/harmony-hall/hall-${String(i + 1).padStart(2, '0')}.jpg`)
      }

      // Ensure couple listing pages have their founder/first couple photo as cover
      if (seniorCouples['0']?.length) {
        routes['/kou-prengpret/activities'] = {
          title: routes['/kou-prengpret/activities']?.title || 'គូព្រេងព្រឹទ្ធ Senior (៣៨ គូ) | KouPrenGPret HDC',
          images: [seniorCouples['0'][0]]
        }
      }
      if (juniorCouples['1']?.length) {
        routes['/kou-prengpret/junior-couples'] = {
          title: routes['/kou-prengpret/junior-couples']?.title || 'គូព្រេងព្រឹទ្ធ Junior (១០ គូ) | KouPrenGPret HDC',
          images: [juniorCouples['1'][0]]
        }
      }

      const srcMap = Object.fromEntries(entries.map(({ key, url }) => [key, url]))

      const outPath = path.resolve('api/og-manifest.json')
      fs.writeFileSync(
        outPath,
        JSON.stringify({ seniorCouples, juniorCouples, events, routes, srcMap }, null, 2),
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
