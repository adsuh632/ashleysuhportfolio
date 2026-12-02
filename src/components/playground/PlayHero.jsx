import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { duration, ease, isFinePointerEvent } from "../../motion/tokens.js";
import { Sparkle } from "./Doodles.jsx";
import "./PlayHero.css";

// Landing hero: name + title, then the headline with picture cut-outs between
// the words. Letters swap to script on hover/tap; pictures react when clicked.
// The headline is a real <h1> (aria-label); the letter-by-letter markup is hidden.

const IMG = {
  charm: { src: "/images/landing/landing-charm.webp", w: 355, h: 560 },
  runner: { src: "/images/landing/landing-runner.webp", w: 428, h: 560 },
  cilantro: { src: "/images/landing/landing-cilantro.webp", w: 477, h: 560 },
  gemstars: { src: "/images/landing/landing-gemstars.webp", w: 507, h: 533 },
};

// What each picture does when clicked.
const TAP = {
  // keychain: swings from the carabiner and settles like a pendulum
  dangle: { rotate: [0, 24, -18, 12, -7, 3, 0], transition: { duration: 1.6, ease: "easeOut" } },
  spin: { rotate: [0, -10, 8, -4, 0], y: [0, -10, 0], transition: { duration: 0.7, ease: "easeOut" } },
  run: { x: [0, 14, -4, 0], y: [0, -14, 0, -6, 0], transition: { duration: 0.6, ease: "easeOut" } },
  twirl: { rotate: [0, -20, 16, -8, 0], scale: [1, 1.12, 1], transition: { duration: 0.7 } },
  sway: { rotate: [0, 8, -6, 4, 0], transition: { duration: 0.9, ease: "easeInOut" } },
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

function Burst({ bursts }) {
  return (
    <AnimatePresence>
      {bursts.map((b) =>
        [0, 1, 2, 3, 4, 5].map((i) => {
          const a = (Math.PI * 2 * i) / 6 + b.seed;
          return (
            <motion.span
              key={`${b.id}-${i}`}
              className="ph-burst"
              initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
              animate={{ opacity: 0, x: Math.cos(a) * 56, y: Math.sin(a) * 56, scale: 1, rotate: 90 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: ease.out }}
            >
              <Sparkle />
            </motion.span>
          );
        }),
      )}
    </AnimatePresence>
  );
}

function Pic({ img, name, tap, delay = 0, tilt = 0, pull = false }) {
  const reduce = useReducedMotion();
  const controls = useAnimationControls();
  const [bursts, setBursts] = useState([]);
  const play = () => {
    if (reduce) return;
    controls.start(TAP[tap]);
    const id = Date.now() + Math.random();
    setBursts((b) => [...b, { id, seed: Math.random() * Math.PI }]);
    setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 700);
  };
  return (
    <motion.span
      className={`ph-pic ph-pic--${name}`}
      initial={reduce ? false : { opacity: 0.01, scale: 0.6, rotate: tilt - 12 }}
      animate={{ opacity: 1, scale: 1, rotate: tilt }}
      whileHover={reduce ? undefined : { scale: 1.06, rotate: tilt + 4 }}
      whileTap={reduce ? undefined : { scale: 0.94 }}
      transition={{ type: "spring", stiffness: 340, damping: 18, delay }}
      onTap={play}
      // pull: drag it around by the clip; it springs back and swings when let go
      drag={pull && !reduce}
      dragSnapToOrigin
      dragElastic={0.6}
      onDragEnd={play}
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
            <Pic img={IMG.charm} name="charm" tap="dangle" delay={0.3} tilt={0} pull />
          </span>
          <span className="ph-line" aria-hidden="true">
            <Pic img={IMG.runner} name="runner" tap="run" delay={0.35} />
            <Pic img={IMG.cilantro} name="cilantro" tap="twirl" delay={0.4} tilt={4} />
            <Word text="CAFFEINATED," script={[7]} delay={0.2} />
          </span>
          <span className="ph-line" aria-hidden="true">
            <Word text="AND" delay={0.3} />
            <Word text="OBSESSED" script={[0]} delay={0.36} />
            <Pic img={IMG.gemstars} name="gemstars" tap="twirl" delay={0.5} tilt={0} />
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
