import Icon from '../../components/ui/Icon';

interface Props {
  label: string;
  /** The full name, when the row says the rest (a screen reader hears it whole). */
  name?: string;
  onClick: () => void;
}

// The way in from a row of Practice's list: a word and an arrow, in the course's colour.
export default function GoButton({ label, name, onClick }: Props) {
  return (
    <button type="button" className="practice-go" aria-label={name} onClick={onClick}>
      {label}
      <Icon name="chevronEnd" size={15} />
    </button>
  );
}
