import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { duration, ease, isFinePointerEvent, transition } from "../../motion/tokens.js";
import { Sparkle } from "./Doodles.jsx";
import "./PlayHero.css";

// Landing hero: one "window" holding the headline with picture cut-outs between
// the words. Letters swap to script on hover/tap; pictures react when clicked.
// The headline is a real <h1> (aria-label); the letter-by-letter markup is hidden.

const PALETTES = [
  { id: "blueberry", label: "Blueberry" },
  { id: "tomato", label: "Tomato" },
  { id: "matcha", label: "Matcha" },
  { id: "grape", label: "Grape" },
  { id: "bubblegum", label: "Bubblegum" },
];
const PALETTE_KEY = "home-palette";

const IMG = {
  turntable: { src: "/images/landing/landing-turntable.webp", w: 544, h: 530 },
  dancers: { src: "/images/landing/landing-dancers.webp", w: 365, h: 217 },
  clover: { src: "/images/landing/landing-clover.webp", w: 447, h: 479 },
  lilies: { src: "/images/landing/landing-lilies.webp", w: 315, h: 480 },
};

// What each picture does when clicked.
const TAP = {
  spin: { rotate: [0, 360], transition: { duration: 0.9, ease: ease.out } },
  hop: { y: [0, -18, 0, -8, 0], transition: { duration: 0.6, ease: "easeOut" } },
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

function Pic({ img, name, tap, delay = 0, tilt = 0 }) {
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
    >
      <motion.img src={img.src} width={img.w} height={img.h} alt="" draggable="false" animate={controls} decoding="async" />
      <Burst bursts={bursts} />
    </motion.span>
  );
}

// ---------- page piece ----------

export default function PlayHero({ line1, line2 }) {
  const reduce = useReducedMotion();
  const [palette, setPalette] = useState(() => {
    try {
      const saved = localStorage.getItem(PALETTE_KEY);
      return PALETTES.some((p) => p.id === saved) ? saved : PALETTES[0].id;
    } catch {
      return PALETTES[0].id;
    }
  });
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    try {
      localStorage.setItem(PALETTE_KEY, palette);
    } catch {}
  }, [palette]);

  const idx = PALETTES.findIndex((p) => p.id === palette);
  const next = PALETTES[(idx + 1) % PALETTES.length];

  return (
    <section className={`ph ph--${palette}`} aria-label="Introduction" data-no-reveal>
      <motion.div
        className="ph-window"
        initial={reduce ? false : { opacity: 0.01, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: duration.entrance, ease: ease.out }}
      >
        <div className="ph-chrome">
          <span className="ph-lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="ph-sidebar-ico" aria-hidden="true">
            <svg viewBox="0 0 20 20">
              <rect x="2.5" y="4" width="15" height="12" rx="2" />
              <path d="M8 4v12" />
            </svg>
            <svg viewBox="0 0 10 10" className="ph-caret">
              <path d="M2.5 4 5 6.5 7.5 4" />
            </svg>
          </span>
          <span className="ph-tools">
            <button type="button" className="ph-swatch" onClick={() => setPalette(next.id)} title="Change colors">
              <motion.span
                key={palette}
                className="ph-swatch-dot"
                initial={reduce ? false : { scale: 0.4 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 14 }}
              />
              <span className="ph-sr">Switch colors to {next.label}</span>
            </button>
            <button
              type="button"
              aria-label="Zoom out headline"
              onClick={() => setZoom((v) => Math.max(0.8, +(v - 0.1).toFixed(2)))}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.5" />
                <path d="M6 8.5h5M13 13l4 4" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Zoom in headline"
              onClick={() => setZoom((v) => Math.min(1.2, +(v + 0.1).toFixed(2)))}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.5" />
                <path d="M6 8.5h5M8.5 6v5M13 13l4 4" />
              </svg>
            </button>
          </span>
        </div>

        <div className="ph-canvas">
          <motion.h1 className="ph-h1" aria-label={`${line1} ${line2}`} animate={{ scale: zoom }} transition={transition.hover}>
            <span className="ph-line" aria-hidden="true">
              <Word text="CURIOUS," script={[0]} delay={0.1} />
              <Pic img={IMG.turntable} name="turntable" tap="spin" delay={0.3} tilt={-3} />
            </span>
            <span className="ph-line" aria-hidden="true">
              <Pic img={IMG.dancers} name="dancers" tap="hop" delay={0.35} />
              <Pic img={IMG.clover} name="clover" tap="twirl" delay={0.4} tilt={6} />
              <Word text="CAFFEINATED," script={[7]} delay={0.2} />
            </span>
            <span className="ph-line" aria-hidden="true">
              <Word text="AND" delay={0.3} />
              <Word text="OBSESSED" script={[0]} delay={0.36} />
              <Pic img={IMG.lilies} name="lilies" tap="sway" delay={0.5} tilt={-2} />
            </span>
            <span className="ph-line" aria-hidden="true">
              <Word text="WITH" delay={0.42} />
              <Word text="THE" delay={0.46} />
              <Word text="DETAILS" script={[0]} delay={0.5} />
            </span>
          </motion.h1>
        </div>
      </motion.div>

      <p className="ph-caption" aria-hidden="true">
        hover the letters · click the things
      </p>
    </section>
  );
}
