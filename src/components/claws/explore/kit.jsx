import { useSyncExternalStore } from "react";
import { useZoom } from "../../Lightbox.jsx";

// Which option is showing. Saved in this browser until reset. (cx- was the first round of options.)
const subs = new Set();
const tell = () => subs.forEach((f) => f());
const drop = (p) => Object.keys(localStorage).filter((k) => k.startsWith(p)).forEach((k) => localStorage.removeItem(k));
drop("cx-");
window.addEventListener("storage", tell);
export const setX = (k, v) => { localStorage.setItem(`cx2-${k}`, v); tell(); };
export const resetX = () => { drop("cx2-"); tell(); };
const sub = (f) => { subs.add(f); return () => subs.delete(f); };
export const useX = (k) => useSyncExternalStore(sub, () => Number(localStorage.getItem(`cx2-${k}`)) || 0);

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
