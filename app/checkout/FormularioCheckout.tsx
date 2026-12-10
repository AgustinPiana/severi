"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ListaCarrito } from "@/components/ListaCarrito";
import { useCarrito } from "@/lib/carrito";
import { COSTO_ENVIO, pesos } from "@/lib/obras";

const campo =
  "mt-2 block w-full rounded-none border-0 border-b border-tinta/30 bg-transparent px-0 py-2.5 text-[1.05rem] outline-none transition-colors placeholder:text-tinta/35 focus:border-tinta";

export function FormularioCheckout() {
  const { items, subtotal, listo, vaciar } = useCarrito();
  const router = useRouter();
  const [entrega, setEntrega] = useState<"envio" | "retiro">("envio");
  const [estado, setEstado] = useState<"listo" | "enviando" | "redirigiendo">("listo");
  const [error, setError] = useState<string | null>(null);

  if (!listo) return <p className="mt-10 text-gris">Cargando…</p>;
  if (!items.length && estado === "listo")
    return (
      <p className="mt-10">
        Tu carrito está vacío. <Link href="/" className="underline underline-offset-4">Volver a la obra</Link>
      </p>
    );

  const envio = entrega === "envio" ? COSTO_ENVIO : 0;

  async function pagar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setEstado("enviando");
    const datos = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          entrega,
          comprador: { nombre: datos.get("nombre"), email: datos.get("email"), telefono: datos.get("telefono") },
        }),
      });
      const r = await res.json();
      if (!res.ok) throw new Error(r.error ?? "No se pudo procesar el pedido");
      if (r.redirigir) {
        window.location.href = r.redirigir; // Checkout Pro de Mercado Pago (cuando esté activo)
        return;
      }
      // Maqueta: simulamos el paso por Mercado Pago
      setEstado("redirigiendo");
      sessionStorage.setItem("severi-pedido", JSON.stringify({ numero: r.numero, total: r.total, nombre: datos.get("nombre"), entrega }));
      await new Promise((ok) => setTimeout(ok, 1800));
      vaciar();
      router.push("/checkout/confirmacion");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Algo salió mal");
      setEstado("listo");
    }
  }

  return (
    <>
      <form onSubmit={pagar} className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-12 lg:col-span-7">
          <fieldset>
            <legend className="font-serif text-2xl">Tus datos</legend>
            <div className="mt-4 grid gap-6 sm:grid-cols-2">
              <label className="block sm:col-span-2">
                <span className="text-[0.85rem] text-gris">Nombre y apellido</span>
                <input name="nombre" required autoComplete="name" className={campo} />
              </label>
              <label className="block">
                <span className="text-[0.85rem] text-gris">Email</span>
                <input name="email" type="email" required autoComplete="email" className={campo} />
              </label>
              <label className="block">
                <span className="text-[0.85rem] text-gris">Teléfono</span>
                <input name="telefono" type="tel" autoComplete="tel" placeholder="11 …" className={campo} />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-serif text-2xl">Entrega</legend>
            <div className="mt-4">
              {[
                { id: "envio", titulo: "Envío a domicilio", detalle: "A todo el país, en carpeta rígida o tubo", precio: pesos(COSTO_ENVIO) },
                { id: "retiro", titulo: "Retiro en Quilmes", detalle: "Coordinamos día y horario por WhatsApp", precio: "Sin costo" },
              ].map((o) => (
                <label key={o.id} className="flex cursor-pointer items-center gap-4 border-t border-tinta/15 py-4 last:border-b">
                  <input type="radio" name="entrega" checked={entrega === o.id} onChange={() => setEntrega(o.id as "envio" | "retiro")} className="peer sr-only" />
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full ring-1 ring-tinta/40 peer-focus-visible:outline-2 peer-focus-visible:outline-azul">
                    <span className={`h-2.5 w-2.5 rounded-full bg-rojo transition-transform ${entrega === o.id ? "scale-100" : "scale-0"}`} />
                  </span>
                  <span className="flex-1">
                    {o.titulo}
                    <span className="block text-[0.88rem] text-gris">{o.detalle}</span>
                  </span>
                  <span className="tabular-nums">{o.precio}</span>
                </label>
              ))}
            </div>
            {entrega === "envio" && (
              <div className="mt-6 grid gap-6 sm:grid-cols-6">
                <label className="block sm:col-span-4">
                  <span className="text-[0.85rem] text-gris">Dirección</span>
                  <input name="direccion" required autoComplete="street-address" className={campo} />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[0.85rem] text-gris">Código postal</span>
                  <input name="cp" required autoComplete="postal-code" inputMode="numeric" className={campo} />
                </label>
                <label className="block sm:col-span-3">
                  <span className="text-[0.85rem] text-gris">Localidad</span>
                  <input name="localidad" required autoComplete="address-level2" className={campo} />
                </label>
                <label className="block sm:col-span-3">
                  <span className="text-[0.85rem] text-gris">Provincia</span>
                  <input name="provincia" required autoComplete="address-level1" className={campo} />
                </label>
              </div>
            )}
          </fieldset>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9">
          <h2 className="font-serif text-2xl">Resumen</h2>
          <div className="mt-4">
            <ListaCarrito editable={false} />
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-y-2.5">
            <dt className="text-gris">Subtotal</dt>
            <dd className="text-right tabular-nums">{pesos(subtotal)}</dd>
            <dt className="text-gris">Envío</dt>
            <dd className="text-right tabular-nums">{envio ? pesos(envio) : "Sin costo"}</dd>
            <dt className="border-t border-tinta/20 pt-3 font-serif text-xl">Total</dt>
            <dd className="border-t border-tinta/20 pt-3 text-right font-serif text-xl tabular-nums">{pesos(subtotal + envio)}</dd>
          </dl>

          {error && <p className="mt-5 text-rojo" role="alert">{error}</p>}

          <button type="submit" disabled={estado !== "listo"} className="boton mt-8 w-full bg-[#009ee3] text-white hover:bg-[#007eb5]">
            {estado === "listo" ? "Pagar con Mercado Pago" : "Procesando…"}
          </button>
          <p className="mt-4 text-[0.85rem] text-gris">
            Maqueta: no se realiza ningún cobro. Acá se abre el Checkout Pro de Mercado Pago (tarjetas, cuotas y efectivo).
          </p>
        </aside>
      </form>

      {estado === "redirigiendo" && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-papel/95 backdrop-blur-sm" role="status">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#009ee3] border-t-transparent" />
            <p className="mt-6 font-serif text-2xl">Conectando con Mercado Pago…</p>
            <p className="mt-2 text-gris">Simulación de pago para la maqueta</p>
          </div>
        </div>
      )}
    </>
  );
}
