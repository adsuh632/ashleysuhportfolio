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




