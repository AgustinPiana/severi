"use client";

import { useRef, useState } from "react";

/** Lupa: al pasar el cursor, la obra se amplía siguiendo el puntero. En táctil, toque para ampliar. */
export function ZoomObra({ children, proporcion }: { children: React.ReactNode; proporcion?: number | null }) {
  const caja = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(false);
  const [origen, setOrigen] = useState("50% 50%");

  const mover = (x: number, y: number) => {
    const r = caja.current?.getBoundingClientRect();
    if (!r) return;
    setOrigen(`${((x - r.left) / r.width) * 100}% ${((y - r.top) / r.height) * 100}%`);
  };

  return (
    <div
      ref={caja}
      className={`relative overflow-hidden bg-papel-2 ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}
      style={{ aspectRatio: proporcion ?? 0.8, width: `min(100%, calc(82vh * ${proporcion ?? 0.8}))` }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setZoom(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setZoom(false)}
      onPointerMove={(e) => mover(e.clientX, e.clientY)}
      onClick={(e) => {
        if ((e.nativeEvent as PointerEvent).pointerType !== "mouse") {
          mover(e.clientX, e.clientY);
          setZoom((z) => !z);
        }
      }}
    >
      <div
        className="absolute inset-0 transition-transform duration-500 ease-out"
        style={{ transform: zoom ? "scale(2)" : "scale(1)", transformOrigin: origen }}
      >
        {children}
      </div>
    </div>
  );
}
