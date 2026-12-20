import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { ease, isFinePointerEvent } from "../../motion/tokens.js";
import { Sparkle } from "./Doodles.jsx";
import "./Stickers.css";

// Picture stickers (moved here from the landing hero). Each one shows a little note on
// hover (or briefly after a tap on touch screens) and does its own move when clicked.

export const STICKERS = {
  runner: { src: "/images/landing/landing-runner.webp", w: 428, h: 560, tap: "run", note: "Running is fun" },
  cilantro: { src: "/images/landing/landing-cilantro.webp", w: 477, h: 560, tap: "toss", note: "I love cilantro" },
  globe: { src: "/images/landing/landing-snowglobe.webp", w: 273, h: 560, tap: "shake", note: "I collect snowglobes" },
  notes: { src: "/images/landing/landing-notes.webp", w: 237, h: 222, tap: "hop", note: "Currently listening to: About You, The 1975" },
};

// What each sticker does when clicked.
const TAP = {
  hop: { y: [0, -26, 0, -10, 0], rotate: [0, -14, 10, -4, 0], scale: [1, 1.18, 0.94, 1.04, 1], transition: { duration: 0.8, ease: "easeOut" } },
  run: { x: [0, 36, -8, 0], y: [0, -16, 0, -6, 0], rotate: [0, -6, 4, 0], transition: { duration: 0.7, ease: "easeOut" } },
  toss: { y: [0, -30, 0, -8, 0], rotate: [0, -28, 22, -8, 0], scale: [1, 1.15, 0.95, 1], transition: { duration: 0.8, ease: "easeOut" } },
  shake: { rotate: [0, -16, 14, -10, 8, -4, 0], y: [0, -10, 0, -4, 0], transition: { duration: 0.9, ease: "easeOut" } },
};

// Click burst: a light spray of small sparkles.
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
              className="stk-burst"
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
    const r = el.getBoundingClientRect();
    const w = el.offsetWidth; // full size, not the scaled-down size while it fades in
    const mid = (r.left + r.right) / 2 - shift;
    const left = mid - w / 2;
    const right = mid + w / 2;
    const pad = 8;
    const max = document.documentElement.clientWidth - pad;
    setShift(left < pad ? pad - left : right > max ? max - right : 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
  return shift;
}

// One sticker. `className` positions it; `height` sets its size; `tilt` rotates it.
export function Sticker({ name, className = "", height, tilt = 0, delay = 0 }) {
  const img = STICKERS[name];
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
    if (!isFinePointerEvent(e)) showTip(2200); // touch has no hover, so a tap shows the note for a moment
    if (reduce) return;
    controls.start(TAP[img.tap]);
    const id = Date.now() + Math.random();
    setBursts((b) => [...b, { id, seed: Math.random() * Math.PI }]);
    setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 950);
  };
  return (
    <span
      className={`stk ${className}${tip ? " is-tip" : ""}`}
      style={{ "--stk-h": height }}
      data-no-reveal=""
      onPointerEnter={(e) => isFinePointerEvent(e) && showTip()}
      onPointerLeave={(e) => isFinePointerEvent(e) && setTip(false)}
    >
      <motion.span
        className="stk-pic"
        role="img"
        aria-label={img.note}
        initial={reduce ? false : { opacity: 0.01, scale: 0.6, rotate: tilt - 12 }}
        whileInView={{ opacity: 1, scale: 1, rotate: tilt }}
        viewport={{ once: true }}
        whileHover={reduce ? undefined : { scale: 1.06, rotate: tilt + 4 }}
        whileTap={reduce ? undefined : { scale: 0.88 }}
        transition={{ type: "spring", stiffness: 340, damping: 18, delay }}
        onTap={play}
      >
        <motion.img src={img.src} width={img.w} height={img.h} alt="" draggable="false" animate={controls} decoding="async" />
        <Burst bursts={bursts} />
      </motion.span>
      <span className="stk-tip-anchor" ref={anchor} style={shift ? { marginLeft: shift } : undefined}>
        <AnimatePresence>
          {tip ? (
            <motion.span
              className="stk-tip"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: 0.18, ease: ease.out }}
            >
              {img.note}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </span>
    </span>
  );
}
