import { useEffect, useState } from "react";
import { LOWFI, PICS } from "../../../data/clawsRedesign.js";
import { Arrows, Dots, LowFiDoor, carousel, useSlides } from "../demos.jsx";
import { Crop, Img, pub, shot, useX } from "./kit.jsx";

// V1's left and right screens belong to one design, so this counts five. box: the part to zoom into, in %.
const DESIGNS = [
  { tag: "V1", title: "Modular dashboard", media: shot("v1"), box: [61.5, 16.5, 23.6, 43], line: "Panels had equal weight and small text, and a warning had no next step." },
  { tag: "V1 in the rover", title: "Three displays", trio: [PICS.v1Map, pub("v1-camera", 1534, 863), PICS.v1Dash], close: [PICS.v1Map, PICS.v1Dash], line: "Map on the left, vitals and tasks on the right. Planning a route meant looking across both." },
  { tag: "v2.0", title: "Tabs for each suit", media: shot("v20"), box: [67.8, 21.5, 32, 27.5], line: "Rover, EV1 and EV2 went behind tabs, which hid one astronaut’s data behind another’s." },
  { tag: "Focus", title: "Sections that swap", media: shot("focus"), box: [67.5, 14, 32, 34], line: "Opening a section showed every value, but it pushed the map into a corner." },
  { tag: "Final", title: "Systems", media: shot("systems"), box: [67.5, 14, 32, 33], line: "Rover and suit share one card, and details open beside the map, never over it." },
];

function Zoomed({ d, close }) {
  if (d.trio) {
    return (
      <div className="xd-trio">
        <div className={close ? "" : "is-on"} aria-hidden={close}>{d.trio.map((m) => <img key={m.src} src={m.src} width={m.width} height={m.height} alt={close ? "" : `${d.tag}: one of three displays`} style={{ flex: m.width / m.height }} loading="lazy" />)}</div>
        <div className={close ? "is-on" : ""} aria-hidden={!close}>{d.close.map((m) => <img key={m.src} src={m.src} width={m.width} height={m.height} alt={close ? `${d.tag}: map display and dashboard display` : ""} style={{ flex: m.width / m.height }} loading="lazy" />)}</div>
      </div>
    );
  }
  const [x, y, w, h] = d.box;
  const s = Math.min(100 / w, 100 / h) * 0.94;
  const at = (c) => Math.min(0, Math.max(100 - 100 * s, 50 - c * s));
  return <Img media={d.media} alt={`${d.tag}: ${d.title}${close ? ", the part that changed" : ", full screen"}`} style={{ transform: close ? `translate(${at(x + w / 2)}%, ${at(y + h / 2)}%) scale(${s})` : "none" }} />;
}

const DMS = DESIGNS.map(() => 8000);
function ZoomIn() {
  const s = useSlides(DMS);
  const [close, setClose] = useState(false);
  const d = DESIGNS[s.i];
  useEffect(() => { setClose(false); }, [s.i]);
  useEffect(() => {
    if (!s.running || close) return undefined;
    const t = setTimeout(() => setClose(true), 2400);
    return () => clearTimeout(t);
  }, [s.running, s.i, close]);
  return (
    <div className="xd" {...carousel("Design iterations")} {...s.bind} data-no-reveal="">
      <div className="xd-wrap"><div className="xd-stage"><Zoomed key={d.tag} d={d} close={close} /></div><Arrows s={s} what="design" /></div>
      <div className="xd-text">
        <div className="xw-flip" role="group" aria-label="View"><button type="button" aria-pressed={!close} onClick={() => setClose(false)}>Full screen</button><button type="button" aria-pressed={close} onClick={() => setClose(true)}>What changed</button></div>
        <div aria-live={s.running ? "off" : "polite"}><h3 className="gl-h4"><span className="cl-version-tag">{d.tag}</span> {d.title}</h3><p className="gl-body gl-ink">{d.line}</p></div>
      </div>
      <Dots s={s} names={DESIGNS.map((x) => x.tag)} />
    </div>
  );
}

function InOrder() {
  return (
    <ol className="xd-list" data-no-reveal="">
      {DESIGNS.map((d) => (
        <li key={d.tag}>
          <h3 className="gl-h3"><span className="cl-version-tag">{d.tag}</span> {d.title}</h3>
          <div className="xd-row">
            {d.trio ? <div className="xd-three">{d.trio.map((m) => <span key={m.src} style={{ flex: m.width / m.height }}><Img media={m} alt={`${d.tag}: one of three displays`} /></span>)}</div> : <Img media={d.media} alt={`${d.tag}: ${d.title}, full screen`} />}
            <div className="xd-close">{d.trio ? <Img media={d.close[1]} alt={`${d.tag}: the dashboard display`} className="xd-tall" /> : <Crop media={d.media} box={d.box} alt={`${d.tag}: the part that changed`} />}<p className="gl-body gl-ink">{d.line}</p></div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Versions({ children }) {
  const View = [null, ZoomIn, InOrder][useX("versions")];
  return View ? <View /> : children;
}
export const VersionsTitle = ({ children }) => (useX("versions") ? "Five designs, and why each one changed" : children);

// Section 10: pick before the answer is shown.
function Guess() {
  const g = LOWFI[1];
  const [i, setI] = useState(null);
  const x = i === null ? null : g.ideas[i];
  return (
    <div className="xg" data-no-reveal="">
      <p className="gl-kicker">Your turn</p>
      <p className="gl-h3">How should the 12 most important readings look?</p>
      <ul>
        {g.ideas.map((y, n) => (
          <li key={y.t}><button type="button" aria-pressed={n === i} className={i !== null && n === g.pick ? "is-pick" : ""} onClick={() => setI(n)}><img src={`/images/claws/lf-vitals-${n + 1}.webp`} alt="" loading="lazy" /><span>{y.t}{i !== null && n === g.pick ? " · my choice" : ""}</span></button></li>
        ))}
      </ul>
      <div className="xg-out" aria-live="polite">{x ? <><p className="gl-body gl-ink">{i === g.pick ? "Same choice as mine. " : `${x.t}: ${x.good} But: ${x.cost} `}</p><p className="gl-body">{g.outcome}</p></> : <p className="gl-body">Pick the one you’d want on the Moon.</p>}</div>
    </div>
  );
}

const TOP_TITLE = "17 low-fidelity ideas I sketched along the way";
export function LowFiSlot({ at, children }) {
  const place = useX("lfplace");
  const look = useX("lflook");
  if (place !== at) return null;
  return <div className={at ? "x-lftop" : ""}>{look ? <Guess /> : null}{at ? <LowFiDoor title={TOP_TITLE} /> : children}</div>;
}
