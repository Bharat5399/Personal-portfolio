import { useEffect, useState } from "react";

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window === "undefined" ? false : window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

export const usePrefersReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

/**
 * Decides how the 3D world runs on this device:
 * - "off": reduced motion requested, no WebGL, very low-end CPU or Data Saver on (a static backdrop is shown);
 * - "lite": phones and tablets (fewer particles, lower resolution);
 * - "full": laptops and desktops.
 */
export function use3DMode(): "off" | "lite" | "full" {
  const reduced = usePrefersReducedMotion();
  const large = useMediaQuery("(min-width: 1024px) and (pointer: fine)");
  const [webgl] = useState(() => {
    if (typeof document === "undefined") return false;
    try {
      const c = document.createElement("canvas");
      return !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      return false;
    }
  });
  const nav = typeof navigator !== "undefined" ? (navigator as Navigator & { connection?: { saveData?: boolean } }) : undefined;
  const lowPower = (nav?.hardwareConcurrency ?? 8) <= 2 || !!nav?.connection?.saveData;
  if (reduced || !webgl || lowPower) return "off";
  return large ? "full" : "lite";
}
