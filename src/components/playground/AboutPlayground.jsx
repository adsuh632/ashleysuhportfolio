import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ease } from "../../motion/tokens.js";
import { PLAYGROUND } from "../../data/aboutPlayground.js";
import "./AboutPlayground.css";

// About page playground: the pictures that used to sit in folders, with the iPod as one of the
// objects. Hover a picture for a note; click it to open it bigger (it grows out of its spot).
// Pictures are held on with Ashley's washi tapes. Default: messy desk, prints.
// Layouts and picture styles can be compared locally with an on-page options tab (dev only):
// ?pl=desk|constellation|grid|notebook|sentence|clothesline and ?ps=objects|prints|clean.

const CANVAS = 1000 / 740; // canvas width / height for the free-form layouts
const IPOD_RATIO = 1.42; // the iPod's height / width
const BY_ID = Object.fromEntries(PLAYGROUND.map((it) => [it.id, it]));
// Folders from the old About page. On the desk, these pictures live inside them.
const FOLDERS = [
  { id: "reads", label: "Reads", icon: "/images/EDqwhhZXEcB3zE2URxfUWfdYY4-1024.webp", note: "My reading list", items: ["fourth-wing", "grit", "pachinko"] },
  { id: "film", label: "Film", icon: "/images/nZV4icKCcyFevtVHfxeVKiOMj0-1024.avif", note: "Paris and Japan", items: ["eiffel", "garden", "pagoda"] },
  { id: "explorations", label: "Explorations", icon: "/images/UeHONeq6fnD9X7t07616W7E2rI.avif", ratio: 460 / 550, note: "Things I've built and tested", items: ["breadboard", "headset", "team"] },
];
const IN_FOLDER = new Set(FOLDERS.flatMap((f) => f.items));
// Where the pictures sit, in their own widths: peeking out of the folder, or fanned out above it.
const PEEK = [{ x: "-30%", y: "-62%", rotate: -12, scale: 0.66 }, { x: "0%", y: "-74%", rotate: 0, scale: 0.66 }, { x: "30%", y: "-62%", rotate: 12, scale: 0.66 }];
const FAN = [{ x: "-108%", y: "-118%", rotate: -8, scale: 1 }, { x: "0%", y: "-138%", rotate: 0, scale: 1 }, { x: "108%", y: "-118%", rotate: 8, scale: 1 }];

// Free-form layouts: x, y = centre (%), w = width (% of the canvas), r = tilt (deg).
// Messy desk, organized in zones: the iPod on the left, the folders in a row across the top,
// and the everyday photos in two loose rows underneath.
const DESK = {
  ipod: [14, 49, 23, -3],
  reads: [41, 29, 10, -4], film: [63, 27, 10, 3], explorations: [85, 29, 9.5, -3],
  cilantro: [40, 59, 9, -5], husky: [56, 57, 14, 4], cake: [72, 60, 9, -6], polaroids: [88, 56, 14, 5],
  run: [40, 84, 9, 4], dock: [56, 84, 14, -4], matcha: [72, 85, 9, 6], city: [88, 84, 9, -5],
};
const CONSTELLATION = {
  ipod: [50, 50, 20, 0],
  "fourth-wing": [8, 15, 7, 0], grit: [20, 9, 7, 0], pachinko: [33, 16, 7, 0], garden: [64, 10, 11, 0],
  pagoda: [82, 15, 11, 0], eiffel: [94, 34, 6, 0], cake: [8, 41, 7, 0], city: [34, 33, 6, 0],
  cilantro: [21, 50, 7, 0], husky: [80, 46, 11, 0], matcha: [94, 64, 6, 0], breadboard: [10, 72, 7, 0],
  run: [25, 80, 7, 0], dock: [41, 89, 11, 0], headset: [60, 86, 7, 0], team: [72, 76, 7, 0], polaroids: [86, 86, 11, 0],
};
// Notebook: like files dropped on a notebook page (the page leaves room for the spiral and tabs)
const NOTEBOOK = {
  ipod: [48, 50, 19, 0],
  "fourth-wing": [12, 17, 7, -2], grit: [22, 17, 7, 2], pachinko: [32, 17, 7, -1], garden: [64, 14, 12, 1],
  pagoda: [80, 15, 10, -2], eiffel: [12, 47, 7, 1], city: [22, 47, 7, -2], cake: [31, 47, 6, 3],
  headset: [64, 44, 7, 0], breadboard: [74, 44, 7, -2], team: [84, 46, 7, 2],
  run: [12, 79, 7, -1], cilantro: [22, 79, 7, 2], matcha: [31, 80, 6, -2],
  husky: [61, 80, 10, 1], dock: [74, 82, 10, -1], polaroids: [87, 80, 9, 2],
};
// Clothesline: three strings across the right of the canvas; the iPod stands on the left.
const LINES = [{ y: 6, items: ["fourth-wing", "garden", "grit", "eiffel", "pachinko", "pagoda"] },
  { y: 38, items: ["breadboard", "husky", "headset", "polaroids", "team", "city"] },
  { y: 70, items: ["run", "cilantro", "dock", "cake", "matcha"] }];
