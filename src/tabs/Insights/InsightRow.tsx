import type { CSSProperties, ReactNode } from 'react';
import { COLORS_UI } from '../../styles';

interface Props {
  children: ReactNode;
  onClick?: () => void;
  hoverBg?: string;
  /** For a row that opens or folds a section below it. */
  expanded?: boolean;
}

export default function InsightRow({ children, onClick, hoverBg, expanded }: Props) {
  const style = {
    padding: '11px 0',
    borderBottom: `1px solid ${COLORS_UI.rowDivider}`,
    lineHeight: 1.5,
    '--row-hover': hoverBg ?? COLORS_UI.hoverBg,
  } as CSSProperties;
  if (!onClick) return <div style={style}>{children}</div>;
  return (
    <button
      type="button"
      className="reset-button row-button"
      onClick={onClick}
      aria-expanded={expanded}
      style={style}
    >
      {children}
    </button>
  );
}
