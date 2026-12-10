"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Filete } from "@/components/Filete";
import { pesos } from "@/lib/obras";

type Pedido = { numero: string; total: number; nombre: string; entrega: "envio" | "retiro" };

export function Confirmacion() {
  const [pedido, setPedido] = useState<Pedido | null>(null);
  useEffect(() => {
    try {
      setPedido(JSON.parse(sessionStorage.getItem("severi-pedido") ?? "null"));
    } catch {}
  }, []);
  const nombre = pedido?.nombre?.split(" ")[0];

  return (
    <div className="max-w-3xl">
      <p className="text-[0.8rem] tracking-[0.18em] text-rojo uppercase">Pago aprobado · simulado</p>
      <h1 className="mt-4 font-serif text-[clamp(2.8rem,7vw,5.4rem)] leading-[0.95]">
        ¡Gracias{nombre ? `, ${nombre}` : ""}! Un Severi va para tu casa.
      </h1>
      {pedido && (
        <dl className="mt-10 grid max-w-md grid-cols-2 gap-y-2 text-[1.02rem]">
          <dt className="text-gris">Pedido</dt>
          <dd className="text-right tabular-nums">{pedido.numero}</dd>
          <dt className="text-gris">Total</dt>
          <dd className="text-right tabular-nums">{pesos(pedido.total)}</dd>
          <dt className="text-gris">Entrega</dt>
          <dd className="text-right">{pedido.entrega === "envio" ? "Envío a domicilio" : "Retiro en Quilmes"}</dd>
        </dl>
      )}
      <p className="mt-8 text-tinta/80">
        Te escribimos por email para coordinar la entrega y enviarte el certificado de autenticidad. Si tenés cualquier duda,
        respondé ese mismo mensaje.
      </p>
      <Filete className="mt-14 max-w-md" />
      <Link href="/" className="boton boton-linea mt-10">Volver al inicio</Link>
    </div>
  );
}
