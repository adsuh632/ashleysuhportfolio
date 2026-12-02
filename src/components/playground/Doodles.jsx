// Small hand-drawn style stickers used in the landing headline and sticker board.
// All decorative: aria-hidden, sized by the parent's font-size (1em boxes).

export function Star({ color = "currentColor", points = 5, ...rest }) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? 48 : 22;
    const a = (Math.PI / points) * i - Math.PI / 2;
    pts.push(`${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`);
  }
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...rest}>
      <polygon points={pts.join(" ")} fill={color} stroke={color} strokeWidth="8" strokeLinejoin="round" />
    </svg>
  );
}

export function Sparkle({ color = "currentColor", ...rest }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...rest}>
      <path d="M50 4C54 34 66 46 96 50 66 54 54 66 50 96 46 66 34 54 4 50 34 46 46 34 50 4Z" fill={color} />
    </svg>
  );
}

export function Flower({ color = "#f4a6c8", center = "#ffd25e", ...rest }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...rest}>
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="50" cy="27" rx="17" ry="23" fill={color} transform={`rotate(${r} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="13" fill={center} />
    </svg>
  );
}

export function Coffee(props) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...props}>
      <path d="M40 10c-6 8 6 12 0 20M56 8c-6 8 6 12 0 20" stroke="#b9a89a" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M78 46h4a10 10 0 0 1 0 20h-6" stroke="#e9e2d8" strokeWidth="7" fill="none" />
      <path d="M18 36h62l-6 46a10 10 0 0 1-10 9H34a10 10 0 0 1-10-9Z" fill="#f4efe7" stroke="#d8cfc2" strokeWidth="2" />
      <path d="M22 40h54" stroke="#7a4b2e" strokeWidth="7" strokeLinecap="round" />
      <path d="M38 62c4-6 18-6 22 0-4 6-18 6-22 0Z" fill="#e7a1a1" />
    </svg>
  );
}

export function Magnifier(props) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...props}>
      <path d="M62 64l24 24" stroke="#3b3b45" strokeWidth="12" strokeLinecap="round" />
      <circle cx="42" cy="42" r="28" fill="#cfe6ff" fillOpacity=".7" stroke="#c9a24a" strokeWidth="8" />
      <path d="M28 34a16 16 0 0 1 12-10" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Pill(props) {
  return (
    <svg viewBox="0 0 120 50" aria-hidden="true" {...props}>
      <rect x="3" y="5" width="114" height="40" rx="20" fill="#f6dcc6" />
      <path d="M60 5h37a20 20 0 0 1 0 40H60Z" fill="#c4384b" />
      <rect x="10" y="11" width="96" height="7" rx="3.5" fill="#fff" opacity=".55" />
    </svg>
  );
}

export function Pencil(props) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...props}>
      <g transform="rotate(-40 50 50)">
        <rect x="16" y="40" width="58" height="20" rx="3" fill="#59b36b" />
        <rect x="16" y="40" width="58" height="7" fill="#7fd08f" />
        <rect x="8" y="40" width="12" height="20" rx="3" fill="#f2a7b5" />
        <path d="M74 40l18 10-18 10Z" fill="#f2d3a5" />
        <path d="M86 46.6l6 3.4-6 3.4Z" fill="#333" />
      </g>
    </svg>
  );
}
