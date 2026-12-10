import type { ExamShape } from '../../../courses/types';
import type { SimulationState } from '../../../hooks/useSimulation';
import SimCheck, { type PlanLink } from './SimCheck';
import SimRun from './SimRun';
import SimStart from './SimStart';

export interface SimulationProps {
  state: SimulationState;
  shape: ExamShape;
  reserved: readonly { code: string; title: string }[];
  supply: ReadonlyMap<string, number>;
  chapterName: (chapter: string) => string;
  topicName: (topic: string) => string;
  goToTopic: (topic: string) => void;
  plan: PlanLink;
}

// The simulation's own address shows where it stands: before, during, or checking.
export default function Simulation(props: SimulationProps & { back: () => void }) {
  // Closing the check marks the questions and goes back to the exams.
  const state = {
    ...props.state,
    close: () => {
      props.state.close();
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
        start={state.start}
        back={props.back}
      />
    );
  if (!sim.endedAt) return <SimRun sim={sim} state={state} />;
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
