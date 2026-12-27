import { LEARNINGS } from "../../../data/clawsRedesign.js";
import { Switch, resetX, useX } from "./kit.jsx";
import "./explore.css";

// LOCALHOST ONLY. Options for the GEMINI page. The first option is always what the live build shows.
// Earlier options are in git: the tag claws-all-options, and f24f266 for the last round.

// B: three large lines, each with its reason in small type
const Lines = () => (
  <ol className="x-lines">
    {LEARNINGS.map((l) => <li key={l.key}><h4>{l.title}</h4><p className="gl-small">{l.body}</p></li>)}
  </ol>
);

// C: one sentence, with the three lessons marked
const Sentence = () => (
  <p className="x-sentence">
    <mark>Old problems come back</mark>, so I keep asking the crew’s questions. Under stress, <mark>stability is a feature</mark>. And on
    the Moon, <mark>everything earns its place</mark>.
  </p>
);

function Learned({ children }) {
  const v = useX("lessons");
  return <><Switch k="lessons" label="What I learned" names={["A Drawings", "B Big lines", "C One sentence"]} />{[children, <Lines key="b" />, <Sentence key="c" />][v]}</>;
}
const Reset = () => <button type="button" className="x-reset" onClick={resetX}>Reset options</button>;

const SLOTS = { learned: Learned, reset: Reset };
export default function Explore({ id, children }) {
  const View = SLOTS[id];
  return <View>{children}</View>;
}
