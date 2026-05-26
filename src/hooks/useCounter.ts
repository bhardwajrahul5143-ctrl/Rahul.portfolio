"use client";

import { useEffect, useState } from "react";

export function useCounter(
  end: number,
  duration = 2000,
  active = false,
  decimals = 0
) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    let start: number | null = null;
    let frame: number;

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const t = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(parseFloat((end * eased).toFixed(decimals)));
      if (t < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [end, duration, active, decimals]);

  return value;
}
