import katex from 'katex';
import { createPolicy } from '../security/trustedTypes';

// KaTeX escapes the LaTeX it is given; what it returns is its own markup. This policy is the
// only way HTML is written on the page.
const policy = createPolicy('katex', { createHTML: (html) => html });

/** What React's dangerouslySetInnerHTML accepts: a string, or a TrustedHTML under the policy. */
export interface MathHtml {
  __html: string;
}

// A given formula always renders to the same HTML, so each distinct LaTeX string is rendered
// once for the page's lifetime; this survives tab switches and the hundreds of repeats across
// cards. `null` means KaTeX failed and the source should be shown as text.
const cache = new Map<string, MathHtml | null>();

// A Hebrew word inside a formula (`\\text{או}`) is meant: KaTeX has no metrics for Hebrew
// letters and warns, but the browser's font draws them well. Anything else still warns.
const HEBREW = /[\u0590-\u05FF]/;
const strict = (_code: string, message: string) => (HEBREW.test(message) ? 'ignore' : 'warn');

/**
 * The formula with a place to break a line after each comma that stands in the open (not in a
 * group, a matrix or a \left…\right pair): KaTeX breaks only where it is told to, and a set
 * of sixteen strings would otherwise run past the card.
 */
export function allowBreaks(latex: string): string {
  let depth = 0;
  let out = '';
  for (let i = 0; i < latex.length; i++) {
    const ch = latex[i] ?? '';
    if (ch === '\\') {
      const word = /^\\(begin|left)\b/.test(latex.slice(i))
        ? 1
        : /^\\(end|right)\b/.test(latex.slice(i))
          ? -1
          : 0;
      const next = latex[i + 1] ?? '';
      // `\{` and `\,` are one symbol: copy both characters, so neither counts as a brace.
      if (!word && !/[a-zA-Z]/.test(next)) {
        out += ch + next;
        i++;
        continue;
      }
      depth += word;
    } else if (ch === '{') depth++;
    else if (ch === '}') depth--;
    out += ch;
    if (ch === ',' && depth === 0) out += '\\allowbreak ';
  }
  return out;
}

export function renderLatex(latex: string): MathHtml | null {
  const cached = cache.get(latex);
  if (cached !== undefined) return cached;
  let result: MathHtml | null;
  try {
    const html = katex.renderToString(allowBreaks(latex), {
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
