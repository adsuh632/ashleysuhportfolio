import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useZoom } from "../Lightbox.jsx";
import { Anim } from "../glinted/parts.jsx";
import { CORVUS, DECISIONS, LOWFI, MEDIA, OUTCOMES, REVIEW, QUESTIONS, START, VERSIONS } from "../../data/clawsRedesign.js";

// Arrow keys, Home and End move between tabs, as screen reader users expect.
function useTabKeys(count, setIndex) {
  const refs = useRef([]);
  const onKeyDown = (e, i) => {
    const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: count - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const n = (to + count) % count;
    setIndex(n);
    refs.current[n]?.focus();
  };
  return [refs, onKeyDown];
}

function Tabs({ id, label, items, icons, index, setIndex, className = "" }) {
  const [refs, onKeyDown] = useTabKeys(items.length, setIndex);
  return (
    <div role="tablist" aria-label={label} className={`cl-tabs ${className}`}>
      {items.map((it, i) => (
        <button
          key={it}
          ref={(el) => { refs.current[i] = el; }}
          type="button"
          role="tab"
          id={`${id}-tab-${i}`}
          aria-controls={`${id}-panel`}
          aria-selected={i === index}
          tabIndex={i === index ? 0 : -1}
          className={i === index ? "is-active" : ""}
          onClick={() => setIndex(i)}
          onKeyDown={(e) => onKeyDown(e, i)}
        >
          {icons?.[i]}
          {it}
        </button>
      ))}
    </div>
  );
}

// Four-point glints: left %, top %, size, delay. Placed by hand so none lands on the words.
const GLINTS = [[37, 30, 20, 0], [59, 71, 24, 1.1], [44, 12, 12, 2.3], [52, 88, 14, 3.1], [33, 62, 12, 0.7], [62, 34, 16, 1.9], [40, 78, 10, 2.8], [56, 20, 10, 3.7], [30, 86, 16, 4.2], [17, 58, 10, 1.5], [22, 76, 14, 3.4], [64, 8, 12, 0.4], [8, 90, 10, 2.1], [95, 55, 12, 4.6]];

