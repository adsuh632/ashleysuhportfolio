import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./PhotoStack.css";

// About page portrait: photo prints stacked like papers in a folder, with a flower
// paper clip on top. Every click slides the top print out to the side, then
// slides it back in underneath the others (it drops to the back as it returns).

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
    </div>
  );
}
