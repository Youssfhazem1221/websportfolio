// A sentence that comes in one word after another (the `.word` animation in globals.css).
// `from` is when the first word starts, `step` the gap between words, both in milliseconds.
export default function Words({ text, from = 0, step = 24 }: { text: string; from?: number; step?: number }) {
  return text.split(" ").map((w, i) => (
    <span key={i} className="word" style={{ animationDelay: `${from + i * step}ms` }}>
      {w}&nbsp;
    </span>
  ));
}
