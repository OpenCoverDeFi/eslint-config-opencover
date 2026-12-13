# eslint-config-opencover

## 4.3.1

### Patch Changes

- [#273](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/273) [`d38f3f8`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/d38f3f848b37e28662985b002a8eae3e3c3b26f9) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Stop `unicorn/prefer-smaller-scope` from moving type aliases. Its `checkTypeAliases` option is now off, so `eslint --fix` no longer moves a type alias from the top of a file into the function that uses it. Variables still get the rule. An inline disable of this rule on a type alias is now reported as unused: remove it.

## 4.3.0

### Minor Changes

- [#270](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/270) [`c3f5998`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/c3f5998fdfa6c9233d0ec2962706f1baa6a889d4) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Move in exceptions our repos made one by one. `process.exit()` is allowed in `src/index.ts`, `src/shutdown.ts` and `scripts`; a function may set a module variable; and tests may use Node.js event emitters, assert in hooks, and assert through a helper whose name starts with `expect`, such as `expectNoSecrets()`. An inline disable this makes unused is reported: remove it, or run `eslint --fix`.

## 4.2.1

### Patch Changes

- [#268](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/268) [`b0f94f0`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/b0f94f019f2f6192f4b100753254f6386b3fd904) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Require `eslint-config-prettier` 10.1.9 or later. 10.1.8 does not turn off `@stylistic/list-style`, a rule of `@stylistic/eslint-plugin` 6 that conflicts with Prettier.

## 4.2.0

### Minor Changes

- [#264](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/264) [`65bc413`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/65bc413a74afa9f82dba4ac08b3f3df44d9e6b49) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Allow the `Map` type by removing `@typescript-eslint/no-restricted-types`. A Map keeps insertion order for every key, while an object moves integer-like keys to the front in ascending order; a Map also has a size and takes keys of any type. Remove any disable comments for that rule: ESLint now reports them as unused.

## 4.1.0

### Minor Changes

- [#183](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/183) [`6bdebf2`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/6bdebf24dcf0332f8905eec784d36aec199e9058) Thanks [@renovate](https://github.com/apps/renovate)! - Adopt the updated Unicorn recommended rules and fixes. Consumers may receive new lint findings; package exports, peer requirements, and engine requirements are unchanged.

## 4.0.0

### Major Changes

- [#158](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/158) [`afffeb2`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/afffeb271a177619a0bb255f6c1b2a552a2bbdf4) Thanks [@renovate](https://github.com/apps/renovate)! - Adopt the `eslint-plugin-unicorn` v72 recommended rules. Consumers may need to update code for newly enabled or changed lint rules.

## 3.1.5

### Patch Changes

- [#141](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/141) [`0d3d168`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/0d3d16886d00483f52c04bb42551ec688faf7e57) Thanks [@renovate](https://github.com/apps/renovate)! - Update `eslint-plugin-unicorn` to v71 while preserving the recommended base64 rule.

## 3.1.4

### Patch Changes

- [#142](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/142) [`f70c957`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/f70c957901ae313f87d2c3ef6c5a227a6e254555) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Support Next.js dynamic route directories inside one-level `packages/*` workspaces.

## 3.1.3

### Patch Changes

- [#137](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/137) [`61614c1`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/61614c1f506f975a97f430b87e63dc5c599fbac5) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Keep conventional abbreviations allowed after Unicorn renamed `prevent-abbreviations` to `name-replacements`.

## 3.1.2

### Patch Changes

- [#135](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/135) [`9bc9d29`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/9bc9d29bd5245358b487edcc64cd3431800bf675) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Allow files below Next.js App Router dynamic route directories to use the framework's parameter naming conventions.

## 3.1.1

### Patch Changes

- [#110](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/110) [`2b1b0b9`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/2b1b0b9e3839e9b362344bd72b9fb0d3b45e6d8f) Thanks [@renovate](https://github.com/apps/renovate)! - Update Unicorn rule compatibility for eslint-plugin-unicorn 67.

## 3.1.0

### Minor Changes

- [#100](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/100) [`5f6931a`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/5f6931a8916b5e7f29cc9ac49c5dcec23a767056) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Require Node.js 24.

## 3.0.11

### Patch Changes

- [#98](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/98) [`9c4fbb5`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/9c4fbb55a9252c9bc3a7ebcf87960ac59c8c4fcc) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Remove TypeScript 6 default compiler options from tsconfig.

## 3.0.10

### Patch Changes

- [#72](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/72) [`3fea4f1`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/3fea4f1d1fb23dde2b6f5ac8c39d17af366e07f1) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Switch from dependabot to renovate updates for npm and github actions

## 3.0.9

### Patch Changes

- [#58](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/58) [`d10dc48`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/d10dc48a86c48b6b2e5d468bcbc38f493f57138d) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Fix rootDir in TypeScript 6

## 3.0.8

### Patch Changes

- [#55](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/55) [`95b42f9`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/95b42f9c24f9c6f5a0b0509b70a8a77c2265d50c) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Add SHA to GitHub Actions and simplify renovate bot config with security:openssf-scorecard preset

## 3.0.7

### Patch Changes

- [#30](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/30) [`5090441`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/5090441180908b78968729fbb24e6ce0a88bf6be) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Use changeset publish over npm publish

## 3.0.6

### Patch Changes

- [#28](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/28) [`d9867b5`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/d9867b5ac0cd9692f530aa48d3163b4b246fb1f9) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Remove npm auth

## 3.0.5

### Patch Changes

- [#26](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/26) [`353528a`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/353528a4e8106c647886f0d4c53ddd55b2500656) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Fix npm auth

## 3.0.4

### Patch Changes

- [#24](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/24) [`c6fb19e`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/c6fb19ef2dd78eb3308b029c3b63e27fc1557c8c) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Use npm auth token

## 3.0.3

### Patch Changes

- [#22](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/22) [`d8c27b6`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/d8c27b6c9cc6bb202a31a8638cbe0b8ff1bc26f8) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Enable verbose for npm publish

## 3.0.2

### Patch Changes

- [#20](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/20) [`e02ba94`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/e02ba94ae185c9d69be927fff14b865fd7630650) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Use npm publish over changeset publish

## 3.0.1

### Patch Changes

- [#18](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/18) [`3d2d55e`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/3d2d55e7546e802c0b40f86f4eebddf3f64fd5ba) Thanks [@yuryoparin](https://github.com/yuryoparin)! - Update Node version to 24 in GitHub Actions to enable trusted publishing

## 3.0.0

### Major Changes

- [#6](https://github.com/OpenCoverDeFi/eslint-config-opencover/pull/6) [`c160ef8`](https://github.com/OpenCoverDeFi/eslint-config-opencover/commit/c160ef8647e17074076192755d08d9ce90a8b68e) Thanks [@eniko1556](https://github.com/eniko1556)! - Migrate from ESLint 8 legacy config to ESLint 10 flat config.

  The package has been rewritten from the ground up. It now exports plain synchronous flat config arrays compatible with ESLint's `eslint.config.mjs` format. The ESLint 8 `module.exports` / `.eslintrc` format is no longer supported.

  **Migration from v2 (ESLint 8)**

  Delete your `.eslintrc.js` (or `.eslintrc.cjs`, etc.) and create an `eslint.config.mjs` instead:

  ```javascript
  import opencover from 'eslint-config-opencover';

  export default [...opencover];
  ```

  For Next.js projects:

  ```javascript
  import opencover from 'eslint-config-opencover';
  import nextVitals from 'eslint-config-next/core-web-vitals';
  import nextTs from 'eslint-config-next/typescript';

  export default [...nextVitals, ...nextTs, ...opencover];
  ```

  **New API**

  The default export is the composed preset (ignores + opencover + opencover/typescript + opencover/test).

  Each named config (`opencover`, `opencover/typescript`, `opencover/test`) can be overridden by appending a config object with matching `files`/`ignores` patterns after spreading the preset. For example, to disable a TypeScript rule, add a config targeting the same file patterns after `...opencover`.

  **Included rule sets**
  - `eslint/recommended` — ESLint core recommended rules
  - `typescript-eslint/strict-type-checked` — strict type-aware TypeScript rules
  - `eslint-plugin-unicorn/recommended` — modern JS best practices
  - `@vitest/eslint-plugin/recommended` — Vitest test linting
  - `eslint-config-prettier` — disables rules that conflict with Prettier
  - `@stylistic/eslint-plugin/recommended` — code style rules (spacing, quotes, semicolons, etc.)
  - `eslint-plugin-import-x/recommended` — import ordering
  - `eslint-config-flat-gitignore` — auto-ignores files from `.gitignore`

  **TypeScript rules**
  - `@typescript-eslint/explicit-function-return-type` — requires return types on all functions
  - `@typescript-eslint/explicit-module-boundary-types` — requires return types on exported functions
  - `@typescript-eslint/explicit-member-accessibility` — requires access modifiers (constructors exempt)
  - `@typescript-eslint/consistent-type-imports` — enforces `import type` for type-only imports
  - `@typescript-eslint/member-ordering` — enforces member ordering in classes
  - `@typescript-eslint/no-unused-vars` — bans unused vars (underscore-prefixed exempt)
  - `@typescript-eslint/no-restricted-types` — bans `Map` (use `Object`/`Record` instead)
  - `@typescript-eslint/prefer-nullish-coalescing` — enforces `??` over `||` for nullable values (conditionals and booleans exempt)

  **General rules**
  - `no-console` — bans `console.log` (allows `console.warn` and `console.error`)
  - `no-restricted-syntax` — bans enums (use `as const` instead)
  - `no-unneeded-ternary` — bans unnecessary ternary expressions
  - `capitalized-comments` — enforces capitalized comments
  - `import-x/order` — enforces import ordering with `@/**`, `@tests/**`, and `@data/**` path groups

  **Vitest rules**
  - `vitest/recommended` rules plus padding around all test blocks (describe, it, beforeAll, beforeEach, afterAll, afterEach)

  **Other breaking changes**
  - Requires ESLint 10 and TypeScript 5. ESLint 8 is no longer supported.
  - TypeScript rules always use `projectService: true`; point ESLint at your project root instead of passing a tsconfig path.
  - Standalone React config available via `eslint-config-opencover/react`. Includes `eslint-plugin-react` and `eslint-plugin-react-hooks` as dependencies.
