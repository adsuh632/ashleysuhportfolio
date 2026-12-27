import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import "./Lightbox.css";

// Click any image or clip in a case study to see it large. Wrap the page in <Lightbox>,
// pan: on small screens, wide images open larger than the screen and scroll sideways, so small text can be read.
// Then spread useZoom()(media, alt) onto the image, or onto the element around a clip.
const ZoomContext = createContext(null);

export function useZoom() {
  const open = useContext(ZoomContext);
  return (media, alt) => open ? {
    role: "button",
    tabIndex: 0,
    "aria-label": `Expand: ${alt}`,
    "data-zoom": "",
    onClick: () => open({ media, alt }),
    onKeyDown: (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      open({ media, alt });
    },
  } : {};
}

export default function Lightbox({ children, pan = false }) {
  const [item, setItem] = useState(null);
  const dialog = useRef(null);
  const open = useCallback((next) => setItem(next), []);
  useEffect(() => {
    if (!item) return undefined;
    dialog.current.showModal();
    const before = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = before; };
  }, [item]);
  const close = () => dialog.current?.close();
  const ratio = item ? item.media.width / item.media.height : 1;
  return (
    <ZoomContext.Provider value={open}>
      {children}
      {item ? (
        <dialog ref={dialog} className={`lb${pan ? " lb--pan" : ""}`} aria-label={item.alt} onClose={() => setItem(null)} onClick={close}>
          <div className="lb-box" style={{ "--ratio": ratio }}>
            {item.media.video ? (
              <video src={item.media.video} poster={item.media.poster} aria-label={item.alt} autoPlay muted loop playsInline controls onClick={(e) => e.stopPropagation()} />
            ) : (
              <img src={item.media.src} width={item.media.width} height={item.media.height} alt={item.alt} />
            )}
          </div>
          <button type="button" className="lb-close" aria-label="Close" autoFocus>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </dialog>
      ) : null}
    </ZoomContext.Provider>
  );
}
