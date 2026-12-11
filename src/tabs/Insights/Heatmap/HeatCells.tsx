import { heatCellTitle, sessionName } from '../../../strings';
import { columnFilters, heatLevel, type HeatColumn, type HeatRow } from '../../../utils/heatmap';
import { examSemesterLabel } from '../../../utils/sessions';

interface Props {
  row: HeatRow;
  columns: readonly HeatColumn[];
  max: number;
  name: string;
  /** Opens the row's questions in a column, given the column's filters. */
  go: (values: Record<string, string>) => void;
}

const when = (col: HeatColumn) =>
  col.session
    ? [col.year, sessionName(col.session.moed), examSemesterLabel(col.session)]
        .filter(Boolean)
        .join(' ')
    : String(col.year);

// A row's cells and its total; a cell with questions opens them.
export default function HeatCells({ row, columns, max, name, go }: Props) {
  return (
    <>
      {columns.map((col, i) => {
        const count = row.counts[i] ?? 0;
        const level = heatLevel(count, max);
        return (
          <td key={col.key}>
            {count > 0 ? (
              <button
                type="button"
                className="heat-cell"
                data-level={level}
                title={heatCellTitle(name, when(col), count)}
                aria-label={heatCellTitle(name, when(col), count)}
                onClick={() => go(columnFilters(col))}
              >
                {count}
              </button>
            ) : (
              <span className="heat-cell" data-level={0} />
            )}
          </td>
        );
      })}
      <td className="heat-total">{row.total}</td>
    </>
  );
}
