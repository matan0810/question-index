import type { CSSProperties } from 'react';

// One icon set, drawn the same way everywhere: a 24px grid, a round 1.8px line, and for the
// tab icons a soft fill of the current colour on some shapes. No text glyphs or emoji as icons.

type Shape =
  | { path: string; soft?: boolean }
  | {
      rect: [x: number, y: number, w: number, h: number, r: number];
      soft?: boolean;
      opacity?: number;
    }
  | { circle: [cx: number, cy: number, r: number]; soft?: boolean };

// The heat map icon: graded cells, like the heat map itself.
const HEAT_OPACITY = [0.3, 0.6, 1, 0.6, 1, 0.3, 1, 0.3, 0.6];
const heatCells: Shape[] = HEAT_OPACITY.map((opacity, i) => ({
  rect: [3 + (i % 3) * 6.5, 3 + Math.floor(i / 3) * 6.5, 5.2, 5.2, 1.4],
  opacity,
}));

const ICONS = {
  overview: [
    { path: 'M4 20h16' },
    { rect: [5.5, 12, 3.5, 6, 1], soft: true },
    { rect: [10.25, 8, 3.5, 10, 1], soft: true },
    { rect: [15, 4, 3.5, 14, 1], soft: true },
  ],
  exams: [
    {
      path: 'M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z',
      soft: true,
    },
    { path: 'M14 3v5h5' },
    { path: 'M9 13h6M9 17h4' },
  ],
  questions: [
    { path: 'M20 11.5a8 8 0 0 1-11.6 7.1L4 20l1.3-4A8 8 0 1 1 20 11.5z', soft: true },
    { path: 'M10 9.3a2.2 2.2 0 1 1 3 2c-.6.3-1 .8-1 1.5' },
    { path: 'M12 15.6h.01' },
  ],
  heatmap: heatCells,
  insights: [
    { path: 'M9 18h6M10 21h4' },
    {
      path: 'M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z',
      soft: true,
    },
  ],
  book: [
    { path: 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z' },
    { path: 'M12 6v14' },
  ],
  calendar: [{ rect: [4, 5, 16, 15, 3] }, { path: 'M4 10h16M9 3v4M15 3v4' }],
  user: [{ circle: [12, 8, 4] }, { path: 'M4 21c1-4 4-6 8-6s7 2 8 6' }],
  shield: [{ path: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z' }, { path: 'M9 12l2 2 4-4' }],
  chevronDown: [{ path: 'M6 9l6 6 6-6' }],
  chevronStart: [{ path: 'M9 6l6 6-6 6' }],
  chevronEnd: [{ path: 'M15 6l-6 6 6 6' }],
  close: [{ path: 'M6 6l12 12M18 6L6 18' }],
  plus: [{ path: 'M12 5v14M5 12h14' }],
  minus: [{ path: 'M5 12h14' }],
  print: [
    { path: 'M7 9V4h10v5' },
    { rect: [4, 9, 16, 8, 2], soft: true },
    { rect: [7, 14, 10, 6, 1] },
  ],
  // Points toward the end of the line, as forward reads right to left.
  play: [{ path: 'M16 5.5v13L6.5 12z', soft: true }],
  device: [{ rect: [3, 4, 18, 12, 2] }, { path: 'M8 20h8M12 16v4' }],
  moon: [{ path: 'M20 14a8 8 0 1 1-10-10 7 7 0 0 0 10 10z' }],
  sun: [
    { circle: [12, 12, 4] },
    {
      path: 'M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
    },
  ],
  filter: [{ path: 'M4 6h16M7 12h10M10 18h4' }],
  sort: [{ path: 'M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4' }],
  search: [{ circle: [11, 11, 7] }, { path: 'M20 20l-3.5-3.5' }],
  check: [{ path: 'M5 12l5 5 9-10' }],
  copy: [
    { rect: [8, 8, 12, 12, 2.5] },
    { path: 'M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2' },
  ],
  hard: [{ path: 'M12 3l9 16H3z' }, { path: 'M12 10v4M12 17h.01' }],
  later: [{ path: 'M6 3h12v18l-6-4-6 4z' }],
  eye: [{ path: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z' }, { circle: [12, 12, 3] }],
  eyeOff: [
    { path: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z' },
    { circle: [12, 12, 3] },
    { path: 'M3 3l18 18' },
  ],
  lock: [{ rect: [5, 11, 14, 10, 2.5] }, { path: 'M8 11V8a4 4 0 0 1 8 0v3' }],
  circle: [{ circle: [12, 12, 8] }],
  repeat: [{ path: 'M20 12a8 8 0 1 1-3-6.2M20 4v5h-5' }],
  reset: [{ path: 'M4 12a8 8 0 1 0 3-6.2M4 4v5h5' }],
  history: [{ path: 'M4 12a8 8 0 1 0 3-6.2M4 4v5h5' }, { path: 'M12 8v4.5l3 1.5' }],
  target: [{ circle: [12, 12, 8] }, { circle: [12, 12, 4] }],
  // A dumbbell, for Practice: training (the owner's pick).
  practice: [
    { rect: [5.5, 6.5, 3.5, 11, 1.2], soft: true },
    { rect: [15, 6.5, 3.5, 11, 1.2], soft: true },
    { path: 'M3 10v4M21 10v4M9 12h6' },
  ],
  trendUp: [{ path: 'M4 17l6-6 4 4 6-7' }, { path: 'M15 8h5v5' }],
  trendDown: [{ path: 'M4 7l6 6 4-4 6 7' }, { path: 'M15 16h5v-5' }],
  curve: [{ path: 'M4 20h16' }, { path: 'M4 16c4 0 6-9 16-11' }],
  chat: [
    { path: 'M20 12a8 8 0 0 1-11.6 7.1L4 20l1.3-4A8 8 0 1 1 20 12z' },
    { path: 'M8 9h8M8 13h5' },
  ],
  info: [{ circle: [12, 12, 8] }, { path: 'M12 11v5M12 8h.01' }],
  list: [{ path: 'M9 6h11M9 12h11M9 18h11' }, { path: 'M4 6h.01M4 12h.01M4 18h.01' }],
  pie: [{ circle: [12, 12, 8] }, { path: 'M12 4v8l6 5' }],
  tag: [{ path: 'M3 12V4h8l10 10-8 8z' }, { circle: [7.5, 7.5, 1.3] }],
  document: [{ path: 'M6 3h9l4 4v14H6z' }, { path: 'M14 3v5h5M9 13h6M9 17h6' }],
  share: [
    { circle: [6, 12, 2.5] },
    { circle: [18, 6, 2.5] },
    { circle: [18, 18, 2.5] },
    { path: 'M8.2 10.9l7.6-3.8M8.2 13.1l7.6 3.8' },
  ],
  more: [{ path: 'M5.5 12h.01M12 12h.01M18.5 12h.01' }],
  flag: [{ path: 'M5 21V4h11l-1.5 4L16 12H5' }],
  signOut: [{ path: 'M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10' }],
  settings: [
    { circle: [12, 12, 3] },
    {
      path: 'M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
    },
  ],
} satisfies Record<string, Shape[]>;

export type IconName = keyof typeof ICONS;

interface Props {
  name: IconName;
  size?: number;
  className?: string;
  style?: CSSProperties;
}

function ShapeEl({ shape }: { shape: Shape }) {
  const fill = shape.soft ? { fill: 'currentColor', fillOpacity: 0.35 } : {};
  if ('path' in shape) return <path d={shape.path} {...fill} />;
  if ('rect' in shape) {
    const [x, y, width, height, rx] = shape.rect;
    const graded =
      'opacity' in shape && shape.opacity !== undefined
        ? { fill: 'currentColor', fillOpacity: shape.opacity, stroke: 'none' }
        : fill;
    return <rect x={x} y={y} width={width} height={height} rx={rx} {...graded} />;
  }
  const [cx, cy, r] = shape.circle;
  return <circle cx={cx} cy={cy} r={r} {...fill} />;
}

/** A decorative icon: the text next to it, or the button's label, says what it means. */
export default function Icon({ name, size = 18, className, style }: Props) {
  const shapes: readonly Shape[] = ICONS[name];
  return (
    <svg
      className={className ? `icon ${className}` : 'icon'}
      style={style}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {shapes.map((shape, i) => (
        <ShapeEl key={i} shape={shape} />
      ))}
    </svg>
  );
}
