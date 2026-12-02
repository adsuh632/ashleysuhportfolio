import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Flower, Sparkle, Star } from "./Doodles.jsx";
import "./StickerBoard.css";

// Drag-around sticker board (lives on the About page).
const STICKERS = [
  { k: "s1", kind: "star", color: "#95b1ee", x: 6, y: 8, r: -12, size: 48 },
  { k: "s2", kind: "star", color: "#e7f1ab", x: 70, y: 6, r: 10, size: 44 },
  { k: "s3", kind: "flower", x: 84, y: 34, r: 0, size: 46 },
  { k: "a", kind: "letter", ch: "a", x: 22, y: 30, r: -8, size: 100 },
  { k: "s", kind: "letter", ch: "s", x: 50, y: 34, r: 6, size: 100, script: true },
  { k: "s4", kind: "star", color: "#364c84", x: 6, y: 64, r: 18, size: 50 },
  { k: "s5", kind: "sparkle", color: "#e7f1ab", x: 42, y: 10, r: 0, size: 34 },
  { k: "s6", kind: "star", color: "#f1d2df", x: 34, y: 72, r: -20, size: 42 },
  { k: "s7", kind: "star", color: "#fffdf5", x: 74, y: 70, r: 4, size: 48 },
  { k: "s8", kind: "sparkle", color: "#364c84", x: 90, y: 62, r: 0, size: 28 },
];

function StickerArt({ s }) {
  if (s.kind === "star") return <Star color={s.color} />;
  if (s.kind === "sparkle") return <Sparkle color={s.color} />;
  if (s.kind === "flower") return <Flower color="#f1d2df" center="#e7f1ab" />;
  return <span className={s.script ? "sb-ch sb-ch--script" : "sb-ch"}>{s.ch}</span>;
}

export default function StickerBoard() {
  const board = useRef(null);
  const reduce = useReducedMotion();
  const [z, setZ] = useState({});
  const [round, setRound] = useState(0);
  const top = useRef(10);
  const raise = (k) => setZ((m) => ({ ...m, [k]: ++top.current }));
  return (
    <section className="sb" aria-label="Sticker board" data-no-reveal>
      <div className="sb-card">
        <div className="sb-head">
          <span className="sb-chip">Sticker board</span>
          <button type="button" className="sb-btn" onClick={() => setRound((r) => r + 1)}>
            tidy up
          </button>
        </div>
        <div className="sb-board" ref={board} role="img" aria-label="Stars, a flower and the letters a and s, which you can drag around">
          {STICKERS.map((s, i) => (
            <motion.div
              key={`${s.k}-${round}`}
              className="sb-sticker"
              style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size, zIndex: z[s.k] ?? 1 }}
              drag
              dragConstraints={board}
              dragElastic={0.15}
              dragMomentum={!reduce}
              onPointerDown={() => raise(s.k)}
              initial={reduce ? false : { opacity: 0, scale: 0.3, rotate: s.r - 30 }}
              whileInView={{ opacity: 1, scale: 1, rotate: s.r }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={reduce ? undefined : { scale: 1.12, rotate: s.r + 10 }}
              whileDrag={{ scale: 1.2, rotate: s.r - 6, cursor: "grabbing" }}
              transition={{ type: "spring", stiffness: 300, damping: 16, delay: round ? 0 : 0.1 + i * 0.05 }}
            >
              <StickerArt s={s} />
            </motion.div>
          ))}
        </div>
        <p className="sb-hint">psst, they're draggable</p>
      </div>
    </section>
  );
}
