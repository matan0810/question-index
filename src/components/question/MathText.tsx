import { memo } from 'react';
import { renderLatex, splitMath } from '../../math/latex';

// Renders a string that mixes Hebrew (RTL) prose with inline LaTeX islands written as $...$.
// The container is RTL, the app's language, and every math span is an isolated LTR island
// (unicode-bidi: isolate), which stops the bidi algorithm from reordering the surrounding
// Hebrew around the math.
function MathText({ children }: { children?: string | number | null }) {
  if (!children) return null;
  return (
    <span dir="rtl" style={{ unicodeBidi: 'isolate' }}>
      {splitMath(String(children)).map((part, i) => {
        if (!part.math) return <span key={i}>{part.text}</span>;
        const html = renderLatex(part.text);
        if (html === null) {
          return (
            <span key={i} dir="ltr" style={{ unicodeBidi: 'isolate' }}>
              {part.text}
            </span>
          );
        }
        return (
          <span
            key={i}
            dir="ltr"
            style={{ display: 'inline-block', unicodeBidi: 'isolate', verticalAlign: 'middle' }}
            dangerouslySetInnerHTML={html}
          />
        );
      })}
    </span>
  );
}

export default memo(MathText);
