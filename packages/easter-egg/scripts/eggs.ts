import path from 'node:path'
import { eggsDir, listEggs, loadEgg } from '../src/index.ts'

const names = process.argv.slice(2)
for (const name of names.length ? names : listEggs()) {
  console.log(`\n── ${name}（${path.join(eggsDir, `${name}.txt`)}）──\n`)
  console.log(loadEgg(name))
}
