import { NOW, PICS } from "../../../data/clawsRedesign.js";
import { Img, useX } from "./kit.jsx";

const hud = (n, height) => ({ src: `/images/claws/hud-${n}.webp`, width: 640, height });
const SHOT = { tasks: hud("tasks", 400), overlay: hud("overlay", 401), uia: hud("uia", 399) };
const ALT = {
  tasks: "The task list, with Vent O2 as the active task",
  overlay: "The HUD bar: battery, EVA time, O2 and the active step",
  uia: "The UIA panel, with the matching switch lit in blue",
};
const FULL = "HoloLens view of UIA ingress, with the HUD bar on top, the task menu on the left and a line to the matching switch";
const CAP = "My current iteration, during UIA ingress.";
const [TASKS, OVERLAY, UIA] = NOW;
const Words = ({ n }) => <><h3>{n.title}</h3><p>{n.body}</p></>;

/* A. Everything out on the desk, a little crooked */
function Desk() {
  return (
    <div className="nd">
      <figure className="nd-screen"><Img media={PICS.hud} alt={FULL} /><figcaption>{CAP}</figcaption></figure>
      <div className="nd-item nd-print"><i className="nd-tape" aria-hidden="true" /><Img media={SHOT.tasks} alt={ALT.tasks} /><Words n={TASKS} /></div>
      <div className="nd-item nd-sticky"><Words n={OVERLAY} /><Img media={SHOT.overlay} alt={ALT.overlay} /></div>
      <div className="nd-item nd-card"><i className="nd-clip" aria-hidden="true" /><Words n={UIA} /></div>
      <span className="nd-pencil" aria-hidden="true" />
      <span className="nd-cup" aria-hidden="true" />
    </div>
  );
}

/* B. Stops along a rover's drive */
const WIDE = "M40 60 C 140 20, 260 40, 330 130 C 400 220, 540 220, 560 330 C 580 440, 330 440, 330 560 C 330 760, 470 880, 850 840";
const TALL = "M20 10 C 60 120, 2 220, 20 330 S 44 560, 20 680 S 4 900, 22 1010";
const Drive = ({ d, box, className }) => (
  <svg className={className} viewBox={box} preserveAspectRatio="none" fill="none" aria-hidden="true">
    <path d={d} className="np-track" vectorEffect="non-scaling-stroke" /><path d={d} className="np-dash" vectorEffect="non-scaling-stroke" />
  </svg>
);
function Path() {
  return (
    <div className="np">
      <Drive d={WIDE} box="0 0 880 900" className="np-wide" />
      <Drive d={TALL} box="0 0 44 1020" className="np-tall" />
      <svg className="np-rover" viewBox="0 0 44 30" aria-hidden="true"><path d="M9 6h20l7 9v6H4V11z" /><circle cx="11" cy="23" r="5.5" /><circle cx="22" cy="23" r="5.5" /><circle cx="33" cy="23" r="5.5" /></svg>
      <ol>
        {NOW.map((n) => (
          <li key={n.key} className={`np-stop np-stop--${n.key}`}><i aria-hidden="true" /><Img media={SHOT[n.key]} alt={ALT[n.key]} /><div><Words n={n} /></div></li>
        ))}
      </ol>
    </div>
  );
}

/* C. One large block with uneven smaller ones packed around it */
function Blocks() {
  return (
    <div className="nb">
      <div className="nb-big"><Img media={PICS.hud} alt={FULL} /><div><Words n={UIA} /></div></div>
      <div className="nb-tall"><Words n={TASKS} /><Img media={SHOT.tasks} alt={ALT.tasks} /></div>
      <div className="nb-strip"><Img media={SHOT.overlay} alt={ALT.overlay} /></div>
      <div className="nb-words"><Words n={OVERLAY} /></div>
      <div className="nb-small"><Img media={SHOT.uia} alt={ALT.uia} /></div>
    </div>
  );
}

/* D. One big sentence with pictures between the words */
const Pill = ({ k }) => <span className={`ns-pic ns-pic--${k}`}><Img media={SHOT[k]} alt={ALT[k]} /></span>;
function Sentence() {
  if (useX("nowwords") === 1) {
    return (
      <p className="ns ns--long">
        Right now I’m working on the <Pill k="tasks" /> <b>tasks menu</b> that guides crew step by step through procedures, the <Pill k="overlay" /> <b>HUD overlay</b> that
        keeps EVA time, O2 and the active step in view, and <Pill k="uia" /> <b>UIA ingress and egress</b>, which shows only the current task’s steps and points to the matching switch.
      </p>
    );
  }
  return (
    <>
      <p className="ns">Right now I’m working on the <Pill k="tasks" /> <b>tasks menu</b>, the <Pill k="overlay" /> <b>HUD overlay</b> and <Pill k="uia" /> <b>UIA ingress and egress</b>.</p>
      <div className="ns-notes">{NOW.map((n) => <p key={n.key}><b>{n.title}</b> {n.body}</p>)}</div>
    </>
  );
}

export default function Now({ children }) {
  const View = [null, Desk, Path, Blocks, Sentence][useX("now")];
  return View ? <div data-no-reveal=""><View /></div> : children;
}
