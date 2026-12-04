import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ArrowUpRight from "./ArrowUpRight.jsx";
import useBreakpoint from "../useBreakpoint.js";
import "./Footer.css";

const PORTRAIT = "/images/4kGtKswWVxeUn5jZqbY1ioQrUSA.webp";
const PORTRAIT_SET =
  "/images/4kGtKswWVxeUn5jZqbY1ioQrUSA-512.avif 512w,/images/4kGtKswWVxeUn5jZqbY1ioQrUSA.webp 800w";
const EMAIL = "mailto:ashdsuh@gmail.com";
const LINKEDIN = "https://linkedin.com/in/ashleydsuh";
const TEXT = "var(--token-8303387e-d4c2-4989-af33-54d2c870c7ac, rgb(47, 47, 47))";

// Hover on the portrait link: spring scale to 0.9 (Framer whileHover)
const hoverScale = { scale: 0.9, transition: { type: "spring", bounce: 0.2, duration: 0.4 } };

// LinkedIn + email as round icon buttons (same glyphs as the nav)
function ContactIcons({ className = "" }) {
  return (
    <div className={`ft-icons ${className}`}>
      <a className="ft-icon" href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.83v1.5h.05c.53-1 1.84-1.85 3.78-1.85 4.04 0 4.79 2.5 4.79 5.75v5.6h-4v-4.97c0-1.18-.02-2.7-1.65-2.7-1.65 0-1.9 1.29-1.9 2.62v5.05h-4v-11Z" />
        </svg>
      </a>
      <a className="ft-icon" href={EMAIL} aria-label="Email ashdsuh@gmail.com">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5.5" width="18" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="m3.8 7 8.2 6 8.2-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  );
}

export default function Footer() {
  const bp = useBreakpoint();

  if (bp === "phone") {
    return (
      <footer className="ft ft--phone" data-no-reveal>
        <div className="ft-phone-nav">
          <p className="ft-title-phone">So many ideas, so little time…</p>
          <div className="ft-phone-links">
            <ContactIcons />
            <img className="ft-portrait" src={PORTRAIT} srcSet={PORTRAIT_SET} sizes="137px" alt="" style={{ width: 137, height: 100 }} />
            <a className="ft-row5" href={LINKEDIN} target="_blank" rel="noopener">
              <p className="ft-linktext ft-14"><span className="ft-link">More about me</span></p>
              <ArrowUpRight color={TEXT} />
            </a>
          </div>
        </div>
        <p className="ft-copy ft-copy--phone">Copyright © 2026 Ashley Suh</p>
      </footer>
    );
  }

  const tablet = bp === "tablet";
  return (
    <footer className="ft" data-no-reveal>
      <div className="ft-top">
        <div className="ft-nav">
          <div className="ft-col">
            <div className="ft-row10">
              <div className="ft-left">
                <p className="ft-title">So many ideas, so little time…</p>
                <div className="ft-links">
                  <ContactIcons />
                </div>
              </div>
              <Link to="/resume/" className="ft-portrait-link">
                <motion.div className="ft-portrait-wrap" whileHover={hoverScale}>
                  <img
                    className="ft-portrait"
                    src={PORTRAIT}
                    srcSet={PORTRAIT_SET}
                    sizes={tablet ? "174px" : "213px"}
                    alt=""
                    style={tablet ? { width: 174, height: 119 } : { width: 213, height: 140 }}
                  />
                  <div className="ft-row5 ft-stretch">
                    <p className="ft-linktext ft-16"><span className="ft-link">More about me</span></p>
                    <ArrowUpRight color={TEXT} />
                  </div>
                </motion.div>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <p className="ft-copy">Copyright © 2026 Ashley Suh</p>
    </footer>
  );
}
