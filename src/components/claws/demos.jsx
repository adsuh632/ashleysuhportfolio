import { useRef, useState } from "react";
import { LOWFI, QUESTIONS, VERSIONS } from "../../data/clawsRedesign.js";

// Arrow keys, Home and End move between tabs, as screen reader users expect.
function useTabKeys(count, setIndex) {
  const refs = useRef([]);
  const onKeyDown = (e, i) => {
    const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: count - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const n = (to + count) % count;
    setIndex(n);
    refs.current[n]?.focus();
  };
  return [refs, onKeyDown];
}

function Tabs({ id, label, items, index, setIndex, className = "" }) {
  const [refs, onKeyDown] = useTabKeys(items.length, setIndex);
  return (
    <div role="tablist" aria-label={label} className={`cl-tabs ${className}`}>
      {items.map((it, i) => (
        <button
          key={it}
          ref={(el) => { refs.current[i] = el; }}
          type="button"
          role="tab"
          id={`${id}-tab-${i}`}
          aria-controls={`${id}-panel`}
          aria-selected={i === index}
          tabIndex={i === index ? 0 : -1}
          className={i === index ? "is-active" : ""}
          onClick={() => setIndex(i)}
          onKeyDown={(e) => onKeyDown(e, i)}
        >
          {it}
        </button>
      ))}
    </div>
  );
}

// The FigJam board, one column at a time: pick a crew question and follow it down to NASA's requirement.
export function QuestionBoard() {
  const [i, setI] = useState(2);
  const q = QUESTIONS[i];
  const notes = [
    ["pain", "Pain point", q.pain],
    ["evidence", "Evidence", q.evidence],
    ["principle", "Design principle", q.principle],
    ["feature", "In the design", q.feature],
    ["nasa", "What NASA asked for", q.nasa || "No single requirement asks for this. It keeps the others true when data is late or wrong."],
  ];
  return (
    <div className="cl-board">
      <Tabs id="cl-q" label="Crew questions" items={QUESTIONS.map((x) => x.q)} index={i} setIndex={setI} />
      <div role="tabpanel" id="cl-q-panel" aria-labelledby={`cl-q-tab-${i}`} className="cl-notes">
        {notes.map(([k, label, text]) => (
          <div key={k} className={`cl-note cl-note--${k}`}>
            <p className="cl-note-label">{label}</p>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Eight versions, one at a time, each with what it was and why it changed.
export function Versions() {
  const [i, setI] = useState(0);
  const v = VERSIONS[i];
  return (
    <div className="cl-versions">
      <Tabs id="cl-v" label="Versions" items={VERSIONS.map((x) => x.tag)} index={i} setIndex={setI} />
      <div role="tabpanel" id="cl-v-panel" aria-labelledby={`cl-v-tab-${i}`}>
        <div className="cl-stage">
          <img src={v.media.src} width={v.media.width} height={v.media.height} alt={`${v.tag}: ${v.title}`} loading="lazy" decoding="async" />
        </div>
        <div className="cl-version-text">
          <h3 className="gl-h4">{v.title}</h3>
          <p className="gl-small">{v.was}</p>
          <div>
            <p className="gl-kicker">{v.next ? "Why it changed" : "Why it stayed"}</p>
            <p className="gl-small gl-ink">{v.next || "The map never moves, and each astronaut sees only what’s theirs."}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Low-fidelity ideas for three parts of the screen, with what each did well and what it cost.
export function LowFi() {
  const [g, setG] = useState(0);
  const [i, setI] = useState(0);
  const group = LOWFI[g];
  const idea = group.ideas[i];
  const pickGroup = (n) => { setG(n); setI(LOWFI[n].pick ?? 0); };
  return (
    <div className="cl-lowfi">
      <Tabs id="cl-l" label="Part of the screen" items={LOWFI.map((x) => `${x.label} (${x.ideas.length})`)} index={g} setIndex={pickGroup} />
      <div role="tabpanel" id="cl-l-panel" aria-labelledby={`cl-l-tab-${g}`}>
        <p className="gl-h3 cl-ask">{group.ask}</p>
        <div className="cl-lowfi-main">
          <div className={`cl-stage cl-stage--light cl-stage--${group.shape}`}>
            <img src={`/images/claws/lf-${group.key}-${i + 1}.webp`} alt={`Wireframe: ${idea.t}`} loading="lazy" decoding="async" />
          </div>
          <div className="cl-lowfi-side">
            <ul>
              {group.ideas.map((x, n) => (
                <li key={x.t}>
                  <button type="button" aria-pressed={n === i} className={n === i ? "is-active" : ""} onClick={() => setI(n)}>
                    <span>{x.t}</span>
                    {n === group.pick ? <span className="cl-pick">Chosen</span> : null}
                  </button>
                </li>
              ))}
            </ul>
            <div className="cl-tradeoff" aria-live="polite">
              <p className="gl-small"><strong>Works well.</strong> {idea.good}</p>
              <p className="gl-small"><strong>Costs.</strong> {idea.cost}</p>
            </div>
          </div>
        </div>
        <p className="gl-body cl-outcome">{group.outcome}</p>
      </div>
    </div>
  );
}
