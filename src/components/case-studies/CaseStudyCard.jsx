import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { distance, stagger, transition, viewport } from "../../motion/tokens.js";

// Image-first card: the screenshot sits on a soft tinted panel, then a small
// eyebrow, the title, the tags as one quiet line, and a text link.

const SIZES = {
  half: "(min-width: 1380px) 560px, (min-width: 768px) 40vw, 90vw",
  full: "(min-width: 1380px) 900px, (min-width: 768px) 70vw, 90vw",
};

function Arrow() {
  return (
    <svg className="cs-arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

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
  const { title, company, year, link, newTab, accent, tags, image, hoverImage, cta = "View case study" } = project;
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
        className={`cs-card cs-card--${span}${hoverImage ? "" : " cs-card--lift"}`}
        style={{ "--accent": accent }}
      >
        <div className="cs-panel">
          <div className="cs-frame" style={{ aspectRatio: `${image.width} / ${image.height}` }}>
            <Preview image={image} sizes={SIZES[span]} />
            {hoverImage ? <Preview image={hoverImage} sizes={SIZES[span]} hover /> : null}
          </div>
        </div>
        <div className="cs-text">
          <p className="cs-eyebrow">{[company, year].filter(Boolean).join(" · ")}</p>
          <h2 className="cs-title">{title}</h2>
          {tagList.length ? <p className="cs-tags">{tagList.join(" · ")}</p> : null}
          <span className="cs-cta"><span className="cs-cta-label" data-label={cta}>{cta}</span><Arrow /></span>
        </div>
      </Link>
    </motion.li>
  );
}
