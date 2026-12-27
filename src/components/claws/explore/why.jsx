import { useState } from "react";
import { REVIEW } from "../../../data/clawsRedesign.js";
import { Arrows, Dots, carousel, useSlides } from "../demos.jsx";
import { Img, useX } from "./kit.jsx";

// Shorter words for each slide, taken from the current text. notes: [right edge %, top %, label] on the "after" image.
const COPY = {
  nav: { head: "Three routes to compare", lines: ["Before, the route was something to look at.", "Now the crew compares battery at return, then drives."], notes: [[95, 38, "Battery at return"], [95, 89, "The drive starts here"]] },
  alert: { head: "Evidence before a decision", lines: ["Oxygen drops to 0%, but both pressures are steady.", "The crew treats it as real or uses the backup."], notes: [[95, 44, "Last good value"], [95, 58, "Pressures are steady"], [95, 73, "The crew decides"]] },
  suits: { head: "One card for rover and suit", lines: ["Before, small text in panels of equal weight.", "Now bars show how much is left."], notes: [[95, 23, "Rover and suit together"], [96, 41, "How much is left"]] },
  corvus: { head: "It asks before it acts", lines: ["Before, Corvus was a button to start talking.", "Now it shows the change and its cost, then waits."], notes: [[95, 39, "What will change"], [95, 54, "What it costs"], [95, 87, "Hold to approve"]] },
};
const MS = REVIEW.map(() => 8000);
export const WHY_CUTS = [
  null,
  "Same words as now. Only the arrows move.",
  "Cuts the team lead quotes and the closing line. The points become a headline and two lines.",
  "Cuts the points under each image. Keeps the quote and the closing line.",
  "Cuts the before image, the quotes and the closing line. The points become labels of 2 to 4 words.",
];

function Points({ side }) {
  return <figcaption><p className="cl-why-label">{side.label}</p><ul>{side.points.map((t) => <li key={t}>{t}</li>)}</ul></figcaption>;
}
const Pair = ({ x, points }) => (
  <div className="xw-pair">
    {x.sides.map((side) => <figure key={side.label}><Img media={side.media} alt={`${side.label}: ${side.alt}`} />{points ? <Points side={side} /> : <span className="xw-tag">{side.label}</span>}</figure>)}
  </div>
);

function Centered({ x }) { return <div className="xw-box"><Pair x={x} points /></div>; }

function TwoThirds({ x }) {
  const [k, setK] = useState(1);
  const c = COPY[x.key];
  return (
    <div className="xw-box xw-thirds">
      <div>
        <Img media={x.sides[k].media} alt={`${x.sides[k].label}: ${x.sides[k].alt}`} />
        <div className="xw-flip" role="group" aria-label="Which screen">{x.sides.map((s, n) => <button key={s.label} type="button" aria-pressed={n === k} onClick={() => setK(n)}>{s.label}</button>)}</div>
      </div>
      <div className="xw-side"><p className="gl-kicker">{x.short}</p><h3>{c.head}</h3>{c.lines.map((l) => <p key={l} className="gl-body">{l}</p>)}</div>
    </div>
  );
}

function Strip({ x }) {
  return (
    <div className="xw-box xw-strip">
      <Pair x={x} />
      <div className="xw-bar"><h3>{x.short}</h3><p>Team lead: “{x.said}.”</p><p className="gl-ink">{x.did}</p></div>
    </div>
  );
}

function Callouts({ x }) {
  const after = x.sides[1];
  const c = COPY[x.key];
  return (
    <div className="xw-box xw-call">
      <h3>{x.short}</h3>
      <div className="xw-call-img">
        <Img media={after.media} alt={after.alt} />
        <ul>{c.notes.map(([l, t, text]) => <li key={text} style={{ "--l": l / 100, "--t": `${t}%` }}><i aria-hidden="true" /><span>{text}</span></li>)}</ul>
      </div>
    </div>
  );
}

function Slider({ View, outside }) {
  const s = useSlides(MS);
  const x = REVIEW[s.i];
  return (
    <div className={`xw${View === Strip ? " xw--strip" : ""}`} {...carousel("What changed after my team lead's feedback")} {...s.bind} data-no-reveal="">
      {outside ? <div className="cl-slide-head xw-out"><h3>{x.short}</h3><p className="gl-small">Team lead: “{x.said}.”</p></div> : null}
      <div className="xw-stack" aria-live={s.running ? "off" : "polite"}>
        {REVIEW.map((r, n) => <div key={r.key} className={`xw-slide${n === s.i ? " is-on" : ""}`} aria-hidden={n !== s.i}><View x={r} /></div>)}
        <Arrows s={s} what="feature" />
      </div>
      {outside ? <p className="gl-body xw-did">{x.did}</p> : null}
      <Dots s={s} names={REVIEW.map((r) => r.short)} />
    </div>
  );
}

export default function Why({ children }) {
  const v = useX("why");
  const View = [null, Centered, TwoThirds, Strip, Callouts][v];
  return View ? <Slider key={v} View={View} outside={v === 1} /> : children;
}
