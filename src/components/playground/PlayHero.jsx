import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { duration, ease, isFinePointerEvent } from "../../motion/tokens.js";
import { Sparkle } from "./Doodles.jsx";
import "./PlayHero.css";

// Landing hero: name + title, then the headline with picture cut-outs between
// the words. Letters swap to script on hover/tap; pictures react when clicked.
// The headline is a real <h1> (aria-label); the letter-by-letter markup is hidden.

const IMG = {
  notes: { src: "/images/landing/landing-notes.webp", w: 237, h: 222 },
  runner: { src: "/images/landing/landing-runner.webp", w: 428, h: 560 },
  cilantro: { src: "/images/landing/landing-cilantro.webp", w: 477, h: 560 },
  flower: { src: "/images/landing/landing-flower.webp", w: 553, h: 560 },
};

// What each picture does when clicked.
const TAP = {
  // music notes hop to a beat
  hop: { y: [0, -26, 0, -10, 0], rotate: [0, -14, 10, -4, 0], scale: [1, 1.18, 0.94, 1.04, 1], transition: { duration: 0.8, ease: "easeOut" } },
  run: { x: [0, 36, -8, 0], y: [0, -16, 0, -6, 0], rotate: [0, -6, 4, 0], transition: { duration: 0.7, ease: "easeOut" } },
  toss: { y: [0, -30, 0, -8, 0], rotate: [0, -28, 22, -8, 0], scale: [1, 1.15, 0.95, 1], transition: { duration: 0.8, ease: "easeOut" } },
  // flower does a full spin with a pop
  bloom: { rotate: [0, 360], scale: [1, 1.3, 0.92, 1.05, 1], transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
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

function Pic({ img, name, tap, delay = 0, tilt = 0 }) {
  const reduce = useReducedMotion();
  const controls = useAnimationControls();
  const [bursts, setBursts] = useState([]);
  const play = () => {
    if (reduce) return;
    controls.start(TAP[tap]);
    const id = Date.now() + Math.random();
    setBursts((b) => [...b, { id, seed: Math.random() * Math.PI }]);
    setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 950);
  };
  return (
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
  );
}

// ---------- page piece ----------

export default function PlayHero({ line1, line2 }) {
  const reduce = useReducedMotion();
  return (
    <section className="ph" aria-label="Introduction" data-no-reveal>
      <div className="ph-inner">
        <motion.div
          className="ph-id"
          initial={reduce ? false : { opacity: 0.01, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.entrance, ease: ease.out }}
        >
          <p className="ph-name">Ashley Suh</p>
          <p className="ph-role">✿ Product Designer</p>
        </motion.div>

        <h1 className="ph-h1" aria-label={`${line1} ${line2}`}>
          <span className="ph-line" aria-hidden="true">
            <Word text="CURIOUS," script={[0]} delay={0.1} />
            <Pic img={IMG.notes} name="notes" tap="hop" delay={0.3} tilt={0} />
          </span>
          <span className="ph-line" aria-hidden="true">
            <Pic img={IMG.runner} name="runner" tap="run" delay={0.35} />
            <Pic img={IMG.cilantro} name="cilantro" tap="toss" delay={0.4} tilt={4} />
            <Word text="CAFFEINATED," script={[7]} delay={0.2} />
          </span>
          <span className="ph-line" aria-hidden="true">
            <Word text="AND" delay={0.3} />
            <Word text="OBSESSED" script={[0]} delay={0.36} />
            <Pic img={IMG.flower} name="flower" tap="bloom" delay={0.5} tilt={0} />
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
