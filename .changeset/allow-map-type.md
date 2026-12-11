---
'eslint-config-opencover': minor
---

Allow the `Map` type by removing `@typescript-eslint/no-restricted-types`. A Map keeps insertion order, its size and number keys, which an object does not. Remove any disable comments for that rule: ESLint now reports them as unused.
