import { Orbit } from "../demos.jsx";
import { Switch, resetX, useX } from "./kit.jsx";
import Start from "./start.jsx";
import Why, { WHY_CUTS } from "./why.jsx";
import Research, { Questions } from "./research.jsx";
import { LowFiSlot, Versions, VersionsTitle } from "./designs.jsx";
import { Now, Reflection } from "./ends.jsx";
import "./explore.css";

// LOCALHOST ONLY. Options for the GEMINI page, one switcher per section. Option 0 is always the current version.
// When Ashley picks one, move it into demos.jsx and Claws.css and remove the rest.

const LABELS = [null, "NASA SUITS Challenge 2026, and the refinement after", "Presented at NASA SUITS 2026, then refined", "NASA SUITS 2026 + post-challenge redesign"];
const TITLES = [null, "From five tabs to one view for a lunar rover crew", "One view for a lunar rover crew: map, vitals and tasks together", "Helping a lunar rover crew see what needs them next"];
const ABC = ["Current", "1", "2", "3"];

function Label({ children }) {
  const v = useX("label");
  return <><Switch k="label" label="1 Label" names={ABC} />{v ? <p className="gl-meta-label">{LABELS[v]}</p> : children}</>;
}
function Title({ children }) {
  const v = useX("title");
  return <>{v ? <h1 className="gl-h1">{TITLES[v]}</h1> : children}<Switch k="title" label="2 Title" names={ABC} note="Also changes the card on the home page." /></>;
}
const HomeTitle = ({ children }) => TITLES[useX("title")] || children;
const HomeSwitch = () => <div className="x-home"><Switch k="title" label="CLAWS title" names={ABC} note="Also changes the title on the case study." /></div>;

// Four-point glints around the moon. Fixed positions, so they never land on the words.
const GLINTS = [[37, 30, 20, 0], [59, 71, 24, 1.1], [44, 12, 12, 2.3], [52, 88, 14, 3.1], [33, 62, 12, 0.7], [62, 34, 16, 1.9], [40, 78, 10, 2.8], [56, 20, 10, 3.7], [30, 86, 16, 4.2], [17, 58, 10, 1.5], [22, 76, 14, 3.4], [64, 8, 12, 0.4], [8, 90, 10, 2.1], [95, 55, 12, 4.6]];
const Sparkle = () => (
  <Orbit>
    <div className="x-spark" aria-hidden="true"><b />{GLINTS.map(([l, t, s, d]) => <i key={`${l}-${t}`} style={{ left: `${l}%`, top: `${t}%`, width: s, height: s, animationDelay: `${-d}s` }} />)}</div>
  </Orbit>
);
function Results({ at, children }) {
  const place = useX("rplace");
  const look = useX("rlook");
  if (place !== at && at) return null;
  return (
    <div className="x-results">
      <Switch k="rplace" label="3 Results, place" names={["Current, under the hero", "After Starting point", "Near the end"]} note={place !== at ? "The graphic has moved further down the page." : null} />
      {place === at ? <><Switch k="rlook" label="3 Results, look" names={["Current", "Sparkle"]} />{look ? <Sparkle /> : children || <Orbit />}</> : null}
    </div>
  );
}

const wrap = (k, label, names, View, notes) => function Section({ children }) {
  const v = useX(k);
  return <><Switch k={k} label={label} names={names} note={notes?.[v]} /><View>{children}</View></>;
};
const FIVE = "The Rover screen’s own tab bar has seven tabs. Tasks and Messages screens aren’t in either Figma file.";
const DRAFT = "Which question goes to which area is my draft from your two boards. Please check it.";
const MERGED = "Counts five designs: V1’s left and right screens are one design.";

function QuestionSlot({ children }) {
  const words = useX("qwords");
  return (
    <>
      <Switch k="qwords" label="7 Questions, words" names={["Current", "Crew’s voice", "Compare both"]} />
      {words === 2 ? null : <Switch k="qlook" label="7 Questions, look" names={["Current", "A By moment", "B On the dashboard", "C One at a time"]} />}
      <Questions>{children}</Questions>
    </>
  );
}
function LowFi({ at, children }) {
  const place = useX("lfplace");
  return (
    <>
      {at === 1 || place === 0 ? <Switch k="lfplace" label="8 Low-fidelity ideas, place" names={["Current, below", "Above this section"]} /> : null}
      {place === at ? <Switch k="lflook" label="10 Low-fidelity ideas, look" names={["Current", "Let people pick first"]} /> : null}
      <LowFiSlot at={at}>{children}</LowFiSlot>
    </>
  );
}
const Reset = () => <button type="button" className="x-reset" onClick={resetX}>Show the current page</button>;

const SLOTS = {
  label: Label, title: Title, homeTitle: HomeTitle, homeSwitch: HomeSwitch, results: Results, questions: QuestionSlot, lowfi: LowFi, versionsTitle: VersionsTitle, reset: Reset,
  start: wrap("start", "4 Starting point", ["Current", "A Tabs", "B Video", "C Scroll", "10 Find the battery"], Start, [null, FIVE, "Shows the three real screens I found: Rover, Vitals and Navigation.", FIVE, "Section 10 idea. Uses the three real screens."]),
  why: wrap("why", "5 Why I went back", ["Current", "Arrows centered", "A Two thirds", "B Strip", "C Callouts"], Why, WHY_CUTS),
  research: wrap("research", "6 Research", ["Current", "A Question to screen", "B Four steps", "C Screen map"], Research, [null, DRAFT, DRAFT, DRAFT]),
  versions: wrap("versions", "8 Designs", ["Current", "A Zoom in", "B In order"], Versions, [null, MERGED, MERGED]),
  reflection: wrap("reflection", "9 Reflection", ["Current", "A Crossed out", "B Beside the design", "C Turn over"], Reflection),
  now: wrap("now", "9 Now", ["Current", "A Wide", "B Point at it", "C Path"], Now),
};
export default function Explore({ id, at, children }) {
  const View = SLOTS[id];
  return <View at={at}>{children}</View>;
}
