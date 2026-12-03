export type Rgb = [number, number, number];

const channel = (hex: string, at: number) => parseInt(hex.slice(at, at + 2), 16) || 0;

export function hexToRgb(hex: string): Rgb {
  return [channel(hex, 1), channel(hex, 3), channel(hex, 5)];
}

export function rgbToHex(rgb: readonly number[]): string {
  return (
    '#' +
    rgb
      .map((c) =>
        Math.max(0, Math.min(255, Math.round(c)))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
}

export function blendHex(hex1: string, hex2: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(hex1);
  const [r2, g2, b2] = hexToRgb(hex2);
  return rgbToHex([r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t]);
}

export function darkenHex(hex: string, factor = 0.6): string {
  return rgbToHex(hexToRgb(hex).map((c) => c * factor));
}
