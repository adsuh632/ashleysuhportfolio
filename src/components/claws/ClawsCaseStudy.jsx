import {
  MEDIA, META, NOW, PICS, REQUIREMENTS, RESEARCH, SECTIONS,
} from "../../data/clawsRedesign.js";
import { Anim, CaseProgress, SectionHead, Shot } from "../glinted/parts.jsx";
import { useZoom } from "../Lightbox.jsx";
import { CorvusLab, Decisions, LowFiDoor, Orbit, QuestionBoard } from "./demos.jsx";
import { LearnedDrawings } from "./Learned.jsx";
import Iterations from "./Iterations.jsx";
import "../glinted/Glinted.css";
import "./Claws.css";

// An image that opens large when clicked.
function Img({ media, alt, className }) {
  const zoom = useZoom();
  return <img className={className} src={media.src} srcSet={media.srcSet} sizes={media.sizes} width={media.width} height={media.height} alt={alt} loading="lazy" decoding="async" {...zoom(media, alt)} />;
}

function Pic({ media, alt, caption, className = "" }) {
  return (
    <figure className={`cl-pic ${className}`} style={{ "--ar": media.width / media.height }}>
      {media.phone ? (
        <picture>
          <source media="(max-width: 639px)" srcSet={media.phone.src} width={media.phone.width} height={media.phone.height} />
          <Img media={media} alt={alt} />
        </picture>
      ) : <Img media={media} alt={alt} />}
      {caption ? <figcaption className="gl-caption">{caption}</figcaption> : null}
    </figure>
  );
}

const Check = () => <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m4 10.5 4 4 8-9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;

const NOW_ICONS = {
  list: "M4 6h1M4 12h1M4 18h1M9 6h11M9 12h11M9 18h11",
  overlay: "M4 5h16v14H4zM4 9h16M9 13h6",
  check: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.5 12.2l2.4 2.4 4.700-5",
};
const NowIcon = ({ name }) => <span className="cl-now-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={NOW_ICONS[name]} /></svg></span>;

const toSolution = (e) => {
  e.preventDefault();
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("solution").scrollIntoView({ behavior: still ? "auto" : "smooth" });
};

