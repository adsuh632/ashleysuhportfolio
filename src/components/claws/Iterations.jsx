import { useRef, useState } from "react";
import { PICS, VERSIONS } from "../../data/clawsRedesign.js";
import { useZoom } from "../Lightbox.jsx";

const ALT = "All six designs side by side: V1, its left and right screens, v2.0, Focus, and the final Systems design";

// One image of all six designs. Pointing at a screen shows only its description, underneath.
// Click enlarges the image. On touch, the first tap shows the description and the second enlarges.
export default function Iterations() {
  const [on, setOn] = useState(null);
  const first = useRef(false); // was this press the first touch on that screen?
  const zoom = useZoom();
  const media = PICS.iterations;
  const open = zoom(media, ALT);
  return (
    <figure className="cl-pic cl-iter">
      <div className="cl-iter-board">
        <picture>
          <source media="(max-width: 639px)" srcSet={media.phone.src} width={media.phone.width} height={media.phone.height} />
          <img src={media.src} srcSet={media.srcSet} sizes={media.sizes} width={media.width} height={media.height} alt={ALT} loading="lazy" decoding="async" />
        </picture>
        <div className={`cl-iter-zones${on === null ? "" : " is-on"}`} onPointerLeave={(e) => { if (e.pointerType === "mouse") setOn(null); }}>
          {VERSIONS.map((v, i) => (
            <button
              key={v.tag}
              type="button"
              className={on === i ? "is-on" : undefined}
              aria-label={`${v.tag}: ${v.next} Enlarge image.`}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(i); }}
              onPointerDown={(e) => { first.current = e.pointerType !== "mouse" && on !== i; }}
              onFocus={() => setOn(i)}
              onBlur={() => setOn(null)}
              onClick={(e) => { setOn(i); if (first.current) first.current = false; else open.onClick(e); }}
            />
          ))}
        </div>
      </div>
      <figcaption className="cl-iter-text" aria-hidden="true">
        <p className={on === null ? "is-on" : undefined}>
          <span className="cl-iter-mouse">Hover over a screen to read about it.</span>
          <span className="cl-iter-touch">Tap a screen to read about it. Tap again to enlarge.</span>
        </p>
        {VERSIONS.map((v, i) => <p key={v.tag} className={on === i ? "is-on" : undefined}><b>{v.tag}</b> {v.next}</p>)}
      </figcaption>
    </figure>
  );
}
