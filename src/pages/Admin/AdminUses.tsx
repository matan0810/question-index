import { MONTH_DAYS, USE_PARTS, WEEK_DAYS, courseUse, type AdminUse } from '../../../shared/usage';
import { STRINGS, USE_PART_NAMES, daysText } from '../../strings';

interface Props {
  uses: readonly AdminUse[];
  courses: readonly { id: string; name: string }[];
}

// How much the site is used: the visits over a week and a month, and over the month what was
// opened in each course. Sums only: a device counts once a day in each.
export default function AdminUses({ uses, courses }: Props) {
  const of = (event: string) => uses.find((u) => u.event === event) ?? { event, week: 0, month: 0 };
  const visits = of('visit');
  const accounts = of('account');
  return (
    <section className="admin-section" aria-labelledby="admin-uses">
      <h2 id="admin-uses">{STRINGS.adminUses}</h2>
      <p className="admin-quiet admin-uses-note">{STRINGS.adminUsesNote}</p>
      <div className="admin-card admin-uses" tabIndex={0} role="group" aria-labelledby="admin-uses">
        <table>
          <thead>
            <tr>
              <td />
              <th scope="col">{daysText(WEEK_DAYS)}</th>
              <th scope="col">{daysText(MONTH_DAYS)}</th>
            </tr>
          </thead>
          <tbody>
            {(
              [
                [STRINGS.adminVisits, visits],
                [STRINGS.adminVisitsAccount, accounts],
              ] as const
            ).map(([name, use]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{use.week}</td>
                <td>{use.month}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <table>
          <thead>
            <tr>
              <th scope="col">{daysText(MONTH_DAYS)}</th>
              {courses.map((c) => (
                <th key={c.id} scope="col">
                  {c.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {USE_PARTS.map((part) => (
              <tr key={part}>
                <th scope="row">{USE_PART_NAMES[part]}</th>
                {courses.map((c) => (
                  <td key={c.id}>{of(courseUse(c.id, part)).month}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
