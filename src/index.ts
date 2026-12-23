import eslint from '@eslint/js';
import stylisticPlugin from '@stylistic/eslint-plugin';
import vitest from '@vitest/eslint-plugin';
import gitignore from 'eslint-config-flat-gitignore';
import { globalIgnores } from 'eslint/config';
import { flatConfigs as importPlugin } from 'eslint-plugin-import-x';
import unicornPlugin from 'eslint-plugin-unicorn';
import { configs as tseslint } from 'typescript-eslint';
import prettier from 'eslint-config-prettier/flat';
import type { Linter } from 'eslint';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { GLOB_EXCLUDE, GLOB_TEST, GLOB_TS } from './globs.js';

const config: Linter.Config[] = [
    eslint.configs.recommended,
    stylisticPlugin.configs.recommended,
    importPlugin.recommended,
    unicornPlugin.configs.recommended,
    {
        files: GLOB_TEST,
        ...vitest.configs.recommended,
    },
    ...tseslint.strictTypeChecked.map((config) => ({
        files: GLOB_TS,
        ...config,
    })),
    {
        files: GLOB_TS,
        ...importPlugin.typescript,
    },
    {
        files: GLOB_TS,
        settings: {
            'import-x/resolver-next': [createTypeScriptImportResolver()],
        },
    },
    {
        name: 'opencover',
        rules: {
            'capitalized-comments': [
                'warn',
                'always',
                {
                    ignoreConsecutiveComments: true,
                },
            ],
            'no-console': ['error', { allow: ['warn', 'error'] }],
            'no-restricted-syntax': [
                'error',
                {
                    selector: 'TSEnumDeclaration',
                    message: 'Enums are not allowed.',
                },
            ],
            'no-unneeded-ternary': 'error',
            'no-use-before-define': 'error',

            '@stylistic/padding-line-between-statements': [
                'error',
                { blankLine: 'always', prev: '*', next: ['function', 'class', 'export'] },
                { blankLine: 'always', prev: ['function', 'class', 'export'], next: '*' },
                { blankLine: 'always', prev: '*', next: 'if' },
                { blankLine: 'always', prev: 'block-like', next: 'if' },
                { blankLine: 'always', prev: 'if', next: '*' },
            ],

            'import-x/order': [
                'warn',
                {
                    pathGroups: [
                        {
                            pattern: '@/**',
                            group: 'parent',
                            position: 'before',
                        },
                        {
                            pattern: '@tests/**',
                            group: 'parent',
                            position: 'before',
                        },
                        {
                            pattern: '@data/**',
                            group: 'parent',
                            position: 'before',
                        },
                    ],
                },
            ],
            'import-x/no-unresolved': 'off',

            'unicorn/name-replacements': 'off',
            'unicorn/consistent-class-member-order': 'off',
            'unicorn/no-array-for-each': 'off',
            'unicorn/no-for-each': 'off',
            'unicorn/no-array-reduce': 'off',
            'unicorn/no-null': 'off',
            // A module variable may keep state for the whole process.
            'unicorn/no-top-level-assignment-in-function': 'off',
            'unicorn/prefer-uint8array-base64': 'error',
            // A type alias stays where it is declared; variables still move into the block that uses them.
            'unicorn/prefer-smaller-scope': ['error', { checkTypeAliases: false }],
        },
    },
    {
        // The entry point, the shutdown and the scripts own the process exit code.
        name: 'opencover/process-exit',
        files: ['**/src/index.ts', '**/src/shutdown.ts', '**/scripts/**'],
        rules: {
            'unicorn/no-process-exit': 'off',
        },
    },
    {
        name: 'opencover/nextjs-dynamic-route',
        files: [
            '{app,src/app}/**/[[]*[]]/**/*.{js,jsx,ts,tsx}',
            'packages/*/{app,src/app}/**/[[]*[]]/**/*.{js,jsx,ts,tsx}',
        ],
        rules: {
            'unicorn/filename-case': 'off',
        },
    },
    {
        name: 'opencover/typescript',
        files: GLOB_TS,
        languageOptions: {
            parserOptions: {
                projectService: true,
            },
        },
        rules: {
            '@typescript-eslint/consistent-type-imports': [
                'error',
                { prefer: 'type-imports', disallowTypeAnnotations: false },
            ],
            '@typescript-eslint/explicit-function-return-type': 'error',
            '@typescript-eslint/explicit-member-accessibility': [
                'error',
                {
                    accessibility: 'explicit',
                    overrides: {
                        constructors: 'off',
                    },
                },
            ],
            '@typescript-eslint/explicit-module-boundary-types': 'error',
            '@typescript-eslint/member-ordering': 'error',
            '@typescript-eslint/no-unused-vars': [
                'error',
                {
                    argsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                    destructuredArrayIgnorePattern: '^_',
                    caughtErrorsIgnorePattern: '^_',
                },
            ],
            'no-use-before-define': 'off',
            '@typescript-eslint/no-use-before-define': 'error',
            '@typescript-eslint/prefer-nullish-coalescing': [
                'error',
                {
                    ignoreConditionalTests: true,
                    ignoreIfStatements: true,
                    ignorePrimitives: {
                        boolean: true,
                    },
                },
            ],
        },
    },
    // Keep our Vitest padding rules enabled after eslint-config-prettier 10.2 disables them.
    prettier,
    {
        name: 'opencover/test',
        files: GLOB_TEST,
        rules: {
            'vitest/padding-around-before-all-blocks': 'error',
            'vitest/padding-around-describe-blocks': 'error',
            'vitest/padding-around-before-each-blocks': 'error',
            'vitest/padding-around-after-all-blocks': 'error',
            'vitest/padding-around-after-each-blocks': 'error',
            'vitest/padding-around-test-blocks': 'error',

            // A test may assert through a helper named after what it expects, such as expectNoSecrets.
            'vitest/expect-expect': ['error', { assertFunctionNames: ['assert', 'expect*'] }],
            // A hook may assert what holds for every test of its file.
            'vitest/no-standalone-expect': [
                'error',
                { additionalTestBlockFunctions: ['beforeAll', 'beforeEach', 'afterEach', 'afterAll'] },
            ],
            // Mocks stand in for objects that are Node.js event emitters, such as amqplib's channels.
            'unicorn/prefer-event-target': 'off',
        },
    },
    globalIgnores(GLOB_EXCLUDE),
    gitignore({ name: 'opencover/gitignore', strict: false }),
];

export default config;
