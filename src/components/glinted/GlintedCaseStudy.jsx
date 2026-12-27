import {
  COMPARE, FRICTIONS, LEARNINGS, LIVE_URL, MEDIA, META, RESEARCH, SECTIONS, SIGNALS, STATUS, TESTS, WEEK,
} from "../../data/glinted.js";
import { Anim, CaseProgress, SectionHead, Shot, Tag } from "./parts.jsx";
import { FeatureRows, MeantSaid, PriorityDiagram, Replay, TestCards, Week } from "./demos.jsx";
import "./Glinted.css";

function ExternalArrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M5 11 11 5M6 4.5h5.5V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function GlintedCaseStudy() {
  return (
    <div className="gl">
      <div className="gl-wrap">
        <CaseProgress sections={SECTIONS} />

        <article className="gl-article">
          {/* Overview */}
          <section id="overview" className="gl-intro">
            <p className="gl-meta-label">Seven-day design challenge</p>
            <h1 className="gl-h1">Glinted: hear what you said, find a better way to say it</h1>
            <p className="gl-body">
              Glinted replays my side of real conversations, flags the moments a listener likely got lost, and suggests clearer ways to
              say them that still sound like me. I designed and built it on my own, from first idea to a live web app, over seven days.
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
                <Anim media={MEDIA.welcome} alt="The top of Glinted's welcome page: Hear what you said. Find a better way to say it." className="gl-shot" eager />
              </div>
            </figure>
            <a className="gl-live" href={LIVE_URL} target="_blank" rel="noopener noreferrer">
              Try the live demo <ExternalArrow />
            </a>
          </section>

          {/* Problem */}
          <section id="problem" className="gl-section">
            <SectionHead eyebrow="Problem" title="“I should have said it better”">
              I journal to understand what I think and feel, and on paper my thoughts come together. Out loud they don’t always. I repeat
              words, lean on fillers and skip the setup a listener needs. The clearer version usually arrives after the conversation is
              over, with no way back to learn from it.
            </SectionHead>
            <MeantSaid />
            <h3 className="gl-h3 gl-gap">Where I lose people</h3>
            <p className="gl-body">I wrote down what happens when a story doesn’t land. These four became the first things Glinted listens for.</p>
            <ul className="gl-frictions">
              {FRICTIONS.map((f) => (
                <li key={f.title} style={{ "--hue": SIGNALS[f.signal].hue }}>
                  <p className="gl-friction-line">
                    <Tag info={SIGNALS[f.signal]} small />{" "}
                    {f.line.map((part, i) => (part.mark ? <mark key={i}>{part.mark}</mark> : <span key={i}>{part.text}</span>))}
                  </p>
                  <h4 className="gl-h4">{f.title}</h4>
                  <p className="gl-small">{f.body}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Direction */}
          <section id="direction" className="gl-section">
            <SectionHead eyebrow="Direction" title="Why this idea won">
              I explored a lot of ideas before this one. Glinted was the only one that passed all three of my tests.
            </SectionHead>
            <TestCards tests={TESTS} />
            <blockquote className="gl-statement">
              Loom and Wispr Flow hide how you talk. <span>Glinted shows you, so you get better at it.</span>
            </blockquote>
            <p className="gl-body">
              Its closest neighbors both use AI to clean up fillers so the output sounds polished. I wanted the opposite: keep the mess on
              purpose, so the speaker improves.
            </p>
            <div className="gl-compare" role="table" aria-label="How Glinted compares with Loom and Wispr Flow">
              <div className="gl-compare-row gl-compare-head" role="row">
                <span role="columnheader" />
                {COMPARE.cols.map((c) => <span key={c} role="columnheader">{c}</span>)}
              </div>
              {COMPARE.rows.map((r) => (
                <div key={r.label} className="gl-compare-row" role="row">
                  <span role="rowheader">{r.label}</span>
                  {r.cells.map((c, i) => <span key={i} role="cell" data-col={COMPARE.cols[i]}>{c}</span>)}
                </div>
              ))}
            </div>
          </section>

          {/* Research */}
          <section id="research" className="gl-section">
            <SectionHead eyebrow="Research" title="Three people, three sessions, three changes">
              I put the idea, and then the prototype, in front of three people over three days. Each conversation changed something specific
              in the product.
            </SectionHead>
            <ol className="gl-people">
              {RESEARCH.map((r) => (
                <li key={r.who}>
                  <p className="gl-kicker">{r.when}</p>
                  <h3 className="gl-h4">{r.who}</h3>
                  <p className="gl-quote">{r.quote}</p>
                  <div className="gl-changed">
                    <p className="gl-kicker">What it changed</p>
                    <p className="gl-small gl-ink">{r.changed}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="gl-caption">Quotes lightly trimmed from my interview recordings.</p>
          </section>

          {/* Designing */}
          <section id="designing" className="gl-section">
            <SectionHead eyebrow="Designing the experience" title="The hard part: measuring “articulate”">
              Articulation is subjective. My classmate told me pace has no right answer and a slow storyteller can be great. The grad student
              wanted a score to see if they were improving. Both were right, so instead of one standard of good, I let people choose what
              matters to them.
            </SectionHead>
            <PriorityDiagram />
            <Shot media={MEDIA.onboarding} alt="Glinted onboarding: three questions that suggest your priorities" caption="Onboarding: three questions, then priorities you can edit." />

            <h3 className="gl-h3 gl-gap">What Glinted listens for</h3>
            <p className="gl-body">
              Every flag comes from my own speech, and every flag explains itself, because my first interviewee’s main doubt was how it
              would know something was unclear. It never flags pace, pauses or volume.
            </p>
            <ul className="gl-signals">
              {Object.entries(SIGNALS).map(([key, s]) => (
                <li key={key}>
                  <Tag info={s} small />
                  <span className="gl-small">{s.meaning}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Product */}
          <section id="product" className="gl-section">
            <SectionHead eyebrow="The product" title="One loop: record, replay, rewrite">
              The whole product is one loop I could ship and test. Here’s how a single conversation moves through it.
            </SectionHead>
            <FeatureRows />

            <div className="gl-try">
              <p className="gl-eyebrow">Try a replay</p>
              <h3 className="gl-h3">Tap a flagged moment, then switch between the three ways to say it</h3>
              <p className="gl-body">
                This is one of the sample conversations from the live demo, with its real flags and rewrites. Each rewrite takes a different
                approach: give the setup first, name the actual feeling, or reach for an analogy. They show the same thought said more
                clearly, not a different person talking.
              </p>
              <Replay />
            </div>
          </section>

          {/* AI */}
          <section id="ai" className="gl-section">
            <SectionHead eyebrow="Building with AI" title="AI drafted fast. People decided what was right.">
              AI was part of every step, from ideation to the PRD, my Figma designs and the build. It got me to a working version quickly.
              Deciding what Glinted should be stayed with me and the people I tested with.
            </SectionHead>
            <Week days={WEEK} />
          </section>

          {/* Status */}
          <section id="status" className="gl-section">
            <SectionHead eyebrow="Where it stands" title="It runs today">
              Glinted is live with an interactive demo: recording, transcripts, flagged moments, rewrites, the Glint score and insights.
              Here’s what’s in beta, and what comes next.
            </SectionHead>
            <ol className="gl-status">
              {STATUS.map((s) => (
                <li key={s.stage}>
                  <span className={`gl-stage gl-stage--${s.stage.toLowerCase()}`}>{s.stage}</span>
                  <p className="gl-kicker">{s.caption}</p>
                  <ul>
                    {s.items.map((it) => (
                      <li key={it.title}>
                        <p className="gl-h4">{it.title}</p>
                        <p className="gl-small">{it.body}</p>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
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

            <div className="gl-close">
              <div className="gl-close-text">
                <p className="gl-close-line">Glinted helps me sound like myself, just clearer.</p>
                <a className="gl-button" href={LIVE_URL} target="_blank" rel="noopener noreferrer">
                  Try the live demo <ExternalArrow />
                </a>
              </div>
              <div className="gl-panel gl-panel--glow gl-panel--tight">
                <Anim media={MEDIA.demo} alt="Opening the Glinted demo from the welcome page" className="gl-shot" />
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