export default function ClawsCaseStudy() {
  return (
    <div className="gl cl">
      <div className="gl-wrap">
        <CaseProgress sections={SECTIONS} />

        <article className="gl-article">
          {/* Overview */}
          <section id="overview" className="gl-intro">
            <p className="gl-meta-label">Presented at NASA SUITS 2026, then refined</p>
            <h1 className="gl-h1">GEMINI: Keeping a lunar rover crew aware without switching pages</h1>
            <p className="gl-body">
              A lunar rover crew has to follow the map, the route and their teammates&apos; vitals at the same time. I designed the
              dashboard that keeps all of it in view for CLAWS, our NASA SUITS team, then refined it into a working prototype.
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
                <Anim media={MEDIA.hero} alt="Close-up of the vitals card beside the map: opening all readings, a few turning amber and red, then switching astronauts" className="gl-shot" eager />
              </div>
            </figure>
            <a href="#solution" className="cl-jump" onClick={toSolution}>
              Jump to final solution
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 4v12M5 11l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </section>

          {/* Overview */}
          <section className="gl-section" aria-label="Overview">
            <SectionHead eyebrow="Overview" title="A mission dashboard for lunar rover crews">
              GEMINI is CLAWS&apos; entry in NASA SUITS 2026, a national competition where university teams design AR interfaces and pressurized
              rover control systems for lunar astronauts. I owned the pressurized rover (PR) dashboard, the interface crew rely on to monitor
              and coordinate a mission from inside the rover.
            </SectionHead>
            <div className="cl-alert">
              <div>
                <p><i aria-hidden="true" />The problem</p>
                <h3>Every page switch takes attention off the mission.</h3>
              </div>
              {/* the four tasks from the paragraph below, taking turns on screen */}
              <ul aria-hidden="true">
                {["Terrain", "Suit vitals", "Crew outside", "Autonomous systems"].map((t, i) => (
                  <li key={t} style={{ "--i": i }}>{t}<span><b>On screen</b><em>Hidden</em></span></li>
                ))}
              </ul>
            </div>
            <p className="gl-body">
              During an EVA, crew handle several time-sensitive tasks at once: driving across terrain, monitoring suit vitals, coordinating
              with the crew member outside, and managing autonomous systems.
            </p>
            <Pic media={PICS.web2425} alt="Five screens of the 2024–25 rover dashboard, laid out side by side" />
            <h3 className="gl-h3 cl-under">From tabs to one view</h3>
            <p className="gl-body">
              The 2024–25 dashboard split a mission across tabs, so crew had to change pages while driving. I proposed a dashboard with no
              navigation, where critical information is always visible. Messages, Connect and Samples were cut to make that possible. The
              direction was approved, and our team brought it into the rover as three displays.
            </p>
          </section>

          {/* Research */}
          <section id="research" className="gl-section">
            <SectionHead eyebrow="Research" title="Learning from NASA's rover cockpits">
              I studied the rovers NASA is testing for Artemis, including a prototype in the Arizona desert and JAXA&apos;s simulated driving at
              Johnson Space Center. Each cockpit spreads information across several displays around the windshield, and that shaped my
              multi-display approach.
            </SectionHead>
            <div className="cl-cockpits">
              <Pic media={PICS.arizona} alt="A driver in a prototype rover cabin, looking out over the Arizona desert" caption="Prototype rover testing in Arizona" />
              <Pic media={PICS.jscCrew} alt="Two crew members in a rover cabin, with small displays under the windshield" caption="JAXA simulated driving at JSC" />
            </div>

            <h3 className="gl-h3 cl-sub">What the PR had to support</h3>
            <p className="gl-body">
              NASA&apos;s SUITS requirements come in three levels. Our proposal put several of them on one 2D map: crew locations, routes,
              LTV signals, waypoints and mission time.
            </p>
            <div className="cl-levels">
              {REQUIREMENTS.map((g) => (
                <section key={g.level}>
                  <h4><b>{g.level}</b> {g.means}</h4>
                  <ul>
                    {g.items.map((t) => <li key={t}><Check />{t}</li>)}
                  </ul>
                </section>
              ))}
            </div>

            <h3 className="gl-h3 cl-sub">Nine questions a crew member asks</h3>
            <p className="gl-body">
              I turned these requirements into design principles, grouped by what the crew needs to know. Pick a question to follow it from
              pain point to NASA requirement.
            </p>
            <QuestionBoard />
            <Pic media={PICS.boardQuestions} alt="FigJam board: nine crew questions traced to pain points, evidence, principles, features and NASA requirements" />
            <p className="cl-tap">Tap the board to enlarge it.</p>

            <h3 className="gl-h3 cl-sub">What the research changed</h3>
            <p className="gl-body">
              Rover crews are a tiny, specialized group, and they weren&apos;t available to interview. So I looked for people who already make
              decisions from dense data. I talked with an engineer who does, and studied NASA reports, articles, podcasts and YouTube videos.
            </p>
            <ol className="gl-people cl-people">
              {RESEARCH.map((r) => (
                <li key={r.who}>
                  <p className="gl-kicker">{r.kind}</p>
                  <h4 className="gl-h4">{r.who}</h4>
                  <p className="gl-small cl-found">
                    {r.found}
                    {r.source ? <> <a href={r.source.url} target="_blank" rel="noopener noreferrer">{r.source.label}<span className="cl-sr"> (opens in a new tab)</span></a></> : null}
                  </p>
                  <div className="gl-changed">
                    <p className="gl-kicker">What it changed</p>
                    <p className="gl-small gl-ink">{r.changed}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Ideation */}
          <section id="ideation" className="gl-section">
            <SectionHead eyebrow="Ideation" title="Layout brainstorming">
              Before committing to panels, I mapped where each display could sit around the windshield: a HUD on the glass, a central display
              for camera views, and a dedicated display for each crew member. I pulled references from automotive dashboards and game
              interfaces to test how much each screen could hold at a glance.
            </SectionHead>
            <Pic media={PICS.structure} alt="Displays mapped around the rover windshield: one for each crew member and a central display with camera views" />

            <h3 className="gl-h3 cl-sub">Content in its own module</h3>
            <p className="gl-body">
              Before wireframing, I mapped which information belonged on which screen. The center display is fixed to the live rover camera
              feed. The left and right screens anchor to EV 1 and EV 2, and each branches into deeper views for specific mission phases
              without disrupting the main dashboard.
            </p>
            <Pic media={PICS.modules} alt="Structure of the three screens: EV 1 on the left, a fixed camera view in the center and EV 2 on the right" />
            <div className="cl-trio">
              <Pic media={PICS.whiteboard} alt="Whiteboard sketch of three displays with a map, camera and dashboard" caption="What belongs on each display" />
              <Pic media={PICS.rig} alt="Three monitors set up side by side as the rover displays" caption="Checking it on the real setup" />
            </div>
            <Pic className="cl-panels" media={PICS.panels} alt="Three monitors on arms showing the dashboard, the live rover view and the map" caption="Multi-panel interface: EV.1, Live View, EV.2" />
            <LowFiDoor title="Low-fidelity sketches" />
          </section>

          {/* Iterations */}
          <section id="iterations" className="gl-section">
            <SectionHead eyebrow="Iterations" title="Six designs, and why each one changed">
              The first three belong to the official project. The rest came after it.
            </SectionHead>
            <Iterations />
          </section>

          {/* Solution */}
          <section id="solution" className="gl-section">
            <SectionHead eyebrow="Solution" title="One mission, start to finish">
              The map stays on the left. Vitals, tasks and Corvus stay on the right, always in the same order. Here’s how that holds up during a
              search.
            </SectionHead>
            <Shot media={MEDIA.cockpit} alt="Three displays side by side: the EVA1 screen, the live camera and the EVA2 screen" caption="Inside the rover: one screen for each astronaut, with the camera view shared between them." />
            <Decisions />
            <CorvusLab />
          </section>

          {/* Outcome */}
          <section id="outcome" className="gl-section">
            <SectionHead eyebrow="Outcome" title="Presented at NASA, project complete" />
            <Orbit />
            <h3 className="gl-h3 cl-sub">What I learned</h3>
            <LearnedDrawings />
            <Pic media={PICS.team} alt="The CLAWS team presenting and testing on the HoloLens" caption="Presenting designs to the team and testing on the HoloLens." />
          </section>

          {/* Now */}
          <section id="now" className="gl-section">
            <SectionHead eyebrow="Now" title="What I'm working on now at CLAWS">
              With the PR project closed, I&apos;ve moved to CLAWS&apos; AR interfaces, designing what astronauts see in the HoloLens while they work
              through EVA procedures.
            </SectionHead>
            <div className="cl-now">
              <ul>
                {NOW.map((n) => (
                  <li key={n.key}>
                    <h3 className="gl-h4"><NowIcon name={n.key} />{n.title}</h3>
                    <p className="gl-small">{n.body}</p>
                  </li>
                ))}
              </ul>
              <Pic media={PICS.hud} alt="HoloLens view of UIA ingress, with the HUD bar on top, the task menu on the left and a line to the matching switch" caption="HUD overlay and shortened subtask menu during UIA ingress" />
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