// Results from the official project, in orbit around the Moon. The words stay still enough to read.
// tone: the background and the colors that go with it (see .vo--night in Claws.css).
export function Orbit({ tone = "night" }) {
  return (
    <div className={`vo vo--${tone}`} data-no-reveal="">
      <div className="vo-sky" aria-hidden="true">
        <span className="vo-glow" />
        <span className="vo-core" />
        {[1, 2, 3].map((n) => <span key={n} className={`vo-ring vo-ring--${n}`}><i /></span>)}
      </div>
      <div className="vo-glints" aria-hidden="true">{GLINTS.map(([l, t, size, d]) => <i key={`${l}-${t}`} style={{ left: `${l}%`, top: `${t}%`, width: size, height: size, animationDelay: `${-d}s` }} />)}</div>
      <ul>
        {OUTCOMES.map((o, n) => (
          <li key={o.title} className={`vo-item vo-item--${"abc"[n]}`}>
            <p className="vo-num">{o.big}</p>
            <h3 className="gl-h4">{o.title}</h3>
            <p className="gl-small">{o.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

// One small drawing per crew question, in the order of QUESTIONS.
const ASK_ICONS = [
  "M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11zM12 12.300a2.300 2.300 0 1 0 0-4.600 2.300 2.300 0 0 0 0 4.600z", // map pin
  "M12 13a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3zM12 13v8M8 15.500a5.700 5.700 0 0 1 0-8M16 7.500a5.700 5.700 0 0 1 0 8M5 18a9.500 9.500 0 0 1 0-13M19 5a9.500 9.500 0 0 1 0 13", // beacon
  "M12 3.500 2.800 19.500h18.400zM12 10v4.500M12 17v.1", // warning
  "M4 6.500l1.500 1.500L8 5M4 12.500 5.500 14 8 11M4 18.500 5.500 20 8 17M11.500 6.500H20M11.500 12.500H20M11.500 18.500H20", // checklist
  "M3 8h15v8H3zM18 10.500h2.500v3H18M6 11v2M9 11v2", // battery
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM3.500 10.500 10 12M20.500 10.500 14 12M12 14v7", // steering wheel
  "M2 12s2-4 5-4 5 4 5 4-2 4-5 4-5-4-5-4zM12 12s2-4 5-4 5 4 5 4-2 4-5 4-5-4-5-4zM7 12v.1M17 12v.1", // two eyes
  "M3 13h4l2-6 4 11 2.500-7 1 2H21", // signal
  "M12 3l2.600 6 6.400.600-4.900 4.200 1.500 6.300L12 16.700l-5.600 3.400 1.500-6.300L3 9.600 9.400 9z", // star
].map((d) => <svg key={d} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>);

// The FigJam board, one column at a time: pick a crew question and follow it down to NASA's requirement.
export function QuestionBoard() {
  const [i, setI] = useState(2);
  const q = QUESTIONS[i];
  const notes = [
    ["pain", "Pain point", q.pain],
    ["evidence", "Evidence", q.evidence],
    ["principle", "Design principle", q.principle],
    ["feature", "In the design", q.feature],
    ["nasa", "What NASA asked for", q.nasa || "No single requirement asks for this. It keeps the others true when data is late or wrong."],
  ];
  return (
    <div className="cl-board">
      <Tabs id="cl-q" label="Crew questions" items={QUESTIONS.map((x) => x.q)} icons={ASK_ICONS} className="cl-asks" index={i} setIndex={setI} />
      <div role="tabpanel" id="cl-q-panel" aria-labelledby={`cl-q-tab-${i}`} className="cl-notes">
        {notes.map(([k, label, text]) => (
          <div key={`${i}-${k}`} className={`cl-note cl-note--${k}`}>
            <p className="cl-note-label">{label}</p>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const Chevron = ({ flip }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
    <path d="m7.5 4 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Shared by every slider on the page. It moves on by itself while on screen, and waits while someone is hovering or using it.
// times: how long each slide stays, in ms.
function useSlides(times) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [seen, setSeen] = useState(false);
  const count = times.length;
  const running = playing && !held && seen && !reduce;
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!running) return undefined;
    const t = setTimeout(() => setI((n) => (n + 1) % count), times[i]);
    return () => clearTimeout(t);
  }, [running, i, count, times]);
  return {
    i, setI, count, running, playing, reduce,
    go: (n) => setI((n + count) % count),
    toggle: () => setPlaying((v) => !v),
    stop: () => setPlaying(false),
    bind: {
      ref,
      onPointerEnter: (e) => { if (e.pointerType === "mouse") setHeld(true); },
      onPointerLeave: () => setHeld(false),
      onFocus: (e) => { if (e.target.matches(":focus-visible")) setHeld(true); },
      onBlur: () => setHeld(false),
    },
  };
}

const PlayButton = ({ s }) => (s.reduce ? null : <button type="button" className="cl-play" onClick={s.toggle}>{s.playing ? "Pause" : "Play"}</button>);

function Arrows({ s, what }) {
  return (
    <>
      <button type="button" className="cl-arrow cl-arrow--prev" aria-label={`Previous ${what}`} onClick={() => s.go(s.i - 1)}><Chevron flip /></button>
      <button type="button" className="cl-arrow cl-arrow--next" aria-label={`Next ${what}`} onClick={() => s.go(s.i + 1)}><Chevron /></button>
    </>
  );
}

function Dots({ s, names }) {
  return (
    <div className="cl-dots">
      {names.map((name, n) => (
        <button key={name} type="button" aria-label={`${n + 1} of ${s.count}: ${name}`} aria-current={n === s.i ? "true" : undefined} className={n === s.i ? "is-active" : ""} onClick={() => s.setI(n)} />
      ))}
      <PlayButton s={s} />
    </div>
  );
}

const carousel = (label) => ({ role: "group", "aria-roledescription": "carousel", "aria-label": label });

// The 2024–25 dashboard, flicking through its tabs. A chevron, a swipe or an arrow key takes over and stops the autoplay.
// The words beside a screen show only while that screen does. Hovering doesn't pause it: there's a button for that.
const START_MS = START.map(() => 1500);
export function StartScreens() {
  const zoom = useZoom();
  const s = useSlides(START_MS);
  const touch = useRef(null);
  const step = useRef(null);
  const move = (by) => { s.stop(); s.setI((n) => (n + by + START.length) % START.length); };
  step.current = move;
  useEffect(() => {
    // Arrow keys work while the screens are in view, unless focus is in something else that uses them.
    const onKey = (e) => {
      const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      const box = s.bind.ref.current;
      if (!by || !box || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || document.querySelector("dialog[open], [role='dialog']")) return;
      const at = document.activeElement;
      if (at && at !== document.body && !box.contains(at)) return;
      const r = box.getBoundingClientRect();
      const mid = window.innerHeight / 2;
      if (!box.contains(at) && (r.top > mid || r.bottom < mid)) return;
      e.preventDefault();
      step.current(by);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [s.bind.ref]);
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current[0];
    const dy = e.changedTouches[0].clientY - touch.current[1];
    touch.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) { e.preventDefault(); move(dx < 0 ? 1 : -1); }
  };
  return (
    <div className="cl-start" {...carousel("The 2024–25 dashboard, tab by tab")} {...s.bind} onPointerEnter={undefined}>
      <ol className="cl-start-text" aria-live={s.running ? "off" : "polite"}>
        {START.map((x, n) => (
          <li key={x.t} className={n === s.i ? "is-on" : ""} aria-hidden={n !== s.i}>
            <h3 className="gl-h3">{x.t}</h3>
            <p className="gl-body gl-ink">{x.has}</p>
            <p className="gl-body">{x.cost}</p>
          </li>
        ))}
      </ol>
      <div className="cl-start-main">
        <div className="cl-start-stage" onTouchStart={(e) => { touch.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }} onTouchEnd={onTouchEnd}>
          <div className="cl-start-screen">
            {START.map((x, n) => {
              const alt = `2024–25 dashboard, ${x.t} tab`;
              return <img key={x.t} className={n === s.i ? "is-on" : ""} aria-hidden={n !== s.i} src={x.media.src} srcSet={x.media.srcSet} sizes={x.media.sizes} width={x.media.width} height={x.media.height} alt={alt} loading="lazy" decoding="async" {...zoom(x.media, alt)} tabIndex={n === s.i ? 0 : -1} />;
            })}
          </div>
          <Arrows s={{ i: s.i, go: (n) => move(n - s.i) }} what="tab" />
        </div>
        <Dots s={{ ...s, setI: (n) => { s.stop(); s.setI(n); } }} names={START.map((x) => x.t)} />
      </div>
    </div>
  );
}

// Team lead feedback: one feature at a time, with a before and after switch on the image.
// Every slide sits in the same grid cell, so the page below never moves when the slide changes.
function WhySlide({ x, on }) {
  const zoom = useZoom();
  const [k, setK] = useState(1);
  const side = x.sides[k];
  const alt = `${side.label}: ${side.alt}`;
  return (
    <div className={`cl-why-slide${on ? " is-on" : ""}`} aria-hidden={!on}>
      <div>
        <img src={side.media.src} width={side.media.width} height={side.media.height} alt={alt} loading="lazy" decoding="async" {...zoom(side.media, alt)} />
        <div className="cl-flip" role="group" aria-label="Which screen">
          {x.sides.map((y, n) => <button key={y.label} type="button" aria-pressed={n === k} onClick={() => setK(n)}>{y.label}</button>)}
        </div>
      </div>
      <div className="cl-why-side">
        <p className="gl-kicker">{x.short}</p>
        <h3>{x.head}</h3>
        {x.lines.map((l) => <p key={l} className="gl-body">{l}</p>)}
      </div>
    </div>
  );
}

const WHY_MS = REVIEW.map(() => 8000);
export function WhyBack() {
  const s = useSlides(WHY_MS);
  return (
    <div className="cl-carousel cl-why" {...carousel("What changed after my team lead's feedback")} {...s.bind}>
      <div className="cl-why-stack" aria-live={s.running ? "off" : "polite"}>
        {REVIEW.map((x, n) => <WhySlide key={x.key} x={x} on={n === s.i} />)}
        <Arrows s={s} what="feature" />
      </div>
      <Dots s={s} names={REVIEW.map((r) => r.short)} />
    </div>
  );
}

// The right panel up close, with a small full screen beside it that outlines where the panel sits.
function Closeup({ x, on }) {
  const zoom = useZoom();
  const alt = `${x.tag}: ${x.title}`;
  const tab = { tabIndex: on ? 0 : -1 };
  return (
    <div className="cl-closeup">
      <img className="cl-closeup-crop" src={x.zoom.crop.src} width={x.zoom.crop.width} height={x.zoom.crop.height} alt={`${alt}, right panel up close`} loading="lazy" decoding="async" {...zoom(x.zoom.panel, `${alt}, the whole right panel`)} {...tab} />
      <span className="cl-closeup-full">
        <img src={x.zoom.full.src} width={x.zoom.full.width} height={x.zoom.full.height} alt={`${alt}, full screen`} loading="lazy" decoding="async" {...zoom(x.zoom.full, `${alt}, full screen`)} {...tab} />
        <i aria-hidden="true" />
      </span>
    </div>
  );
}

// Every design in order, each with what it was and why it changed.
const VERSION_MS = VERSIONS.map(() => 5000);
export function Versions() {
  const zoom = useZoom();
  const s = useSlides(VERSION_MS);
  const v = VERSIONS[s.i];
  return (
    <div className="cl-carousel cl-versions" {...carousel("Design iterations")} {...s.bind}>
      <div className="cl-frame">
      <div className="cl-stage cl-slides">
        <div className="cl-track" style={{ transform: `translateX(${-100 * s.i}%)` }}>
          {VERSIONS.map((x, n) => (
            <div key={x.key} className="cl-slide" aria-hidden={n !== s.i}>
              {x.zoom ? <Closeup x={x} on={n === s.i} /> : [].concat(x.media).map((m) => (
                <picture key={m.src}>
                  {m.phone ? <source media="(max-width: 639px)" srcSet={m.phone.src} width={m.phone.width} height={m.phone.height} /> : null}
                  <img src={m.src} srcSet={m.srcSet} sizes={m.sizes} width={m.width} height={m.height} alt={`${x.tag}: ${x.title}`} loading="lazy" decoding="async" {...zoom(m, `${x.tag}: ${x.title}`)} tabIndex={n === s.i ? 0 : -1} />
                </picture>
              ))}
            </div>
          ))}
        </div>
      </div>
      <Arrows s={s} what="design" />
      </div>
      <Dots s={s} names={VERSIONS.map((x) => x.tag)} />
      <div className="cl-version-text" aria-live={s.running ? "off" : "polite"}>
        <h3 className="gl-h4"><span className="cl-version-tag">{v.tag}</span> {v.title}</h3>
        <p className="gl-small">{v.was}</p>
        <div>
          <p className="gl-kicker">{v.next ? "Why it changed" : "Why it stayed"}</p>
          <p className="gl-small gl-ink">{v.next || "The map never moves, and each astronaut sees only what’s theirs."}</p>
        </div>
      </div>
    </div>
  );
}

// The four features, laid out like Glinted's: text beside its own walkthrough, alternating sides.
export function Decisions() {
  return (
    <ol className="gl-features cl-features">
      {DECISIONS.map((d, i) => (
        <li key={d.media} className={`gl-feature${i % 2 ? " gl-feature--flip" : ""}`}>
          <div className="gl-feature-text">
            <h3 className="gl-feature-head">
              <span className="gl-step-num">0{i + 1}</span>
              <span className="gl-h3">{d.title}</span>
            </h3>
            <p className="gl-body">{d.body}</p>
          </div>
          <div className="gl-panel gl-panel--tight cl-frost">
            <Anim media={MEDIA[d.media]} alt={d.alt} className="gl-shot" />
          </div>
        </li>
      ))}
    </ol>
  );
}

const HOLD_MS = 1000;

// The prototype's hold to approve, on Corvus's own ring: let go early and nothing happens.
function HoldRing() {
  const [state, setState] = useState("idle"); // idle, holding, done
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const begin = () => {
    if (state === "holding") return;
    setState("holding");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setState("done");
      timer.current = setTimeout(() => setState("idle"), 3500);
    }, HOLD_MS);
  };
  const end = () => { if (state === "holding") { clearTimeout(timer.current); setState("idle"); } };
  const isKey = (e) => e.key === " " || e.key === "Enter";
  return (
    <div className={`cl-hold is-${state}`}>
      <button
        type="button"
        aria-label="Hold to approve the drive"
        onPointerDown={begin}
        onPointerUp={end}
        onPointerLeave={end}
        onPointerCancel={end}
        onBlur={end}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => { if (isKey(e)) { e.preventDefault(); if (!e.repeat) begin(); } }}
        onKeyUp={(e) => { if (isKey(e)) end(); }}
      >
        <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <circle cx="50" cy="50" r="41" className="cl-hold-base" />
          <circle cx="50" cy="50" r="41" className="cl-hold-fill" pathLength="1" />
          <path d="m34 51 11 11 21-23" className="cl-hold-check" pathLength="1" />
        </svg>
        <span aria-hidden="true">Hold</span>
      </button>
      <div>
        <p className="cl-hold-title" role="status">{{ idle: "Drive the recommended route to W1?", holding: "Keep holding…", done: "Approved. Driving to W1." }[state]}</p>
        <p className="cl-hold-note">Press and hold to approve. Let go early and the rover stays put.</p>
      </div>
    </div>
  );
}

// Corvus up close: tabs through its three behaviors by itself. Pick one to stay on it.
const CORVUS_MS = CORVUS.map((c) => c.ms);
export function CorvusLab() {
  const s = useSlides(CORVUS_MS);
  const c = CORVUS[s.i];
  return (
    <div className="cl-corvus" {...s.bind}>
      <header className="cl-corvus-head">
        <span className="cl-ring" aria-hidden="true"><i /></span>
        <h3>Meet Corvus</h3>
        <PlayButton s={s} />
      </header>
      <p className="gl-body">The crew’s assistant. Early versions took over the screen, so I pulled it back.</p>
      <div className="cl-corvus-main">
        <div className="cl-corvus-screen">
          <Anim key={c.key} media={MEDIA[c.key]} alt={c.alt} />
        </div>
        <ul>
          {CORVUS.map((x, n) => (
            <li key={x.key}>
              <button type="button" aria-pressed={n === s.i} className={n === s.i ? "is-active" : ""} onClick={() => s.setI(n)}>
                <span className="cl-corvus-title">{x.title}</span>
                <span className="cl-corvus-body">{x.body}</span>
                {n === s.i && s.running ? <span className="cl-bar" style={{ animationDuration: `${x.ms}ms` }} aria-hidden="true" /> : null}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <HoldRing />
    </div>
  );
}

// The way in to the sketches: a few of them fanned out, so it reads as something to open.
export function LowFiDoor({ title }) {
  return (
    <details className="cl-more">
      <summary>
        <span className="cl-more-art" aria-hidden="true">
          {["readings-2", "tasks-4", "vitals-3", "readings-5"].map((n) => <img key={n} src={`/images/claws/lf-${n}.webp`} alt="" loading="lazy" decoding="async" />)}
        </span>
        <span className="cl-more-text">
          <strong>{title}</strong>
          <span className="cl-more-cue"><Chevron /></span>
        </span>
      </summary>
      <LowFi />
    </details>
  );
}

// Low-fidelity ideas for three parts of the screen, with what each did well and what it cost.
export function LowFi() {
  const zoom = useZoom();
  const [g, setG] = useState(0);
  const [i, setI] = useState(0);
  const group = LOWFI[g];
  const idea = group.ideas[i];
  const src = `/images/claws/lf-${group.key}-${i + 1}.webp`;
  const [size, setSize] = useState({ width: 16, height: 10 });
  const pickGroup = (n) => { setG(n); setI(LOWFI[n].pick ?? 0); };
  return (
    <div className="cl-lowfi">
      <Tabs id="cl-l" label="Part of the screen" items={LOWFI.map((x) => `${x.label} (${x.ideas.length})`)} index={g} setIndex={pickGroup} />
      <div role="tabpanel" id="cl-l-panel" aria-labelledby={`cl-l-tab-${g}`}>
        <p className="gl-h3 cl-ask">{group.ask}</p>
        <div className="cl-lowfi-main">
          <div className={`cl-stage cl-stage--light cl-stage--${group.shape}`}>
            <img src={src} alt={`Wireframe: ${idea.t}`} loading="lazy" decoding="async" onLoad={(e) => setSize({ width: e.currentTarget.naturalWidth, height: e.currentTarget.naturalHeight })} {...zoom({ src, ...size }, `Wireframe: ${idea.t}`)} />
          </div>
          <div className="cl-lowfi-side">
            <ul>
              {group.ideas.map((x, n) => (
                <li key={x.t}>
                  <button type="button" aria-pressed={n === i} className={n === i ? "is-active" : ""} onClick={() => setI(n)}>
                    <span>{x.t}</span>
                    {n === group.pick ? <span className="cl-pick">Chosen</span> : null}
                  </button>
                </li>
              ))}
            </ul>
            <div className="cl-tradeoff" aria-live="polite">
              <p className="gl-small"><strong>Works well.</strong> {idea.good}</p>
              <p className="gl-small"><strong>Costs.</strong> {idea.cost}</p>
            </div>
          </div>
        </div>
        <p className="gl-body cl-outcome">{group.outcome}</p>
      </div>
    </div>
  );
}
