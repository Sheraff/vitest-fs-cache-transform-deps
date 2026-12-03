import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const helperFile = fileURLToPath(new URL('./src/helper.js', import.meta.url))

// Stands in for a compiler that inlines a value from another module:
// the transform of consumer.js reads helper.js and declares it.
const inlineHelperValue = {
  name: 'inline-helper-value',
  transform(code, id) {
    if (id.endsWith('/consumer.js')) {
      this.addWatchFile(helperFile)
      const helperValue = readFileSync(helperFile, 'utf8').match(/'(.*)'/)[1]
      return code.replace('HELPER_VALUE', JSON.stringify(helperValue))
    }
  },
}

export default defineConfig({
  plugins: [inlineHelperValue],
  test: {
    fsModuleCache: process.env.NO_CACHE !== '1',
  },
})
