import { useCallback, useMemo, useState } from 'react';
import type { CourseData, ExamShape } from '../courses/types';
import { questionKey } from '../utils/keys';
import type { Found } from '../utils/questionSearch';
import {
  NO_SIM,
  composeExam,
  examSim,
  parseSim,
  simKeys,
  withUsed,
  withoutUsed,
  type SavedSim,
  type SimResult,
} from '../utils/simulation';
import { readStored } from './storage';

const storageKey = (courseId: string) => `sim_${courseId}`;
/** A simulation's source when it is composed from past exams, not a reserved one. */
export const MIX = 'mix';

/**
 * The course's simulation: one at a time, saved with its start, so the clock runs on while
 * the page is closed, as in a real exam. Checking it marks the questions in the course's
 * progress and labels.
 */
export function useSimulation(
  course: CourseData,
  reserved: ReadonlySet<string>,
  isDone: (key: string) => boolean,
  marks: { markDone: (keys: string[]) => void; markHard: (keys: string[]) => void },
) {
  const { EXAMS, isExcluded } = course;
  const id = course.COURSE.number;
  const [saved, setSaved] = useState(() =>
    readStored<SavedSim>(localStorage.getItem(storageKey(id)), NO_SIM, parseSim),
  );
  const store = useCallback(
    (next: SavedSim) => {
      setSaved(next);
      if (next.current || next.used.length)
        localStorage.setItem(storageKey(id), JSON.stringify(next));
      else localStorage.removeItem(storageKey(id));
    },
    [id],
  );

  const index = useMemo(
    () =>
      new Map(
        EXAMS.flatMap((exam) =>
          exam.questions.flatMap((question) =>
            question.missing ? [] : [[questionKey(exam, question), { exam, question }] as const],
          ),
        ),
      ),
    [EXAMS],
  );
  const found = useCallback(
    (key: string): Found | null => {
      const f = index.get(key);
      return f ? { ...f, key } : null;
    },
    [index],
  );
  // A question the course no longer has leaves the simulation, which ends with none left.
  const current = useMemo(() => {
    const sim = saved.current;
    if (!sim) return null;
    const parts = sim.parts
      .map((p) => ({ ...p, questions: p.questions.filter((q) => index.has(q.key)) }))
      .filter((p) => p.questions.length > 0);
    return parts.length ? { ...sim, parts } : null;
  }, [saved, index]);

  const start = useCallback(
    (source: string, shape: ExamShape, minutes: number, only: ReadonlySet<string> | null) => {
      const exam = EXAMS.find((e) => e.code === source && reserved.has(e.code));
      const parts = exam
        ? examSim(exam)
        : composeExam(
            shape,
            EXAMS,
            reserved,
            // A part of the course asked for: the topics past it are left out like excluded ones.
            (t) => isExcluded(t) || (only !== null && !only.has(t)),
            isDone,
            new Set(saved.used),
          );
      const keys = simKeys(parts);
      if (!keys.length) return;
      store({
        current: {
          source: exam ? exam.code : MIX,
          parts,
          minutes,
          startedAt: Date.now(),
          endedAt: 0,
          overtime: false,
          results: {},
        },
        used: exam ? saved.used : withUsed(saved.used, keys),
      });
    },
    [EXAMS, reserved, isExcluded, isDone, saved.used, store],
  );

  const update = useCallback(
    (change: (sim: NonNullable<SavedSim['current']>) => SavedSim['current']) => {
      if (saved.current) store({ ...saved, current: change(saved.current) });
    },
    [saved, store],
  );
  const finish = useCallback(() => update((s) => ({ ...s, endedAt: Date.now() })), [update]);
  // Back to the exam from the check: the clock runs on from the same start.
  const resume = useCallback(() => update((s) => ({ ...s, endedAt: 0 })), [update]);
  const goOn = useCallback(() => update((s) => ({ ...s, overtime: true })), [update]);
  const grade = useCallback(
    (key: string, result: SimResult) =>
      update((s) => ({ ...s, results: { ...s.results, [key]: result } })),
    [update],
  );
  // Solved is marked done; half or not solved, hard, so the study plan brings it back.
  const close = useCallback(() => {
    if (current) {
      const keys = simKeys(current.parts);
      marks.markDone(keys.filter((k) => current.results[k] === 'full'));
      marks.markHard(keys.filter((k) => current.results[k] !== 'full'));
    }
    store({ ...saved, current: null });
  }, [current, marks, saved, store]);

  // Cancelled: nothing is marked, and a composed exam gives its questions back for the next.
  const cancel = useCallback(() => {
    const { current: sim, used } = saved;
    store({
      current: null,
      used: sim?.source === MIX ? withoutUsed(used, simKeys(sim.parts)) : used,
    });
  }, [saved, store]);

  return { current, found, start, finish, resume, goOn, grade, close, cancel };
}

export type SimulationState = ReturnType<typeof useSimulation>;
