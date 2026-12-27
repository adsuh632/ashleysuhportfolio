import { useEffect, useState } from "react";
import { useZoom } from "../Lightbox.jsx";
import { LEARNINGS } from "../../data/clawsRedesign.js";
import { Dots, carousel, useSlides } from "./demos.jsx";
if (import.meta.env.DEV) import("./versions.css");

// LOCALHOST ONLY. Layouts being compared for What I learned.
// ClawsCaseStudy only reads this file in development, so none of it ships. When Ashley picks one, move it to demos.jsx.

export function Switch({ label, names, value, set }) {
  return (
    <div className="vs-switch" role="group" aria-label={`${label} versions, localhost only`} data-no-reveal="">
      <span>{label}</span>
      {names.map((n, i) => <button key={n} type="button" aria-pressed={i === value} onClick={() => set(i)}>{n}</button>)}
    </div>
  );
}

export function useVersion(key) {
  const k = `claws-${key}`;
  const [v, setV] = useState(() => Number(sessionStorage.getItem(k)) || 0);
  useEffect(() => sessionStorage.setItem(k, v), [k, v]);
  return [v, setV];
}

/* ---------- What I learned ---------- */
const LEARN_MS = LEARNINGS.map(() => 6000);
function LearnedLarge() {
  const s = useSlides(LEARN_MS);
  return (
    <div className="la" {...carousel("What I learned")} {...s.bind} data-no-reveal="">
      <div className="la-stack" aria-live={s.running ? "off" : "polite"}>
        {LEARNINGS.map((l, n) => (
          <div key={l.title} className={n === s.i ? "is-on" : ""} aria-hidden={n !== s.i}>
            <h3>{l.title}</h3>
            <p className="gl-body">{l.body}</p>
          </div>
        ))}
      </div>
      <Dots s={s} names={LEARNINGS.map((l) => l.title)} />
    </div>
  );
}

const MOMENTS = [
  { src: "v20-tabs", w: 1216, h: 720, cap: "v2.0: Rover, EV1 and EV2 behind tabs" },
  { src: "lf-readings-3", w: 1197, h: 673, cap: "Cubes that grow: the other cubes shift, so the crew can’t rely on memory" },
  { src: "why2-vitals-after", w: 1216, h: 720, cap: "The 12 values that show before anything is opened" },
];
function LearnedMoments() {
  const zoom = useZoom();
  return (
    <ol className="lm" data-no-reveal="">
      {LEARNINGS.map((l, n) => {
        const m = MOMENTS[n];
        const media = { src: `/images/claws/${m.src}.webp`, width: m.w, height: m.h };
        return (
          <li key={l.title}>
            <figure>
              <img src={media.src} width={m.w} height={m.h} alt={m.cap} loading="lazy" decoding="async" {...zoom(media, m.cap)} />
              <figcaption className="gl-caption">{m.cap}</figcaption>
            </figure>
            <div><h3>{l.title}</h3><p className="gl-body">{l.body}</p></div>
          </li>
        );
      })}
    </ol>
  );
}

// "Assumed" lines 2 and 3 are Ashley's own answers (Dec 27). Line 1 comes from the lesson's own text.
const ASSUMED = [
  ["Removing the tabs was the goal.", "Old problems come back in new layouts", "I rebuilt them in v2.0. Going back to the crew’s questions is what caught it."],
  ["Making the problem grow, or move to the top, would help the crew.", "Stability is a feature", LEARNINGS[1].body],
  ["Keeping everything visible was enough.", "Extreme contexts sharpen decisions", LEARNINGS[2].body],
];
function LearnedShift() {
  return (
    <ol className="ls" data-no-reveal="">
      {ASSUMED.map(([was, title, now]) => (
        <li key={title}>
          <div className="ls-was"><p className="gl-kicker">What I assumed</p><p>{was}</p></div>
          <div className="ls-now"><p className="gl-kicker">What I know now</p><h3>{title}</h3><p className="gl-small">{now}</p></div>
        </li>
      ))}
    </ol>
  );
}
export const LEARNED = { names: ["Original", "A One at a time", "B Design moments", "C Assumed, now"], views: [null, LearnedLarge, LearnedMoments, LearnedShift] };
