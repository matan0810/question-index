import { COLORS_UI } from '../../styles';

export default function InsightRow({ children, onClick, hoverBg }) {
  const Row = onClick ? 'button' : 'div';
  return (
    <Row
      {...(onClick && { type: 'button', onClick, className: 'reset-button row-button' })}
      style={{
        padding: '11px 0',
        borderBottom: `1px solid ${COLORS_UI.rowDivider}`,
        lineHeight: 1.5,
        '--row-hover': hoverBg ?? COLORS_UI.hoverBg,
      }}
    >
      {children}
    </Row>
  );
}
