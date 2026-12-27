import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useZoom } from "../Lightbox.jsx";
import { Anim } from "../glinted/parts.jsx";
import { CORVUS, DECISIONS, LOWFI, MEDIA, OUTCOMES, REVIEW, QUESTIONS, VERSIONS } from "../../data/clawsRedesign.js";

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

function Tabs({ id, label, items, index, setIndex, className = "" }) {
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
          {it}
        </button>
      ))}
    </div>
  );
}

// Results from the official project, in orbit around the Moon. The words stay still enough to read.
export function Orbit() {
  return (
    <div className="vo" data-no-reveal="">
      <div className="vo-sky" aria-hidden="true">
        <span className="vo-core" />
        {[1, 2, 3].map((n) => <span key={n} className={`vo-ring vo-ring--${n}`}><i /></span>)}
      </div>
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
      <Tabs id="cl-q" label="Crew questions" items={QUESTIONS.map((x) => x.q)} index={i} setIndex={setI} />
      <div role="tabpanel" id="cl-q-panel" aria-labelledby={`cl-q-tab-${i}`} className="cl-notes">
        {notes.map(([k, label, text]) => (
          <div key={k} className={`cl-note cl-note--${k}`}>
            <p className="cl-note-label">{label}</p>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export const Chevron = ({ flip }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
    <path d="m7.5 4 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Shared by every slider on the page. It moves on by itself while on screen, and waits while someone is hovering or using it.
// times: how long each slide stays, in ms.
export function useSlides(times) {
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

export function Dots({ s, names }) {
  return (
    <div className="cl-dots">
      {names.map((name, n) => (
        <button key={name} type="button" aria-label={`${n + 1} of ${s.count}: ${name}`} aria-current={n === s.i ? "true" : undefined} className={n === s.i ? "is-active" : ""} onClick={() => s.setI(n)} />
      ))}
      <PlayButton s={s} />
    </div>
  );
}

export const carousel = (label) => ({ role: "group", "aria-roledescription": "carousel", "aria-label": label });

// Team lead feedback: one feature at a time, titled, before and after.
// Every slide sits in the same grid cell, so the page below never moves when the slide changes.
const WHY_MS = REVIEW.map((r) => 7000 + 1000 * r.sides.reduce((n, x) => n + x.pins.length, 0));
export function WhyBack() {
  const zoom = useZoom();
  const s = useSlides(WHY_MS);
  return (
    <div className="cl-carousel cl-why" {...carousel("What changed after my team lead's feedback")} {...s.bind}>
      <div className="cl-why-stack" aria-live={s.running ? "off" : "polite"}>
        {REVIEW.map((x, n) => (
          <div key={x.key} className={`cl-why-slide${n === s.i ? " is-on" : ""}`} aria-hidden={n !== s.i}>
            <div className="cl-slide-head">
              <h3>{x.short}</h3>
              <p className="gl-small">Team lead: “{x.said}.”</p>
            </div>
            <div className="cl-why-pair">
              {x.sides.map((side, k) => {
                const from = k ? x.sides[0].pins.length : 0;
                return (
                  <figure key={side.label} className={side.after || k ? "is-after" : "is-before"}>
                    <div className="cl-why-shot">
                      <img src={side.media.src} width={side.media.width} height={side.media.height} alt={`${side.label}: ${side.alt}`} loading="lazy" decoding="async" {...zoom(side.media, `${side.label}: ${side.alt}`)} />
                      {side.pins.map((q, m) => <span key={q.t} className="cl-pin" style={{ left: `${q.x}%`, top: `${q.y}%` }} aria-hidden="true">{from + m + 1}</span>)}
                    </div>
                    <figcaption>
                      <p className="cl-why-label">{side.label}</p>
                      <ol>
                        {side.pins.map((q, m) => <li key={q.t}><span className="cl-pin">{from + m + 1}</span>{q.t}</li>)}
                      </ol>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
            <p className="gl-body cl-slide-note">{x.did}</p>
          </div>
        ))}
      </div>
      <div className="cl-why-nav">
        <Arrows s={s} what="feature" />
        <Dots s={s} names={REVIEW.map((r) => r.short)} />
      </div>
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
