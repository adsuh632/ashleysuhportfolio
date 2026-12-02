import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { duration, ease, isFinePointerEvent, transition } from "../../motion/tokens.js";
import { Coffee, Flower, Magnifier, Pencil, Pill, Sparkle, Star } from "./Doodles.jsx";
import "./PlayHero.css";

// Landing hero: a bento grid around a "window" holding the headline. Everything here
// is decorative play on top of real links; the headline is a real <h1> for readers.

const PALETTES = [
  { id: "blueberry", label: "Blueberry" },
  { id: "tomato", label: "Tomato" },
  { id: "matcha", label: "Matcha" },
  { id: "grape", label: "Grape" },
  { id: "bubblegum", label: "Bubblegum" },
];
const PALETTE_KEY = "home-palette";

const thumb = (img) => (img.srcSet ? img.srcSet.split(",")[0].trim().split(" ")[0] : img.src);

// ---------- headline letters ----------

// One letter. Hover (mouse) or tap swaps it to the script face for a moment.
// The original glyph keeps its box so nothing around it moves.
function Letter({ ch, fixed = false }) {
  const [on, setOn] = useState(false);
  const timer = useRef();
  const flip = () => {
    setOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOn(false), 1100);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  if (ch === " ") return " ";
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

// A word. `script` = indexes of letters always drawn in the script face.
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

// ---------- inline objects (stickers / project thumbnails) ----------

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
              animate={{ opacity: 0, x: Math.cos(a) * 46, y: Math.sin(a) * 46, scale: 1, rotate: 90 }}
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

function Thing({ children, label, to, delay = 0, wide = false, tilt = 0 }) {
  const reduce = useReducedMotion();
  const [bursts, setBursts] = useState([]);
  const pop = () => {
    if (reduce) return;
    const id = Date.now() + Math.random();
    setBursts((b) => [...b, { id, seed: Math.random() * Math.PI }]);
    setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 700);
  };
  const inner = (
    <motion.span
      className={wide ? "ph-thing ph-thing--wide" : "ph-thing"}
      initial={reduce ? false : { opacity: 0.01, scale: 0.6, rotate: tilt - 12 }}
      animate={{ opacity: 1, scale: 1, rotate: tilt }}
      whileHover={reduce ? undefined : { rotate: tilt + 8, scale: 1.08 }}
      whileTap={reduce ? undefined : { scale: 0.9 }}
      transition={{ type: "spring", stiffness: 380, damping: 18, delay }}
      onTap={pop}
    >
      {children}
      <Burst bursts={bursts} />
    </motion.span>
  );
  if (to) {
    return (
      <Link to={to} className="ph-thing-link" aria-label={label}>
        {inner}
      </Link>
    );
  }
  return <span aria-hidden="true">{inner}</span>;
}

// ---------- sticker board ----------

const STICKERS = [
  { k: "s1", kind: "star", color: "#8fa4d8", x: 8, y: 8, r: -12, size: 44 },
  { k: "s2", kind: "star", color: "#b4e29b", x: 68, y: 4, r: 10, size: 40 },
  { k: "s3", kind: "flower", x: 74, y: 30, r: 0, size: 42 },
  { k: "a", kind: "letter", ch: "a", x: 16, y: 32, r: -8, size: 96 },
  { k: "s", kind: "letter", ch: "s", x: 50, y: 40, r: 6, size: 92, script: true },
  { k: "s4", kind: "star", color: "#f6a16f", x: 6, y: 66, r: 18, size: 46 },
  { k: "s5", kind: "sparkle", color: "#ffd25e", x: 44, y: 14, r: 0, size: 32 },
  { k: "s6", kind: "star", color: "#c7a6ee", x: 32, y: 74, r: -20, size: 38 },
  { k: "s7", kind: "star", color: "#f4a6c8", x: 76, y: 72, r: 4, size: 44 },
  { k: "s8", kind: "sparkle", color: "#9ad7e0", x: 86, y: 52, r: 0, size: 26 },
];

function StickerArt({ s }) {
  if (s.kind === "star") return <Star color={s.color} />;
  if (s.kind === "sparkle") return <Sparkle color={s.color} />;
  if (s.kind === "flower") return <Flower />;
  return <span className={s.script ? "ph-sticker-ch ph-sticker-ch--script" : "ph-sticker-ch"}>{s.ch}</span>;
}

function StickerBoard() {
  const board = useRef(null);
  const reduce = useReducedMotion();
  const [z, setZ] = useState({});
  const [round, setRound] = useState(0);
  const top = useRef(10);
  const raise = (k) => setZ((m) => ({ ...m, [k]: ++top.current }));
  return (
    <div className="ph-card ph-stickers">
      <div className="ph-card-head">
        <span className="ph-chip">Sticker board</span>
        <button type="button" className="ph-mini-btn" onClick={() => setRound((r) => r + 1)}>
          tidy up
        </button>
      </div>
      <div className="ph-board" ref={board} aria-label="Drag the stickers around" role="img">
        {STICKERS.map((s, i) => (
          <motion.div
            key={`${s.k}-${round}`}
            className="ph-sticker"
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size, zIndex: z[s.k] ?? 1 }}
            drag
            dragConstraints={board}
            dragElastic={0.15}
            dragMomentum={!reduce}
            onPointerDown={() => raise(s.k)}
            initial={reduce ? false : { opacity: 0, scale: 0.3, rotate: s.r - 30 }}
            animate={{ opacity: 1, scale: 1, rotate: s.r, x: 0, y: 0 }}
            whileHover={reduce ? undefined : { scale: 1.12, rotate: s.r + 10 }}
            whileDrag={{ scale: 1.2, rotate: s.r - 6, cursor: "grabbing" }}
            transition={{ type: "spring", stiffness: 300, damping: 16, delay: round ? 0 : 0.5 + i * 0.05 }}
          >
            <StickerArt s={s} />
          </motion.div>
        ))}
      </div>
      <p className="ph-hint">psst, they're draggable</p>
    </div>
  );
}

