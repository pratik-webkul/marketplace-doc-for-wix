import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve, relative, sep } from 'node:path'
import { pathToFileURL } from 'node:url'

const output = '.agents/skills/wix-marketplace-docs/references/inventory.json'
const roots = ['zenith', '.vitepress/theme', 'public']
const files = ['index.md', 'README.md', 'agent.md', 'CHANGE-RECORD.md', 'AGENTS.md',
  'package.json', 'package-lock.json', 'run-converter.js', '.vitepress/config.mjs']
function included(name) {
  return files.includes(name) || (roots.some(dir => name.startsWith(dir + '/')) &&
    /\.(md|vue|css|[cm]?js|ts|json|png|webp|jpe?g|svg|gif|ico|pdf|mp4)$/i.test(name))
}

export function sync(root, check = false) {
  const entries = {}
  function visit(name) {
    const path = resolve(root, name)
    if (included(name)) entries[name] = createHash('sha256').update(readFileSync(path)).digest('hex')
  }
  function scan(dir) {
    for (const item of readdirSync(resolve(root, dir), { withFileTypes: true })) {
      if (item.name.startsWith('.')) continue
      const name = dir + '/' + item.name
      if (item.isDirectory()) scan(name)
      else if (item.isFile()) visit(name)
    }
  }
  for (const dir of roots) if (existsSync(resolve(root, dir))) scan(dir)
  for (const name of files) if (existsSync(resolve(root, name))) visit(name)
  const file = resolve(root, output)
  const next = JSON.stringify(entries, Object.keys(entries).sort(), 2) + '\n'
  const changed = !existsSync(file) || readFileSync(file, 'utf8') !== next
  if (changed && !check) writeFileSync(file, next)
  return changed
}

export function inventoryPlugin() {
  return {
    name: 'wix-docs-inventory',
    apply: 'serve',
    configureServer(server) {
      const root = server.config.root
      let timer
      function refresh() {
        try { sync(root) }
        catch (error) { server.config.logger.warn('Skill inventory: ' + error.message) }
      }
      function queue(event, path) {
        if (!included(relative(root, path).split(sep).join('/'))) return
        clearTimeout(timer)
        timer = setTimeout(refresh, 500)
      }
      refresh()
      server.watcher.on('all', queue)
      server.httpServer?.once('close', () => {
        clearTimeout(timer)
        server.watcher.off('all', queue)
      })
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const check = process.argv.includes('--check')
  const changed = sync(process.cwd(), check)
  if (changed && check) process.exitCode = 1
  console.log(changed ? (check ? 'Inventory out of date' : 'Inventory updated') : 'Inventory current')
}
