import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ease, isFinePointerEvent } from "../../motion/tokens.js";
import Bunny from "./Bunny.jsx";
import smoothScrollTo from "../../motion/smoothScroll.js";
import "./PlayHero.css";

// Landing hero: one line about me, a short headline in a soft rounded face, and the dotted
// bunnies. Each headline line slides up from behind a mask, then a pastel highlight sweeps under
// "the details." Letters swap to script on hover or tap. The bunnies turn toward the cursor.
// Layout: intro line, then the bunnies hopping on a dotted line, then the headline,
// with a "Work ↓" cue that glides down to the projects.
// The headline is a real <h1>; the letter-by-letter markup is hidden.

const HEADLINE = "Curious, caffeinated, and obsessed with the details.";
const LINES = [["Curious,", "caffeinated,"], ["and", "obsessed", "with"], ["the", "details."]];
const INTRO = "Hi, I’m Ashley! A product designer and builder.";

function Letter({ ch }) {
  const [on, setOn] = useState(false);
  const timer = useRef();
  const flip = () => {
    setOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOn(false), 1100);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <span className={on ? "ph-l is-on" : "ph-l"} onPointerEnter={(e) => isFinePointerEvent(e) && flip()} onPointerDown={flip}>
      <span className="ph-l-base">{ch}</span>
      <span className="ph-l-alt">{ch}</span>
    </span>
  );
}

// One headline line, sliding up from behind a mask. The mask lifts once it lands,
// so the script letters on hover aren't clipped.
function Line({ words, index }) {
  const reduce = useReducedMotion();
  const [landed, setLanded] = useState(Boolean(reduce));
  return (
    <span className={`ph-mask${landed ? " is-landed" : ""}`} aria-hidden="true">
      <motion.span
        className="ph-line"
        initial={reduce ? false : { y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.9, ease: ease.out, delay: 0.15 + index * 0.12 }}
        onAnimationComplete={() => setLanded(true)}
      >
        {words.map((w) => (
          <span key={w} className={`ph-word${w === "details." ? " ph-hl" : ""}`}>
            {[...w].map((ch, i) => <Letter key={i} ch={ch} />)}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function Intro() {
  const reduce = useReducedMotion();
  return (
    <motion.p
      className="ph-intro"
      initial={reduce ? false : { opacity: 0.01, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: ease.out, delay: 0.05 }}
    >
      <span className="ph-dot" aria-hidden="true" />
      {INTRO}
    </motion.p>
  );
}

function Headline() {
  return (
    <h1 className="ph-h1" aria-label={HEADLINE}>
      {LINES.map((words, i) => <Line key={i} words={words} index={i} />)}
    </h1>
  );
}

// "Work ↓": glides down to the projects instead of jumping.
function Cue() {
  const go = (e) => {
    const el = document.getElementById("work");
    if (!el) return;
    e.preventDefault();
    const nav = document.querySelector(".nav-container")?.firstElementChild;
    const offset = (nav?.offsetHeight ?? 64) + 16;
    smoothScrollTo(el.getBoundingClientRect().top + window.scrollY - offset);
  };
  return (
    <a className="ph-cue" href="#work" onClick={go}>
      Work <span aria-hidden="true">↓</span>
    </a>
  );
}

export default function PlayHero() {
  return (
    <section className="ph" aria-label="Introduction" data-no-reveal>
      <div className="ph-inner">
        <Intro />
        <div className="ph-stage">
          <Bunny ground className="ph-bunnies" />
          <Headline />
        </div>
        <Cue />
      </div>
    </section>
  );
}
