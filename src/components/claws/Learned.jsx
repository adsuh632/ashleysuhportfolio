import { LEARNINGS } from "../../data/clawsRedesign.js";

// One small drawing per lesson, so it can be understood before it is read.
const ART = {
  // Tabs, then panels, then tabs again
  back: (
    <>
      <path className="ld-hot ld-fill" d="M6 24V18h20v6h34v42H6z" /><path className="ld-hot" d="M26 18h18v6" />
      <path d="M70 39l6 6-6 6" />
      <path d="M88 18h54v48H88zM88 42h54M115 18v24" />
      <path d="M152 39l6 6-6 6" />
      <path className="ld-hot ld-fill" d="M168 24V18h20v6h34v42h-54z" /><path className="ld-hot" d="M188 18h18v6" />
    </>
  ),
  // A panel that holds its place while the rest shifts
  still: (
    <>
      <rect className="ld-hot ld-fill" x="86" y="16" width="56" height="52" rx="6" />
      <path className="ld-hot" d="M114 34v16M106 42h16" />
      <g className="ld-ghost"><rect x="18" y="24" width="46" height="36" rx="6" /><rect x="164" y="24" width="46" height="36" rx="6" /></g>
      <g className="ld-move"><rect x="26" y="18" width="46" height="36" rx="6" /><rect x="156" y="30" width="46" height="36" rx="6" /></g>
    </>
  ),
  // Many elements, few kept
  earn: (
    <>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
        const kept = n === 1 || n === 7;
        return <rect key={n} className={kept ? "ld-hot ld-fill" : "ld-ghost"} x={22 + (n % 5) * 38} y={n < 5 ? 14 : 46} width="30" height="24" rx="5" />;
      })}
    </>
  ),
};

export function LearnedDrawings() {
  return (
    <ul className="ld">
      {LEARNINGS.map((l) => (
        <li key={l.key}>
          <svg viewBox="0 0 228 84" fill="none" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ART[l.key]}</svg>
          <h4>{l.title}</h4>
          <p className="gl-small">{l.body}</p>
        </li>
      ))}
    </ul>
  );
}
