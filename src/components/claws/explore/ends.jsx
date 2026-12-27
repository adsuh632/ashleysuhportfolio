import { useState } from "react";
import { LEARNINGS, NOW, PICS } from "../../../data/clawsRedesign.js";
import { Crop, Img, pub, shot, useSeen, useX } from "./kit.jsx";

/* ---------- Reflection ---------- */
function StrikeRow({ l }) {
  const [ref, seen] = useSeen();
  return <li ref={ref} className={seen ? "is-seen" : ""}><p className="xe-was"><s>{l.assumed}</s></p><h3>{l.title}</h3><p className="gl-body">{l.body}</p></li>;
}
const Strike = () => <ol className="xe-strike" data-no-reveal="">{LEARNINGS.map((l) => <StrikeRow key={l.title} l={l} />)}</ol>;

const PROOF = [
  { media: shot("v20"), box: [67.8, 21.5, 32, 27.5], cap: "v2.0, with tabs again" },
  { media: pub("lf-readings-3", 1197, 673), box: [0, 0, 100, 100], cap: "Cubes that grow, one of the ideas that lost" },
  { media: pub("why2-vitals-after", 1216, 720), box: [0, 0, 100, 100], cap: "The 12 values that stayed" },
];
const Moments = () => (
  <ol className="xe-moments" data-no-reveal="">
    {LEARNINGS.map((l, n) => (
      <li key={l.title}>
        <figure><Crop {...PROOF[n]} alt={PROOF[n].cap} /><figcaption className="gl-caption">{PROOF[n].cap}</figcaption></figure>
        <div><p className="gl-small">I assumed: {l.assumed}</p><h3>{l.title}</h3><p className="gl-body">{l.body}</p></div>
      </li>
    ))}
  </ol>
);

function Flip({ l }) {
  const [on, setOn] = useState(false);
  return (
    <li><button type="button" aria-expanded={on} className={on ? "is-on" : ""} onClick={() => setOn((v) => !v)}>
      <span className="xe-face" aria-hidden={on}><small>What I assumed</small><strong>{l.assumed}</strong><em>Turn over</em></span>
      <span className="xe-face xe-back" aria-hidden={!on}><small>What I know now</small><strong>{l.title}</strong><span>{l.body}</span></span>
    </button></li>
  );
}
const Cards = () => <ul className="xe-cards" data-no-reveal="">{LEARNINGS.map((l) => <Flip key={l.title} l={l} />)}</ul>;

export function Reflection({ children }) {
  const View = [null, Strike, Moments, Cards][useX("reflection")];
  return View ? <View /> : children;
}

/* ---------- Now ---------- */
const ALT = "HoloLens view of UIA ingress, with the HUD bar on top, the task menu on the left and a line to the matching switch";
const CAP = "My current iteration, during UIA ingress.";
const AREA = { tasks: [1.5, 27, 39, 66], overlay: [35, 3.5, 30.5, 13], uia: [41, 22, 56, 77] };

const Wide = () => (
  <div className="xn-wide" data-no-reveal=""><Img media={PICS.hud} alt={ALT} /><p className="gl-caption">{CAP}</p><ul>{NOW.map((n) => <li key={n.key}><h3 className="gl-h4">{n.title}</h3><p className="gl-small">{n.body}</p></li>)}</ul></div>
);

function Point() {
  const [i, setI] = useState(0);
  const [x, y, w, h] = AREA[NOW[i].key];
  return (
    <div className="xn-point" data-no-reveal="">
      <figure><div><Img media={PICS.hud} alt={ALT} /><i className="xn-light" style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }} aria-hidden="true" /></div><figcaption className="gl-caption">{CAP}</figcaption></figure>
      <div className="cl-tabs" role="group" aria-label="Parts of the AR interface">{NOW.map((n, k) => <button key={n.key} type="button" aria-pressed={k === i} className={k === i ? "is-active" : ""} onClick={() => setI(k)}>{n.title}</button>)}</div>
      <p className="gl-body gl-ink" aria-live="polite">{NOW[i].body}</p>
    </div>
  );
}

const PATH = [
  ["Official project", "Rover dashboard", "NASA SUITS 2026", shot("v1")],
  ["After the project", "My redesign", "December 2026", shot("systems")],
  ["Now", "AR interfaces", "What astronauts see in the HoloLens", PICS.hud],
];
const Path = () => (
  <div className="xn-path" data-no-reveal="">
    <ol>{PATH.map(([k, t, s, m]) => <li key={k}><Img media={m} alt={t} /><p className="gl-kicker">{k}</p><h3 className="gl-h4">{t}</h3><p className="gl-small">{s}</p></li>)}</ol>
    <dl>{NOW.map((n) => <div key={n.key}><dt>{n.title}</dt><dd>{n.body}</dd></div>)}</dl>
  </div>
);

export function Now({ children }) {
  const View = [null, Wide, Point, Path][useX("now")];
  return View ? <View /> : children;
}
