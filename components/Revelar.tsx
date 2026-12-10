"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Aparición suave de los elementos con [data-revelar] al entrar en pantalla. */
export function Revelar() {
  const ruta = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-revelar]:not(.visto)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("visto"));
      return;
    }
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visto");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [ruta]);
  return null;
}
