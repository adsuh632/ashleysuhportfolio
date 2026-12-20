import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { BODY, EAR_GROUPS, BUNNY_W, BUNNY_H } from "./bunnyDots.js";
import "./Bunny.css";

// Ashley's dotted bunnies (the whole illustration), hopping on the right of the landing hero.
// They hop across their strip in small, low hops, rest now and then, turn around at each edge,
// and each bunny twitches its own ears. It pauses when it's off
// screen or the tab is hidden, and sits still (no movement at all) with Reduce Motion on.
// Drawn as SVG dots from the original illustration, so it keeps its dotted look at any size.

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (n) => Math.floor(Math.random() * n);

function Dots({ dots, r }) {
  return dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} />);
}

// ground: draw a dotted line under the bunnies. followCursor: turn to face the pointer.
export default function Bunny({ ground = false, followCursor = true, className = "" }) {
  const reduce = useReducedMotion();
  const lane = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const face = useMotionValue(1); // 1 = facing left (as drawn), -1 = facing right
  const squash = useMotionValue(1);
  const ear0 = useMotionValue(0);
  const ear1 = useMotionValue(0);
  const ear2 = useMotionValue(0);

  useEffect(() => {
    const el = lane.current;
    if (!el) return undefined;
    let alive = true;
    let visible = true;
    let wake = null;
    let busy = false; // true while hopping or turning
    const running = [];

    const size = () => {
      const bunny = el.firstElementChild;
      return { lane: el.clientWidth, w: bunny ? bunny.offsetWidth : 120 };
    };
    // start at the right edge, facing left, then hop across
    const { lane: L0, w: W0 } = size();
    x.set(Math.max(0, L0 - W0));
    if (reduce) return undefined;

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && wake) wake();
    });
    io.observe(el);
    const onVis = () => { if (!document.hidden && wake) wake(); };
    document.addEventListener("visibilitychange", onVis);

    const sleep = (ms) => new Promise((res) => setTimeout(res, ms));
    const ready = () =>
      visible && !document.hidden ? Promise.resolve() : new Promise((res) => { wake = () => { wake = null; res(); }; });
    const run = (mv, to, opts) => {
      const c = animate(mv, to, opts);
      running.push(c);
      return c;
    };

    const ears = [ear0, ear1, ear2];
    // a small twitch from one bunny, sometimes a second
    const twitch = () => {
      const a = pick(3);
      run(ears[a], [0, -6, 3, 0], { duration: 0.5, ease: "easeInOut" });
      if (Math.random() < 0.25) run(ears[(a + 1 + pick(2)) % 3], [0, -5, 2, 0], { duration: 0.45, delay: 0.2 });
    };
    // turning squeezes through the middle instead of snapping
    const turn = async () => {
      busy = true;
      await run(face, face.get() > 0 ? -1 : 1, { duration: 0.28, ease: "easeInOut" });
      busy = false;
    };
    // Which way the cursor is (mouse and trackpad only): true = left, false = right,
    // null = close by or no cursor. The hop loop turns toward it at its next chance.
    let want = null;
    let pointerX = null;
    const cursorSide = () => {
      if (pointerX === null) return null;
      const r = el.firstElementChild.getBoundingClientRect();
      const mid = r.left + r.width / 2;
      return Math.abs(pointerX - mid) < r.width * 0.6 ? null : pointerX < mid;
    };
    const onPointer = (e) => {
      if (!followCursor || e.pointerType !== "mouse") return;
      pointerX = e.clientX;
      want = cursorSide();
      if (!busy && visible && want !== null && want !== face.get() > 0) turn();
    };
    const onLeave = () => { pointerX = null; want = null; };
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointermove", onPointer, { passive: true });
    // one small, low hop
    const hop = async (step) => {
      busy = true;
      const dir = -face.get(); // facing left moves left
      const to = x.get() + dir * step;
      await Promise.all([
        run(x, to, { duration: 0.36, ease: [0.35, 0, 0.45, 1] }),
        run(y, [0, -rand(5, 8), 0], { duration: 0.36, times: [0, 0.45, 1], ease: ["easeOut", "easeIn"] }),
        run(squash, [0.98, 1.025, 0.985, 1], { duration: 0.4, times: [0, 0.35, 0.85, 1] }),
        ...ears.map((e, i) => run(e, [0, 4, -2, 0], { duration: 0.4, ease: "easeOut", delay: i * 0.03 })),
      ]);
      busy = false;
    };

    // Hop steadily across the strip, rest now and then, turn around at each edge.
    (async () => {
      await sleep(1400); // let the headline arrive first
      let untilRest = 5 + pick(5);
      while (alive) {
        await ready();
        if (!alive) break;
        const { lane: L, w } = size();
        const max = Math.max(0, L - w);
        // keep them inside the strip (it can change size after load, or on resize)
        if (x.get() > max) x.set(max);
        if (x.get() < 0) x.set(0);
        const step = Math.min(30, Math.max(18, L * 0.05));
        // face the cursor first, if it's off to one side
        want = cursorSide();
        if (want !== null && want !== face.get() > 0) {
          await turn();
          await sleep(rand(150, 300));
          continue;
        }
        const dir = -face.get();
        const next = x.get() + dir * step;
        if (next < 0 || next > max) {
          if (want !== null) {
            // at the edge but the cursor is beyond it: wait here, looking that way
            await sleep(rand(500, 900));
            continue;
          }
          // reached the edge: rest, look around, head back
          await sleep(rand(700, 1300));
          twitch();
          await sleep(rand(400, 800));
          await turn();
          await sleep(rand(300, 600));
          continue;
        }
        await hop(step);
        untilRest -= 1;
        if (untilRest <= 0) {
          untilRest = 6 + pick(6);
          await sleep(rand(900, 1800));
          if (Math.random() < 0.5) twitch();
          if (Math.random() < 0.18) {
            // a quick glance back
            await turn();
            await sleep(rand(500, 900));
            await turn();
          }
          await sleep(rand(200, 500));
        } else {
          await sleep(rand(90, 200));
        }
      }
    })();

    return () => {
      alive = false;
      if (wake) wake();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      running.forEach((c) => c.stop());
    };
  }, [reduce, followCursor, x, y, face, squash, ear0, ear1, ear2]);

  // a tap gets a little happy jump
  const boing = () => {
    if (reduce) return;
    animate(y, [0, -14, 0], { duration: 0.42, times: [0, 0.45, 1], ease: ["easeOut", "easeIn"] });
    [ear0, ear1, ear2].forEach((e, i) => animate(e, [0, 8, -4, 0], { duration: 0.5, delay: i * 0.05 }));
  };

  return (
    <div className={`bunny-lane ${className}`} ref={lane} aria-hidden="true">
      <motion.div className="bunny" style={{ x, y }} onPointerDown={boing}>
        <motion.div className="bunny-body" style={{ scaleX: face, scaleY: squash }}>
          <svg viewBox={`0 0 ${BUNNY_W} ${BUNNY_H}`} width="100%" height="100%" fill="currentColor">
            <Dots dots={BODY} r={3.6} />
            {EAR_GROUPS.map((g, i) => (
              <motion.g key={i} style={{ rotate: [ear0, ear1, ear2][i], originX: `${g.pivot[0]}px`, originY: `${g.pivot[1]}px` }}>
                <Dots dots={g.dots} r={3.6} />
              </motion.g>
            ))}
          </svg>
        </motion.div>
      </motion.div>
      {ground ? <span className="bunny-ground" /> : null}
    </div>
  );
}
