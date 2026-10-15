import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { existsSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'

const VIRTUAL_ID = 'virtual:room-images'
const RESOLVED_ID = '\0' + VIRTUAL_ID
const IMAGES_DIR = resolve(__dirname, 'public/images')
const IMAGE_FILE = /_(\d+)\.(jpe?g|png|webp|avif)$/i

// Lists public/images/<room>/<ROOM>_<n>.<ext> so new room photos show up without code changes.
// Files stay in public/ (served as-is), so nothing is duplicated into the bundle.
function roomImages(): Plugin {
  const scan = () => {
    const result: Record<string, string[]> = {}
    if (!existsSync(IMAGES_DIR)) return result
    for (const entry of readdirSync(IMAGES_DIR, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      const files = readdirSync(join(IMAGES_DIR, entry.name))
        .filter((f) => IMAGE_FILE.test(f))
        .sort((a, b) => Number(a.match(IMAGE_FILE)![1]) - Number(b.match(IMAGE_FILE)![1]))
      result[entry.name.toLowerCase()] = files.map((f) => `/images/${entry.name}/${f}`)
    }
    return result
  }

  return {
    name: 'room-images',
    resolveId: (id) => (id === VIRTUAL_ID ? RESOLVED_ID : undefined),
    load: (id) => (id === RESOLVED_ID ? `export default ${JSON.stringify(scan())}` : undefined),
    configureServer(server) {
      server.watcher.add(IMAGES_DIR)
      const refresh = (file: string) => {
        if (!file.startsWith(IMAGES_DIR)) return
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refresh).on('unlink', refresh)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), roomImages()],
})
