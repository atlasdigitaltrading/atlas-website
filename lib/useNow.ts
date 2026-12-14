"use client";

import { useEffect, useState } from "react";

// The current time, known only after mount. Pages are prerendered at build
// time, so anything date-gated must be decided in the browser; null means
// "not mounted yet" and date-gated UI should render nothing.
export function useNow(): number | null {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const t = setTimeout(() => setNow(Date.now()), 0);
    return () => clearTimeout(t);
  }, []);
  return now;
}
