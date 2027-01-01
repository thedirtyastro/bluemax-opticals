"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import chart from "@/public/images/chart.webp";

const clamp = (value: number) => Math.min(96, Math.max(4, value));

/** The photo starts out of focus. Moving the lens shows it sharp. */
export function LensReveal() {
  const [spot, setSpot] = useState({ x: 54, y: 52 });
  const frame = useRef<HTMLDivElement>(null);

  const follow = (event: PointerEvent) => {
    const box = frame.current?.getBoundingClientRect();
    if (!box) return;
    setSpot({
      x: clamp(((event.clientX - box.left) / box.width) * 100),
      y: clamp(((event.clientY - box.top) / box.height) * 100),
    });
  };

  const nudge = (event: KeyboardEvent) => {
    const step = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[event.key];
    if (!step) return;
    event.preventDefault();
    setSpot((now) => ({ x: clamp(now.x + step[0]), y: clamp(now.y + step[1]) }));
  };

  const at = { "--x": `${spot.x}%`, "--y": `${spot.y}%` } as React.CSSProperties;

  return (
    <div
      ref={frame}
      className="lens"
      style={at}
      tabIndex={0}
      role="group"
      aria-label="Blurred photo of an optician holding glasses. Use the arrow keys to move a clear lens over it."
      onPointerMove={follow}
      onPointerDown={follow}
      onKeyDown={nudge}
    >
      <Image src={chart} alt="" priority placeholder="blur" sizes="100vw" className="cover lens-soft" />
      <Image src={chart} alt="An optician holding a pair of black glasses in front of an eye chart" priority sizes="100vw" className="cover lens-clear" />
      <span aria-hidden className="lens-rim" />
    </div>
  );
}
