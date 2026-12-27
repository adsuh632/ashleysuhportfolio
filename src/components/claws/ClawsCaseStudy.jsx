import {
  BUILD, CORVUS, DECISIONS, LEARNINGS, LIVE_URL, MEDIA, META, NOW, OUTCOMES, PICS, RESEARCH, REVIEW, SECTIONS,
} from "../../data/clawsRedesign.js";
import { Anim, CaseProgress, SectionHead, Shot } from "../glinted/parts.jsx";
import { Week } from "../glinted/demos.jsx";
import { LowFi, QuestionBoard, Versions } from "./demos.jsx";
import "../glinted/Glinted.css";
import "./Claws.css";

function ExternalArrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M5 11 11 5M6 4.5h5.5V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Pic({ media, alt, caption, zoom = false }) {
  const img = <img src={media.src} width={media.width} height={media.height} alt={alt} loading="lazy" decoding="async" />;
  return (
    <figure className="cl-pic">
      {zoom ? <a href={media.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full size: ${alt}`}>{img}</a> : img}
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
            <h1 className="gl-h1">GEMINI: Replacing tabbed navigation with an at-a-glance rover dashboard</h1>
            <p className="gl-body">
              Two astronauts drive a pressurized rover across the Moon to find a lost vehicle, while watching their suits, battery and
              oxygen. I designed the rover dashboard for CLAWS, our NASA SUITS team. After the official project ended, I kept refining it
              and built the result as a working prototype.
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
            <div className="cl-cta">
              <a className="gl-button" href={LIVE_URL} target="_blank" rel="noopener noreferrer">
                Try the prototype <ExternalArrow />
              </a>
              <p className="gl-caption">Concept prototype with simulated data. Best on a laptop.</p>
            </div>
          </section>

          {/* Starting point */}
          <section id="start" className="gl-section">
            <SectionHead eyebrow="Starting point" title="From five tabs to one view">
              The 2024–25 dashboard split a mission across five tabs, so crew had to change pages while driving. I proposed a dashboard with
              no navigation, where critical information is always visible. That direction was approved, and our team presented at NASA in
              Houston.
            </SectionHead>
            <ul className="cl-facts">
              {OUTCOMES.map((o) => (
                <li key={o.title}>
                  <h3 className="gl-h4">{o.title}</h3>
                  <p className="gl-small">{o.body}</p>
                </li>
              ))}
            </ul>
            <Pic media={PICS.team} alt="The CLAWS team presenting and testing on the HoloLens" caption="Presenting designs to the team and testing on the HoloLens." />
            <p className="gl-caption cl-credit">
              Team credit: I owned the dashboard. The original rover map came from a teammate I worked with, and the AI, Web and AR teams
              built the systems around it.
            </p>
          </section>

          {/* Why */}
          <section id="why" className="gl-section">
            <SectionHead eyebrow="Why I went back" title="Everything was visible. Not everything was clear.">
              Looking back at my own design, the crew could see every module but still had to work out what mattered. Panels competed at the
              same size, and a warning didn’t say what to do next. A review with my team lead made the gaps concrete.
            </SectionHead>
            <div className="cl-review">
              <div className="cl-review-row cl-review-head" aria-hidden="true">
                <span>From my team lead</span>
                <span>What I changed</span>
              </div>
              {REVIEW.map((r) => (
                <div key={r.said} className="cl-review-row">
                  <p className="gl-h4">{r.said}</p>
                  <p className="gl-small">{r.did}</p>
                </div>
              ))}
            </div>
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
            <SectionHead eyebrow="Mapping the problem" title="I organized the board by features. Then by questions.">
              My first FigJam board ran from pain points to principles to features. It’s where the design shifted from equal modules to a
              layout led by the map.
            </SectionHead>
            <Pic media={PICS.boardFirst} alt="First FigJam board: pain points, design principles and features" caption="First board, from the official project. Select it to open full size." zoom />
            <div className="cl-duo cl-gap">
              <Pic media={PICS.whiteboard} alt="Whiteboard sketch of three displays with a map, camera and dashboard" caption="Whiteboard: what belongs on each display" />
              <Pic media={PICS.rig} alt="Three monitors set up side by side as the rover displays" caption="Checking the layout on the real three-screen setup" />
            </div>
            <h3 className="gl-h3 gl-gap">Nine questions a crew member asks</h3>
            <p className="gl-body">
              For the redesign I rebuilt the board around what the crew needs to know. Each column starts with a question and ends with the
              NASA requirement it covers. All 27 rover requirements have a place. Pick a question to follow it down.
            </p>
            <QuestionBoard />
            <Pic media={PICS.boardQuestions} alt="Second FigJam board: nine crew questions traced to pain points, evidence, principles, features and NASA requirements" caption="The full board. Select it to open full size. Some features on it are ideas I haven’t designed yet." zoom />
          </section>

          {/* Iterations */}
          <section id="iterations" className="gl-section">
            <SectionHead eyebrow="Iterations" title="Eight versions, and why each one changed">
              Each version answered one question and exposed the next. The first three belong to the official project. The rest came after it.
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
            <h3 className="gl-h3 gl-gap">Corvus helps, and stays quiet</h3>
            <p className="gl-body">
              Early versions let the AI assistant expand and take over the screen. I pulled it back. The crew should notice the mission, not
              the assistant.
            </p>
            <ul className="cl-facts">
              {CORVUS.map((c) => (
                <li key={c.title}>
                  <h4 className="gl-h4">{c.title}</h4>
                  <p className="gl-small">{c.body}</p>
                </li>
              ))}
            </ul>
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
            <ol className="gl-learned">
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
            <div className="gl-close">
              <div className="gl-close-text">
                <p className="gl-close-line">Choose a route, then see what you do when oxygen reads zero.</p>
                <a className="gl-button" href={LIVE_URL} target="_blank" rel="noopener noreferrer">
                  Try the prototype <ExternalArrow />
                </a>
              </div>
              <div className="gl-panel gl-panel--glow gl-panel--tight">
                <img className="gl-still" src={MEDIA.oxygen.poster} width={1130} height={637} alt="The oxygen alert, with the evidence and two choices" loading="lazy" />
              </div>
            </div>
          </section>

          {/* Now */}
          <section id="now" className="gl-section">
            <SectionHead eyebrow="Now" title="What I'm working on now at CLAWS">
              With the PR project closed, I've moved to CLAWS' AR interfaces, designing what astronauts see in the HoloLens while they work
              through EVA procedures.
            </SectionHead>
            <ul className="cl-facts">
              {NOW.map((n) => (
                <li key={n.title}>
                  <h3 className="gl-h4">{n.title}</h3>
                  <p className="gl-small">{n.body}</p>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
