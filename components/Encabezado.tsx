"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCarrito } from "@/lib/carrito";

const NAV = [
  { href: "/#grabados", label: "Grabados" },
  { href: "/#laminas", label: "Láminas" },
  { href: "/#quilmes", label: "El Quilmes de Severi" },
  { href: "/#biografia", label: "Biografía" },
];

export function Encabezado() {
  const { cantidad, listo, aviso } = useCarrito();
  const [abierto, setAbierto] = useState(false);
  const [scrolleado, setScrolleado] = useState(false);
  const ruta = usePathname();

  useEffect(() => setAbierto(false), [ruta]);
  useEffect(() => {
    const f = () => setScrolleado(window.scrollY > 12);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
  }, [abierto]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-papel/90 backdrop-blur-md transition-shadow duration-300 ${scrolleado ? "shadow-[0_1px_0_rgb(29_26_22/0.12)]" : ""}`}
      >
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-6 px-5 md:h-20 md:px-10">
          <Link href="/" className="group flex items-baseline gap-2.5" aria-label="Aldo Severi, inicio">
            <span className="font-serif text-[1.45rem] leading-none md:text-[1.7rem]">Aldo Severi</span>
            <span className="hidden text-[0.7rem] tracking-[0.16em] text-gris uppercase sm:inline">1928 — 2005</span>
          </Link>

          <nav className="hidden items-center gap-8 text-[0.92rem] lg:flex" aria-label="Principal">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="subrayado">
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <Link href="/carrito" className="subrayado flex items-center gap-2 text-[0.92rem]">
              Carrito
              <span
                className={`grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-[0.75rem] tabular-nums transition-colors ${cantidad ? "bg-rojo text-papel" : "bg-tinta/10 text-tinta"}`}
              >
                {listo ? cantidad : 0}
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setAbierto((v) => !v)}
              className="relative h-10 w-10 lg:hidden"
              aria-expanded={abierto}
              aria-controls="menu-movil"
              aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            >
              <span className={`absolute left-2 right-2 h-[1.5px] bg-tinta transition-transform duration-300 ${abierto ? "top-1/2 rotate-45" : "top-[15px]"}`} />
              <span className={`absolute left-2 right-2 h-[1.5px] bg-tinta transition-transform duration-300 ${abierto ? "top-1/2 -rotate-45" : "top-[24px]"}`} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="menu-movil"
        className={`fixed inset-0 top-16 z-30 bg-papel px-5 pt-8 transition-[opacity,visibility] duration-300 lg:hidden ${abierto ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <nav className="flex flex-col" aria-label="Menú">
          {NAV.map((n, i) => (
            <Link key={n.href} href={n.href} onClick={() => setAbierto(false)} className="flex items-baseline gap-4 border-b border-tinta/15 py-5 font-serif text-3xl">
              <span className="font-sans text-xs text-rojo tabular-nums">0{i + 1}</span>
              {n.label}
            </Link>
          ))}
        </nav>
        <p className="mt-10 max-w-xs text-sm text-gris">
          Obra gráfica original y láminas autorizadas por la familia del artista.
        </p>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-md items-center justify-between gap-4 rounded-full bg-tinta px-5 py-3.5 text-sm text-papel shadow-lg transition-all duration-300 ${aviso ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      >
        <span className="truncate">{aviso}</span>
        <Link href="/carrito" className="shrink-0 text-amarillo underline-offset-4 hover:underline">
          Ver carrito
        </Link>
      </div>
    </>
  );
}
