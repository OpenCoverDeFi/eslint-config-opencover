import { describe, it, expect } from 'vitest';
import { lint } from './lint.js';

describe('vitest', () => {
    describe('vitest/expect-expect', () => {
        it('requires assertions in tests', async () => {
            const results = await lint("it('no assertion', () => { const x = 1; });", 'foo.test.ts');

            results.forEach((result) => {
                expect(result.messages.some((m) => m.ruleId === 'vitest/expect-expect')).toBe(true);
            });
        });
    });

    describe('assertions in helpers and hooks', () => {
        it('counts a helper named after what it expects', async () => {
            const results = await lint("it('keeps secrets out', () => { expectNoSecrets(output); });", 'foo.test.ts');

            expect(results.flatMap(({ messages }) => messages.map((m) => m.ruleId))).not.toContain(
                'vitest/expect-expect'
            );
        });

        it.each(['beforeAll', 'beforeEach', 'afterEach', 'afterAll'])('allows an assertion in %s', async (hook) => {
            const results = await lint(`${hook}(() => { expect(open).toBe(0); });`, 'foo.test.ts');

            expect(results.flatMap(({ messages }) => messages.map((m) => m.ruleId))).not.toContain(
                'vitest/no-standalone-expect'
            );
        });

        it('still bans an assertion outside a test or a hook', async () => {
            const results = await lint("describe('suite', () => { expect(open).toBe(0); });", 'foo.test.ts');

            expect(results.flatMap(({ messages }) => messages.map((m) => m.ruleId))).toContain(
                'vitest/no-standalone-expect'
            );
        });
    });

    describe('vitest/no-identical-title', () => {
        it('bans duplicate test titles', async () => {
            const results = await lint("it('duplicate', () => {}); it('duplicate', () => {});", 'foo.test.ts');

            results.forEach((result) => {
                expect(result.messages.some((m) => m.ruleId === 'vitest/no-identical-title')).toBe(true);
            });
        });
    });

    describe('vitest/padding-around-test-blocks', () => {
        it('requires blank line before test block', async () => {
            const results = await lint(['const x = 1;', "it('test', () => {});"].join('\n'), 'foo.test.ts');

            results.forEach((result) => {
                expect(result.messages.some((m) => m.ruleId === 'vitest/padding-around-test-blocks')).toBe(true);
            });
        });
    });

    describe('vitest/padding-around-describe-blocks', () => {
        it('requires blank line before describe block', async () => {
            const results = await lint(['const x = 1;', 'describe("suite", () => {});'].join('\n'), 'foo.test.ts');

            results.forEach((result) => {
                expect(result.messages.some((m) => m.ruleId === 'vitest/padding-around-describe-blocks')).toBe(true);
            });
        });
    });
});
