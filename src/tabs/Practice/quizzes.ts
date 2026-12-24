import { SIM, SIM_ON } from '../../hooks/usePracticeAddress';
import { SHORT_DEFAULT, type QuizFocus } from '../../utils/shortExam';
import type { SimulationProps } from './Simulation';

/**
 * The ways Practice opens a quiz. A quiz starts at once on what it was asked for, untimed, and
 * shows; not while a simulation already runs. Its own screen adjusts it first.
 */
export function quizzes(
  simulation: SimulationProps,
  goToPractice: (values: Readonly<Record<string, string>>) => void,
) {
  const running = simulation.state.current !== null;
  const now = (focus: QuizFocus) => {
    simulation.state.start({ kind: 'short', focus, count: SHORT_DEFAULT }, 0);
    goToPractice({ [SIM]: '1' });
  };
  return {
    running,
    /** On one topic, when the simulation can ask about it. */
    on: (topic: string) =>
      running || !simulation.quizGroups.some((g) => g.topics.includes(topic))
        ? null
        : () => now({ topics: [topic], hard: false }),
    /** On the questions marked hard, when there are any. */
    hard: simulation.hard > 0 && !running ? () => now({ topics: [], hard: true }) : null,
    /** The quiz's own screen. */
    open:
      running || !simulation.quizGroups.length
        ? null
        : () => goToPractice({ [SIM]: '1', [SIM_ON]: simulation.quizTopic }),
  };
}
