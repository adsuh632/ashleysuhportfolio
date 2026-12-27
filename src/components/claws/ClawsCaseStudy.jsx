import {
  LEARNINGS, MEDIA, META, NOW, OUTCOMES, PICS, RESEARCH, SECTIONS,
} from "../../data/clawsRedesign.js";
import { Anim, CaseProgress, SectionHead, Shot } from "../glinted/parts.jsx";
import { useZoom } from "../Lightbox.jsx";
import { CorvusLab, Decisions, LowFiDoor, QuestionBoard, Versions, WhyBack } from "./demos.jsx";
import * as Versioned from "./versions.jsx";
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

// Localhost only: a switcher above a section, to compare layouts. The live site always shows the original.
const DEV = import.meta.env.DEV;
function Compare({ id, label, set, children }) {
  const [v, setV] = Versioned.useVersion(id);
  const View = set.views[v];
  return (
    <>
      <Versioned.Switch label={label} names={set.names} value={v} set={setV} />
      {View ? <View /> : children}
    </>
  );
}
const Results = ({ children }) => (DEV ? <Compare id="results" label="Results" set={Versioned.RESULTS}>{children}</Compare> : children);
const Questions = ({ children }) => (DEV ? <Compare id="research" label="Research" set={Versioned.RESEARCH_VIEWS}>{children}</Compare> : children);
const Learned = ({ children }) => (DEV ? <Compare id="learned" label="What I learned" set={Versioned.LEARNED}>{children}</Compare> : children);

const LOWFI_TITLES = [
  "17 low-fidelity ideas behind the final right panel",
  "Between Focus and the final design: 17 low-fidelity ideas",
  "How the final vitals, readings and tasks took shape: 17 low-fidelity ideas",
];
function SketchDoor() {
  const [v, setV] = DEV ? Versioned.useVersion("lowfi") : [0];
  return (
    <>
      {DEV ? <Versioned.Switch label="Wording" names={["1", "2", "3"]} value={v} set={setV} /> : null}
      <LowFiDoor title={LOWFI_TITLES[v]} />
    </>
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
            <Results>
            <ul className="cl-wins">
              {OUTCOMES.map((o) => (
                <li key={o.title}>
                  <p className="cl-win-num">{o.big}</p>
                  <h3 className="gl-h4">{o.title}</h3>
                  <p className="gl-small">{o.body}</p>
                </li>
              ))}
            </ul>
            </Results>
          </section>

          {/* Starting point */}
          <section id="start" className="gl-section">
            <SectionHead eyebrow="Starting point" title="From five tabs to one view">
              The 2024–25 dashboard split a mission across five tabs, so crew had to change pages while driving. I proposed a dashboard with
              no navigation, where critical information is always visible. That direction was approved, and our team brought it into the rover as three displays.
            </SectionHead>
            <Pic media={PICS.pr2425} alt="The 2024–25 dashboard: five screens with video calls on the left and a row of tabs above the rover data" />
            <p className="cl-tap">Tap the image to enlarge it.</p>
          </section>

          {/* Why */}
          <section id="why" className="gl-section">
            <SectionHead eyebrow="Why I went back" title="Everything was visible. Not everything was clear.">
              Panels competed at the same size, and a warning didn’t say what to do next. A review with my team lead made the gaps concrete.
            </SectionHead>
            <WhyBack />
          </section>

          {/* Research */}
          <section id="research" className="gl-section">
            <SectionHead eyebrow="Research" title="Nine questions a crew member asks">
              I organized everything around what the crew needs to know. Pick a question to follow it from pain point to NASA requirement.
            </SectionHead>
            <Questions><QuestionBoard /></Questions>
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
          </section>

          {/* Iterations */}
          <section id="iterations" className="gl-section">
            <SectionHead eyebrow="Iterations" title="Six designs, and why each one changed">
              Each version answered one question and exposed the next. The first three belong to the official project. The rest came after it.
            </SectionHead>
            <Versions />
            <SketchDoor />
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

          {/* Reflection */}
          <section id="reflection" className="gl-section">
            <SectionHead eyebrow="Reflection" title="What I learned" />
            <Learned>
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
            </Learned>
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
