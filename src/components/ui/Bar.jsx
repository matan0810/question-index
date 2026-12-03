import { COLORS_UI, FONTS } from '../../styles';

export default function Bar({ label, val, max, color, pct, onClick }) {
  const Row = onClick ? 'button' : 'div';
  return (
    <Row
      {...(onClick && { type: 'button', onClick, className: 'reset-button row-button' })}
      style={{
        padding: '10px 0',
        borderBottom: `1px solid ${COLORS_UI.rowDivider}`,
        '--row-hover': `color-mix(in srgb, ${color} 8%, transparent)`,
      }}
    >
      <span
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 6,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.sans,
            fontWeight: 700,
            fontSize: 13,
            color: COLORS_UI.dark,
          }}
        >
          {label}
        </span>
        <span
          style={{
            display: 'flex',
            gap: 8,
            alignItems: 'center',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.sans,
              fontWeight: 800,
              fontSize: 13,
              background: COLORS_UI.dark,
              color: COLORS_UI.bg,
              padding: '2px 9px',
              display: 'inline-block',
            }}
          >
            {val}
          </span>
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 11,
              color: COLORS_UI.muted,
              minWidth: 30,
              textAlign: 'start',
            }}
          >
            {pct}%
          </span>
        </span>
      </span>
      <span style={{ display: 'block', background: COLORS_UI.barBg, height: 5 }}>
        <span
          style={{
            display: 'block',
            background: color,
            height: '100%',
            width: `${(val / max) * 100}%`,
          }}
        />
      </span>
    </Row>
  );
}
