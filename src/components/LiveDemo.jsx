import "./LiveDemo.css";

const TINU_URL = "https://tinu-prototype.vercel.app/";

function DemoLink({ className, url = TINU_URL }) {
  return (
    <a className={className} href={url} target="_blank" rel="noopener noreferrer">
      Try the live demo
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5 11 11 5M6 4.5h5.5V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </a>
  );
}

const vars = (c) => ({ "--live-ink": c.text, "--live-bg": c.background, "--live-surface": c.surface, "--live-line": c.border, "--live-accent": c.progress });

// Under every case study's cover: the live demo, if there is one (url={null} if not), and "Jump to final solution".
export function LiveRow({ colors, url = TINU_URL, children }) {
  return <div className="live-row" style={vars(colors)}>{url && <DemoLink className="live-link" url={url} />}{children}</div>;
}

// Tinu AI's closing card, after the lessons. Laid out like Glinted's (.gl-close in Glinted.css).
export function LiveClose({ colors }) {
  return (
    <div className="live-close" style={vars(colors)}>
      <div>
        <p>A shared memory for the reasons behind financial decisions.</p>
        <DemoLink className="live-button" />
      </div>
      <img src="/images/tinu/home-1024.webp" alt="The Tinu AI dashboard on a laptop, showing previous context entries" loading="lazy" decoding="async" />
    </div>
  );
}
