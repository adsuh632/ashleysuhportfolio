import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { useZoom } from "../Lightbox.jsx";

// Small shared pieces for the Glinted case study.

// True when the viewport is at least `px` wide (kept in sync on resize).
export function useMinWidth(px) {
  const query = `(min-width: ${px}px)`;
  const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

// A muted, looping screen recording (mp4). It loads and plays only while on screen.
function Clip({ media, alt, still, eager }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (still) { v.pause(); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, [still, media.video]);
  return (
    <video ref={ref} src={media.video} poster={media.poster} width={media.width} height={media.height} aria-label={alt} role="img" muted loop playsInline preload={eager && !still ? "auto" : "none"} />
  );
}

// An animated product recording. With Reduce Motion on it shows a still frame,
// with a button to play the animation on request.
export function Anim({ media, alt, className = "", eager = false }) {
  const reduce = useReducedMotion();
  const [play, setPlay] = useState(false);
  const still = reduce && !play;
  const zoom = useZoom();
  return (
    <span className={`gl-anim ${className}`} style={{ aspectRatio: `${media.width} / ${media.height}` }}>
      <span className="gl-anim-media" {...zoom(media, alt)}>
      {media.video ? (
        <Clip media={media} alt={alt} still={still} eager={eager} />
      ) : (
        <img
          src={still ? media.poster : media.src}
          width={media.width}
          height={media.height}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      )}
      </span>
      {reduce ? (
        <button type="button" className="gl-anim-toggle" onClick={() => setPlay((p) => !p)}>
          {play ? "Pause" : "Play"}
        </button>
      ) : null}
    </span>
  );
}

// Product recording inside a soft framed panel, like the other case studies.
export function Shot({ media, alt, caption, glow = false, eager = false }) {
  return (
    <figure className="gl-figure">
      <div className={`gl-panel${glow ? " gl-panel--glow" : ""}`}>
        <Anim media={media} alt={alt} className="gl-shot" eager={eager} />
      </div>
      {caption ? <figcaption className="gl-caption">{caption}</figcaption> : null}
    </figure>
  );
}

// Visible marker for content that still needs Ashley's input.
export function Placeholder({ children, block = false }) {
  const Tag = block ? "div" : "span";
  return (
    <Tag className={`gl-placeholder${block ? " gl-placeholder--block" : ""}`}>
      <span className="gl-placeholder-tag">Placeholder</span> {children}
    </Tag>
  );
}

export function SectionHead({ eyebrow, title, children }) {
  return (
    <header className="gl-head">
      <p className="gl-eyebrow">{eyebrow}</p>
      <h2 className="gl-h2">{title}</h2>
      {children ? <p className="gl-body">{children}</p> : null}
    </header>
  );
}

export function Tag({ info, small = false }) {
  return (
    <span className={`gl-tag${small ? " gl-tag--sm" : ""}`} style={{ "--hue": info.hue }}>
      <span className="gl-tag-dot" aria-hidden="true" />
      {info.label}
    </span>
  );
}

// Left rail: back to projects, reading progress and the section list.
export function CaseProgress({ sections }) {
  const [pct, setPct] = useState(0);
  const [active, setActive] = useState(sections[0].id);
  const reduce = useReducedMotion();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const article = document.querySelector(".gl-article");
      if (!article) return;
      const r = article.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const done = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      setPct(Math.round(done * 100));
      let current = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) current = s.id;
      }
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [sections]);

  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <nav className="gl-rail" aria-label="Case study sections" data-no-reveal="">
      <Link to="/#work" className="gl-back">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Projects
      </Link>
      <div className="gl-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${pct / 100})` }} />
      </div>
      <p className="gl-progress-label">{100 - pct}% left</p>
      <ol className="gl-toc">
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} onClick={(e) => go(e, s.id)} className={active === s.id ? "is-active" : ""} aria-current={active === s.id ? "true" : undefined}>
              {s.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
