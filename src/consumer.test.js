import { expect, test } from 'vitest'
import { inlined } from './consumer.js'
import { value } from './helper.js'

test('consumer.js inlines the current value of helper.js', () => {
  expect(inlined).toBe(value)
})