// ---------- page piece ----------

export default function PlayHero({ intro, line1, line2, projects }) {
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
  const [suits, tinu, film] = projects;

  return (
    <section className={`ph ph--${palette}`} aria-label="Introduction" data-no-reveal>
      <div className="ph-top">
        <button type="button" className="ph-tap" onClick={() => setPalette(next.id)}>
          <span>Tap on the</span>
          <motion.span
            className="ph-tap-dot"
            key={palette}
            initial={reduce ? false : { scale: 0.4 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 14 }}
          />
          <span className="ph-sr">to switch colors to {next.label}</span>
        </button>
      </div>

      <div className="ph-grid">
        {/* ---- left column ---- */}
        <div className="ph-card ph-info">
          <span className="ph-chip">Information</span>
          <span className="ph-pill">✿ Product designer</span>
          <div className="ph-namecard">
            <p className="ph-name">
              <span className="ph-name-dot" aria-hidden="true" /> ASHLEY SUH
            </p>
            <p className="ph-intro">{intro}</p>
          </div>
        </div>

        <div className="ph-card ph-work">
          <span className="ph-chip">What's inside</span>
          <ul className="ph-worklist">
            {projects.map((p) => (
              <li key={p.id}>
                <Link to={p.link} className="ph-workrow" style={{ "--row-accent": p.accent }}>
                  <img src={thumb(p.image)} alt="" width="64" height="36" loading="lazy" decoding="async" />
                  <span className="ph-workrow-text">
                    <span className="ph-workrow-title">{p.title.replace(/^COMING SOON - /, "")}</span>
                    <span className="ph-workrow-meta">
                      {p.company} · {p.year}
                    </span>
                  </span>
                  <span className="ph-workrow-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ---- the window ---- */}
        <div className="ph-card ph-window">
          <div className="ph-chrome">
            <span className="ph-lights" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="ph-chrome-title">ashley.suh — hello.png</span>
            <span className="ph-tools">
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
            <motion.h1
              className="ph-h1"
              aria-label={`${line1} ${line2}`}
              animate={{ scale: zoom }}
              transition={transition.hover}
            >
              <span className="ph-line" aria-hidden="true">
                <Word text="CURIOUS," script={[0]} delay={0.1} />
                <Thing delay={0.35} tilt={-6}>
                  <Pill className="ph-svg-pill" />
                </Thing>
                <Thing to={suits?.link} label={suits?.title} delay={0.4} wide tilt={3}>
                  <img src={thumb(suits.image)} alt="" width="160" height="90" />
                </Thing>
              </span>
              <span className="ph-line" aria-hidden="true">
                <Thing delay={0.45} tilt={-4}>
                  <Coffee className="ph-svg" />
                </Thing>
                <Word text="CAFFEINATED," script={[7]} delay={0.2} />
                <Thing to={film?.link} label={film?.title} delay={0.6} wide tilt={4}>
                  <img src={thumb(film.image)} alt="" width="160" height="90" />
                </Thing>
              </span>
              <span className="ph-line" aria-hidden="true">
                <Word text="AND" delay={0.3} />
                <Word text="OBSESSED" script={[0]} delay={0.36} />
                <Thing to={tinu?.link} label={tinu?.title} delay={0.5} wide tilt={-3}>
                  <img src={thumb(tinu.image)} alt="" width="160" height="90" />
                </Thing>
              </span>
              <span className="ph-line" aria-hidden="true">
                <Word text="WITH" delay={0.42} />
                <Word text="THE" delay={0.46} />
                <Thing delay={0.55} tilt={8}>
                  <Magnifier className="ph-svg" />
                </Thing>
                <Word text="DETAILS" script={[0]} delay={0.5} />
              </span>
            </motion.h1>
            <p className="ph-canvas-hint" aria-hidden="true">
              <Pencil className="ph-hint-icon" /> hover the letters · click the things
            </p>
          </div>
        </div>

        {/* ---- right column ---- */}
        <StickerBoard />

        <nav className="ph-card ph-links" aria-label="Quick links">
          <span className="ph-chip">Links</span>
          <a href="#work" className="ph-link">
            Work <span aria-hidden="true">↓</span>
          </a>
          <Link to="/aboutme/" className="ph-link">
            About <span aria-hidden="true">↗</span>
          </Link>
          <Link to="/resume/" className="ph-link">
            Resume <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </section>
  );
}
