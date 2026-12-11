import { STRINGS, examCountLine, sessionName } from '../../../strings';
import type { HeatColumn } from '../../../utils/heatmap';
import { examSemesterLabel } from '../../../utils/sessions';

interface Props {
  columns: readonly HeatColumn[];
  latest: number;
  trendColumn: boolean;
  toggleYear: (year: number) => void;
}

// A year's head opens it into its sessions; a session's head closes the year again.
export default function HeatHead({ columns, latest, trendColumn, toggleYear }: Props) {
  return (
    <thead>
      <tr>
        <th scope="col" className="heat-corner">
          {STRINGS.heatTopic}
        </th>
        {columns.map((col) => (
          <th
            key={col.key}
            scope="col"
            className={col.year === latest ? 'heat-year is-latest' : 'heat-year'}
          >
            <button
              type="button"
              className="reset-button"
              aria-expanded={col.session !== null}
              onClick={() => toggleYear(col.year)}
            >
              {col.session ? (
                <>
                  <b>{sessionName(col.session.moed)}</b>
                  <small>
                    {[col.year, examSemesterLabel(col.session)].filter(Boolean).join(' ')}
                  </small>
                </>
              ) : (
                <>
                  <b>{col.year}</b>
                  <small>{examCountLine(col.exams.length)}</small>
                </>
              )}
            </button>
          </th>
        ))}
        <th scope="col" className="heat-total">
          {STRINGS.heatTotal}
        </th>
        {trendColumn && <td />}
      </tr>
    </thead>
  );
}
