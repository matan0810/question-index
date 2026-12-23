import PracticeBack from './PracticeBack';
import TopicsCard, { type TopicsCardProps } from './TopicsCard';

// The choice of topics on a screen of its own, from its row on Practice's home.
export default function PracticePick({ back, ...topics }: TopicsCardProps & { back: () => void }) {
  return (
    <div className="practice">
      <PracticeBack back={back} />
      <TopicsCard {...topics} />
    </div>
  );
}
