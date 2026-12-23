import type Katex from 'katex';
import { createPolicy } from '../security/trustedTypes';

// KaTeX escapes the LaTeX it is given; what it returns is its own markup. This policy is the
// only way HTML is written on the page.
const policy = createPolicy('katex', { createHTML: (html) => html });

let katex: typeof Katex | undefined;

/** Brings KaTeX, once. A course waits for it before it is drawn, so formulas never flicker. */
export const loadMath = async (): Promise<void> => {
  katex ??= (await import('./katex')).default;
};

/** What React's dangerouslySetInnerHTML accepts: a string, or a TrustedHTML under the policy. */
export interface MathHtml {
  __html: string;
}

// A given formula always renders to the same HTML, so each distinct LaTeX string is rendered
// once for the page's lifetime; this survives tab switches and the hundreds of repeats across
// cards. `null` means KaTeX failed (or is not here yet) and the source should be shown as text.
const cache = new Map<string, MathHtml | null>();

// A Hebrew word inside a formula (`\\text{או}`) is meant: KaTeX has no metrics for Hebrew
// letters and warns, but the browser's font draws them well. Anything else still warns.
const HEBREW = /[\u0590-\u05FF]/;
const strict = (_code: string, message: string) => (HEBREW.test(message) ? 'ignore' : 'warn');

export function renderLatex(latex: string): MathHtml | null {
  const cached = cache.get(latex);
  if (cached !== undefined) return cached;
  if (!katex) return null;
  let result: MathHtml | null;
  try {
    const html = katex.renderToString(latex, {
      throwOnError: false,
      strict,
      displayMode: false,
      output: 'html',
    });
    // TrustedHTML is accepted wherever a string is; React passes it through untouched.
    result = { __html: (policy?.createHTML(html) ?? html) as string };
  } catch {
    result = null;
  }
  cache.set(latex, result);
  return result;
}

// The bidi algorithm does not mirror arrows, and in a right-to-left line "A ⟹ B" sets A on the
// right and B on the left, so the arrow would point back at A. Prose is always shown in a
// right-to-left line (MathText), so its implication arrows are turned to point the way it reads.
const RTL_ARROW: Record<string, string> = { '⟹': '⟸', '⟸': '⟹' };
const forRtl = (prose: string) => prose.replace(/[⟹⟸]/g, (arrow) => RTL_ARROW[arrow] ?? arrow);

// Longer than this, a formula may break into lines on a phone.
const LONG = 40;
const CLOSING = /^[.,;:?!]+/;

export interface MathPart {
  math: boolean;
  text: string;
  /** The punctuation right after a long formula, to be kept on its last line. */
  closing?: string;
}

/** The parts to draw: as split, with the punctuation after a long formula joined to it. */
export function closeFormulas(parts: readonly MathPart[]): MathPart[] {
  const out: MathPart[] = [];
  for (const part of parts) {
    const before = out.at(-1);
    const closing = part.math ? undefined : CLOSING.exec(part.text)?.[0];
    if (!closing || !before?.math || before.text.length <= LONG) {
      out.push(part);
      continue;
    }
    out[out.length - 1] = { ...before, closing };
    const rest = part.text.slice(closing.length);
    if (rest) out.push({ math: false, text: rest });
  }
  return out;
}

/** Splits text into prose and $…$ math islands, in order, with prose ready for a right-to-left line. */
export function splitMath(text: string): { math: boolean; text: string }[] {
  return text
    .split(/(\$[^$]+\$)/g)
    .filter((part) => part !== '')
    .map((part) =>
      part.startsWith('$') && part.endsWith('$') && part.length > 2
        ? { math: true, text: part.slice(1, -1) }
        : { math: false, text: forRtl(part) },
    );
}
