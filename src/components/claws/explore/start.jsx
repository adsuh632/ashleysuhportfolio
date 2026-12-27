import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Img, shot, url, useX } from "./kit.jsx";

// Real screens only. Tasks and Messages aren't in either Figma file, so they stay marked as missing.
const TABS = [
  { t: "Tasks" },
  { t: "Vitals", media: shot("tab-vitals"), has: "Suit readings, one astronaut at a time.", cost: "There’s no map here, and seeing the other astronaut takes a switch." },
  { t: "Navigation", media: shot("tab-nav"), has: "The map, stations, a danger zone and two kinds of route.", cost: "Battery and oxygen aren’t on this screen, so the cost of a route is somewhere else." },
  { t: "Rover", media: shot("tab-rover"), has: "Battery, oxygen, speed and incline, with a small trip map.", cost: "Suit readings and the full map are each behind another tab." },
  { t: "Messages" },
];
const REAL = TABS.filter((x) => x.media);

const Missing = ({ t }) => <div className="x-missing"><p><strong>{t} screen needed</strong>It isn’t in either Figma file. Please send it, or tell me to leave this tab out.</p></div>;
const Words = ({ x }) => (x.media ? <><p className="gl-body gl-ink">{x.has}</p><p className="gl-body x-tight">{x.cost}</p></> : <p className="gl-body">Text to come with the screen.</p>);

function StartTabs() {
  const [i, setI] = useState(3);
  const x = TABS[i];
  return (
    <div className="x-start" data-no-reveal="">
      <div className="cl-tabs" role="group" aria-label="Tabs of the 2024–25 dashboard">
        {TABS.map((y, n) => <button key={y.t} type="button" aria-pressed={n === i} className={n === i ? "is-active" : ""} onClick={() => setI(n)}>{y.t}</button>)}
      </div>
      <div className="x-screen">{x.media ? <Img media={x.media} alt={`2024–25 dashboard, ${x.t} tab`} /> : <Missing t={x.t} />}</div>
      <div className="x-words" aria-live="polite"><Words x={x} /></div>
    </div>
  );
}

const ORDER = ["Rover", "Vitals", "Navigation"].map((t) => TABS.find((x) => x.t === t));
function StartVideo() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [on, setOn] = useState(!reduce);
  const [i, setI] = useState(0);
  useEffect(() => {
    const v = ref.current;
    if (!on) { v.pause(); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, [on]);
  return (
    <div className="x-start" data-no-reveal="">
      <div className="x-screen">
        <video ref={ref} src={url("tabs.mp4")} poster={url("tab-rover.webp")} width="1600" height="900" muted loop playsInline preload="metadata" role="img" aria-label="The 2024–25 dashboard moving from the Rover tab to Vitals, then Navigation" onTimeUpdate={(e) => setI(Math.min(2, Math.floor(e.currentTarget.currentTime / 4)))} />
        <button type="button" className="x-pause" onClick={() => setOn((v) => !v)}>{on ? "Pause" : "Play"}</button>
      </div>
      <div className="x-words"><h3 className="gl-h4">{ORDER[i].t}</h3><Words x={ORDER[i]} /></div>
    </div>
  );
}

function StartScroll() {
  const [i, setI] = useState(0);
  const refs = useRef([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setI(Number(e.target.dataset.n)); }), { rootMargin: "-50% 0px -50% 0px" });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="x-scroll" data-no-reveal="">
      <div className="x-scroll-pin" aria-hidden="true">
        <div className="x-screen">{TABS.map((x, n) => <div key={x.t} className={n === i ? "is-on" : ""}>{x.media ? <img src={x.media.src} width="2400" height="1350" alt="" /> : <Missing t={x.t} />}</div>)}</div>
      </div>
      <ol>
        {TABS.map((x, n) => (
          <li key={x.t} data-n={n} ref={(el) => { refs.current[n] = el; }} className={n === i ? "is-on" : ""}>
            <div className="x-screen x-scroll-own">{x.media ? <Img media={x.media} alt={`2024–25 dashboard, ${x.t} tab`} /> : <Missing t={x.t} />}</div>
            <p className="gl-kicker">Tab {n + 1} of {TABS.length}</p>
            <h3 className="gl-h3">{x.t}</h3>
            <Words x={x} />
          </li>
        ))}
      </ol>
    </div>
  );
}

// Section 10: feel the problem instead of reading about it.
function StartTry() {
  const [i, setI] = useState(1);
  const [moves, setMoves] = useState(0);
  const x = REAL[i];
  const done = x.t === "Rover";
  const go = (n) => { if (n !== i) { setI(n); setMoves((m) => m + 1); } };
  return (
    <div className="x-start x-try" data-no-reveal="">
      <p className="gl-h3">You’re planning a route. How much battery does the rover have left?</p>
      <div className="cl-tabs" role="group" aria-label="Tabs of the 2024–25 dashboard">
        {REAL.map((y, n) => <button key={y.t} type="button" aria-pressed={n === i} className={n === i ? "is-active" : ""} onClick={() => go(n)}>{y.t}</button>)}
      </div>
      <div className="x-screen">
        <Img media={x.media} alt={`2024–25 dashboard, ${x.t} tab`} />
        {done ? <i className="x-found" style={{ left: "35.2%", top: "35%", width: "11.8%", height: "11%" }} aria-hidden="true" /> : null}
      </div>
      <div className="x-try-out" aria-live="polite">
        <p className="x-count">{moves}<span>tab {moves === 1 ? "change" : "changes"}</span></p>
        <p className="gl-body">{done ? "Found it. But now your route is gone." : "It’s not on this tab. Try another one."}</p>
      </div>
      {done ? (
        <div className="x-try-now">
          <p className="gl-body gl-ink">In the redesign, the map and the battery share one screen.</p>
          <div className="x-screen"><Img media={shot("systems")} alt="The redesign: map on the left, battery on the right" /><i className="x-found" style={{ left: "68.6%", top: "24.4%", width: "14.4%", height: "4%" }} aria-hidden="true" /></div>
          <button type="button" className="x-again" onClick={() => { setI(1); setMoves(0); }}>Try again</button>
        </div>
      ) : null}
    </div>
  );
}

export default function Start({ children }) {
  const View = [null, StartTabs, StartVideo, StartScroll, StartTry][useX("start")];
  return View ? <View /> : children;
}
