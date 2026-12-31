import { FRICTIONS, SIGNALS } from "../../data/glinted.js";
import { Tag } from "./parts.jsx";

// Each habit as a row: the signal, the flagged line I said, then the reason.
export default function Frictions() {
  return (
    <ul className="gl-frictions">
      {FRICTIONS.map((f) => (
        <li key={f.title} style={{ "--hue": SIGNALS[f.signal].hue }}>
          <Tag info={SIGNALS[f.signal]} small />
          <span className="gl-friction-line">
            “{f.line.map((part, i) => (part.mark ? <mark key={i}>{part.mark}</mark> : <span key={i}>{part.text}</span>))}”
          </span>{" "}
          <span className="gl-friction-why"><i aria-hidden="true">→</i>{f.body}</span>
        </li>
      ))}
    </ul>
  );
}
