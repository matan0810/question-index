// The geometry of a redrawn figure (`Figure` in courses/types): where its edges start and end.
import type { FigureMark, FigurePoint } from '../courses/types';

type NodeMark = Extract<FigureMark, { kind: 'node' }>;

/** A ring's radius and a dot's, in the figure's units. */
export const NODE_RADIUS = 14;
export const DOT_RADIUS = 4.5;

export const nodeRadius = (node: Pick<NodeMark, 'dot'>): number =>
  node.dot ? DOT_RADIUS : NODE_RADIUS;

const round = (n: number) => Math.round(n * 100) / 100;

// A step of `length` from `from` toward `to`.
function toward(from: FigurePoint, to: FigurePoint, length: number): FigurePoint {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const d = Math.hypot(dx, dy) || 1;
  return [from[0] + (dx / d) * length, from[1] + (dy / d) * length];
}

/**
 * The SVG path of an edge from one node to another, cut at both rims so it starts and ends
 * on the ring (an arrow's tip touches it). A bend turns it into a curve whose middle lies
 * `bend` units to the left of the straight line, as one walks from `from` to `to`.
 */
export function edgePath(from: NodeMark, to: NodeMark, bend = 0): string {
  const [x1, y1] = from.at;
  const [x2, y2] = to.at;
  const length = Math.hypot(x2 - x1, y2 - y1) || 1;
  // The normal to the left of the walk, in screen coordinates (y down).
  const control: FigurePoint = [
    (x1 + x2) / 2 + ((y2 - y1) / length) * bend * 2,
    (y1 + y2) / 2 - ((x2 - x1) / length) * bend * 2,
  ];
  const start = toward(from.at, bend ? control : to.at, nodeRadius(from));
  const end = toward(to.at, bend ? control : from.at, nodeRadius(to));
  const p = (q: FigurePoint) => `${round(q[0])} ${round(q[1])}`;
  return bend ? `M${p(start)}Q${p(control)} ${p(end)}` : `M${p(start)}L${p(end)}`;
}

/** The SVG path of a free line through points. */
export function linePath(points: readonly FigurePoint[]): string {
  return points.map((q, i) => `${i ? 'L' : 'M'}${round(q[0])} ${round(q[1])}`).join('');
}
