import "./JumpToSolution.css";

// "Jump to final solution" under a case study's cover.
const scrollToSection = (id) => {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: still ? "auto" : "smooth" });
};

export default function JumpToSolution({ id, go = scrollToSection, muted }) {
  return (
    <a href={`#${id}`} className="jump" style={{ "--jump-muted": muted }} onClick={(e) => { e.preventDefault(); go(id); }}>
      Jump to final solution
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 4v12M5 11l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </a>
  );
}
