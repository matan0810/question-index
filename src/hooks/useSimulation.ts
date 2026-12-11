import { useCallback, useMemo, useState } from 'react';
import type { CourseData, ExamShape } from '../courses/types';
import { questionKey } from '../utils/keys';
import { composeShort, shortPool, type QuizFocus } from '../utils/shortExam';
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
import { SAVED } from '../utils/savedKeys';

const storageKey = SAVED.sim;
/** A simulation's source when it is composed from past exams, not a reserved one. */
export const MIX = 'mix';

/** What a simulation is asked for: a reserved exam as it was set, a composed one, or a short one. */
export type SimRequest =
  | { kind: 'exam'; code: string }
  /** `only`: the part of the course asked for, by its topics; null for all of it. */
  | { kind: 'mix'; shape: ExamShape; only: ReadonlySet<string> | null }
  /** A quiz: what it draws from, and how many. */
  | { kind: 'short'; focus: QuizFocus; count: number };

/**
 * The course's simulation: one at a time, saved with its start, so the clock runs on while
 * the page is closed, as in a real exam. Checking it marks the questions in the course's
 * progress and labels.
 */
export function useSimulation(
  course: CourseData,
  reserved: ReadonlySet<string>,
  isDone: (key: string) => boolean,
  marks: {
    markDone: (keys: string[]) => void;
    markHard: (keys: string[], solved: string[]) => void;
  },
  hardKeys: readonly string[],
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
    (request: SimRequest, minutes: number) => {
      const exam =
        request.kind === 'exam'
          ? EXAMS.find((e) => e.code === request.code && reserved.has(e.code))
          : undefined;
      const used = new Set(saved.used);
      const parts = exam
        ? examSim(exam)
        : request.kind === 'short'
          ? composeShort(
              shortPool(EXAMS, reserved, request.focus, new Set(hardKeys), isExcluded),
              request.focus,
              request.count,
              EXAMS,
              isDone,
              used,
            )
          : request.kind === 'mix'
            ? composeExam(
                request.shape,
                EXAMS,
                reserved,
                // A part of the course asked for: the topics past it are left out like excluded ones.
                (t) => isExcluded(t) || (request.only !== null && !request.only.has(t)),
                isDone,
                used,
              )
            : [];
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
    [EXAMS, reserved, isExcluded, isDone, saved.used, store, hardKeys],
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
  // Solved is marked done and no longer hard; half or not solved, hard, so the study plan
  // brings it back.
  const close = useCallback(() => {
    if (current) {
      const keys = simKeys(current.parts);
      const solved = keys.filter((k) => current.results[k] === 'full');
      marks.markDone(solved);
      marks.markHard(
        keys.filter((k) => current.results[k] !== 'full'),
        solved,
      );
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
