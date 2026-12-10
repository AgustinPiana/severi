/** Separador con un guiño al fileteado porteño: volutas simétricas y una flor central. */
export function Filete({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 text-tinta ${className}`} aria-hidden>
      <span className="h-px flex-1 bg-current opacity-25" />
      <svg width="132" height="22" viewBox="0 0 132 22" fill="none">
        <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
          <path d="M4 11h28c6 0 9-3 9-6s-2-4-4-4-3 2-2 3.5" />
          <path d="M18 11c4 0 7 3 7 6s-2 4-4 4-3-2-2-3.5" />
          <path d="M128 11h-28c-6 0-9-3-9-6s2-4 4-4 3 2 2 3.5" />
          <path d="M114 11c-4 0-7 3-7 6s2 4 4 4 3-2 2-3.5" />
        </g>
        <path d="M66 3l7 8-7 8-7-8z" fill="var(--color-rojo)" />
        <circle cx="52" cy="11" r="2.4" fill="var(--color-azul)" />
        <circle cx="80" cy="11" r="2.4" fill="var(--color-amarillo)" />
      </svg>
      <span className="h-px flex-1 bg-current opacity-25" />
    </div>
  );
}

/** Numeración de sección, estilo cartel de barrio: "Nº 03". */
export function Numero({ n, children, claro }: { n: number; children: React.ReactNode; claro?: boolean }) {
  return (
    <p className={`flex items-baseline gap-3 text-[0.8rem] tracking-[0.18em] uppercase ${claro ? "text-papel/70" : "text-gris"}`}>
      <span className="font-serif text-base tracking-normal normal-case text-rojo">
        Nº&nbsp;{String(n).padStart(2, "0")}
      </span>
      <span>{children}</span>
    </p>
  );
}
