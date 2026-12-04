import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { duration, ease, isFinePointerEvent } from "../../motion/tokens.js";
import { Sparkle } from "./Doodles.jsx";
import "./PlayHero.css";

// Landing hero: the headline with picture cut-outs between the words.
// Letters swap to script on hover/tap. Pictures show a little note on hover (or
// briefly after a tap on touch screens) and react when clicked.
// The headline is a real <h1> (aria-label); the letter-by-letter markup is hidden.

const IMG = {
  notes: { src: "/images/landing/landing-notes.webp", w: 237, h: 222 },
  runner: { src: "/images/landing/landing-runner.webp", w: 428, h: 560 },
  cilantro: { src: "/images/landing/landing-cilantro.webp", w: 477, h: 560 },
  globe: { src: "/images/landing/landing-snowglobe.webp", w: 273, h: 560 },
};

// What each picture does when clicked.
const TAP = {
  // music notes hop to a beat
  hop: { y: [0, -26, 0, -10, 0], rotate: [0, -14, 10, -4, 0], scale: [1, 1.18, 0.94, 1.04, 1], transition: { duration: 0.8, ease: "easeOut" } },
  run: { x: [0, 36, -8, 0], y: [0, -16, 0, -6, 0], rotate: [0, -6, 4, 0], transition: { duration: 0.7, ease: "easeOut" } },
  toss: { y: [0, -30, 0, -8, 0], rotate: [0, -28, 22, -8, 0], scale: [1, 1.15, 0.95, 1], transition: { duration: 0.8, ease: "easeOut" } },
  // snow globe gets a shake, like you're stirring up the snow
  shake: { rotate: [0, -16, 14, -10, 8, -4, 0], y: [0, -10, 0, -4, 0], transition: { duration: 0.9, ease: "easeOut" } },
};

// ---------- headline letters ----------

function Letter({ ch, fixed = false }) {
  const [on, setOn] = useState(false);
  const timer = useRef();
  const flip = () => {
    setOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOn(false), 1100);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  if (fixed) return <span className="ph-l ph-l--script">{ch}</span>;
  return (
    <span
      className={on ? "ph-l is-on" : "ph-l"}
      onPointerEnter={(e) => isFinePointerEvent(e) && flip()}
      onPointerDown={flip}
    >
      <span className="ph-l-base">{ch}</span>
      <span className="ph-l-alt">{ch}</span>
    </span>
  );
}

function Word({ text, script = [], delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className="ph-word"
      initial={reduce ? false : { opacity: 0.01, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: duration.entrance, ease: ease.out, delay }}
    >
      {[...text].map((ch, i) => (
        <Letter key={i} ch={ch} fixed={script.includes(i)} />
      ))}
    </motion.span>
  );
}

// ---------- pictures ----------

// Click burst: a light spray of small sparkles in one soft colour (--ph-spark).
function Burst({ bursts }) {
  const N = 7;
  return (
    <AnimatePresence>
      {bursts.map((b) =>
        Array.from({ length: N }, (_, i) => {
          const a = (Math.PI * 2 * i) / N + b.seed;
          const dist = 44 + ((i * 29) % 30);
          const size = 12 + ((i * 5) % 9);
          return (
            <motion.span
              key={`${b.id}-${i}`}
              className="ph-burst"
              style={{ width: size, height: size, margin: -size / 2 }}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
              animate={{ opacity: [0, 1, 0], x: Math.cos(a) * dist, y: Math.sin(a) * dist, scale: [0.3, 1, 0.6], rotate: 90 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: ease.out, opacity: { duration: 0.75, times: [0, 0.25, 1], ease: "linear" } }}
            >
              <Sparkle />
            </motion.span>
          );
        }),
      )}
    </AnimatePresence>
  );
}

