import { useCallback, useMemo, useState } from 'react';
import { STRINGS } from '../strings';
import { readStored } from './storage';
import { SAVED } from '../utils/savedKeys';

export type LabelKey = 'hard' | 'later';
type Labels = Record<string, LabelKey[]>;

export const LABEL_DEFS = [
  {
    key: 'hard',
    label: STRINGS.labelHard,
    color: 'var(--danger)',
    bg: 'color-mix(in srgb, var(--danger) 9%, transparent)',
    icon: '★',
  },
  {
    key: 'later',
    label: STRINGS.labelLater,
    color: 'var(--info)',
    bg: 'color-mix(in srgb, var(--info) 9%, transparent)',
    icon: '◎',
  },
] as const satisfies readonly {
  key: LabelKey;
  label: string;
  color: string;
  bg: string;
  icon: string;
}[];

const isLabelKey = (value: unknown): value is LabelKey =>
  LABEL_DEFS.some((def) => def.key === value);

export function parseLabels(value: unknown): Labels | undefined {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return undefined;
  const labels: Labels = {};
  for (const [questionKey, keys] of Object.entries(value)) {
    if (!Array.isArray(keys)) continue;
    const valid = keys.filter(isLabelKey);
    if (valid.length) labels[questionKey] = valid;
  }
  return labels;
}

const storageKey = SAVED.labels;

const loadLabels = (courseId: string): Labels =>
  readStored(localStorage.getItem(storageKey(courseId)), {}, parseLabels);

export function useLabels(courseId: string) {
  const [labels, setLabels] = useState(() => loadLabels(courseId));

  const save = useCallback(
    (next: Labels) => {
      setLabels(next);
      if (Object.keys(next).length)
        localStorage.setItem(storageKey(courseId), JSON.stringify(next));
      else localStorage.removeItem(storageKey(courseId));
    },
    [courseId],
  );

  const hasLabel = useCallback(
    (questionKey: string, labelKey: LabelKey) => (labels[questionKey] ?? []).includes(labelKey),
    [labels],
  );

  const getLabels = useCallback((questionKey: string) => labels[questionKey] ?? [], [labels]);

  const toggleLabel = useCallback(
    (questionKey: string, labelKey: LabelKey) => {
      const current = labels[questionKey] ?? [];
      const keys = current.includes(labelKey)
        ? current.filter((l) => l !== labelKey)
        : [...current, labelKey];
      const others = Object.entries(labels).filter(([k]) => k !== questionKey);
      save(Object.fromEntries(keys.length ? [...others, [questionKey, keys]] : others));
    },
    [labels, save],
  );

  const resetLabels = useCallback(() => save({}), [save]);
  const markHard = useCallback(
    (keys: readonly string[], solved: readonly string[] = []) => {
      const add = keys.filter((k) => !(labels[k] ?? []).includes('hard'));
      const drop = new Set(solved.filter((k) => (labels[k] ?? []).includes('hard')));
      if (!add.length && !drop.size) return;
      const next: Labels = { ...labels };
      for (const k of add) next[k] = [...(next[k] ?? []), 'hard'];
      for (const k of drop) next[k] = (next[k] ?? []).filter((l) => l !== 'hard');
      save(Object.fromEntries(Object.entries(next).filter(([, l]) => l.length > 0)));
    },
    [labels, save],
  );
  const hardKeys = useMemo(
    () => Object.keys(labels).filter((k) => labels[k]?.includes('hard')),
    [labels],
  );

  return {
    hasLabel,
    getLabels,
    toggleLabel,
    resetLabels,
    /** Marks these questions hard and takes it off those solved, as a simulation checked them. */
    markHard,
    /** The questions marked hard, which the study plan brings back. */
    hardKeys,
    labelCount: Object.keys(labels).length,
    /** How many questions carry each label. */
    countOf: (labelKey: LabelKey) =>
      Object.values(labels).filter((keys) => keys.includes(labelKey)).length,
  };
}
