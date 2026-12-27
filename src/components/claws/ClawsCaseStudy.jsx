import {
  LEARNINGS, MEDIA, META, NOW, PICS, RESEARCH, SECTIONS,
} from "../../data/clawsRedesign.js";
import { Anim, CaseProgress, SectionHead, Shot } from "../glinted/parts.jsx";
import { useZoom } from "../Lightbox.jsx";
import { CorvusLab, Decisions, LowFiDoor, Orbit, QuestionBoard, Versions, WhyBack } from "./demos.jsx";
import Slot from "./Slot.jsx";
import "../glinted/Glinted.css";
import "./Claws.css";

// An image that opens large when clicked.
function Img({ media, alt, className }) {
  const zoom = useZoom();
  return <img className={className} src={media.src} srcSet={media.srcSet} sizes={media.sizes} width={media.width} height={media.height} alt={alt} loading="lazy" decoding="async" {...zoom(media, alt)} />;
}

function Pic({ media, alt, caption }) {
  return (
    <figure className="cl-pic" style={{ "--ar": media.width / media.height }}>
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
            <Slot id="label"><p className="gl-meta-label">NASA SUITS Challenge 2026, and the redesign after it</p></Slot>
            <Slot id="title"><h1 className="gl-h1">GEMINI: Keeping a lunar rover crew aware without switching pages</h1></Slot>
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
            <Slot id="results" at={0}><Orbit /></Slot>
          </section>

          {/* Starting point */}
          <section id="start" className="gl-section">
            <SectionHead eyebrow="Starting point" title="From five tabs to one view">
              The 2024–25 dashboard split a mission across five tabs, so crew had to change pages while driving. I proposed a dashboard with
              no navigation, where critical information is always visible. That direction was approved, and our team brought it into the rover as three displays.
            </SectionHead>
            <Slot id="start">
            <Pic media={PICS.pr2425} alt="The 2024–25 dashboard: five screens with video calls on the left and a row of tabs above the rover data" />
            <p className="cl-tap">Tap the image to enlarge it.</p>
            </Slot>
            <Slot id="results" at={1} />
          </section>

          {/* Why */}
          <section id="why" className="gl-section">
            <SectionHead eyebrow="Why I went back" title="Everything was visible. Not everything was clear.">
              Panels competed at the same size, and a warning didn’t say what to do next. A review with my team lead made the gaps concrete.
            </SectionHead>
            <Slot id="why"><WhyBack /></Slot>
          </section>

          {/* Research */}
          <section id="research" className="gl-section">
            <SectionHead eyebrow="Research" title="Nine questions a crew member asks">
              I organized everything around what the crew needs to know. Pick a question to follow it from pain point to NASA requirement.
            </SectionHead>
            <Slot id="research">
            <Slot id="questions"><QuestionBoard /></Slot>
            <Pic media={PICS.boardQuestions} alt="FigJam board: nine crew questions traced to pain points, evidence, principles, features and NASA requirements" />
            <p className="cl-tap">Tap the board to enlarge it.</p>
            <div className="cl-trio">
              <Pic media={PICS.structure} alt="Design structure of the rover cabin: windshields around two crew displays and a central display with camera views" caption="Design structure of the cabin" />
              <Pic media={PICS.whiteboard} alt="Whiteboard sketch of three displays with a map, camera and dashboard" caption="What belongs on each display" />
              <Pic media={PICS.rig} alt="Three monitors set up side by side as the rover displays" caption="Checking it on the real setup" />
            </div>
            <h3 className="gl-h3 gl-gap">What the research changed</h3>
            <ol className="gl-people cl-people">
              {RESEARCH.map((r) => (
                <li key={r.who}>
                  <p className="gl-kicker">{r.kind}</p>
                  <h4 className="gl-h4">{r.who}</h4>
                  <p className="gl-small cl-found">{r.found}</p>
                  <div className="gl-changed">
                    <p className="gl-kicker">What it changed</p>
                    <p className="gl-small gl-ink">{r.changed}</p>
                  </div>
                </li>
              ))}
            </ol>
            </Slot>
          </section>

          {/* Iterations */}
          <section id="iterations" className="gl-section">
            <Slot id="lowfi" at={1} />
            <SectionHead eyebrow="Iterations" title={<Slot id="versionsTitle">Six designs, and why each one changed</Slot>}>
              Each version answered one question and exposed the next. The first three belong to the official project. The rest came after it.
            </SectionHead>
            <Slot id="versions"><Versions /></Slot>
            <Slot id="lowfi" at={0}><LowFiDoor title="Between Focus and the final design: 17 low-fidelity ideas" /></Slot>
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

          <Slot id="results" at={2} />

          {/* Reflection */}
          <section id="reflection" className="gl-section">
            <SectionHead eyebrow="Reflection" title="What I learned" />
            <Slot id="reflection">
            <ol className="cl-shift">
              {LEARNINGS.map((l) => (
                <li key={l.title}>
                  <div>
                    <p className="gl-kicker">What I assumed</p>
                    <p className="cl-shift-was">{l.assumed}</p>
                  </div>
                  <div className="cl-shift-now">
                    <p className="gl-kicker">What I know now</p>
                    <h3>{l.title}</h3>
                    <p className="gl-small">{l.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            </Slot>
            <Pic media={PICS.team} alt="The CLAWS team presenting and testing on the HoloLens" caption="Presenting designs to the team and testing on the HoloLens." />
          </section>

          {/* Now */}
          <section id="now" className="gl-section">
            <SectionHead eyebrow="Now" title="What I'm working on now at CLAWS">
              With the PR project closed, I've moved to CLAWS' AR interfaces, designing what astronauts see in the HoloLens while they work
              through EVA procedures.
            </SectionHead>
            <Slot id="now">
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
            </Slot>
          </section>
          <Slot id="reset" />
        </article>
      </div>
    </div>
  );
}
