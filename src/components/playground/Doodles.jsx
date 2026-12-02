// Sparkle used by the landing headline picture bursts.

export function Sparkle({ color = "currentColor", ...rest }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...rest}>
      <path d="M50 4C54 34 66 46 96 50 66 54 54 66 50 96 46 66 34 54 4 50 34 46 46 34 50 4Z" fill={color} />
    </svg>
  );
}
