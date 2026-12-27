import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useZoom } from "../Lightbox.jsx";
import { LEARNINGS, QUESTIONS } from "../../data/clawsRedesign.js";
import { Dots, carousel, useSlides } from "./demos.jsx";
if (import.meta.env.DEV) import("./versions.css");

// LOCALHOST ONLY. Layouts being compared for Research and What I learned.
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

/* ---------- Research ---------- */
function ResearchSide() {
  return (
    <dl className="rs" data-no-reveal="">
      {QUESTIONS.map((x) => <div key={x.q}><dt>{x.q}</dt><dd className="gl-body">{x.evidence}</dd></div>)}
    </dl>
  );
}

function StoryStep({ x, n, reduce }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 45%"] });
  const opacity = useTransform(scrollYProgress, [0.3, 0.5], [0, 1]);
  const y = useTransform(scrollYProgress, [0.3, 0.5], [28, 0]);
  return (
    <li ref={ref}>
      <div className="rt-pin">
        <p className="rt-count">{n + 1} of {QUESTIONS.length}</p>
        <h3>{x.q}</h3>
        <motion.div className="rt-answer" style={reduce ? undefined : { opacity, y }}>
          <p>{x.evidence}</p>
        </motion.div>
      </div>
    </li>
  );
}
function ResearchStory() {
  const reduce = useReducedMotion();
  return <ol className={`rt${reduce ? " is-still" : ""}`} data-no-reveal="">{QUESTIONS.map((x, n) => <StoryStep key={x.q} x={x} n={n} reduce={reduce} />)}</ol>;
}

function ResearchChain() {
  return (
    <ol className="rc" data-no-reveal="">
      {QUESTIONS.map((x) => (
        <li key={x.q}>
          <h3>{x.q}</h3>
          <div className="rc-step"><p className="gl-kicker">Finding</p><p className="gl-small">{x.evidence}</p></div>
          <div className="rc-step rc-step--end"><p className="gl-kicker">In the design</p><p className="gl-small gl-ink">{x.feature}</p></div>
        </li>
      ))}
    </ol>
  );
}
export const RESEARCH_VIEWS = { names: ["Original", "A Side by side", "B Scrolling story", "C Question to design"], views: [null, ResearchSide, ResearchStory, ResearchChain] };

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
