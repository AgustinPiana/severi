import type { Metadata } from "next";
import { FormularioCheckout } from "./FormularioCheckout";

export const metadata: Metadata = { title: "Finalizar compra" };

export default function Checkout() {
  return (
    <main className="mx-auto min-h-[60vh] max-w-[1320px] px-5 pt-8 md:px-10 md:pt-14">
      <p className="text-[0.8rem] tracking-[0.18em] text-gris uppercase">Paso 2 de 2</p>
      <h1 className="mt-3 font-serif text-[clamp(2.6rem,6vw,4.4rem)] leading-none">Finalizar compra</h1>
      <FormularioCheckout />
    </main>
  );
}
