import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import "./SectionList.css";

// The section list under the progress bar in every case study's left panel.
// useActiveSection says which section you are in; SectionList draws the list and lights that one up.
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  const picked = useRef(null); // a clicked section stays lit until the person scrolls again
  const reduce = useReducedMotion();
  const key = ids.join("|");
  useEffect(() => {
    const list = key.split("|");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (picked.current) return;
      const line = window.innerHeight * 0.35;
      let now = list[0];
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) now = id;
      }
      setActive(now);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    const release = () => { picked.current = null; };
    update();
    window.addEventListener("scroll", queue, { passive: true, capture: true });
    window.addEventListener("resize", queue);
    const inputs = ["wheel", "touchmove", "keydown", "pointerdown"];
    inputs.forEach((n) => window.addEventListener(n, release, { passive: true, capture: true }));
    return () => {
      window.removeEventListener("scroll", queue, { capture: true });
      window.removeEventListener("resize", queue);
      inputs.forEach((n) => window.removeEventListener(n, release, { capture: true }));
      cancelAnimationFrame(frame);
    };
  }, [key]);
  const go = useCallback((id) => {
    picked.current = id;
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [reduce]);
  return [active, go];
}

// color: the project's own accent. style: the project's own type.
export default function SectionList({ items, active, go, color, muted, style }) {
  return (
    <ol className="toc" style={{ "--toc-on": color, "--toc-off": muted, ...style }}>
      {items.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className={active === s.id ? "is-active" : ""} aria-current={active === s.id ? "true" : undefined} onClick={(e) => { e.preventDefault(); go(s.id); }}>
            {s.label}
          </a>
        </li>
      ))}
    </ol>
  );
}
