import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Sticker } from "./Stickers.jsx";
import "./PhotoStack.css";

// About page portrait: photo prints stacked like papers in a folder, with a flower
// paper clip on top. Every click slides the top print out to the side, then
// slides it back in underneath the others (it drops to the back as it returns).
// Picture stickers (moved from the landing page) sit on the corners of the prints.

const POSES = [
  { x: "0%", y: "0%", rotate: 0 },
  { x: "5%", y: "2.5%", rotate: 4 },
  { x: "-4%", y: "4%", rotate: -3.5 },
];
const pose = (depth) => POSES[Math.min(depth, POSES.length - 1)];

export default function PhotoStack({ photos }) {
  const reduce = useReducedMotion();
  const [order, setOrder] = useState(() => photos.map((_, i) => i));
  const [leaving, setLeaving] = useState(null);
  const n = photos.length;
  const cycle = () => setOrder((o) => [...o.slice(1), o[0]]);

  const next = () => {
    if (n < 2 || leaving !== null) return;
    if (reduce) cycle();
    else setLeaving(order[0]);
  };
  const settle = (i) => {
    if (i !== leaving) return;
    cycle();
    setLeaving(null);
  };

  return (
    <div className="ps-wrap">
    <div className="ps">
      <button
        type="button"
        className="ps-stack"
        onClick={next}
        disabled={n < 2}
        aria-label={`Photo ${order[0] + 1} of ${n}. Show next photo`}
      >
        {photos.map((src, i) => {
          const depth = order.indexOf(i);
          const out = i === leaving;
          return (
            <motion.span
              key={i}
              className="ps-card"
              style={{ zIndex: out ? n + 1 : n - depth }}
              initial={false}
              animate={out ? { x: "52%", y: "-5%", rotate: 8 } : pose(depth)}
              transition={
                out
                  ? { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
              }
              onAnimationComplete={() => settle(i)}
            >
              <img src={src} alt="" draggable="false" decoding="async" />
            </motion.span>
          );
        })}
      </button>
      <img className="ps-clip" src="/images/about/about-paperclip.webp" width="147" height="400" alt="" aria-hidden="true" />
      <Sticker name="notes" className="ps-stk ps-stk--notes" height="clamp(40px, 4.2vw, 60px)" tilt={10} delay={0.2} />
      <Sticker name="globe" className="ps-stk ps-stk--globe" height="clamp(70px, 7.6vw, 108px)" tilt={6} delay={0.3} />
      <Sticker name="runner" className="ps-stk ps-stk--runner" height="clamp(68px, 7.2vw, 102px)" tilt={-6} delay={0.4} />
      <Sticker name="cilantro" className="ps-stk ps-stk--cilantro" height="clamp(58px, 6.2vw, 88px)" tilt={8} delay={0.5} />
    </div>
      <p className="ps-hint">
        {/* a little hand-drawn arrow pointing up at the photos */}
        <svg className="ps-hint-arrow" width="26" height="30" viewBox="0 0 26 30" fill="none" aria-hidden="true">
          <path d="M6 28c-3-8 0-17 12-22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M12 4.5l6.5 1.2-2.6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Click the photos to flip through them
      </p>
      {/* the first photo is also the halftone behind the landing page, so this shows only while it's on top */}
      <p className="ps-secret" data-show={(order[0] === 0 && leaving === null) || undefined}>
        Did you notice? This one is the background of my <Link to="/">home page</Link>.
      </p>
    </div>
  );
}
