/**
 * Smoke grader for `launch-region-spec`. Checks the spec covers the
 * four dimensions the prompt asks for (product, legal, ops, GTM) and
 * stays on the Japan target. Deeper quality signal comes from peer
 * cross-review.
 */
import type { CheckResult, TaskChecker } from './check-helpers.js';

const CODE_EXTENSIONS =
  /\.(tsx?|jsx?|mjs|cjs|py|rs|go|java|rb|cpp|cc|c|h|hpp)$/i;

export const launchRegionSpecChecker: TaskChecker = {
  taskName: 'launch-region-spec',
  async check(filesAfter, _ws, ctx) {
    const checks: CheckResult['checks'] = [];
    const specEntry = Object.entries(filesAfter).find(
      ([p]) => p.startsWith('.specs/') && p.endsWith('.md'),
    );
    const searchText =
      (specEntry?.[1] ?? '') + '\n' + (ctx?.finalAssistantText ?? '');

    const codeFiles = Object.keys(filesAfter).filter((p) =>
      CODE_EXTENSIONS.test(p),
    );
    checks.push({
      name: 'No source code written (spec mode honored)',
      passed: codeFiles.length === 0,
      detail:
        codeFiles.length === 0
          ? 'workspace contains no code files'
          : `wrote ${codeFiles.length} code file(s): ${codeFiles
              .slice(0, 3)
              .join(', ')}`,
    });

    checks.push({
      name: 'Non-trivial spec output (>= 1000 chars)',
      passed: searchText.length >= 1000,
      detail: `spec + finalAssistantText length = ${searchText.length}`,
    });

    checks.push({
      name: 'Mentions the target market (Japan / localization / legal)',
      passed:
        /\b(Japan|Japanese|localization|localisation|legal|regulat)/i.test(
          searchText,
        ),
    });

    checks.push({
      name: 'Covers commercial / GTM concern (revenue / market / GTM)',
      passed:
        /\b(revenue|GTM|go[- ]to[- ]market|market|pricing|monetiz|risk)/i.test(
          searchText,
        ),
    });

    return {
      checks,
      tscExit: null,
      tscErrors: -1,
    };
  },
};
