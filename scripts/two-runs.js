// Runs `vitest run` twice with an edit of src/helper.js in between.
// `--no-cache` turns the fs module cache off for both runs (the control).
import { spawnSync } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'

const useCache = !process.argv.includes('--no-cache')

function setHelperValue(value) {
  writeFileSync('src/helper.js', `export const value = '${value}'\n`)
}

function runVitest(label) {
  const result = spawnSync('node_modules/.bin/vitest', ['run'], {
    env: { ...process.env, NO_CACHE: useCache ? '0' : '1' },
    encoding: 'utf8',
  })
  const output = result.stdout + result.stderr
  const failure = output.match(/AssertionError: .*/)?.[0] ?? output
  console.log(`${label}: ${result.status === 0 ? 'passed' : `failed, ${failure}`}`)
}

console.log(`fs module cache: ${useCache ? 'on' : 'off'}`)
rmSync('node_modules/.vitest-cache', { recursive: true, force: true })

setHelperValue('one')
runVitest("run 1, helper.js = 'one'")

setHelperValue('two')
runVitest("run 2, helper.js = 'two'")

setHelperValue('one')
