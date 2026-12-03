import { readFileSync, writeFileSync } from 'node:fs'

// Workers Builds sets WRANGLER_CI_MATCH_TAG to a script tag that does not
// belong to this Worker on branch builds. Wrangler then stops before upload
// and reports that the Worker name does not match. The name in wrangler.jsonc
// is already desicinemahub, so drop the bad tag before the CLI starts.
const marker = 'delete process.env.WRANGLER_CI_MATCH_TAG;'
const file = new URL('../node_modules/wrangler/bin/wrangler.js', import.meta.url)
const source = readFileSync(file, 'utf8')
if (source.includes(marker)) process.exit(0)

const needle = 'function runWrangler() {'
if (!source.includes(needle)) {
  throw new Error('Could not patch wrangler: bin/wrangler.js has no runWrangler().')
}

writeFileSync(file, source.replace(needle, `${needle}\n\t${marker}`))
