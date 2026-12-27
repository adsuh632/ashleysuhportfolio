import { LEARNINGS } from "../../../data/clawsRedesign.js";
import { useX } from "./kit.jsx";

/* A. A page from a mission log. The pen marks are drawn; the words are the site's own type. */
const MARK = {
  ring: "M12 24 C 4 8, 60 1, 118 4 S 198 14, 194 26 S 120 45, 62 42 S 2 34, 16 16",
  line: "M3 42 C 40 38, 72 45, 104 41 S 168 39, 197 43 M22 49 C 70 45, 120 50, 170 47",
  box: "M6 7 C 60 3, 140 6, 193 4 C 197 16, 194 30, 196 41 C 130 44, 60 40, 5 43 C 3 30, 7 18, 4 5",
};
const Mark = ({ kind, children }) => <span className="lf-mark">{children}<svg viewBox="0 0 200 46" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d={MARK[kind]} vectorEffect="non-scaling-stroke" /></svg></span>;
const KEY = [["Old problems", "ring"], ["Stability", "line"], ["Extreme contexts", "box"]];
function Notes() {
  return (
    <div className="lf">
      <ol>
        {LEARNINGS.map((l, n) => (
          <li key={l.title}>
            <p className="lf-margin"><span>What I assumed</span>{l.assumed}</p>
            <div><h3><Mark kind={KEY[n][1]}>{KEY[n][0]}</Mark>{l.title.slice(KEY[n][0].length)}</h3><p>{l.body}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* B. Lessons as stars, sized by eye. Stability joins the other two: things moved in the layouts that lost, and under stress every second counts. */
const Star = () => <svg className="lc-star" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" /><circle cx="50" cy="50" r="30" /><path d="M50 0 L56 44 L100 50 L56 56 L50 100 L44 56 L0 50 L44 44Z" /></svg>;
function Constellation() {
  return (
    <div className="lc">
      <svg className="lc-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M9 10 L26 72 L60 13" vectorEffect="non-scaling-stroke" />
      </svg>
      {[[96, 5], [3, 47], [13, 93], [89, 53], [51, 5]].map(([x, y]) => <i key={x} style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true" />)}
      <ol>
        {LEARNINGS.map((l, n) => (
          <li key={l.title} className={`lc-${n + 1}`}><Star /><div><h3>{l.title}</h3><p>{l.body}</p><p className="lc-was">What I assumed: {l.assumed}</p></div></li>
        ))}
      </ol>
    </div>
  );
}

/* C. A letter. Ashley's own text by default; the draft wording is shown only for approval. */
const DRAFT = [
  ["You’ll assume that removing the tabs is the goal. But", "old problems come back in new layouts.", "You’ll rebuild them in v2.0, and going back to the crew’s questions is what will catch it."],
  ["You’ll assume that making the problem grow, or move to the top, will help the crew. But", "stability is a feature.", "Several strong ideas will lose because things moved. Under stress, knowing where to look beats a cleverer layout."],
  ["And you’ll assume that keeping everything visible is enough. But", "extreme contexts sharpen decisions.", "Every second matters on the Moon, so every element has to earn its place."],
];
function Letter() {
  const draft = useX("letterwords") === 1;
  return (
    <div className="ll">
      <div className="ll-paper">
        <span className="ll-stamp" aria-hidden="true"><i /></span>
        {draft ? <p>Dear Ashley,</p> : null}
        {draft
          ? DRAFT.map(([a, b, c]) => <p key={b}>{a} <strong>{b}</strong> {c}</p>)
          : LEARNINGS.map((l) => <p key={l.title}>What I assumed: {l.assumed} What I know now: <strong>{l.title}.</strong> {l.body}</p>)}
        {draft ? <p>Ashley</p> : null}
      </div>
    </div>
  );
}

/* D. Type at different sizes, stepping down the page */
const Stagger = () => (
  <ol className="lt">{LEARNINGS.map((l, n) => <li key={l.title} className={`lt-${n + 1}`}><h3>{l.title}</h3><div><p>{l.body}</p><p className="lt-was">What I assumed: {l.assumed}</p></div></li>)}</ol>
);

export default function Learned({ children }) {
  const View = [null, Notes, Constellation, Letter, Stagger][useX("learned")];
  return View ? <div data-no-reveal=""><View /></div> : children;
}
