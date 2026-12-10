import type { Metadata } from "next";
import { VistaCarrito } from "./VistaCarrito";

export const metadata: Metadata = { title: "Carrito" };

export default function Carrito() {
  return (
    <main className="mx-auto min-h-[60vh] max-w-[1320px] px-5 pt-8 md:px-10 md:pt-14">
      <h1 className="font-serif text-[clamp(2.8rem,7vw,5rem)] leading-none">Tu carrito</h1>
      <VistaCarrito />
    </main>
  );
}
