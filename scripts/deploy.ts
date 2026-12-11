import { execFileSync } from 'node:child_process'
import { existsSync, statSync } from 'node:fs'
import { cp, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { parseArgs } from 'node:util'

type Target = { name: string; output: string; path: string }

export const targets: Target[] = [
  { name: '@mirumo/home', output: 'apps/home/dist', path: '' },
  { name: '@mirumo/content', output: 'apps/content/dist', path: '' },
  { name: '@mirumo/apps-list', output: 'apps/apps-list/dist', path: 'apps' },
  { name: '@mirumo/projects-list', output: 'apps/projects-list/dist', path: 'projects' },
  { name: '@mirumo/likes-list', output: 'apps/likes-list/dist', path: 'likes' },
  { name: '@mirumo/sm', output: 'apps/sm/dist', path: 'sm' },
  { name: '@mirumo/mkedit', output: 'apps/mkedit/dist', path: 'mkedit' },
  { name: '@mirumo/storybook', output: 'apps/storybook/storybook-static', path: 'storybook' },
]

const root = path.resolve(import.meta.dirname, '..')

const { values } = parseArgs({
  options: {
    'skip-build': { type: 'boolean', default: false },
    out: { type: 'string', default: 'site' },
  },
})

const site = path.resolve(root, values.out)

if (!values['skip-build']) {
  for (const { name } of targets) {
    console.log(`\n▶ build ${name}`)
    execFileSync('pnpm', ['--filter', name, 'build'], { cwd: root, stdio: 'inherit' })
  }
}

await rm(site, { recursive: true, force: true })
for (const target of targets) {
  const to = path.join(site, target.path)
  await cp(path.join(root, target.output), to, {
    recursive: true,
    filter: (source, destination) => {
      if (existsSync(destination) && !statSync(source).isDirectory()) {
        throw new Error(`${target.name} would overwrite ${path.relative(site, destination)}`)
      }
      return true
    },
  })
  console.log(`✔ ${target.output} → ${path.relative(root, to) || '.'}`)
}
await writeFile(path.join(site, '.nojekyll'), '')
console.log(`\nsite ready: ${path.relative(root, site)}/`)