// Keeps a note inside the screen: measures it once shown and nudges it sideways.
function useKeepOnScreen(ref, active) {
  const [shift, setShift] = useState(0);
  useLayoutEffect(() => {
    if (!active || !ref.current) return setShift(0);
    const el = ref.current.firstElementChild;
    if (!el) return setShift(0);
    // full size, not the scaled-down size it has while fading in
    const r = el.getBoundingClientRect();
    const w = el.offsetWidth;
    const mid = (r.left + r.right) / 2 - shift; // position before any nudge
    const left = mid - w / 2;
    const right = mid + w / 2;
    const pad = 8;
    const max = document.documentElement.clientWidth - pad;
    setShift(left < pad ? pad - left : right > max ? max - right : 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
  return shift;
}

function Pic({ img, name, tap, note, delay = 0, tilt = 0 }) {
  const reduce = useReducedMotion();
  const controls = useAnimationControls();
  const [bursts, setBursts] = useState([]);
  const [tip, setTip] = useState(false);
  const tipTimer = useRef();
  const anchor = useRef();
  const shift = useKeepOnScreen(anchor, tip);
  useEffect(() => () => clearTimeout(tipTimer.current), []);
  const showTip = (ms) => {
    setTip(true);
    clearTimeout(tipTimer.current);
    if (ms) tipTimer.current = setTimeout(() => setTip(false), ms);
  };
  const play = (e) => {
    // touch has no hover, so a tap shows the note for a moment
    if (!isFinePointerEvent(e)) showTip(2200);
    if (reduce) return;
    controls.start(TAP[tap]);
    const id = Date.now() + Math.random();
    setBursts((b) => [...b, { id, seed: Math.random() * Math.PI }]);
    setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 950);
  };
  return (
    <span
      className={tip ? "ph-pic-wrap is-tip" : "ph-pic-wrap"}
      onPointerEnter={(e) => isFinePointerEvent(e) && showTip()}
      onPointerLeave={(e) => isFinePointerEvent(e) && setTip(false)}
    >
    <motion.span
      className={`ph-pic ph-pic--${name}`}
      initial={reduce ? false : { opacity: 0.01, scale: 0.6, rotate: tilt - 12 }}
      animate={{ opacity: 1, scale: 1, rotate: tilt }}
      whileHover={reduce ? undefined : { scale: 1.06, rotate: tilt + 4 }}
      whileTap={reduce ? undefined : { scale: 0.88 }}
      transition={{ type: "spring", stiffness: 340, damping: 18, delay }}
      onTap={play}
    >
      <motion.img src={img.src} width={img.w} height={img.h} alt="" draggable="false" animate={controls} decoding="async" />
      <Burst bursts={bursts} />
    </motion.span>
      <span className="ph-tip-anchor" ref={anchor} style={shift ? { marginLeft: shift } : undefined}>
        <AnimatePresence>
          {tip ? (
            <motion.span
              className="ph-tip"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: 0.18, ease: ease.out }}
            >
              {note}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </span>
    </span>
  );
}

// ---------- page piece ----------

export default function PlayHero({ line1, line2 }) {
  return (
    <section className="ph" aria-label="Introduction" data-no-reveal>
      <div className="ph-inner">
        <h1 className="ph-h1" aria-label={`${line1} ${line2}`}>
          <span className="ph-line" aria-hidden="true">
            <Word text="CURIOUS," script={[0]} delay={0.1} />
            <Pic img={IMG.runner} name="runner" tap="run" note="Running is fun" delay={0.3} />
          </span>
          <span className="ph-line" aria-hidden="true">
            <Pic img={IMG.cilantro} name="cilantro" tap="toss" note="I love cilantro" delay={0.35} tilt={4} />
            <Pic img={IMG.globe} name="globe" tap="shake" note="I collect snowglobes" delay={0.4} />
            <Word text="CAFFEINATED," script={[7]} delay={0.2} />
          </span>
          <span className="ph-line" aria-hidden="true">
            <Word text="AND" delay={0.3} />
            <Word text="OBSESSED" script={[0]} delay={0.36} />
            <Pic img={IMG.notes} name="notes" tap="hop" note="Currently listening to: About You, The 1975" delay={0.5} />
          </span>
          <span className="ph-line" aria-hidden="true">
            <Word text="WITH" delay={0.42} />
            <Word text="THE" delay={0.46} />
            <Word text="DETAILS" script={[0]} delay={0.5} />
          </span>
        </h1>

      </div>
    </section>
  );
}
