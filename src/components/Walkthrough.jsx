import { useEffect, useRef, useState } from "react";
import "./Walkthrough.css";

const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
// Recorded from the Tinu prototype. Each needs <name>-walkthrough.mp4 and -poster.webp in /images/tinu.
const ALT = {
  cover: "The Tinu AI dashboard: opening the AI chatbot, asking why cyber insurance went up, and getting the note the team wrote",
  dashboard: "The dashboard: writing why Cloud Services went up, adding a category and a team, and saving the entry, then filtering previous entries and opening one in full",
  chatbot: "AI chatbot: asking why cyber insurance went up, getting the note the team wrote, then opening the full entry",
  plugin: "The Tinu AI plugin in Excel: it detects the November file, fills in 12 entries with 3 flagged for a person, then explains why the insurance number changed with a note from the team",
};

// What each one is about, shown in the band across the top.
const LINE = {
  dashboard: "Write down the reason behind a number, and find it again later.",
  chatbot: "Ask why a number changed, and get the note your team wrote.",
  plugin: "Fill in the month's numbers and see the reasons without leaving Excel.",
};

// One feature, start to finish. It plays only while on screen.
// cover: the clip at the top of the page. The interface on a laptop: no band, no captions, loaded right away.
export default function Walkthrough({ name, radius, cover = false }) {
  const [playing, setPlaying] = useState(() => !reduced());
  const video = useRef(null);
  const src = `/images/tinu/${name}-walkthrough`;

  useEffect(() => {
    const v = video.current;
    if (!playing) { v.pause(); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.5 });
    io.observe(v);
    return () => io.disconnect();
  }, [playing]);

  return (
    <section className={`walk-card${cover ? " walk-card--cover" : ""}`} style={{ borderRadius: radius }}>
      {cover ? null : <h3>{LINE[name]}</h3>}
      <div className="walk">
        <video ref={video} src={`${src}.mp4`} poster={`${src}-poster.webp`} width="1920" height="1080" aria-label={ALT[name]} role="img" muted loop playsInline preload={cover && playing ? "auto" : "none"} />
        <button type="button" aria-label={playing ? "Pause walkthrough" : "Play walkthrough"} onClick={() => setPlaying((p) => !p)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={playing ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4l13 8-13 8z"} /></svg>
        </button>
      </div>
    </section>
  );
}
