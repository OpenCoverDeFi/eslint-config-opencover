---
'eslint-config-opencover': patch
---

Require `eslint-config-prettier` 10.1.9 or later. 10.1.8 does not turn off `@stylistic/list-style`, a rule of `@stylistic/eslint-plugin` 6 that conflicts with Prettier.
