import Link from "next/link";
import { Lienzo } from "@/components/Lienzo";
import { etiquetaEstado, pesos, precioDesde, type Grabado, type Lamina } from "@/lib/obras";

const puntoEstado = { disponible: "bg-azul", ultimo: "bg-amarillo", vendido: "bg-rojo" } as const;

export function Estado({ estado }: { estado: Grabado["estado"] }) {
  return (
    <span className="inline-flex items-center gap-2 text-[0.8rem]">
      <span className={`h-2 w-2 rounded-full ${puntoEstado[estado]}`} />
      {etiquetaEstado[estado]}
    </span>
  );
}

export function FichaGrabado({ g, n }: { g: Grabado; n: number }) {
  const vendido = g.estado === "vendido";
  return (
    <article data-revelar className="group">
      <Link href={`/obra/${g.slug}`} className="block" aria-label={`${g.titulo}, ${g.tecnica}, ${g.anio}`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-[#ece5d7]">
          <div className={`absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.045] ${vendido ? "opacity-60 grayscale" : ""}`}>
            <Lienzo
              slug={g.slug}
              titulo={g.titulo}
              tipo="grabado"
              tecnica={g.tecnica}
              numeracion={`${g.ejemplar}/${g.tirada}`}
              dosTintas={g.tecnica.includes("dos")}
              imagen={g.imagen}
            />
          </div>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4 border-t border-tinta/15 pt-4">
          <div>
            <p className="font-sans text-xs text-rojo tabular-nums">Nº {String(n).padStart(2, "0")}</p>
            <h3 className="mt-1 font-serif text-[1.6rem] leading-tight">{g.titulo}</h3>
            <p className="mt-1.5 text-[0.92rem] text-gris">
              {g.tecnica}, {g.anio}
            </p>
          </div>
          <p className={`shrink-0 pt-6 text-right tabular-nums ${vendido ? "text-gris line-through" : ""}`}>{pesos(g.precio)}</p>
        </div>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[0.85rem] text-gris">
          <dt>Papel</dt>
          <dd className="text-tinta">{g.papel}</dd>
          <dt>Ejemplar</dt>
          <dd className="text-tinta tabular-nums">
            {g.ejemplar}/{g.tirada}
          </dd>
        </dl>
        <div className="mt-3 flex items-center justify-between">
          <Estado estado={g.estado} />
          <span className="text-[0.85rem] transition-transform duration-300 group-hover:translate-x-1">
            {vendido ? "Ver obra" : "Ver y comprar"} →
          </span>
        </div>
      </Link>
    </article>
  );
}

export function FichaLamina({ l, ancha }: { l: Lamina; ancha?: boolean }) {
  return (
    <article data-revelar className="group h-full">
      <Link href={`/obra/${l.slug}`} className="block h-full">
        <div className={`relative overflow-hidden ${ancha ? "aspect-[5/4] md:aspect-auto md:h-[calc(100%-4.5rem)] md:min-h-[24rem]" : "aspect-[4/5]"}`}>
          <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.045]">
            <Lienzo slug={l.slug} titulo={l.titulo} tipo="lamina" imagen={l.imagen} sizes={ancha ? "(min-width: 768px) 66vw, 100vw" : undefined} />
          </div>
        </div>
        <div className="mt-3 md:mt-4 md:flex md:items-baseline md:justify-between md:gap-4">
          <h3 className={`font-serif leading-tight ${ancha ? "text-[1.6rem]" : "text-[1.15rem] md:text-[1.45rem]"}`}>{l.titulo}</h3>
          <p className="mt-0.5 shrink-0 text-[0.85rem] text-gris tabular-nums md:mt-0 md:text-[0.9rem]">desde {pesos(precioDesde)}</p>
        </div>
        <p className="mt-1 hidden text-[0.9rem] text-gris md:block">
          Reproducción de {l.original.toLowerCase()} · {l.tema}
        </p>
      </Link>
    </article>
  );
}
