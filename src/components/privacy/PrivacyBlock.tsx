import type { PrivacyBlock as Block } from '../../strings';
import RichText from './RichText';

// One block of the privacy page. The table is a real table; on a phone each row stands as a
// card, every cell under its heading (`data-label`), so nothing scrolls sideways.
export default function PrivacyBlock({ block }: { block: Block }) {
  switch (block.kind) {
    case 'p':
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
    case 'note':
      return (
        <p className="privacy-note">
          <RichText text={block.text} />
        </p>
      );
    case 'list':
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item.text}>
              <RichText text={item.text} />
              {item.sub && (
                <ul>
                  {item.sub.map((sub) => (
                    <li key={sub}>
                      <RichText text={sub} />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      );
    case 'table':
      return (
        <table className="privacy-table">
          <thead>
            <tr>
              {block.head.map((cell) => (
                <th key={cell} scope="col">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) => (
                  <td key={i} data-label={block.head[i]}>
                    <RichText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
  }
}
