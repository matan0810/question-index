import { memo } from 'react';
import { closeFormulas, renderLatex, splitMath } from '../../math/latex';

// Renders a string that mixes Hebrew (RTL) prose with inline LaTeX islands written as $...$.
// The container is RTL, the app's language, and every math span is an isolated LTR island
// (unicode-bidi: isolate), which stops the bidi algorithm from reordering the surrounding
// Hebrew around the math.
function MathText({ children }: { children?: string | number | null }) {
  if (!children) return null;
  return (
    <span dir="rtl" className="math-text">
      {closeFormulas(splitMath(String(children))).map((part, i) => {
        if (!part.math) return <span key={i}>{part.text}</span>;
        const html = renderLatex(part.text);
        if (html === null) {
          return (
            <span key={i} dir="ltr" className="math-island">
              {part.text}
              {part.closing}
            </span>
          );
        }
        const formula = (
          <span
            key={i}
            dir="ltr"
            className="math-island math-formula"
            dangerouslySetInnerHTML={html}
          />
        );
        if (!part.closing) return formula;
        return (
          <span key={i} className="math-closed">
            {formula}
            <span>{part.closing}</span>
          </span>
        );
      })}
    </span>
  );
}

export default memo(MathText);
