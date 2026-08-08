"use client";

import { useEffect, useState } from "react";

/**
 * Subscribes to a CSS media query on the client. Use sparingly —
 * prefer Tailwind responsive classes for layout; reach for this only
 * when a component needs to branch in JS (e.g. swapping an
 * interaction pattern between mobile and desktop).
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query);
    setMatches(mediaQueryList.matches);

    const listener = (event: MediaQueryListEvent) => setMatches(event.matches);
    mediaQueryList.addEventListener("change", listener);
    return () => mediaQueryList.removeEventListener("change", listener);
  }, [query]);

  return matches;
}
