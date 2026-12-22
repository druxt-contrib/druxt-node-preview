/**
 * Prints the oldest Druxt releases the peer ranges admit, as install specs.
 *
 * CI installs these over the locked versions and runs the unit tests, so a
 * peer range can't claim a Druxt release the module no longer works with.
 */
import { readFileSync } from 'node:fs'

const { peerDependencies = {} } = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8')
)

const specs = Object.entries(peerDependencies)
  .filter(([name]) => name.startsWith('druxt'))
  .map(([name, range]) => {
    const [, lowest] = /^(?:>=|\^|~)?\s*(\d+\.\d+\.\d+)/.exec(range) || []
    if (!lowest) throw new Error(`No lowest version in ${name} "${range}"`)
    return `${name}@${lowest}`
  })

if (!specs.length) throw new Error('No Druxt peer dependency to test against')

console.log(specs.join(' '))
