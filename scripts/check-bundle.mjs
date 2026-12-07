import { readdir, readFile } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
import console from 'node:console'
import process from 'node:process'

const files = (await readdir('dist/assets')).filter((file) => file.endsWith('.js'))
let initial = false
for (const file of files) {
  const size = gzipSync(await readFile(`dist/assets/${file}`)).length / 1024
  console.log(`${file}: ${size.toFixed(2)} KB gzip`)
  if (file.startsWith('index-')) {
    initial = true
    if (size > 70.9) { console.error('Initial bundle exceeds 70.9 KB'); process.exitCode = 1 }
  } else if (size > 350) {
    console.error('3D chunk exceeds 350 KB'); process.exitCode = 1
  } else if (size > 300) console.warn('Warning: chunk exceeds 300 KB')
}
if (!initial) { console.error('Initial bundle not found'); process.exitCode = 1 }
