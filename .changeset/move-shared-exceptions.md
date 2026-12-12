---
'eslint-config-opencover': minor
---

Move in exceptions our repos made one by one. `process.exit()` is allowed in `src/index.ts`, `src/shutdown.ts` and `scripts`; a function may set a module variable; and tests may use Node.js event emitters, assert in hooks, and assert through a helper whose name starts with `expect`, such as `expectNoSecrets()`. An inline disable this makes unused is reported: remove it, or run `eslint --fix`.
