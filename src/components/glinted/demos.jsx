import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { transition } from "../../motion/tokens.js";
import { MEANT, SAID, SIGNALS, LOOP, MEDIA, REPLAY } from "../../data/glinted.js";
import { Anim, Tag, useMinWidth } from "./parts.jsx";

const swap = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: transition.micro,
};

// Adds `is-in` once the element scrolls into view, so CSS can play a one-time drawing animation.
function useSeen(margin = "0px 0px -15% 0px") {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [seen, margin]);
  return [ref, seen];
}

// Slide 02: what I meant vs. what I said. Hover, focus or tap a flagged phrase to see why it's flagged.
export function MeantSaid() {
  const [active, setActive] = useState(null);
  const [ref, seen] = useSeen();
  const info = active ? SIGNALS[active] : null;
  return (
    <div ref={ref} className={`gl-ms${seen ? " is-in" : ""}`}>
      <div className="gl-ms-card gl-ms-card--meant">
        <p className="gl-ms-label">What I meant</p>
        <p className="gl-ms-meant">{MEANT}</p>
      </div>
      <div className="gl-ms-card">
        <p className="gl-ms-label">What I said</p>
        <p className="gl-ms-said">
          {SAID.map((p, i) =>
            p.flag ? (
              <button
                key={i}
                type="button"
                className={`gl-mark${active === p.flag ? " is-active" : ""}`}
                style={{ "--hue": SIGNALS[p.flag].hue, "--delay": `${i * 180}ms` }}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(p.flag)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
                onFocus={() => setActive(p.flag)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(p.flag)}
                aria-describedby="gl-ms-why"
              >
                <Tag info={SIGNALS[p.flag]} small />
                <span className="gl-mark-text">{p.text}</span>
              </button>
            ) : (
              <span key={i}>{p.text}</span>
            ),
          )}
        </p>
        <div className="gl-ms-why" id="gl-ms-why" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={active || "hint"} {...swap} className={info ? "" : "is-hint"}>
              {info ? (
                <>
                  <strong style={{ color: info.hue }}>{info.label}.</strong> {info.meaning}
                </>
              ) : (
                "Point at a highlighted phrase to see why Glinted flags it."
              )}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// Slide 04: white cards on a soft gray panel, the winning test in green. Ruled-out ideas cross out as it scrolls in.
export function TestCards({ tests }) {
  const [ref, seen] = useSeen();
  return (
    <ol ref={ref} className={`gl-tests${seen ? " is-in" : ""}`}>
      {tests.map((t, i) => (
        <li key={t.title} className={`gl-test${t.loop ? " gl-test--win" : ""}`}>
          <h3 className="gl-test-head">
            <span className="gl-test-num">0{i + 1}</span>
            <span>{t.title}</span>
          </h3>
          <p className="gl-small gl-test-body">{t.body}</p>
          {t.ruledOut ? (
            <div className="gl-test-foot">
              <p className="gl-test-kicker">Ruled out</p>
              <ul className="gl-chips">
                {t.ruledOut.map((c, j) => (
                  <li key={c} className="gl-chip gl-chip--out" style={{ "--delay": `${300 + i * 200 + j * 140}ms` }}>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="gl-test-foot">
              <p className="gl-test-kicker">The loop</p>
              <ul className="gl-chips gl-chips--loop">
                {t.loop.map((s, j) => (
                  <li key={s} className="gl-chip gl-chip--loop" style={{ "--delay": `${500 + j * 160}ms` }}>{s}</li>
                ))}
              </ul>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

// Slide 06, as a diagram: four things "articulate" could mean on the left,
// the priorities you actually pick in onboarding on the right.
const MEANINGS = ["Pace?", "Context?", "Feeling words?", "Structure?"];
const PRIORITIES = [
  { label: "Get to the point", on: true },
  { label: "Give the setup first" },
  { label: "Name the feeling", on: true },
  { label: "Fewer crutch words", on: true },
  { label: "Wider vocabulary" },
  { label: "Pace" },
];

export function PriorityDiagram() {
  const [ref, seen] = useSeen();
  return (
    <div ref={ref} className={`gl-pd${seen ? " is-in" : ""}`}>
      <div className="gl-pd-side">
        <p className="gl-kicker">What does articulate mean?</p>
        <ul className="gl-qchips">
          {MEANINGS.map((c, i) => (
            <li key={c} style={{ "--delay": `${i * 120}ms` }}>{c}</li>
          ))}
        </ul>
        <p className="gl-small">Everyone values something different.</p>
      </div>
      <div className="gl-pd-arrow" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="gl-pd-side">
        <p className="gl-kicker">So you choose</p>
        <ul className="gl-picker">
          {PRIORITIES.map((p, i) => (
            <li key={p.label} className={p.on ? "is-on" : ""} style={{ "--delay": `${600 + i * 110}ms` }}>
              <span className="gl-check" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.2 5 8.5l4.5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              {p.label}
            </li>
          ))}
        </ul>
        <p className="gl-small">Three quick questions suggest these. Only the ones you pick get flagged and scored.</p>
      </div>
    </div>
  );
}

// The product loop: each feature sits next to its own recording, alternating sides on wide screens.
export function FeatureRows() {
  return (
    <ol className="gl-features">
      {LOOP.map((s, i) => (
        <li key={s.key} className={`gl-feature${i % 2 ? " gl-feature--flip" : ""}`}>
          <div className="gl-feature-text">
            <h3 className="gl-feature-head">
              <span className="gl-step-num">{s.step}</span>
              <span className="gl-h3">{s.title}</span>
            </h3>
            <p className="gl-body">{s.body}</p>
          </div>
          <div className="gl-panel gl-panel--glow gl-panel--tight">
            <Anim media={MEDIA[s.media]} alt="" className="gl-shot" />
          </div>
        </li>
      ))}
    </ol>
  );
}

// The seven days. The line fills as you scroll through it, and each day lights up when the line reaches it.
export function Week({ days }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const wide = useMinWidth(900);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [reached, setReached] = useState(reduce ? days.length : 0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduce) return;
    setReached(Math.min(days.length, Math.floor(v * (days.length - 1) + 1.0001)));
  });
  return (
    <ol ref={ref} className="gl-week">
      <span className="gl-week-track" aria-hidden="true">
        <motion.span className="gl-week-fill" style={reduce ? undefined : wide ? { scaleX: fill } : { scaleY: fill }} />
      </span>
      {days.map((d, i) => (
        <li key={d.title} className={`gl-week-item${i < reached ? " is-on" : ""}`}>
          <span className="gl-week-dot" aria-hidden="true" />
          <p className="gl-kicker">{d.days}</p>
          <h3 className="gl-week-title">{d.title}</h3>
          <p className="gl-small">{d.body}</p>
          <p className="gl-week-tool">{d.tool}</p>
        </li>
      ))}
    </ol>
  );
}

// A working replay of one sample conversation: pick a flagged moment, read why,
// and switch between the three ways to say it.
export function Replay() {
  const [flagId, setFlagId] = useState("f4");
  const [approach, setApproach] = useState(0);
  const [picked, setPicked] = useState({});
  const flag = REPLAY.flags[flagId];
  const info = SIGNALS[flag.signal];

  const choose = (id) => {
    setFlagId(id);
    setApproach(0);
  };

  return (
    <div className="gl-replay">
      <div className="gl-replay-transcript">
        <div className="gl-replay-top">
          <p className="gl-replay-title">{REPLAY.title}</p>
          <span className="gl-replay-count">{Object.keys(REPLAY.flags).length} moments to look at</span>
        </div>
        {REPLAY.sections.map((sec) => (
          <div key={sec.label} className="gl-replay-sec">
            <p className="gl-kicker">{sec.label}</p>
            <p className="gl-replay-text">
              {sec.parts.map((p, i) =>
                p.flag ? (
                  <button
                    key={i}
                    type="button"
                    className={`gl-mark gl-mark--inline${flagId === p.flag ? " is-active" : ""}`}
                    style={{ "--hue": SIGNALS[REPLAY.flags[p.flag].signal].hue }}
                    onClick={() => choose(p.flag)}
                    aria-pressed={flagId === p.flag}
                  >
                    <Tag info={SIGNALS[REPLAY.flags[p.flag].signal]} small />
                    <span className="gl-mark-text">{p.text}</span>
                  </button>
                ) : (
                  <span key={i}>{p.text}</span>
                ),
              )}
            </p>
          </div>
        ))}
      </div>

      <div className="gl-replay-panel" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={flagId} {...swap}>
            <Tag info={info} />
            <p className="gl-replay-q">“{REPLAY.sections.flatMap((s) => s.parts).find((p) => p.flag === flagId).text}”</p>
            <p className="gl-kicker">Why it was flagged</p>
            <p className="gl-small gl-ink">{flag.why}</p>
            <p className="gl-kicker">What your listener needed</p>
            <p className="gl-small gl-ink">{flag.missing}</p>
          </motion.div>
        </AnimatePresence>

        <p className="gl-kicker">Ways to say it, in your words</p>
        <div className="gl-seg" role="tablist" aria-label="Rewrite approach">
          {REPLAY.approaches.map((a, i) => (
            <button
              key={a}
              type="button"
              role="tab"
              aria-selected={approach === i}
              className={approach === i ? "is-active" : ""}
              onClick={() => setApproach(i)}
            >
              {approach === i ? <motion.span layoutId="gl-seg-pill" className="gl-seg-pill" transition={transition.hover} /> : null}
              <span className="gl-seg-label">{a}</span>
            </button>
          ))}
        </div>
        <div className="gl-version">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={`${flagId}-${approach}`} {...swap} className="gl-version-text">
              {flag.versions[approach]}
            </motion.p>
          </AnimatePresence>
          <button
            type="button"
            className={`gl-like${picked[flagId] === approach ? " is-on" : ""}`}
            onClick={() => setPicked((p) => ({ ...p, [flagId]: p[flagId] === approach ? undefined : approach }))}
            aria-pressed={picked[flagId] === approach}
          >
            {picked[flagId] === approach ? "✓ Sounds like me" : "Sounds like me"}
          </button>
        </div>
      </div>
    </div>
  );
}
