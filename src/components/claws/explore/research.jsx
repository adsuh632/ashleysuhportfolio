import { useState } from "react";
import { PICS, QUESTIONS, RESEARCH } from "../../../data/clawsRedesign.js";
import { Dots, QuestionBoard, carousel, useSlides } from "../demos.jsx";
import { Crop, Img, shot, useX } from "./kit.jsx";

// A crew member's own words. overlap and check are notes for Ashley, shown only in Compare.
const VOICE = [
  { q: "Where’s everybody?", overlap: "Shares the map with “Do you see what I see?”" },
  { q: "Where’s the lost vehicle?" },
  { q: "What’s wrong?", overlap: "Runs straight into “What do I do?” The board split them on purpose." },
  { q: "What do I do?", overlap: "Follows “What’s wrong?”" },
  { q: "When do we turn back?", overlap: "The header timer also answers “What matters now?”" },
  { q: "Who’s driving?" },
  { q: "Do you see what I see?", overlap: "Shares the map with “Where’s everybody?”", check: "The page’s answer (both screens share one map, task list and Corvus) isn’t a feature on the board. The board’s answer is shared pins with an owner." },
  { q: "Is this reading real?", check: "No NASA requirement behind it. The board says so too." },
  { q: "What matters now?", overlap: "Shares the header with “When do we turn back?”" },
];
export function useQuestions() {
  const v = useX("qwords");
  return v === 1 ? QUESTIONS.map((x, n) => ({ ...x, q: VOICE[n].q })) : QUESTIONS;
}

function Compare() {
  return (
    <ol className="xq-compare" data-no-reveal="">
      <li className="xq-top" aria-hidden="true"><span>Now</span><span>In a crew member’s voice</span><span>Check</span></li>
      {QUESTIONS.map((x, n) => (
        <li key={x.q}>
          <span>{x.q}</span><strong>{VOICE[n].q === x.q ? "No change" : VOICE[n].q}</strong>
          <span>{VOICE[n].overlap ? <em>Overlap: {VOICE[n].overlap}</em> : null}{VOICE[n].check ? <em className="is-gap">No match: {VOICE[n].check}</em> : null}{!VOICE[n].overlap && !VOICE[n].check ? "Fine as is" : null}</span>
        </li>
      ))}
    </ol>
  );
}

const MOMENTS = [["Planning", [4, 8]], ["Driving", [5, 0]], ["Searching", [1, 6]], ["When something goes wrong", [2, 3, 7]]];
function ByMoment({ qs }) {
  return (
    <div className="xq-moments" data-no-reveal="">
      {MOMENTS.map(([m, ids]) => (
        <section key={m}><h3 className="gl-h3">{m}</h3><ul>{ids.map((n) => <li key={n}><p className="xq-q">{qs[n].q}</p><p className="gl-small">{qs[n].feature}</p></li>)}</ul></section>
      ))}
    </div>
  );
}

// Where the final design answers each question: [screen, left, top, width, height] in %.
const SYS = shot("systems");
const ALERT = shot("systems-alert");
const SPOT = [
  [SYS, 28, 38, 37, 40], [SYS, 8.5, 30, 18, 31], [ALERT, 67.5, 14.5, 31.7, 32], [ALERT, 67.5, 59.5, 31.7, 39], [SYS, 33, 1.5, 12, 9],
  [SYS, 67.5, 59.5, 31.7, 38.5], [SYS, 67.5, 47, 31.7, 12], [ALERT, 67.5, 59.5, 31.7, 39], [SYS, 17, 1.5, 28, 9],
];
function OnDashboard({ qs }) {
  const [i, setI] = useState(2);
  const [media, x, y, w, h] = SPOT[i];
  return (
    <div className="xq-dash" data-no-reveal="">
      <ul>{qs.map((q, n) => <li key={q.q}><button type="button" aria-pressed={n === i} onClick={() => setI(n)}>{q.q}</button></li>)}</ul>
      <div>
        <div className="x-screen"><Img media={media} alt="The final dashboard, with the area that answers the question outlined" /><i className="x-found" style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }} aria-hidden="true" /></div>
        <p className="gl-body gl-ink" aria-live="polite">{qs[i].feature}</p>
      </div>
    </div>
  );
}

