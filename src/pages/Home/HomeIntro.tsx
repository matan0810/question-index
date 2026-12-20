import Icon, { type IconName } from '../../components/ui/Icon';
import { STRINGS } from '../../strings';

const POINTS: readonly [IconName, string][] = [
  ['questions', STRINGS.homePointQuestions],
  ['calendar', STRINGS.homePointPlan],
  ['target', STRINGS.homePointSimulation],
];

// A first visit: the site's name and, in three lines, what it does.
export default function HomeIntro() {
  return (
    <section className="home-hero">
      <h1>{STRINGS.brandName}</h1>
      <p className="home-intro">{STRINGS.homeIntro}</p>
      <ul className="home-points">
        {POINTS.map(([icon, text]) => (
          <li key={text}>
            <span className="home-point-icon">
              <Icon name={icon} size={18} />
            </span>
            {text}
          </li>
        ))}
      </ul>
    </section>
  );
}
