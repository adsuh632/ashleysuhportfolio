import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useZoom } from "../Lightbox.jsx";
import { LEARNINGS, OUTCOMES, QUESTIONS } from "../../data/clawsRedesign.js";
import { Dots, carousel, useSlides } from "./demos.jsx";
if (import.meta.env.DEV) import("./versions.css");

// LOCALHOST ONLY. Layouts being compared for Results, Research and What I learned.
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

/* ---------- Results ---------- */
const [UNI, ASTRO, NASA] = OUTCOMES;
const Words = ({ o }) => (<><h3 className="gl-h4">{o.title}</h3><p className="gl-small">{o.body}</p></>);
const range = (n) => Array.from({ length: n }, (_, i) => i);

function ResultsDots() {
  return (
    <div className="vd" data-no-reveal="">
      <div className="vd-a">
        <div className="vd-row" aria-hidden="true">{range(12).map((i) => <i key={i} className={i === 7 ? "is-lit" : ""} />)}</div>
        <div className="vd-words"><p className="vd-num">{UNI.big}</p><div><Words o={UNI} /></div></div>
      </div>
      <div className="vd-b">
        <div className="vd-pair" aria-hidden="true"><i className="is-lit" /><i /></div>
        <div><p className="vd-num">{ASTRO.big}</p><Words o={ASTRO} /></div>
      </div>
      <div className="vd-c">
        <div><p className="vd-num">{NASA.big}</p><Words o={NASA} /></div>
        <div className="vd-moon" aria-hidden="true"><i className="is-lit" /><i /></div>
      </div>
    </div>
  );
}

function ResultsOrbit() {
  return (
    <div className="vo" data-no-reveal="">
      <div className="vo-sky" aria-hidden="true">
        <span className="vo-core" />
        <span className="vo-ring vo-ring--1"><i /></span>
        <span className="vo-ring vo-ring--2"><i /></span>
        <span className="vo-ring vo-ring--3"><i /></span>
      </div>
      {[[NASA, "c"], [UNI, "a"], [ASTRO, "b"]].map(([o, k]) => (
        <div key={k} className={`vo-item vo-item--${k}`}><p className="vo-num">{o.big}</p><Words o={o} /></div>
      ))}
    </div>
  );
}

function ResultsType() {
  return (
    <div className="vt" data-no-reveal="">
      <div className="vt-line vt-line--a"><p className="vt-num">{UNI.big}</p><div className="vt-words"><Words o={UNI} /></div></div>
      <div className="vt-line vt-line--b"><div className="vt-words"><Words o={ASTRO} /></div><p className="vt-num">{ASTRO.big}</p></div>
      <div className="vt-line vt-line--c"><p className="vt-num">{NASA.big}</p><div className="vt-words"><Words o={NASA} /></div></div>
    </div>
  );
}

function ResultsPatches() {
  const reduce = useReducedMotion();
  const spring = { type: "spring", stiffness: 260, damping: 14 };
  return (
    <div className="vp" data-no-reveal="">
      {[[UNI, "a", -7], [ASTRO, "b", 4], [NASA, "c", -3]].map(([o, k, tilt]) => (
        <motion.div key={k} className={`vp-patch vp-patch--${k}`} initial={false} animate={{ rotate: tilt }} whileHover={reduce ? undefined : { rotate: -tilt * 0.6, scale: 1.05, y: -8 }} whileTap={reduce ? undefined : { scale: 0.97 }} transition={spring}>
          <div className="vp-in"><p className="vp-num">{o.big}</p><Words o={o} /></div>
        </motion.div>
      ))}
      <span className="vp-bit vp-bit--1" aria-hidden="true" /><span className="vp-bit vp-bit--2" aria-hidden="true" /><span className="vp-bit vp-bit--3" aria-hidden="true" />
    </div>
  );
}
export const RESULTS = { names: ["Original", "A Dots", "B Orbit", "C Big type", "D Scattered"], views: [null, ResultsDots, ResultsOrbit, ResultsType, ResultsPatches] };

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
