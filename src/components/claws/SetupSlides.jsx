import { useRef, useState } from "react";
import { PICS } from "../../data/clawsRedesign.js";
import { useZoom } from "../Lightbox.jsx";

const SLIDES = [
  { media: PICS.modules, alt: "Structure of the three screens: EV 1 on the left, a fixed camera view in the center and EV 2 on the right", caption: "How the three screens are organized" },
  { media: PICS.whiteboard, alt: "Whiteboard sketch of three displays with a map, camera and dashboard", caption: "What belongs on each display" },
  { media: PICS.rig, alt: "Three monitors set up side by side as the rover displays", caption: "Checking it on the real setup" },
];

const Arrow = ({ d }) => <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d={d} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;

// Swipe on touch, arrows everywhere. Click a picture to see it large.
export default function SetupSlides() {
  const [on, setOn] = useState(0);
  const track = useRef(null);
  const zoom = useZoom();
  const go = (step) => {
    const el = track.current;
    const next = (on + step + SLIDES.length) % SLIDES.length;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: next * el.clientWidth, behavior: still ? "auto" : "smooth" });
  };
  return (
    <div className="cl-slides" role="group" aria-roledescription="slideshow" aria-label="From screen structure to the real setup">
      <div className="cl-slides-stage">
        <ul ref={track} className="cl-slides-track" onScroll={(e) => setOn(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
          {SLIDES.map(({ media, alt }, i) => (
            <li key={media.src} inert={i === on ? undefined : ""}>
              <img src={media.src} srcSet={media.srcSet} sizes={media.sizes} width={media.width} height={media.height} alt={alt} loading="lazy" decoding="async" {...zoom(media, alt)} />
            </li>
          ))}
        </ul>
        <button type="button" className="cl-slides-prev" aria-label="Previous picture" onClick={() => go(-1)}><Arrow d="M12 4 6 10l6 6" /></button>
        <button type="button" className="cl-slides-next" aria-label="Next picture" onClick={() => go(1)}><Arrow d="m8 4 6 6-6 6" /></button>
      </div>
      <div className="cl-slides-bar">
        <p className="gl-caption" aria-live="polite">{SLIDES[on].caption}</p>
        <span className="cl-slides-dots" aria-hidden="true">{SLIDES.map((x, i) => <i key={x.caption} className={i === on ? "is-on" : undefined} />)}</span>
      </div>
    </div>
  );
}
