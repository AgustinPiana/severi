"use client";

import Link from "next/link";
import { Lienzo } from "@/components/Lienzo";
import { Cantidad } from "@/components/Comprar";
import { useCarrito } from "@/lib/carrito";
import { buscarObra, formatos, pesos, precioDeItem } from "@/lib/obras";

export function ListaCarrito({ editable = true }: { editable?: boolean }) {
  const { items, quitar, cambiarCantidad } = useCarrito();
  return (
    <ul>
      {items.map((i) => {
        const obra = buscarObra(i.slug)!;
        const formato = formatos.find((f) => f.id === i.formato);
        const precio = precioDeItem(i.slug, i.formato) ?? 0;
        return (
          <li key={`${i.slug}-${i.formato ?? ""}`} className="flex gap-5 border-t border-tinta/15 py-6 last:border-b">
            <Link href={`/obra/${obra.slug}`} className={`relative shrink-0 overflow-hidden ${editable ? "h-32 w-26" : "h-20 w-16"}`}>
              <Lienzo
                slug={obra.slug}
                titulo={obra.titulo}
                tipo={obra.tipo}
                tecnica={obra.tipo === "grabado" ? obra.tecnica : undefined}
                imagen={obra.imagen}
                sizes="120px"
              />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <Link href={`/obra/${obra.slug}`} className={`font-serif leading-tight ${editable ? "text-2xl" : "text-lg"}`}>
                    {obra.titulo}
                  </Link>
                  <p className="mt-1 text-[0.88rem] text-gris">
                    {obra.tipo === "grabado"
                      ? `Grabado original · ${obra.tecnica} · ${obra.ejemplar}/${obra.tirada}`
                      : `Lámina ${formato?.nombre.toLowerCase()} · ${formato?.medida}`}
                    {!editable && i.cantidad > 1 ? ` · ×${i.cantidad}` : ""}
                  </p>
                </div>
                <p className="shrink-0 tabular-nums">{pesos(precio * i.cantidad)}</p>
              </div>
              {editable && (
                <div className="mt-auto flex items-center justify-between gap-4 pt-4">
                  {obra.tipo === "lamina" ? (
                    <Cantidad valor={i.cantidad} onChange={(n) => cambiarCantidad(i.slug, i.formato, n)} />
                  ) : (
                    <span className="text-[0.85rem] text-gris">Ejemplar único</span>
                  )}
                  <button type="button" onClick={() => quitar(i.slug, i.formato)} className="subrayado text-[0.88rem] text-gris">
                    Quitar
                  </button>
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
