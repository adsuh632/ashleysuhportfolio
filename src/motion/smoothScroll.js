import { animate } from "framer-motion";

// A fluid page scroll: eases in and out (instead of the browser's quick built-in smooth scroll),
// takes a little longer for longer trips, and stops the moment the person scrolls themselves.
// With Reduce Motion on it jumps straight there.

let current = null;

export default function smoothScrollTo(top) {
  const target = Math.max(0, Math.min(top, document.documentElement.scrollHeight - window.innerHeight));
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, target);
    return;
  }
  current?.stop();
  const from = window.scrollY;
  const distance = Math.abs(target - from);
  if (distance < 2) return;
  const duration = Math.min(1.4, Math.max(0.7, distance / 1400));

  const stop = () => {
    current?.stop();
    cleanup();
  };
  const cleanup = () => {
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("keydown", stop);
  };
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("keydown", stop);

  current = animate(from, target, {
    duration,
    ease: [0.65, 0, 0.35, 1], // ease in and out
    onUpdate: (v) => window.scrollTo(0, v),
    onComplete: cleanup,
  });
}
