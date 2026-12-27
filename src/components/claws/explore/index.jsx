import { Switch, resetX, useX } from "./kit.jsx";
import { OnScreen, Priority, Tiles } from "./requirements.jsx";
import "./explore.css";

// LOCALHOST ONLY. Options for the GEMINI page. The first option is always what the live build shows.
// Earlier options are in git: the tag claws-all-options, f24f266 and ad4ced4.

function Reqs({ children }) {
  const v = useX("reqs");
  return <><Switch k="reqs" label="What the PR had to support" names={["A Current", "B On the screen", "C Must and may", "D Picture tiles"]} />{[children, <OnScreen key="b" />, <Priority key="c" />, <Tiles key="d" />][v]}</>;
}
const Reset = () => <button type="button" className="x-reset" onClick={resetX}>Reset options</button>;

const SLOTS = { requirements: Reqs, reset: Reset };
export default function Explore({ id, children }) {
  const View = SLOTS[id];
  return <View>{children}</View>;
}