const LINE_X = [28, 99];
const SAG = 4;
const lineY = (y0, x) => {
  const t = (x - LINE_X[0]) / (LINE_X[1] - LINE_X[0]);
  return y0 + SAG * 4 * t * (1 - t);
};
const CLOTHESLINE = (() => {
  const map = { ipod: [13, 50, 20, 0] };
  LINES.forEach(({ y, items }) => {
    const span = LINE_X[1] - LINE_X[0];
    items.forEach((id, i) => {
      const x = LINE_X[0] + (span * (i + 0.5)) / items.length;
      const w = BY_ID[id].w > BY_ID[id].h ? 10.5 : 7.5;
      const h = w * CANVAS * (BY_ID[id].h / BY_ID[id].w);
      map[id] = [x, lineY(y, x) + 1.2 + h / 2, w, ((i * 37) % 9) - 4]; // hang from the string
    });
  });
  return map;
})();
const FREEFORM = { desk: DESK, constellation: CONSTELLATION, notebook: NOTEBOOK, clothesline: CLOTHESLINE };

// The sentence layout: words with pictures tucked between them. (Draft copy; Ashley to edit.)
const SENTENCE = [
  "I read", ["fourth-wing", "grit", "pachinko"], "wander", ["eiffel", "garden", "pagoda", "city"],
  "tinker", ["breadboard", "headset"], "run", ["run"], "whisk matcha", ["matcha"],
  "put cilantro", ["cilantro"], "on everything, and celebrate with friends", ["cake", "dock", "polaroids", "team"],
  "Also, I meet very fluffy dogs", ["husky"],
];
const SQUARES = [[6, 8, "#f4b3c9"], [31, 3, "#b9d8f2"], [58, 12, "#f7d9a6"], [83, 6, "#c7e3b8"], [12, 52, "#d9c8f0"],
  [47, 47, "#f4b3c9"], [70, 58, "#b9d8f2"], [92, 40, "#f7d9a6"], [24, 88, "#c7e3b8"], [62, 92, "#d9c8f0"]];

// Each photo is held on by one of Ashley's washi tapes (books stand on their own).
const FASTENERS = ["tape-smile", "tape-stars"];
// Every piece of tape sits a little differently: [left %, top %, tilt deg, size].
const TAPE_LOOKS = [
  [50, 0, -5, 1], [28, 2, -16, 0.92], [72, 1, 11, 1], [12, 9, -38, 0.8], [86, 8, 34, 0.82],
  [52, -1, 7, 1.08], [36, 1, -9, 0.96], [64, 2, 18, 0.9], [50, 0, 3, 1.04], [16, 8, -32, 0.84],
];
const FASTENER_SRC = {
  "tape-smile": "/images/about/play/tape-smile.webp",
  "tape-stars": "/images/about/play/tape-stars.webp",
};
const GROUPS = ["All", "Reads", "Film", "Explorations", "Life"];

