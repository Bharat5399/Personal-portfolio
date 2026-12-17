import { lazy, Suspense, useEffect, useState } from "react";
import { use3DMode } from "../hooks/useMediaQuery";

const World = lazy(() => import("../three/World"));

/** Fixed background: a static gradient always, plus the 3D world once the page has painted. */
export default function Backdrop() {
  const mode = use3DMode();
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (mode === "off") return;
    if (mode === "lite") {
      // Phones: three.js is heavy for a mobile CPU, so start it on the first touch or scroll,
      // or after a few seconds, never during the first paint.
      const start = () => setLoad(true);
      const opts = { once: true, passive: true } as const;
      const evs = ["touchstart", "scroll", "pointerdown", "keydown"] as const;
      evs.forEach((e) => window.addEventListener(e, start, opts));
      const t = setTimeout(start, 6000);
      return () => {
        clearTimeout(t);
        evs.forEach((e) => window.removeEventListener(e, start));
      };
    }
    // Desktop: wait until the browser is idle so three.js never competes with the first paint.
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setLoad(true), { timeout: 1500 });
      return () => window.cancelIdleCallback?.(id);
    }
    const t = setTimeout(() => setLoad(true), 400);
    return () => clearTimeout(t);
  }, [mode]);

  return (
    <>
      <div className="space-backdrop" aria-hidden />
      {mode !== "off" && load && (
        <div
          className="fixed inset-0 z-0 transition-opacity duration-[1600ms]"
          style={{ opacity: ready ? 1 : 0, pointerEvents: "none" }}
          aria-hidden
        >
          <Suspense fallback={null}>
            <World key={mode} lite={mode === "lite"} onReady={() => setReady(true)} />
          </Suspense>
        </div>
      )}
    </>
  );
}
