import type { ExamShape } from '../../../courses/types';
import type { SimulationState } from '../../../hooks/useSimulation';
import SimCheck, { type PlanLink } from './SimCheck';
import SimRun from './SimRun';
import type { ShortTopic } from './SimFocus';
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
  /** The topics a short exam may be on, and how many hard questions it may draw. */
  topics: readonly ShortTopic[];
  hard: number;
  /** The course's name, on top of a printed simulation. */
  courseName: string;
}

// The simulation's own address shows where it stands: before, during, or checking.
export default function Simulation(
  props: SimulationProps & {
    /** A short exam asked for by the address: a topic's key or the hard ones. */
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
        topics={props.topics}
        hard={props.hard}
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
