import { richText } from '../../utils/richText';

// A run of the privacy page's text: bold, code (left to right) and a mail address as a link,
// each as text. Nothing in it is ever HTML.
export default function RichText({ text }: { text: string }) {
  return (
    <>
      {richText(text).map((piece, i) =>
        piece.kind === 'bold' ? (
          <strong key={i}>{piece.text}</strong>
        ) : piece.kind === 'code' ? (
          <code key={i} dir="ltr">
            {piece.text}
          </code>
        ) : piece.kind === 'mail' ? (
          <a key={i} href={`mailto:${piece.text}`} dir="ltr">
            {piece.text}
          </a>
        ) : (
          <span key={i}>{piece.text}</span>
        ),
      )}
    </>
  );
}
