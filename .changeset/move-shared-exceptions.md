---
'eslint-config-opencover': minor
---

Move in exceptions our repos made one by one. `process.exit()` is allowed in `src/index.ts`, `src/shutdown.ts` and `scripts`; a function may set a module variable; and tests may use Node.js event emitters, assert in hooks, and count a helper such as `expectNoSecrets()` as an assertion. An inline disable this makes unused is reported: remove it, or run `eslint --fix`.