const QMS = QUESTIONS.map(() => 6500);
function OneQuestion({ qs }) {
  const s = useSlides(QMS);
  return (
    <div className="xq-one" {...carousel("Crew questions")} {...s.bind} data-no-reveal="">
      <div className="xq-one-stack" aria-live={s.running ? "off" : "polite"}>
        {qs.map((q, n) => {
          const [media, ...box] = SPOT[n];
          return (
            <div key={q.q} className={n === s.i ? "is-on" : ""} aria-hidden={n !== s.i}>
              <h3>{q.q}</h3>
              <div className="xq-one-answer"><Crop media={media} box={box} alt={`The part of the design that answers “${q.q}”`} /><p className="gl-body gl-ink">{q.feature}</p></div>
            </div>
          );
        })}
      </div>
      <Dots s={s} names={qs.map((q) => q.q)} />
    </div>
  );
}

export function Questions({ children }) {
  const words = useX("qwords");
  const look = useX("qlook");
  const qs = useQuestions();
  if (words === 2) return <Compare />;
  const View = [null, ByMoment, OnDashboard, OneQuestion][look];
  if (View) return <View qs={qs} />;
  return words === 1 || !children ? <QuestionBoard items={qs} /> : children;
}

/* ---------- The whole section ---------- */
// DRAFT: the missing link. Which area of the 118:1402 structure answers each question.
const PLACE = [["map"], ["map"], ["suit", "rover"], ["tasks"], ["rover"], ["cam", "rover"], ["map", "tasks"], [], ["header"]];
const AREAS = { map: "Map", suit: "Suit vitals", rover: "Rover details", tasks: "Task list", header: "Header", cam: "Live rover camera" };
const BOX = { map: [1.46, 2.6, 32.1, 94.8], suit: [35, 2.6, 63.5, 49.4], rover: [35, 54.6, 31.3, 42.8], tasks: [67.8, 54.6, 30.8, 42.8], header: [1.46, 2.6, 97.1, 10.6], cam: [1.46, 15.7, 97.1, 81.7] };
const isCenter = (a) => a === "header" || a === "cam";
const SCREENS = [["EV1 screen", shot("st-ev1", 1285, 723), false], ["Center screen", shot("st-cam", 1285, 723), true], ["EV2 screen", shot("st-ev2", 1285, 723), false]];
const STRUCT = shot("st-full", 4000, 1161);

const Fig = ({ media, alt, cap }) => <figure className="cl-pic" style={{ "--ar": media.width / media.height }}><Img media={media} alt={alt} />{cap ? <figcaption className="gl-caption">{cap}</figcaption> : null}</figure>;
const Board = () => <Fig media={PICS.boardQuestions} alt="FigJam board: nine crew questions traced to pain points, evidence, principles, features and NASA requirements" cap="The board: from crew questions to pain points, principles, features and NASA requirements." />;
const Structure = () => <Fig media={STRUCT} alt="Overall design structure: what the EV1, center and EV2 screens hold, and the pages each area opens" cap="Overall design structure. EV1 and EV2 get the same content except suit data, because neither can see the other’s screen. The center screen is fixed." />;
const Photos = () => <div className="cl-trio x-duo"><Fig media={PICS.whiteboard} alt="Whiteboard sketch of three displays with a map, camera and dashboard" cap="What belongs on each display" /><Fig media={PICS.rig} alt="Three monitors set up side by side as the rover displays" cap="Checking it on the real setup" /></div>;
function Findings() {
  return (
    <>
      <h3 className="gl-h3 gl-gap">What the research changed</h3>
      <ol className="gl-people cl-people">
        {RESEARCH.map((r) => <li key={r.who}><p className="gl-kicker">{r.kind}</p><h4 className="gl-h4">{r.who}</h4><p className="gl-small cl-found">{r.found}</p><div className="gl-changed"><p className="gl-kicker">What it changed</p><p className="gl-small gl-ink">{r.changed}</p></div></li>)}
      </ol>
    </>
  );
}

