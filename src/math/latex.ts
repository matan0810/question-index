import katex from 'katex';

/** The one piece of the page that writes HTML from script: KaTeX's output. */
interface TrustedTypePolicy {
  createHTML(input: string): unknown;
}
declare global {
  interface Window {
    trustedTypes?: {
      createPolicy(name: string, rules: { createHTML(input: string): string }): TrustedTypePolicy;
    };
  }
}

// The page's CSP enforces Trusted Types and allows this single policy ("katex"), so no other
// code can write HTML. KaTeX escapes the LaTeX it is given; what it returns is its own markup.
const policy =
  typeof window === 'undefined'
    ? undefined
    : window.trustedTypes?.createPolicy('katex', { createHTML: (html) => html });

/** What React's dangerouslySetInnerHTML accepts: a string, or a TrustedHTML under the policy. */
export interface MathHtml {
  __html: string;
}

// A given formula always renders to the same HTML, so each distinct LaTeX string is rendered
// once for the page's lifetime; this survives tab switches and the hundreds of repeats across
// cards. `null` means KaTeX failed and the source should be shown as text.
const cache = new Map<string, MathHtml | null>();

export function renderLatex(latex: string): MathHtml | null {
  const cached = cache.get(latex);
  if (cached !== undefined) return cached;
  let result: MathHtml | null;
  try {
    const html = katex.renderToString(latex, {
      throwOnError: false,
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

/** Splits text into prose and $…$ math islands, in order. */
export function splitMath(text: string): { math: boolean; text: string }[] {
  return text
    .split(/(\$[^$]+\$)/g)
    .filter((part) => part !== '')
    .map((part) =>
      part.startsWith('$') && part.endsWith('$') && part.length > 2
        ? { math: true, text: part.slice(1, -1) }
        : { math: false, text: part },
    );
}
