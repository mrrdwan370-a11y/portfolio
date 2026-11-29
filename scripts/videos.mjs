// Scans public/videos and writes src/data/videos.json.
// Drop <id>.mp4 + <id>.jpg into public/videos and rebuild: the player for that
// id appears automatically, and an id without both files gets no player at all.
import fs from 'node:fs'
import path from 'node:path'

const dir = path.resolve(process.cwd(), 'public/videos')
const outFile = path.resolve(process.cwd(), 'src/data/videos.json')

const files = fs.existsSync(dir) ? fs.readdirSync(dir) : []
const ids = new Set()
for (const file of files) {
  const match = file.match(/^([a-z0-9-]+)\.(mp4|jpg)$/)
  if (match) ids.add(match[1])
}

const manifest = {}
for (const id of [...ids].sort()) {
  if (files.includes(`${id}.mp4`) && files.includes(`${id}.jpg`)) {
    manifest[id] = { src: `videos/${id}.mp4`, poster: `videos/${id}.jpg` }
  }
}

fs.writeFileSync(outFile, `${JSON.stringify(manifest, null, 2)}\n`)
console.log(`[videos] ${Object.keys(manifest).length} ready: ${Object.keys(manifest).join(', ') || 'none'}`)