function Table() {
  const qs = useQuestions();
  const cell = (n, center) => PLACE[n].filter((a) => isCenter(a) === center).map((a) => AREAS[a]).join(", ");
  return (
    <div data-no-reveal="">
      <Board />
      <h3 className="gl-h3 gl-gap">Where each answer lives</h3>
      <table className="xr-table">
        <thead><tr><th scope="col">Question</th><th scope="col">EV1 and EV2 screens</th><th scope="col">Center screen</th></tr></thead>
        <tbody>{qs.map((q, n) => <tr key={q.q}><th scope="row">{q.q}</th>{PLACE[n].length ? <><td data-l="EV1 and EV2">{cell(n, false)}</td><td data-l="Center">{cell(n, true)}</td></> : <td colSpan="2" className="is-gap">No area answered this in the structure</td>}</tr>)}</tbody>
      </table>
      <Structure />
      <Photos />
      <Findings />
    </div>
  );
}

function Steps() {
  const qs = useQuestions();
  const by = Object.entries(AREAS).map(([k, label]) => [label, qs.filter((_, n) => PLACE[n].includes(k)).map((q) => q.q)]);
  const none = qs.filter((_, n) => !PLACE[n].length).map((q) => q.q);
  const step = (n, t, line, body) => <li><header><span>{n}</span><div><h3 className="gl-h3">{t}</h3><p className="gl-body">{line}</p></div></header>{body}</li>;
  return (
    <ol className="xr-steps" data-no-reveal="">
      {step(1, "Ask", "What does the crew need to know?", <><Questions /><Board /></>)}
      {step(2, "Sort", "Which area answers each question?", <dl className="xr-sort">{by.map(([a, list]) => <div key={a}><dt>{a}</dt><dd>{list.join(" ")}</dd></div>)}<div className="is-gap"><dt>No area yet</dt><dd>{none.join(" ")}</dd></div></dl>)}
      {step(3, "Place", "Which screen does that area belong on?", <Structure />)}
      {step(4, "Check", "Does it hold up on three real displays?", <><Photos /><Findings /></>)}
    </ol>
  );
}

function ScreenMap() {
  const qs = useQuestions();
  const [i, setI] = useState(2);
  const q = qs[i];
  return (
    <div className="xr-map" data-no-reveal="">
      <div className="cl-tabs" role="group" aria-label="Crew questions">{qs.map((x, n) => <button key={x.q} type="button" aria-pressed={n === i} className={n === i ? "is-active" : ""} onClick={() => setI(n)}>{x.q}</button>)}</div>
      <div className="xr-screens">
        {SCREENS.map(([name, media, center]) => (
          <figure key={name}>
            <div>
              <Img media={media} alt={`${name} in the design structure`} />
              {PLACE[i].filter((a) => isCenter(a) === center).map((a) => <i key={a} className="x-found" style={{ left: `${BOX[a][0]}%`, top: `${BOX[a][1]}%`, width: `${BOX[a][2]}%`, height: `${BOX[a][3]}%` }} aria-hidden="true" />)}
            </div>
            <figcaption className="gl-caption">{name}</figcaption>
          </figure>
        ))}
      </div>
      <dl className="xr-answer" aria-live="polite">
        <div><dt>Pain point</dt><dd>{q.pain}</dd></div>
        <div><dt>Where it lives</dt><dd>{PLACE[i].length ? PLACE[i].map((a) => AREAS[a]).join(" and ") : "Nowhere in this structure. The redesign added it."}</dd></div>
        <div><dt>In the design</dt><dd>{q.feature}</dd></div>
      </dl>
      <Board />
      <Structure />
      <Photos />
      <Findings />
    </div>
  );
}

export default function Research({ children }) {
  const View = [null, Table, Steps, ScreenMap][useX("research")];
  return View ? <View /> : children;
}
