import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useZoom } from "../Lightbox.jsx";
import { Anim } from "../glinted/parts.jsx";
import { CORVUS, LOWFI, MEDIA, REVIEW, QUESTIONS, VERSIONS } from "../../data/clawsRedesign.js";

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

// Team lead feedback, one point at a time: what it looked like before and after.
export function WhyBack() {
  const zoom = useZoom();
  const [i, setI] = useState(0);
  const x = REVIEW[i];
  return (
    <div className="cl-why">
      <Tabs id="cl-w" label="Team lead feedback" items={REVIEW.map((r) => r.short)} index={i} setIndex={setI} />
      <div role="tabpanel" id="cl-w-panel" aria-labelledby={`cl-w-tab-${i}`} className="cl-why-panel">
        <div className="cl-why-pair">
          {[["before", "Before", x.said], ["after", "After", x.did]].map(([k, label, text]) => {
            const media = { src: `/images/claws/why-${x.key}-${k}.webp`, width: 1000, height: 688 };
            return (
              <figure key={k} className={`is-${k}`}>
                <img src={media.src} width="1000" height="688" alt={`${label}: ${x.said}`} loading="lazy" decoding="async" {...zoom(media, `${label}: ${x.said}`)} />
                <figcaption>
                  <span className="cl-why-label">{k === "before" ? "Before. My team lead said:" : "After"}</span>
                  <span className="gl-small gl-ink">{text}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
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

const Chevron = ({ flip }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
    <path d="m7.5 4 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SLIDE_MS = 5000;

// Every design in order. It moves on by itself while on screen, and stops while someone is reading or using it.
export function Versions() {
  const reduce = useReducedMotion();
  const zoom = useZoom();
  const box = useRef(null);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [seen, setSeen] = useState(false);
  const count = VERSIONS.length;
  const v = VERSIONS[i];
  const running = playing && !held && seen && !reduce;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!running) return undefined;
    const t = setTimeout(() => setI((n) => (n + 1) % count), SLIDE_MS);
    return () => clearTimeout(t);
  }, [running, i, count]);

  const go = (n) => setI((n + count) % count);
  return (
    <div
      ref={box}
      className="cl-carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label="Design iterations"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHeld(true); }}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) setHeld(true); }}
      onBlur={() => setHeld(false)}
    >
      <div className="cl-stage cl-slides">
        <div className="cl-track" style={{ transform: `translateX(${-100 * i}%)` }}>
          {VERSIONS.map((x, n) => (
            <div key={x.key} className="cl-slide" aria-hidden={n !== i}>
              {[].concat(x.media).map((m) => (
                <img key={m.src} src={m.src} width={m.width} height={m.height} alt={`${x.tag}: ${x.title}`} loading="lazy" decoding="async" {...zoom(m, `${x.tag}: ${x.title}`)} tabIndex={n === i ? 0 : -1} />
              ))}
            </div>
          ))}
        </div>
        <button type="button" className="cl-arrow cl-arrow--prev" aria-label="Previous design" onClick={() => go(i - 1)}><Chevron flip /></button>
        <button type="button" className="cl-arrow cl-arrow--next" aria-label="Next design" onClick={() => go(i + 1)}><Chevron /></button>
      </div>
      <div className="cl-dots">
        {VERSIONS.map((x, n) => (
          <button key={x.key} type="button" aria-label={`${n + 1} of ${count}: ${x.tag}`} aria-current={n === i ? "true" : undefined} className={n === i ? "is-active" : ""} onClick={() => setI(n)} />
        ))}
        {reduce ? null : (
          <button type="button" className="cl-play" onClick={() => setPlaying((p) => !p)}>{playing ? "Pause" : "Play"}</button>
        )}
      </div>
      <div className="cl-version-text" aria-live={running ? "off" : "polite"}>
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
        <p className="cl-hold-note">Try it: press and hold the ring. Let go early and the rover stays put, so a bumped glove can’t start a drive.</p>
      </div>
    </div>
  );
}

// Corvus up close: pick a behavior and the recording zooms in on it.
export function CorvusLab() {
  const [i, setI] = useState(0);
  const c = CORVUS[i];
  return (
    <div className="cl-corvus">
      <header className="cl-corvus-head">
        <span className="cl-ring cl-ring--hero" aria-hidden="true"><i /></span>
        <div>
          <h3>Meet Corvus</h3>
          <p>The quiet AI assistant. Early versions let it take over the screen, so I pulled it back: the crew should notice the mission, not the assistant. Pick a behavior to zoom in.</p>
        </div>
      </header>
      <div className="cl-corvus-main">
        <div className="cl-corvus-screen">
          <Anim key={c.key} media={MEDIA[c.key]} alt={c.alt} />
        </div>
        <ul>
          {CORVUS.map((x, n) => (
            <li key={x.key}>
              <button type="button" aria-pressed={n === i} className={n === i ? "is-active" : ""} onClick={() => setI(n)}>
                <span className={`cl-ring cl-ring--${x.ring}`} aria-hidden="true"><i /></span>
                <span>
                  <span className="cl-corvus-title">{x.title}</span>
                  <span className="cl-corvus-body">{x.body}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <HoldRing />
    </div>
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
