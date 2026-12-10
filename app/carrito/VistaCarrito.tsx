"use client";

import Link from "next/link";
import { ListaCarrito } from "@/components/ListaCarrito";
import { useCarrito } from "@/lib/carrito";
import { pesos } from "@/lib/obras";

export function VistaCarrito() {
  const { items, subtotal, listo } = useCarrito();
  if (!listo) return <p className="mt-10 text-gris">Cargando…</p>;
  if (!items.length)
    return (
      <div className="mt-10 max-w-lg">
        <p className="text-[1.15rem]">Todavía no elegiste ninguna obra.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/#grabados" className="boton boton-tinta">Ver grabados originales</Link>
          <Link href="/#laminas" className="boton boton-linea">Ver láminas</Link>
        </div>
      </div>
    );
  return (
    <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7">
        <ListaCarrito />
      </div>
      <aside className="lg:col-span-4 lg:col-start-9">
        <dl className="grid grid-cols-2 gap-y-3 text-[1.02rem]">
          <dt>Subtotal</dt>
          <dd className="text-right tabular-nums">{pesos(subtotal)}</dd>
          <dt className="text-gris">Envío</dt>
          <dd className="text-right text-gris">Se elige en el paso siguiente</dd>
        </dl>
        <Link href="/checkout" className="boton boton-tinta mt-8 w-full">
          Continuar con la compra
        </Link>
        <Link href="/#grabados" className="subrayado mt-5 inline-block text-[0.92rem] text-gris">
          Seguir mirando obra
        </Link>
      </aside>
    </div>
  );
}
