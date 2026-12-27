import { useState } from "react";
import {
  BUILD, DECISIONS, LEARNINGS, MEDIA, META, NOW, OUTCOMES, PICS, RESEARCH, REVIEW, SECTIONS, THREE_PANELS, TITLES,
} from "../../data/clawsRedesign.js";
import { Anim, CaseProgress, SectionHead, Shot } from "../glinted/parts.jsx";
import { useZoom } from "../Lightbox.jsx";
import { Week } from "../glinted/demos.jsx";
import { CorvusLab, LowFi, QuestionBoard, Versions } from "./demos.jsx";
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

// Local only: flip through title options on the page. Never part of the built site.
function useTitle() {
  const [i, setI] = useState(0);
  const picker = import.meta.env.DEV ? (
    <div className="cl-titles" role="group" aria-label="Title options (local only)">
      <span>Title</span>
      {TITLES.map((t, n) => <button key={t} type="button" aria-pressed={n === i} className={n === i ? "is-active" : ""} onClick={() => setI(n)}>{"ABCD"[n]}</button>)}
    </div>
  ) : null;
  return [TITLES[i], picker];
}

export default function ClawsCaseStudy() {
  const [title, picker] = useTitle();
  return (
    <div className="gl cl">
      <div className="gl-wrap">
        <CaseProgress sections={SECTIONS} />

        <article className="gl-article">
          {/* Overview */}
          <section id="overview" className="gl-intro">
            <p className="gl-meta-label">NASA SUITS Challenge 2026, and the redesign after it</p>
            <h1 className="gl-h1">{title}</h1>
            {picker}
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

          {/* Why */}
          <section id="why" className="gl-section">
            <SectionHead eyebrow="Why I went back" title="Everything was visible. Not everything was clear.">
              Looking back at my own design, the crew could see every module but still had to work out what mattered. Panels competed at the
              same size, and a warning didn’t say what to do next. A review with my team lead made the gaps concrete.
            </SectionHead>
            <ol className="cl-why">
              {REVIEW.map((x) => (
                <li key={x.key}>
                  <div className="cl-why-text">
                    <p className="gl-kicker">Team lead</p>
                    <h3 className="cl-why-said">{x.said}</h3>
                    <p className="gl-small">{x.did}</p>
                  </div>
                  <div className="cl-why-pair">
                    {[["before", "Before"], ["after", "After"]].map(([k, label]) => (
                      <figure key={k} className={`is-${k}`}>
                        <Img media={{ src: `/images/claws/why-${x.key}-${k}.webp`, width: 1000, height: 688 }} alt={`${label}: ${x.said}`} />
                        <figcaption>{label}</figcaption>
                      </figure>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
            <p className="gl-caption cl-credit">Feedback is paraphrased from my review notes.</p>
          </section>

          {/* Research */}
          <section id="research" className="gl-section">
            <SectionHead eyebrow="Research" title="Learning from real cockpits and control rooms">
              Rover crews don’t exist yet, so I studied the closest things: the rovers NASA is testing for Artemis, published field tests,
              and people who watch dense live data for a living.
            </SectionHead>
            <div className="cl-duo">
              <Pic media={PICS.arizona} alt="A crew member driving a prototype rover in Arizona" caption="Prototype rover testing in Arizona" />
              <Pic media={PICS.jaxa} alt="JAXA simulated rover driving at Johnson Space Center" caption="JAXA simulated driving at JSC" />
            </div>
            <ol className="gl-people cl-people">
              {RESEARCH.map((r) => (
                <li key={r.who}>
                  <h3 className="gl-h4">{r.who}</h3>
                  <p className="gl-small cl-found">{r.found}</p>
                  <div className="gl-changed">
                    <p className="gl-kicker">What it changed</p>
                    <p className="gl-small gl-ink">{r.changed}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Process: FigJam */}
          <section id="process" className="gl-section">
            <SectionHead eyebrow="Mapping the problem" title="I organized the board around the crew’s questions">
              My first board listed features. For the redesign I started from what the crew needs to know, and that moved the design from
              equal modules to a layout led by the map.
            </SectionHead>
            <Pic media={PICS.structure} alt="Design structure of the rover cabin: windshields around two crew displays and a central display with camera views" caption="Design structure: where each display sits in the cabin, with references for what it could show" />
            <div className="cl-duo cl-gap">
              <Pic media={PICS.whiteboard} alt="Whiteboard sketch of three displays with a map, camera and dashboard" caption="Whiteboard: what belongs on each display" />
              <Pic media={PICS.rig} alt="Three monitors set up side by side as the rover displays" caption="Checking the layout on the real three-screen setup" />
            </div>
            <h3 className="gl-h3 gl-gap">Nine questions a crew member asks</h3>
            <p className="gl-body">
              Each column starts with a question and ends with the
              NASA requirement it covers. All 27 rover requirements have a place. Pick a question to follow it down.
            </p>
            <QuestionBoard />
            <Pic media={PICS.boardQuestions} alt="Second FigJam board: nine crew questions traced to pain points, evidence, principles, features and NASA requirements" />
          </section>

          {/* Iterations */}
          <section id="iterations" className="gl-section">
            <SectionHead eyebrow="Iterations" title="Ten designs, and why each one changed">
              Each version answered one question and exposed the next. The first five belong to the official project. The rest came after it.
            </SectionHead>
            <Versions />
          </section>

          {/* Low fidelity */}
          <section id="lowfi" className="gl-section">
            <SectionHead eyebrow="Low-fidelity ideas" title="Sketching the options before choosing one">
              With the layout settled, I wireframed 17 ideas for its three hardest parts. For each one I wrote down what it did well and what
              it cost.
            </SectionHead>
            <LowFi />
          </section>

          {/* Design */}
          <section id="design" className="gl-section">
            <SectionHead eyebrow="The design" title="One mission, start to finish">
              The map stays on the left. Vitals, tasks and Corvus stay on the right, always in the same order. Here’s how that holds up during a
              search.
            </SectionHead>
            <Shot media={MEDIA.cockpit} alt="Three displays side by side: the EVA1 screen, the live camera and the EVA2 screen" caption="Inside the rover: one screen for each astronaut, with the camera view shared between them." />
            <ol className="gl-features cl-features">
              {DECISIONS.map((d, i) => (
                <li key={d.media} className="cl-feature">
                  <h3 className="gl-feature-head">
                    <span className="gl-step-num">0{i + 1}</span>
                    <span className="gl-h3">{d.title}</span>
                  </h3>
                  <p className="gl-body">{d.body}</p>
                  <div className="gl-panel gl-panel--glow gl-panel--tight">
                    <Anim media={MEDIA[d.media]} alt={d.alt} className="gl-shot" />
                  </div>
                </li>
              ))}
            </ol>
            <CorvusLab />
          </section>

          {/* AI */}
          <section id="ai" className="gl-section">
            <SectionHead eyebrow="Building with AI" title="AI built the options. I made the calls.">
              I designed in Figma and built with Claude Code. Working versions took less time to make, so I could compare real behavior instead
              of still screens.
            </SectionHead>
            <Week days={BUILD} />
          </section>

          {/* Reflection */}
          <section id="reflection" className="gl-section">
            <SectionHead eyebrow="Reflection" title="What I learned" />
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
            <h3 className="gl-h3 gl-gap">What’s next</h3>
            <p className="gl-body">
              The redesign hasn’t been tested with users yet. Next I want people who supervise vehicles or dense live data, such as drone
              pilots, to try it: can they name the rover’s status, the worst alert and the time left within five seconds? After that, I’d
              design for two alerts at once and for losing contact with mission control.
            </p>
            <Pic media={PICS.team} alt="The CLAWS team presenting and testing on the HoloLens" caption="Presenting designs to the team and testing on the HoloLens." />
          </section>

          {/* Now */}
          <section id="now" className="gl-section">
            <SectionHead eyebrow="Now" title="What I'm working on now at CLAWS">
              With the PR project closed, I've moved to CLAWS' AR interfaces, designing what astronauts see in the HoloLens while they work
              through EVA procedures.
            </SectionHead>
            <Pic media={PICS.hud} alt="HoloLens view of UIA ingress, with the HUD bar on top, the task menu on the left and a line to the matching switch" caption="My current iteration: the HUD overlay and a shortened subtask menu during UIA ingress." />
            <ul className="cl-now">
              {NOW.map((n) => (
                <li key={n.key} className={`cl-now--${n.key}`}>
                  <Img media={{ src: `/images/claws/hud-${n.key}.webp`, width: 640, height: 400 }} alt={n.alt} />
                  <div>
                    <h3 className="gl-h4">{n.title}</h3>
                    <p className="gl-small">{n.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
