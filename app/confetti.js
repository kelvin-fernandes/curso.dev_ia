"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

// Fires a burst of confetti on every page load
export default function ConfettiBurst() {
  const [size, setSize] = useState(null);

  useEffect(() => {
    function measure() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Only draws in the browser, once the window size is known
  if (!size) return null;

  return (
    <Confetti
      width={size.width}
      height={size.height}
      numberOfPieces={400}
      recycle={false}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