const LAYOUTS = [["desk", "Messy desk"], ["constellation", "Constellation"], ["grid", "Grid"], ["notebook", "Notebook"], ["sentence", "Sentence"], ["clothesline", "Clothesline"]];
const STYLES = [["objects", "Objects"], ["prints", "Prints"], ["clean", "Clean"]];

// where an item sits on a free-form canvas, as percentages (top-left corner + width)
function place(map, id, ratio) {
  const [x, y, w, r] = map[id];
  const h = w * CANVAS * ratio;
  return { "--l": `${x - w / 2}%`, "--t": `${y - h / 2}%`, "--w": `${w}%`, "--r": `${r}deg` };
}

function Item({ item, index, layout, open, onOpen, dim, selected, inline = false }) {
  const reduce = useReducedMotion();
  const ratio = item.h / item.w;
  const map = FREEFORM[layout];
  const style = map && !inline ? place(map, item.id, ratio) : { "--r": inline ? `${((index * 29) % 7) - 3}deg` : "0deg" };
  const fastener = item.kind === "book" ? null : FASTENERS[index % FASTENERS.length];
  const sway = { "--sway-delay": `${-(index * 0.37) % 3}s`, "--sway-dur": `${3 + (index % 4) * 0.4}s` };
  return (
    <motion.div
      layout="position"
      className={`apg-item apg-item--${item.kind}${inline ? " apg-item--inline" : ""}${dim ? " is-dim" : ""}${selected ? " is-selected" : ""}`}
      style={{ ...style, ...sway }}
      transition={{ layout: { duration: reduce ? 0 : 0.7, ease: ease.out } }}
    >
      <motion.button
        type="button"
        className="apg-tilt"
        onClick={() => onOpen(item.id)}
        aria-label={`${item.title}. ${item.note}. Open larger`}
        initial={reduce ? false : { opacity: 0, scale: 0.6, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: reduce ? 0 : 0.05 + (index % 9) * 0.05 }}
      >
        <span className="apg-swing">
          <span className="apg-frame">
            {open ? (
              <span className="apg-ghost" style={{ aspectRatio: `${item.w} / ${item.h}` }} />
            ) : (
              <motion.img layoutId={`apg-${item.id}`} src={item.src} width={item.w} height={item.h} alt="" loading="lazy" decoding="async" draggable="false" />
            )}
            {fastener ? (() => {
              const [tx, ty, tr, ts] = TAPE_LOOKS[(index * 3) % TAPE_LOOKS.length];
              return <img className={`apg-fastener apg-fastener--tape apg-fastener--${fastener}`} style={{ "--tx": `${tx}%`, "--ty": `${ty}%`, "--tr": `${tr}deg`, "--ts": ts }} src={FASTENER_SRC[fastener]} alt="" draggable="false" />;
            })() : null}
          </span>
          {layout === "notebook" ? <span className="apg-filename">{item.id}.jpg</span> : null}
        </span>
        <span className="apg-note" aria-hidden="true">{item.note}</span>
        {selected ? (
          <span className="apg-select" aria-hidden="true">
            <i /><i /><i /><i />
            <svg className="apg-cursor" viewBox="0 0 24 24" width="26" height="26"><path d="M5 3l14 8-6 1.6L10.5 19z" fill="#fff" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" /></svg>
          </span>
        ) : null}
      </motion.button>
    </motion.div>
  );
}

