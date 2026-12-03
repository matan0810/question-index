import { useCourse } from '../../context/CourseContext';
import { COLORS_UI } from '../../styles';

const STATIC_TYPE_COLORS = {
  proof: {
    background: COLORS_UI.dark,
    color: COLORS_UI.bg,
    border: `1px solid ${COLORS_UI.dark}`,
  },
  theorem: {
    background: 'var(--chip-theorem)',
    color: 'white',
    border: '1px solid var(--chip-theorem)',
  },
  ts: {
    background: 'var(--chip-ts)',
    color: COLORS_UI.dark,
    border: '1px solid var(--chip-ts)',
  },
  calc: {
    background: 'var(--chip-calc)',
    color: 'white',
    border: '1px solid var(--chip-calc)',
  },
};

export function useTypeHelpers() {
  const { QUESTION_TYPES } = useCourse();
  return {
    typeToLabel: (type) => QUESTION_TYPES?.[type]?.label ?? type,
    typeToKind: (type) => QUESTION_TYPES?.[type]?.kind ?? 'mixed',
  };
}

export default function Chip({ children, kind, onClick, title }) {
  const { CHAPTERS, colorsUI } = useCourse();

  const chapterStyles = Object.fromEntries(
    CHAPTERS.map((ch) => {
      const fg = ch.chipColor ?? ch.color;
      return [ch.key, { background: ch.chipBg, color: fg, border: `1px solid ${fg}66` }];
    }),
  );

  const dynamicTypeColors = {
    mixed: {
      background: CHAPTERS[1]?.chipColor ?? CHAPTERS[1]?.color ?? colorsUI.secondary,
      color: 'white',
      border: `1px solid ${CHAPTERS[1]?.chipColor ?? CHAPTERS[1]?.color ?? colorsUI.secondary}`,
    },
    hot: {
      background: colorsUI.primary,
      color: 'white',
      border: `1px solid ${colorsUI.primary}`,
    },
  };

  const styles = { ...chapterStyles, ...STATIC_TYPE_COLORS, ...dynamicTypeColors };

  const defaultStyle = {
    background: COLORS_UI.bg,
    color: COLORS_UI.dark,
    border: `1px solid ${COLORS_UI.border}`,
  };

  const clickable = typeof onClick === 'function';

  const Tag = clickable ? 'button' : 'span';

  return (
    <Tag
      {...(clickable && { type: 'button', onClick, className: 'reset-button' })}
      title={title}
      style={{
        ...(styles[kind] ?? defaultStyle),
        padding: '3px 8px',
        fontSize: 11,
        fontWeight: 700,
        display: 'inline-block',
        marginLeft: 4,
        whiteSpace: 'nowrap',
        textAlign: 'center',
        userSelect: 'none',
      }}
    >
      {children}
    </Tag>
  );
}
