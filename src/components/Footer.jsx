import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import "./Footer.css";

// Bunny trail footer: the links are icons along the bunnies' dotted line, and the pixel bunny from
// the favicon hops to the one you point at. On touch screens it visits each one by itself.

const PORTRAIT = "/images/4kGtKswWVxeUn5jZqbY1ioQrUSA-512.avif";

// Same icons and left-to-right order as the header. say: what the bunny says when it gets there.
const LINKS = [
  { label: "More about me", to: "/aboutme/", say: "That’s my human", icon: <img src={PORTRAIT} alt="" />, key: "about" },
  {
    key: "linkedin", label: "Connect on LinkedIn", href: "https://linkedin.com/in/ashleydsuh", say: "Let’s connect!",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.83v1.5h.05c.53-1 1.84-1.85 3.78-1.85 4.04 0 4.79 2.5 4.79 5.75v5.6h-4v-4.97c0-1.18-.02-2.7-1.65-2.7-1.65 0-1.9 1.29-1.9 2.62v5.05h-4v-11Z" />
      </svg>
    ),
  },
  {
    key: "github", label: "See my GitHub", href: "https://github.com/adsuh632", say: "Peek at the code",
    icon: (
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
      </svg>
    ),
  },
  {
    key: "mail", label: "Get in touch", href: "mailto:ashdsuh@gmail.com", say: "Say hi!",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="m3.8 7 8.2 6 8.2-6" />
      </svg>
    ),
  },
];

function Stop({ link, ...rest }) {
  const props = { className: `ft-stop ft-stop--${link.key}`, "aria-label": link.label, children: link.icon, ...rest };
  return link.to ? <Link to={link.to} {...props} /> : <a href={link.href} target="_blank" rel="noopener" {...props} />;
}

// The day this version was built (see vite.config.js), and how fresh that is in bunny terms.
/* global __UPDATED__ */
const [Y, M, D] = __UPDATED__.split("-").map(Number);
const updated = new Date(Y, M - 1, D);
function mood() {
  const days = Math.floor((Date.now() - updated) / 864e5);
  if (days < 2) return "still warm";
  if (days < 15) return "freshly fluffed";
  if (days < 60) return "nicely settled";
  return "taking a nap";
}

function Base() {
  return (
    <div className="ft-base">
      <p>Copyright © {Y} Ashley Suh</p>
      <p className="ft-updated">
        <span className="ft-pulse" aria-hidden="true" />
        Last updated <time dateTime={__UPDATED__}>{updated.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</time>
        <span className="ft-mood">{mood()}</span>
      </p>
    </div>
  );
}

function Trail() {
  const reduce = useReducedMotion();
  const lane = useRef(null);
  const at = useRef(0);
  const moves = useRef([]);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const lift = useMotionValue(0);
  const face = useMotionValue(-1); // 1 = left, as drawn
  const [on, setOn] = useState(0);

  // the top middle of a stop, where the bunny sits
  const place = useCallback((i) => {
    const l = lane.current.getBoundingClientRect();
    const s = lane.current.querySelectorAll(".ft-stop")[i].getBoundingClientRect();
    return { x: s.left + s.width / 2 - l.left, y: s.top + s.height / 2 - l.top - 28 }; // from the middle, so a tilted stop measures the same
  }, []);

  const go = useCallback((i) => {
    setOn(i);
    if (i === at.current) return;
    at.current = i;
    const to = place(i);
    const dx = to.x - x.get();
    const hops = Math.max(1, Math.min(6, Math.round(Math.abs(dx) / 90)));
    moves.current.forEach((m) => m.stop());
    if (reduce) { x.set(to.x); y.set(to.y); return; }
    face.set(dx > 0 ? -1 : 1);
    const time = { duration: 0.17 * hops + 0.08, ease: "linear" };
    const arc = [lift.get()];
    for (let h = 0; h < hops; h += 1) arc.push(-20, 0);
    moves.current = [
      animate(x, to.x, time),
      animate(y, to.y, time),
      animate(lift, arc, { duration: time.duration, ease: arc.slice(1).map((_, k) => (k % 2 ? "easeIn" : "easeOut")) }),
    ];
  }, [place, reduce, x, y, lift, face]);

  // keep the bunny on its stop when the layout changes
  useEffect(() => {
    const sit = () => {
      moves.current.forEach((m) => m.stop());
      const p = place(at.current);
      x.set(p.x); y.set(p.y); lift.set(0);
    };
    sit();
    const ro = new ResizeObserver(sit);
    ro.observe(lane.current);
    return () => { ro.disconnect(); moves.current.forEach((m) => m.stop()); };
  }, [place, x, y, lift]);

  // no pointer to follow on touch screens, so it wanders along the stops
  useEffect(() => {
    if (reduce || !window.matchMedia("(hover: none)").matches) return undefined;
    let seen = false;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(lane.current);
    const t = setInterval(() => { if (seen && !document.hidden) go((at.current + 1) % LINKS.length); }, 2600);
    return () => { clearInterval(t); io.disconnect(); };
  }, [go, reduce]);

  return (
    <div className="ft-lane" ref={lane}>
      <svg className="ft-dots" viewBox="0 0 800 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 50H800" />
      </svg>
      <motion.div className="ft-hopper" style={{ x, y }} aria-hidden="true">
        <span className={on > 1 ? "ft-say ft-say--left" : "ft-say"} key={on}>{LINKS[on].say}</span>
        <motion.img src="/favicon.svg" alt="" width="56" height="56" style={{ y: lift, scaleX: face }} />
      </motion.div>
      <ul>
        {LINKS.map((l, i) => (
          <li key={l.label}>
            <Stop link={l} data-on={on === i || undefined} onPointerEnter={(e) => e.pointerType === "mouse" && go(i)} onFocus={() => go(i)} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="ft" data-no-reveal>
      <div className="ft-in">
        <p className="ft-title">So many ideas, so little time…</p>
        <Trail />
        <Base />
      </div>
    </footer>
  );
}
