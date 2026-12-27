import { lazy, Suspense } from "react";

// LOCALHOST ONLY. A place on the page where options are being compared (see explore/).
// The live build always shows the current version, and none of explore/ ships with it.
const Dev = import.meta.env.DEV ? lazy(() => import("./explore/index.jsx")) : null;

export default function Slot({ id, at, children = null }) {
  if (!Dev) return children;
  return <Suspense fallback={children}><Dev id={id} at={at}>{children}</Dev></Suspense>;
}
