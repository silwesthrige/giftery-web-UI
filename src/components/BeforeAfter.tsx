"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

/** Drag the handle to compare a plain pouch with the same pouch branded. */
export function BeforeAfter({
  before,
  after,
  beforeAlt,
  afterAlt,
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  return (
    <div
      ref={ref}
      className="relative aspect-square w-full cursor-ew-resize touch-none overflow-hidden rounded-[2rem] bg-sand select-none"
      onPointerDown={(e) => {
        // Stop the browser from starting its own image drag (the "ghost copy" of the photo).
        e.preventDefault();
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        update(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && update(e.clientX)}
      onPointerUp={(e) => {
        dragging.current = false;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
      }}
      onPointerCancel={() => (dragging.current = false)}
      onDragStart={(e) => e.preventDefault()}
    >
      <Image
        src={after}
        alt={afterAlt}
        fill
        draggable={false}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="pointer-events-none object-cover"
      />
      <div className="pointer-events-none absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image
          src={before}
          alt={beforeAlt}
          fill
          draggable={false}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <span className="pointer-events-none absolute top-5 left-5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-ink uppercase shadow backdrop-blur">
        Plain
      </span>
      <span className="pointer-events-none absolute top-5 right-5 rounded-full bg-brand-500 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-white uppercase shadow">
        Your logo
      </span>

      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_20px_rgba(0,0,0,0.25)]" />
        <div className="absolute top-1/2 left-0 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-600 shadow-xl ring-4 ring-white/40">
          <MoveHorizontal className="h-6 w-6" />
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="sr-only"
        aria-label="Compare plain and branded pouch"
      />
    </div>
  );
}
