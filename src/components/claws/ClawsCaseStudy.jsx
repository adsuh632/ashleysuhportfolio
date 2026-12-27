import { useState } from "react";
import {
  BUILD, LEARNINGS, MEDIA, META, NOW, OUTCOMES, PICS, RESEARCH, SECTIONS, THREE_PANELS,
} from "../../data/clawsRedesign.js";
import { Anim, CaseProgress, SectionHead, Shot } from "../glinted/parts.jsx";
import { useZoom } from "../Lightbox.jsx";
import { CorvusLab, Decisions, LowFi, QuestionBoard, Versions, WhyBack } from "./demos.jsx";
import "../glinted/Glinted.css";
import "./Claws.css";

// An image that opens large when clicked.
function Img({ media, alt, className }) {
  const zoom = useZoom();
  return <img className={className} src={media.src} width={media.width} height={media.height} alt={alt} loading="lazy" decoding="async" {...zoom(media, alt)} />;
}

function Pic({ media, alt, caption }) {
  return (
    <figure className="cl-pic">
      <Img media={media} alt={alt} />
      {caption ? <figcaption className="gl-caption">{caption}</figcaption> : null}
    </figure>
  );
}

export default function ClawsCaseStudy() {
  return (
    <div className="gl cl">
      <div className="gl-wrap">
        <CaseProgress sections={SECTIONS} />

        <article className="gl-article">
          {/* Overview */}
          <section id="overview" className="gl-intro">
            <p className="gl-meta-label">NASA SUITS Challenge 2026, and the redesign after it</p>
            <h1 className="gl-h1">GEMINI: Keeping a lunar rover crew aware without switching pages</h1>
            <p className="gl-body">
              Two astronauts drive a pressurized rover across the Moon to find a lost vehicle, while watching their suits, battery and
              oxygen. I designed the rover dashboard for CLAWS, our NASA SUITS team. After the official project ended, I kept refining it
              and built it as a working prototype.
            </p>
            <dl className="gl-meta">
              {META.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  {m.value.map((v) => <dd key={v}>{v}</dd>)}
                </div>
              ))}
            </dl>
            <figure className="gl-figure gl-hero">
              <div className="gl-panel gl-panel--glow gl-panel--hero">
                <Anim media={MEDIA.hero} alt="The redesigned rover dashboard: choosing a route, driving, and an oxygen alert" className="gl-shot" eager />
              </div>
            </figure>
            <ul className="cl-wins">
              {OUTCOMES.map((o) => (
                <li key={o.title}>
                  <p className="cl-win-num">{o.big}</p>
                  <h3 className="gl-h4">{o.title}</h3>
                  <p className="gl-small">{o.body}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Starting point */}
          <section id="start" className="gl-section">
            <SectionHead eyebrow="Starting point" title="From five tabs to one view">
              The 2024–25 dashboard split a mission across five tabs, so crew had to change pages while driving. I proposed a dashboard with
              no navigation, where critical information is always visible. That direction was approved, and our team brought it into the rover as three displays.
            </SectionHead>
            <div className="cl-panels" role="group" aria-label="The three displays from the official project">
              {THREE_PANELS.map((x) => (
                <figure key={x.key} style={{ "--ar": PICS[x.key].width / PICS[x.key].height }}>
                  <Img media={PICS[x.key]} alt={x.alt} />
                  <figcaption className="gl-caption">{x.label}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* Why */}
          <section id="why" className="gl-section">
            <SectionHead eyebrow="Why I went back" title="Everything was visible. Not everything was clear.">
              Panels competed at the same size, and a warning didn’t say what to do next. A review with my team lead made the gaps concrete.
            </SectionHead>
            <WhyBack />
            <p className="gl-caption cl-credit">Feedback is paraphrased from my review notes.</p>
          </section>

          {/* Research */}
          <section id="research" className="gl-section">
            <SectionHead eyebrow="Research" title="Nine questions a crew member asks">
              I organized everything around what the crew needs to know. Pick a question to follow it from pain point to NASA requirement.
            </SectionHead>
            <QuestionBoard />
            <Pic media={PICS.boardQuestions} alt="FigJam board: nine crew questions traced to pain points, evidence, principles, features and NASA requirements" />
            <div className="cl-trio">
              <Pic media={PICS.structure} alt="Design structure of the rover cabin: windshields around two crew displays and a central display with camera views" caption="Design structure of the cabin" />
              <Pic media={PICS.whiteboard} alt="Whiteboard sketch of three displays with a map, camera and dashboard" caption="What belongs on each display" />
              <Pic media={PICS.rig} alt="Three monitors set up side by side as the rover displays" caption="Checking it on the real setup" />
            </div>
            <dl className="cl-findings">
              {RESEARCH.map((r) => (
                <div key={r.who}>
                  <dt className="gl-h4">{r.who}</dt>
                  <dd className="gl-small">{r.line}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Iterations */}
          <section id="iterations" className="gl-section">
            <SectionHead eyebrow="Iterations" title="Six designs, and why each one changed">
              Each version answered one question and exposed the next. The first four belong to the official project. The rest came after it.
            </SectionHead>
            <Versions />
            <details className="cl-more">
              <summary>See 17 low-fidelity ideas for the three hardest parts</summary>
              <LowFi />
            </details>
          </section>

          {/* Design */}
          <section id="design" className="gl-section">
            <SectionHead eyebrow="The design" title="One mission, start to finish">
              The map stays on the left. Vitals, tasks and Corvus stay on the right, always in the same order. Here’s how that holds up during a
              search.
            </SectionHead>
            <Shot media={MEDIA.cockpit} alt="Three displays side by side: the EVA1 screen, the live camera and the EVA2 screen" caption="Inside the rover: one screen for each astronaut, with the camera view shared between them." />
            <Decisions />
            <CorvusLab />
          </section>

          {/* AI */}
          <section id="ai" className="gl-section">
            <SectionHead eyebrow="Building with AI" title="AI built the options. I made the calls.">
              I designed in Figma and built with Claude Code. Working versions took less time to make, so I could compare real behavior instead
              of still screens.
            </SectionHead>
            <ol className="cl-steps">
              {BUILD.map((b, i) => (
                <li key={b.title}>
                  <Img media={b.media} alt={b.alt} />
                  <h3 className="gl-h4"><span>{i + 1}</span> {b.title}</h3>
                  <p className="gl-small">{b.body}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Reflection */}
          <section id="reflection" className="gl-section">
            <SectionHead eyebrow="Reflection" title="What I learned" />
            <div className="cl-reflect">
            <ol className="gl-learned cl-learned">
              {LEARNINGS.map((l, i) => (
                <li key={l.title}>
                  <h3 className="gl-learned-head">
                    <span className="gl-learned-num">0{i + 1}</span>
                    <span className="gl-learned-title">{l.title}</span>
                  </h3>
                  <p className="gl-small">{l.body}</p>
                </li>
              ))}
            </ol>
              <Pic media={PICS.team} alt="The CLAWS team presenting and testing on the HoloLens" caption="Presenting designs to the team and testing on the HoloLens." />
            </div>
          </section>

          {/* Now */}
          <section id="now" className="gl-section">
            <SectionHead eyebrow="Now" title="What I'm working on now at CLAWS">
              With the PR project closed, I've moved to CLAWS' AR interfaces, designing what astronauts see in the HoloLens while they work
              through EVA procedures.
            </SectionHead>
            <div className="cl-hud">
              <Pic media={PICS.hud} alt="HoloLens view of UIA ingress, with the HUD bar on top, the task menu on the left and a line to the matching switch" caption="My current iteration, during UIA ingress." />
              <ul className="cl-now">
                {NOW.map((n) => (
                  <li key={n.key} className={`cl-now--${n.key}`}>
                    <h3 className="gl-h4">{n.title}</h3>
                    <p className="gl-small">{n.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
