import "./LessonDrawings.css";

const LOOP = "M120 60C100 30 80 22 62 22a38 38 0 0 0 0 76c18 0 38-8 58-38s40-38 58-38a38 38 0 0 1 0 76c-18 0-38-8-58-38Z";
const ART = [
  // Memory that keeps going
  <><path className="les-dim" d={LOOP} /><path className="les-run" d={LOOP} pathLength="1" /></>,
  // One cell in a sheet, and the reason behind it
  <>
    <path className="les-dim" d="M24 24h108v72H24zM24 48h108M24 72h108M60 24v72M96 24v72" />
    <rect className="les-lit" x="96" y="48" width="36" height="24" />
    <g className="les-pop"><path d="M132 60h22" /><rect x="154" y="34" width="62" height="52" rx="8" /><path d="M166 50h38M166 60h38M166 70h22" /></g>
  </>,
  // A tangle that turns into a path
  <><path className="les-dim" d="M22 66c4-40 52-44 50-8s-44 34-38 2 56-34 58 4-36 30-28 2 30-22 48-10 30 4 46 4h52" /><path className="les-draw" pathLength="1" d="M22 66c4-40 52-44 50-8s-44 34-38 2 56-34 58 4-36 30-28 2 30-22 48-10 30 4 46 4h52" /><path d="M200 48l12 12-12 12" /></>,
];

// What I learned: one small moving drawing per lesson, in the same order as the lessons.
export default function LessonDrawings({ items, colors }) {
  return (
    <ul className="les" style={{ "--les-text": colors.text, "--les-body": colors.body }}>
      {items.map((l, i) => (
        <li key={l.title}>
          <svg viewBox="0 0 240 120" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ART[i]}</svg>
          <h3>{l.title}</h3><p>{l.desc}</p>
        </li>
      ))}
    </ul>
  );
}
