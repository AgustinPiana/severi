"use client";

import { useState } from "react";
import Link from "next/link";
import { useCarrito } from "@/lib/carrito";
import { pesos, type Formato, type Grabado } from "@/lib/obras";

export function ComprarGrabado({ g }: { g: Grabado }) {
  const { items, agregar, listo } = useCarrito();
  const enCarrito = items.some((i) => i.slug === g.slug);

  if (g.estado === "vendido")
    return (
      <div className="mt-8">
        <p className="text-tinta/80">Este ejemplar ya fue vendido. Si te interesa, podemos avisarte si aparece otro de la misma edición.</p>
        <a href={`mailto:obra@aldoseveri.com.ar?subject=${encodeURIComponent(`Consulta: ${g.titulo}`)}`} className="boton boton-linea mt-5 w-full sm:w-auto">
          Avisarme si hay otro
        </a>
      </div>
    );

  return (
    <div className="mt-8">
      <p className="font-serif text-4xl tabular-nums">{pesos(g.precio)}</p>
      <p className="mt-1 text-[0.85rem] text-gris">Hasta 6 cuotas con Mercado Pago · Precio de muestra</p>
      {enCarrito ? (
        <Link href="/carrito" className="boton boton-tinta mt-6 w-full sm:w-auto">
          Ya está en tu carrito · Ver carrito
        </Link>
      ) : (
        <button type="button" disabled={!listo} onClick={() => agregar({ slug: g.slug })} className="boton boton-tinta mt-6 w-full sm:w-auto">
          Agregar al carrito
        </button>
      )}
      <p className="mt-4 text-[0.85rem] text-gris">Ejemplar único: se reserva cuando se confirma el pago.</p>
    </div>
  );
}

export function ComprarLamina({ slug, formatos }: { slug: string; formatos: Formato[] }) {
  const { agregar, listo } = useCarrito();
  const [formato, setFormato] = useState(formatos[1]?.id ?? formatos[0].id);
  const [cantidad, setCantidad] = useState(1);
  const elegido = formatos.find((f) => f.id === formato)!;

  return (
    <div className="mt-8">
      <fieldset>
        <legend className="text-[0.8rem] tracking-[0.16em] text-gris uppercase">Tamaño</legend>
        <div className="mt-3">
          {formatos.map((f) => (
            <label key={f.id} className="flex cursor-pointer items-center gap-4 border-t border-tinta/15 py-3.5 last:border-b">
              <input type="radio" name="formato" value={f.id} checked={formato === f.id} onChange={() => setFormato(f.id)} className="peer sr-only" />
              <span className="grid h-5 w-5 place-items-center rounded-full ring-1 ring-tinta/40 peer-checked:ring-tinta peer-focus-visible:outline-2 peer-focus-visible:outline-azul">
                <span className={`h-2.5 w-2.5 rounded-full bg-rojo transition-transform ${formato === f.id ? "scale-100" : "scale-0"}`} />
              </span>
              <span className="flex-1">
                {f.nombre} <span className="text-gris">· {f.medida}</span>
              </span>
              <span className="tabular-nums">{pesos(f.precio)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 flex items-center gap-4">
        <Cantidad valor={cantidad} onChange={setCantidad} />
        <button type="button" disabled={!listo} onClick={() => agregar({ slug, formato }, cantidad)} className="boton boton-tinta flex-1 sm:flex-none">
          Agregar · {pesos(elegido.precio * cantidad)}
        </button>
      </div>
      <p className="mt-4 text-[0.85rem] text-gris">Se imprime a pedido: sale en 5 a 7 días hábiles. Precio de muestra.</p>
    </div>
  );
}

export function Cantidad({ valor, onChange }: { valor: number; onChange: (n: number) => void }) {
  return (
    <div className="flex h-[3.25rem] items-center rounded-full ring-1 ring-tinta/30">
      <button type="button" onClick={() => onChange(Math.max(1, valor - 1))} className="h-full w-11 text-lg" aria-label="Restar uno">
        −
      </button>
      <span className="w-6 text-center tabular-nums" aria-live="polite">
        {valor}
      </span>
      <button type="button" onClick={() => onChange(Math.min(10, valor + 1))} className="h-full w-11 text-lg" aria-label="Sumar uno">
        +
      </button>
    </div>
  );
}
