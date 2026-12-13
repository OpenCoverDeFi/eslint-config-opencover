---
'eslint-config-opencover': patch
---

Stop `unicorn/prefer-smaller-scope` from moving type aliases. Its `checkTypeAliases` option is now off, so `eslint --fix` no longer moves a type alias from the top of a file into the function that uses it. Variables still get the rule. An inline disable of this rule on a type alias is now reported as unused: remove it.
