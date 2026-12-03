# Vitest fs module cache: a file declared with `addWatchFile` does not invalidate the cached transform

`vitest.config.js` has a plugin whose transform of `src/consumer.js` reads `src/helper.js`, inlines its value and
declares the file with `this.addWatchFile`. `src/consumer.test.js` checks that the inlined value equals the one
`helper.js` exports.

```sh
npm install
npm run repro    # fsModuleCache on: two `vitest run`s, helper.js edited in between
npm run control  # same with fsModuleCache off
```

`npm run repro` (vitest 5.1.2 and 5.2.0-beta.1):

```
fs module cache: on
run 1, helper.js = 'one': passed
run 2, helper.js = 'two': failed, AssertionError: expected 'one' to be 'two' // Object.is equality
```

`npm run control`:

```
fs module cache: off
run 1, helper.js = 'one': passed
run 2, helper.js = 'two': passed
```

Upstream issue: https://github.com/vitest-dev/vitest/issues/12205
