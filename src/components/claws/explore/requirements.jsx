import { useState } from "react";
import { REQUIREMENTS } from "../../../data/clawsRedesign.js";

// B: pick a requirement and see where it ended up on the final screen.
// Boxes are left, top, width, height in % of the 1130 x 637 dashboard. null: it lives on the center camera screen instead.
const SPOTS = [[1.3, 15.1, 65.8, 82.6], null, [83.300, 21, 15.200, 25.200], [8.800, 30.900, 17, 29.500], [67.900, 48, 30.800, 11], [1.900, 20.300, 56, 6.900], [68.300, 21, 14.800, 25.200]];
export function OnScreen() {
  const [i, setI] = useState(0);
  const x = REQUIREMENTS[i];
  const b = SPOTS[i];
  return (
    <div className="xr-screen">
      <div className="xr-stage">
        {b ? <img src="/images/claws/pr-screen.webp" width="1800" height="1015" alt={`Final dashboard, with ${x.t} highlighted`} /> : <img src="/images/claws/v1-camera.webp" width="1534" height="863" alt="Center display: the live camera view for driving" />}
        {b ? <i aria-hidden="true" style={{ left: `${b[0]}%`, top: `${b[1]}%`, width: `${b[2]}%`, height: `${b[3]}%` }} /> : null}
      </div>
      <div className="xr-side">
        <ul>
          {REQUIREMENTS.map((r, n) => (
            <li key={r.t}><button type="button" aria-pressed={n === i} onClick={() => setI(n)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setI(n); }} onFocus={() => setI(n)}>{r.t}</button></li>
          ))}
        </ul>
        <p className="gl-small" aria-live="polite">{i === 0 ? <strong>Core requirement. </strong> : null}{i === 0 ? "Crew, search area, hazards and timers." : x.d}{b ? null : " It has its own display, in the center."}</p>
      </div>
    </div>
  );
}

// C: NASA's own priority for each one (requirements 1a to 7d in the 2025-26 mission description).
const SHALL = ["Live 2D map", "Rover control", "Spacesuit state", "LTV beacon data", "Task procedures", "Autonomous navigation", "Power and life support", "Warnings with a next step", "Mission timer"];
const MAY = ["Crew biomedical data", "Crew location and paths"];
const Check = () => <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m4 10.500 4 4 8-9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
export function Priority() {
  return (
    <div className="xr-prio">
      <section>
        <h4><b>Shall</b> Required</h4>
        <ul>{SHALL.map((t) => <li key={t}><Check />{t}</li>)}</ul>
      </section>
      <section className="xr-may">
        <h4><b>May</b> Stretch</h4>
        <ul>{MAY.map((t) => <li key={t}><Check />{t}</li>)}</ul>
      </section>
    </div>
  );
}

// D: the map as the largest tile, then one icon and a few words each.
const TILES = [
  ["Rover control", "Drive it in DUST", "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM3.500 10.500 10 12M20.500 10.500 14 12M12 14v7"],
  ["Spacesuit telemetry", "Suit state, crew health", "M3 13h4l2-6 4 11 2.500-7 1 2H21"],
  ["LTV telemetry", "Lost vehicle’s beacon", "M12 13a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3zM12 13v8M8 15.500a5.700 5.700 0 0 1 0-8M16 7.500a5.700 5.700 0 0 1 0 8M5 18a9.500 9.500 0 0 1 0-13M19 5a9.500 9.500 0 0 1 0 13"],
  ["Task procedures", "Always easy to reach", "M4 6.500l1.500 1.500L8 5M4 12.500 5.500 14 8 11M4 18.500 5.500 20 8 17M11.500 6.500H20M11.500 12.500H20M11.500 18.500H20"],
  ["Autonomous navigation", "Best path, obstacles", "M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 18h7a3.500 3.500 0 0 0 0-7H9a3 3 0 0 1 0-6h7"],
  ["Resource use", "Power and life support", "M3 8h15v8H3zM18 10.500h2.500v3H18M6 11v2M9 11v2"],
];
export function Tiles() {
  return (
    <ul className="xr-tiles">
      <li className="xr-map"><img src="/images/claws/pr-map.webp" width="1200" height="761" alt="" /><p>Core requirement</p><h4>Live 2D map</h4><span>Crew, search area, hazards and points of interest</span></li>
      {TILES.map(([t, d, p]) => (
        <li key={t}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={p} /></svg>
          <h4>{t}</h4><span>{d}</span>
        </li>
      ))}
    </ul>
  );
}
