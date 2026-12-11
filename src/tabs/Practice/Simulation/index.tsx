import type { ExamShape } from '../../../courses/types';
import type { SimulationState } from '../../../hooks/useSimulation';
import SimCheck, { type PlanLink } from './SimCheck';
import SimRun from './SimRun';
import type { ChapterGroup } from '../../../utils/planTuning';
import type { QuizFocus } from '../../../utils/shortExam';
import SimStart, { type SimChoice } from './SimStart';

export interface SimulationProps {
  state: SimulationState;
  shape: ExamShape;
  reserved: readonly { code: string; title: string }[];
  supply: ReadonlyMap<string, number>;
  chapterName: (chapter: string) => string;
  topicName: (topic: string) => string;
  goToTopic: (topic: string) => void;
  plan: PlanLink;
  /** The study plan's exam up to a topic: its name and the topics it covers; else null. */
  scope: { name: string; covered: ReadonlySet<string> } | null;
  /** The topics a quiz may be on, by chapter; how many questions it may draw; how many hard. */
  quizGroups: readonly ChapterGroup[];
  quizSupply: (focus: QuizFocus) => number;
  hard: number;
  /** The course's name, on top of a printed simulation. */
  courseName: string;
}

// The simulation's own address shows where it stands: before, during, or checking.
export default function Simulation(
  props: SimulationProps & {
    /** A quiz asked for by the address: a topic's key or the hard ones. */
    focus: string;
    back: () => void;
  },
) {
  // Closing the check marks the questions and goes back to the exams; cancelling goes back too.
  const state = {
    ...props.state,
    close: () => {
      props.state.close();
      props.back();
    },
    cancel: () => {
      props.state.cancel();
      props.back();
    },
  };
  const sim = state.current;
  if (!sim)
    return (
      <SimStart
        shape={props.shape}
        reserved={props.reserved}
        supply={props.supply}
        chapterName={props.chapterName}
        scope={props.scope?.name ?? null}
        quizGroups={props.quizGroups}
        quizSupply={props.quizSupply}
        hard={props.hard}
        topicName={props.topicName}
        initial={props.focus}
        start={(choice: SimChoice, minutes) =>
          state.start(
            choice.kind === 'mix'
              ? {
                  kind: 'mix',
                  shape: choice.shape,
                  only: choice.scoped ? (props.scope?.covered ?? null) : null,
                }
              : choice,
            minutes,
          )
        }
        back={props.back}
      />
    );
  if (!sim.endedAt) return <SimRun sim={sim} state={state} courseName={props.courseName} />;
  return (
    <SimCheck
      sim={sim}
      state={state}
      topicName={props.topicName}
      goToTopic={props.goToTopic}
      plan={props.plan}
    />
  );
}
