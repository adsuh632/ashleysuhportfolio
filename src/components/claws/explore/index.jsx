import { Orbit } from "../demos.jsx";
import { Switch, resetX, useX } from "./kit.jsx";
import Now from "./now.jsx";
import Learned from "./learned.jsx";
import "./explore.css";

// LOCALHOST ONLY. Round 2 options for the GEMINI page. The first option is always what the live build shows.
// Round 1, with every earlier option, is saved in the git tag claws-all-options.

function Results() {
  const v = useX("results");
  return <><Switch k="results" label="Results, color" names={["1 Night blue", "2 Deep red", "3 Warm peach"]} /><Orbit tone={["night", "ember", "dawn"][v]} /></>;
}
const WORDS = ["My text", "Suggested wording"];
function LearnedSlot({ children }) {
  const v = useX("learned");
  return <><Switch k="learned" label="What I learned" names={["Current", "A Field notes", "B Constellation", "C Letter", "D Staggered"]} />{v === 3 ? <Switch k="letterwords" label="Letter wording" names={WORDS} /> : null}<Learned>{children}</Learned></>;
}
function NowSlot({ children }) {
  const v = useX("now");
  return <><Switch k="now" label="Now" names={["Current", "A Desk", "B Mission path", "C Mixed blocks", "D Big sentence"]} />{v === 4 ? <Switch k="nowwords" label="Sentence wording" names={WORDS} /> : null}<Now>{children}</Now></>;
}
const Reset = () => <button type="button" className="x-reset" onClick={resetX}>Reset options</button>;

const SLOTS = { results: Results, reflection: LearnedSlot, now: NowSlot, reset: Reset };
export default function Explore({ id, children }) {
  const View = SLOTS[id];
  return <View>{children}</View>;
}
