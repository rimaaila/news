"use client";
import { useRef } from "react";

// Horizontal story carousel with previous/next arrows.
export default function Rail({ children, dir, prevLabel, nextLabel }) {
  const ref = useRef(null);
  const slide = (d) =>
    ref.current?.scrollBy({ left: (dir === "rtl" ? -d : d) * 320, behavior: "smooth" });

  return (
    <div className="rail">
      <button className="arrow prev" type="button" aria-label={prevLabel} onClick={() => slide(-1)}>
        ‹
      </button>
      <div className="cards" ref={ref}>
        {children}
      </div>
      <button className="arrow next" type="button" aria-label={nextLabel} onClick={() => slide(1)}>
        ›
      </button>
    </div>
  );
}
