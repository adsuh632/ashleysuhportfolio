import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import Slot from "../claws/Slot.jsx";
import { distance, stagger, transition, viewport } from "../../motion/tokens.js";

// Image-first card: the screenshot sits on a soft tinted panel, then a small
// eyebrow, the title and the tags as one quiet line. On hover the title takes
// the case study's own color.

const SIZES = {
  half: "(min-width: 1780px) 780px, (min-width: 768px) 45vw, 90vw",
  full: "(min-width: 1780px) 1600px, 90vw",
};

// image.animatedSrc: optional animated version, used unless Reduce Motion is on.
function Preview({ image, sizes, hover = false }) {
  const reduce = useReducedMotion();
  const { crop, width, height } = image;
  const src = image.animatedSrc && !reduce ? image.animatedSrc : image.src;
  const zoom = crop && {
    inset: "auto",
    width: `${(width / crop.w) * 100}%`,
    height: "auto",
    maxWidth: "none",
    left: `${(-crop.x / crop.w) * 100}%`,
    top: `${(-crop.y / crop.h) * 100}%`,
  };
  return (
    <img
      style={zoom}
      className={hover ? "cs-img cs-img--hover" : "cs-img"}
      src={src}
      srcSet={image.srcSet}
      sizes={image.srcSet ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt=""
      loading="lazy"
      decoding="async"
    />
  );
}

export default function CaseStudyCard({ project, index = 0 }) {
  const { title, company, year, link, newTab, accent, hoverColor, tags, image, hoverImage, hoverVideo } = project;
  const video = useRef(null);
  const reduce = useReducedMotion();
  const play = () => { const v = video.current; if (v) { v.currentTime = 0; v.play().catch(() => {}); } };
  const stop = () => video.current?.pause();
  const hoverHandlers = hoverVideo && !reduce
    ? { onPointerEnter: (e) => { if (e.pointerType === "mouse") play(); }, onPointerLeave: stop, onFocus: (e) => { if (e.currentTarget.matches(":focus-visible")) play(); }, onBlur: stop }
    : {};
  const span = project.span === "full" ? "full" : "half";
  const tagList = (Array.isArray(tags) ? tags : (tags || "").split(",")).map((t) => t.trim()).filter(Boolean);
  return (
    <motion.li
      className={`cs-cell cs-cell--${span}`}
      data-no-reveal=""
      initial={{ opacity: 0, y: distance.lg }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ ...transition.reveal, delay: (index % 2) * stagger.children }}
    >
      <Link
        to={link}
        {...(newTab ? { target: "_blank", rel: "noopener" } : {})}
        {...hoverHandlers}
        className={`cs-card cs-card--${span}${hoverImage ? "" : " cs-card--lift"}`}
        style={{ "--accent": accent, "--hover-light": hoverColor?.light, "--hover-dark": hoverColor?.dark }}
      >
        <div className="cs-panel">
          <div className="cs-frame" style={{ aspectRatio: `${image.width} / ${image.height}` }}>
            <Preview image={image} sizes={SIZES[span]} />
            {hoverImage ? <Preview image={hoverImage} sizes={SIZES[span]} hover /> : null}
            {hoverVideo && !reduce ? <video ref={video} className="cs-img cs-img--hover" src={hoverVideo} muted playsInline preload="none" aria-hidden="true" tabIndex={-1} /> : null}
          </div>
        </div>
        <div className="cs-text">
          <p className="cs-eyebrow">{[company, year].filter(Boolean).join(" · ")}</p>
          <h2 className="cs-title">{project.id === "nasa-suits" ? <Slot id="homeTitle">{title}</Slot> : title}</h2>
          {tagList.length ? <p className="cs-tags">{tagList.join(" · ")}</p> : null}
        </div>
      </Link>
    </motion.li>
  );
}
