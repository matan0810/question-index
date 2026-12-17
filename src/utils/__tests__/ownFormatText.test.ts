import { describe, expect, it } from 'vitest';
import { STRINGS } from '../../strings';
import { OWN_DEFAULT, newPart } from '../formatChoice';
import { ownText, partAsks } from '../ownFormatText';

const names = { type: (k: string) => k, topic: (k: string) => k };

describe('ownText', () => {
  it('says nothing of a part that asks anything', () => {
    expect(partAsks(newPart(100, 5), names)).toEqual([]);
  });

  it('badges the total only when it is not 100, and the material only when said', () => {
    const { badges } = ownText(names);
    expect(badges(OWN_DEFAULT)).toEqual([]);
    const labels = badges({
      ...OWN_DEFAULT,
      parts: [newPart(52, 2), newPart(50, 10)],
      material: 'none',
    }).map((b) => b.label);
    expect(labels).toHaveLength(2);
    expect(labels).toContain(STRINGS.formatMaterialNone);
    expect(labels.join(' ')).toMatch(/102/);
    expect(badges({ ...OWN_DEFAULT, material: 'allowed' })[0]?.label).toBe(
      STRINGS.formatMaterialAllowedBadge,
    );
  });
});
