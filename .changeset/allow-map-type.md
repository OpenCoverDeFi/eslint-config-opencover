---
'eslint-config-opencover': minor
---

Allow the `Map` type by removing `@typescript-eslint/no-restricted-types`. A Map keeps insertion order for every key, while an object moves integer-like keys to the front in ascending order; a Map also has a size and takes keys of any type. Remove any disable comments for that rule: ESLint now reports them as unused.
