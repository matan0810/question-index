interface Props {
  emoji: string;
  title: string;
  sub?: string;
}

export default function CardTitle({ emoji, title, sub }: Props) {
  return (
    <div className="card-title-block">
      <div className="card-title-text">
        {emoji} {title}
      </div>
      {sub && (
        <div className="text-sm text-muted" style={{ marginTop: 3 }}>
          {sub}
        </div>
      )}
    </div>
  );
}
