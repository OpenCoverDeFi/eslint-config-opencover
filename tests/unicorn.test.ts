import { describe, it, expect } from 'vitest';
import { calculateConfig, lint } from './lint.js';

describe('unicorn', () => {
    describe('unicorn/no-process-exit', () => {
        it.each(['src/index.ts', 'src/shutdown.ts', 'scripts/run.ts', 'packages/composer/scripts/run.mjs'])(
            'allows process.exit() in %s',
            async (file) => {
                const config = await calculateConfig(file);

                expect(config?.rules?.['unicorn/no-process-exit']).toEqual([0]);
            }
        );

        it('bans process.exit() elsewhere', async () => {
            const results = await lint('process.exit(1);', 'file.ts');

            expect(results.flatMap(({ messages }) => messages.map((m) => m.ruleId))).toContain(
                'unicorn/no-process-exit'
            );
        });
    });

    describe('unicorn/no-top-level-assignment-in-function', () => {
        it('allows a function to set a module variable', async () => {
            const code = 'let count = 0; const add = () => { count += 1; }; add();';
            const results = await lint(code, 'file.ts');

            expect(results.flatMap(({ messages }) => messages.map((m) => m.ruleId))).not.toContain(
                'unicorn/no-top-level-assignment-in-function'
            );
        });
    });

    describe('unicorn/prefer-event-target', () => {
        const code = "import { EventEmitter } from 'node:events'; const channel = new EventEmitter();";

        it('allows an event emitter in a test', async () => {
            const results = await lint(code, 'file.test.ts');

            expect(results.flatMap(({ messages }) => messages.map((m) => m.ruleId))).not.toContain(
                'unicorn/prefer-event-target'
            );
        });

        it('bans an event emitter elsewhere', async () => {
            const results = await lint(code, 'file.ts');

            expect(results.flatMap(({ messages }) => messages.map((m) => m.ruleId))).toContain(
                'unicorn/prefer-event-target'
            );
        });
    });

    describe('unicorn/name-replacements', () => {
        it('allows conventional abbreviations', async () => {
            const config = await calculateConfig('file.ts');
            const rule = config?.rules?.['unicorn/name-replacements'];

            expect(Array.isArray(rule) ? rule[0] : rule).toBe(0);
        });
    });

    describe('unicorn/no-array-callback-reference', () => {
        it('allows inline arrow functions', async () => {
            const results = await lint('const result = arr.filter((x) => isValid(x));', 'file.ts');

            results.forEach((result) => {
                expect(result.messages.filter((m) => m.ruleId === 'unicorn/no-array-callback-reference')).toHaveLength(
                    0
                );
            });
        });

        it('allows builtin Boolean reference', async () => {
            const results = await lint('const result = arr.filter(Boolean);', 'file.ts');

            results.forEach((result) => {
                expect(result.messages.filter((m) => m.ruleId === 'unicorn/no-array-callback-reference')).toHaveLength(
                    0
                );
            });
        });

        it('bans user-defined function passed directly', async () => {
            const results = await lint('const result = arr.filter(isValid);', 'file.ts');

            results.forEach((result) => {
                expect(result.messages.filter((m) => m.ruleId === 'unicorn/no-array-callback-reference')).toHaveLength(
                    1
                );
            });
        });
    });

    describe('unicorn/filename-case', () => {
        it('allows kebab-case filenames', async () => {
            const results = await lint('// Ok', 'my-component.ts');

            results.forEach((result) => {
                expect(result.messages.filter((m) => m.ruleId === 'unicorn/filename-case')).toHaveLength(0);
            });
        });

        it('bans PascalCase filenames', async () => {
            const results = await lint('// Bad', 'MyComponent.ts');

            results.forEach((result) => {
                expect(result.messages.filter((m) => m.ruleId === 'unicorn/filename-case')).toHaveLength(1);
            });
        });

        it.each(['js', 'jsx', 'ts', 'tsx'])(
            'allows .%s files in Next.js dynamic route directories',
            async (extension) => {
                const config = await calculateConfig(`src/app/proof-of-cover/[requestId]/page.${extension}`);

                expect(config?.rules?.['unicorn/filename-case']).toEqual([0]);
            }
        );

        it.each(['[...requestIds]', '[[...requestIds]]'])('allows Next.js %s route directories', async (directory) => {
            const config = await calculateConfig(`app/proof-of-cover/${directory}/page.tsx`);

            expect(config?.rules?.['unicorn/filename-case']).toEqual([0]);
        });

        it.each([
            'packages/api/src/app/api/[...slug]/route.ts',
            'packages/app/src/app/alerts/[workspaceId]/page.tsx',
            'packages/admin/app/users/[[...userIds]]/page.tsx',
        ])('allows Next.js dynamic route directories in package workspaces: %s', async (file) => {
            const config = await calculateConfig(file);

            expect(config?.rules?.['unicorn/filename-case']).toEqual([0]);
        });

        it('does not treat other workspace roots as Next.js package workspaces', async () => {
            const config = await calculateConfig('services/api/src/app/api/[...slug]/route.ts');

            expect(config?.rules?.['unicorn/filename-case']).toEqual([2]);
        });

        it('still bans camel-case static route directories', async () => {
            const results = await lint('export {};', 'src/app/proofOfCover/page.js');

            results.forEach((result) => {
                expect(result.messages.filter((m) => m.ruleId === 'unicorn/filename-case')).toHaveLength(1);
            });
        });

        it('still bans PascalCase filenames in static route directories', async () => {
            const results = await lint('export {};', 'src/app/proof-of-cover/MyComponent.js');

            results.forEach((result) => {
                expect(result.messages.filter((m) => m.ruleId === 'unicorn/filename-case')).toHaveLength(1);
            });
        });
    });

    describe('unicorn/prefer-node-protocol', () => {
        it('requires node: protocol for builtins', async () => {
            const results = await lint("import fs from 'fs';", 'file.ts');

            results.forEach((result) => {
                expect(result.messages.filter((m) => m.ruleId === 'unicorn/prefer-node-protocol')).toHaveLength(1);
            });
        });

        it('allows node: protocol', async () => {
            const results = await lint("import fs from 'node:fs';", 'file.ts');

            results.forEach((result) => {
                expect(result.messages.filter((m) => m.ruleId === 'unicorn/prefer-node-protocol')).toHaveLength(0);
            });
        });
    });

    describe('unicorn/prefer-smaller-scope', () => {
        it('allows a type alias at the top level that one function uses', async () => {
            const code =
                'type Limits = number[]; export function getLimit(): number { const limits: Limits = [1]; return limits[0]; }';
            const results = await lint(code, 'file.ts');

            expect(results.flatMap(({ messages }) => messages.map((m) => m.ruleId))).not.toContain(
                'unicorn/prefer-smaller-scope'
            );
        });

        it('still bans a variable that only one block uses', async () => {
            const code =
                'export function getLimit(isLarge: boolean): number { const limit = 10; if (isLarge) { return limit; } return 1; }';
            const results = await lint(code, 'file.ts');

            expect(results.flatMap(({ messages }) => messages.map((m) => m.ruleId))).toContain(
                'unicorn/prefer-smaller-scope'
            );
        });
    });

    describe('unicorn/prefer-uint8array-base64', () => {
        it('remains enabled with the recommended preset', async () => {
            const config = await calculateConfig('file.ts');

            const rule = config?.rules?.['unicorn/prefer-uint8array-base64'];

            expect(Array.isArray(rule) ? rule[0] : rule).toBe(2);
        });

        it('checks Buffer base64 decoding', async () => {
            const results = await lint("const bytes = Buffer.from('SGVsbG8=', 'base64');", 'file.ts');

            results.forEach((result) => {
                expect(result.messages.filter((m) => m.ruleId === 'unicorn/prefer-uint8array-base64')).toHaveLength(1);
            });
        });
    });
});
