import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useZoom } from "../../Lightbox.jsx";

const urls = import.meta.glob("./img/*", { eager: true, query: "?url", import: "default" });
export const url = (file) => urls[`./img/${file}`];
export const shot = (name, width = 2400, height = 1350) => ({ src: url(`${name}.webp`), width, height });
export const pub = (name, width, height) => ({ src: `/images/claws/${name}.webp`, width, height });

// Which option is showing. Saved in this browser until reset, and shared by the home page and the case study.
const subs = new Set();
const mine = (store) => Object.keys(store).filter((k) => k.startsWith("cx-"));
const tell = () => subs.forEach((f) => f());
// Picks used to last only as long as the tab: carry those over once.
mine(sessionStorage).forEach((k) => { if (localStorage.getItem(k) === null) localStorage.setItem(k, sessionStorage.getItem(k)); sessionStorage.removeItem(k); });
window.addEventListener("storage", tell);
const read = (k) => Number(localStorage.getItem(`cx-${k}`)) || 0;
export const setX = (k, v) => { localStorage.setItem(`cx-${k}`, v); tell(); };
export const resetX = () => { mine(localStorage).forEach((k) => localStorage.removeItem(k)); tell(); };
const sub = (f) => { subs.add(f); return () => subs.delete(f); };
export const useX = (k) => useSyncExternalStore(sub, () => read(k));

// The localhost switcher. note: what to check, or the text this option cuts.
export function Switch({ k, label, names, note }) {
  const v = useX(k);
  return (
    <div className="x-switch" role="group" aria-label={`${label} options, localhost only`} data-no-reveal="">
      <span>{label}</span>
      {names.map((n, i) => <button key={n} type="button" aria-pressed={i === v} onClick={() => setX(k, i)}>{n}</button>)}
      {note ? <p>{note}</p> : null}
    </div>
  );
}

export function Img({ media, alt, ...rest }) {
  const zoom = useZoom();
  return <img src={media.src} width={media.width} height={media.height} alt={alt} loading="lazy" decoding="async" {...zoom(media, alt)} {...rest} />;
}

// Part of a screen, enlarged. box is [left, top, width, height] in % of the screen.
export function Crop({ media, box, alt }) {
  const zoom = useZoom();
  const [x, y, w, h] = box;
  return (
    <div className="x-crop" style={{ aspectRatio: `${w * media.width} / ${h * media.height}` }}>
      <img src={media.src} width={media.width} height={media.height} alt={alt} loading="lazy" decoding="async" style={{ width: `${10000 / w}%`, left: `${(-x / w) * 100}%`, top: `${(-y / h) * 100}%` }} {...zoom(media, alt)} />
    </div>
  );
}

// True once the element has come well into view.
export function useSeen() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: "0px 0px -25% 0px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}