// A folder on the desk: its pictures peek out of the top; click to fan them out above it,
// click again to tuck them back in. With them out, clicking one opens it bigger.
function Folder({ folder, openId, onOpen }) {
  const reduce = useReducedMotion();
  const [out, setOut] = useState(false);
  useEffect(() => {
    if (!out) return undefined;
    const onKey = (e) => e.key === "Escape" && !openId && setOut(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [out, openId]);
  const spring = reduce ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 20 };
  return (
    <motion.div layout="position" className={`apg-item apg-item--folder${out ? " is-out" : ""}`} style={place(DESK, folder.id, folder.ratio ?? 1)}
      transition={{ layout: { duration: reduce ? 0 : 0.7, ease: ease.out } }}>
      {folder.items.map((id, i) => BY_ID[id]).map((book, i) => (
        <motion.button
          key={book.id}
          type="button"
          className={`apg-book apg-book--${book.kind}`}
          style={book.w > book.h ? { width: "76%", left: "12%" } : undefined /* landscape photos come out a bit wider */}
          initial={false}
          animate={out ? FAN[i] : PEEK[i]}
          transition={{ ...spring, delay: reduce ? 0 : (out ? i : 2 - i) * 0.06 }}
          onClick={() => (out ? onOpen(book.id) : setOut(true))}
          aria-label={out ? `${book.title}. ${book.note}. Open larger` : `Open the ${folder.label} folder`}
          tabIndex={out ? 0 : -1}
        >
          <span className="apg-frame">
            {openId === book.id ? (
              <span className="apg-ghost" style={{ aspectRatio: `${book.w} / ${book.h}` }} />
            ) : (
              <motion.img layoutId={`apg-${book.id}`} src={book.src} width={book.w} height={book.h} alt="" draggable="false" loading="lazy" decoding="async" />
            )}
          </span>
          {out ? <span className="apg-note" aria-hidden="true">{book.note}</span> : null}
        </motion.button>
      ))}
      <button type="button" className="apg-folder" onClick={() => setOut((o) => !o)} aria-expanded={out} aria-label={`${out ? "Close" : "Open"} the ${folder.label} folder`}>
        <motion.img
          src={folder.icon} width="1024" height={Math.round(1024 * (folder.ratio ?? 1))} alt="" draggable="false"
          animate={reduce ? undefined : out ? { scale: 0.94, rotate: -2 } : { scale: 1, rotate: 0 }}
          whileHover={reduce ? undefined : { scale: out ? 0.97 : 1.05 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
        />
        <span className="apg-folder-label">{folder.label}</span>
        <span className="apg-note" aria-hidden="true">{out ? "Click to tuck them back in" : `${folder.note}. Click to open`}</span>
      </button>
    </motion.div>
  );
}

function Lightbox({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  // rendered at the top of the page, so nothing on it can clip or shift the overlay
  return createPortal(
    <motion.div className="apg-lightbox" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
      <figure className="apg-lightbox-fig" onClick={(e) => e.stopPropagation()}>
        <motion.img layoutId={`apg-${item.id}`} src={item.full} width={item.w} height={item.h} alt={item.title} transition={{ duration: 0.5, ease: ease.out }} />
        <motion.figcaption initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.2 }}>
          <span className="apg-cap-group">{item.group}</span>
          <strong>{item.title}</strong>
          <span>{item.note}</span>
        </motion.figcaption>
        <button type="button" className="apg-close" onClick={onClose} aria-label="Close">×</button>
      </figure>
    </motion.div>,
    document.body,
  );
}

// A small note right above the iPod; the arrow after it curves back with its tip at the text.
function Hint({ text }) {
  return (
    <p className="apg-hint">
      {text}
      <svg className="apg-hint-arrow" width="26" height="30" viewBox="0 0 26 30" fill="none" aria-hidden="true">
        <path d="M6 28c-3-8 0-17 12-22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 4.5l6.5 1.2-2.6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </p>
  );
}

// Local-only options tab (never shown on the live site).
function Options({ layout, style, set }) {
  return (
    <div className="apg-options" role="group" aria-label="Playground options (local preview only)">
      <span className="apg-options-label">Layout</span>
      {LAYOUTS.map(([v, label]) => (
        <button key={v} type="button" className={layout === v ? "is-on" : ""} aria-pressed={layout === v} onClick={() => set("pl", v)}>{label}</button>
      ))}
      <span className="apg-options-sep" />
      <span className="apg-options-label">Style</span>
      {STYLES.map(([v, label]) => (
        <button key={v} type="button" className={style === v ? "is-on" : ""} aria-pressed={style === v} onClick={() => set("ps", v)}>{label}</button>
      ))}
    </div>
  );
}

function Ipod({ ipod, layout, hint }) {
  const reduce = useReducedMotion();
  const map = FREEFORM[layout];
  const style = map ? place(map, "ipod", IPOD_RATIO) : { "--r": "0deg" };
  return (
    <motion.div layout="position" className="apg-item apg-item--ipod" style={style} transition={{ layout: { duration: reduce ? 0 : 0.7, ease: ease.out } }}>
      {hint ? <Hint text={hint} /> : null}
      <div className="apg-tilt apg-tilt--ipod">
        <div className="pg-ipod">{ipod}</div>
      </div>
    </motion.div>
  );
}

export default function AboutPlayground({ ipod, hint }) {
  const [params, setParams] = useSearchParams();
  // The live site always shows the messy desk with prints; the options only work in local preview.
  const dev = import.meta.env.DEV;
  const layout = dev && LAYOUTS.some(([v]) => v === params.get("pl")) ? params.get("pl") : "desk";
  const style = dev && STYLES.some(([v]) => v === params.get("ps")) ? params.get("ps") : "prints";
  const [openId, setOpenId] = useState(null);
  const [tab, setTab] = useState("All");
  const set = (key, v) => {
    const next = new URLSearchParams(params);
    next.set(key, v);
    setParams(next, { replace: true });
  };
  const openItem = PLAYGROUND.find((it) => it.id === openId);
  const itemProps = (it) => ({
    item: it,
    index: PLAYGROUND.indexOf(it),
    layout,
    open: openId === it.id,
    onOpen: setOpenId,
  });

  return (
    <LayoutGroup>
      <div className={`apg apg--${layout} apg--${style}`}>
        {layout === "sentence" ? (
          <div className="apg-sentence">
            {SQUARES.map(([x, y, c], i) => <span key={i} className="apg-square" style={{ left: `${x}%`, top: `${y}%`, background: c, "--i": i }} />)}
            <p className="apg-words">
              {SENTENCE.map((part, i) =>
                typeof part === "string" ? (
                  <span key={i} className="apg-word">{part}</span>
                ) : (
                  <span key={i} className="apg-pics">
                    {part.map((id) => <Item key={id} {...itemProps(BY_ID[id])} inline />)}
                  </span>
                ),
              )}
            </p>
            <Ipod ipod={ipod} layout={layout} hint={hint} />
          </div>
        ) : (
          <div className="apg-canvas">
            {layout === "notebook" ? (
              <>
                <span className="apg-spiral" aria-hidden="true" />
                <span className="apg-page-title" aria-hidden="true">@ashleys-folder</span>
                <div className="apg-tabs" role="tablist" aria-label="Show a group">
                  {GROUPS.map((g) => (
                    <button key={g} type="button" role="tab" aria-selected={tab === g} className={tab === g ? "is-on" : ""} onClick={() => setTab(g)}>{g}</button>
                  ))}
                </div>
              </>
            ) : null}
            {layout === "clothesline" ? (
              <svg className="apg-strings" viewBox="0 0 1000 740" preserveAspectRatio="none" aria-hidden="true">
                {LINES.map(({ y }, i) => {
                  const x0 = LINE_X[0] * 10, x1 = LINE_X[1] * 10, mid = (x0 + x1) / 2;
                  return <path key={i} d={`M${x0} ${y * 7.4} Q${mid} ${(y + SAG * 2) * 7.4} ${x1} ${y * 7.4}`} />;
                })}
              </svg>
            ) : null}
            <Ipod ipod={ipod} layout={layout} hint={hint} />
            {layout === "desk" ? FOLDERS.map((f) => <Folder key={f.id} folder={f} openId={openId} onOpen={setOpenId} />) : null}
            {PLAYGROUND.filter((it) => !(layout === "desk" && IN_FOLDER.has(it.id))).map((it) => (
              <Item key={it.id} {...itemProps(it)} dim={layout === "notebook" && tab !== "All" && it.group !== tab} selected={layout === "notebook" && it.id === "matcha"} />
            ))}
          </div>
        )}
        <AnimatePresence>{openItem ? <Lightbox key={openItem.id} item={openItem} onClose={() => setOpenId(null)} /> : null}</AnimatePresence>
        {import.meta.env.DEV ? <Options layout={layout} style={style} set={set} /> : null}
      </div>
    </LayoutGroup>
  );
}
