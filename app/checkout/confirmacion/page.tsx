import type { Metadata } from "next";
import { Confirmacion } from "./Confirmacion";

export const metadata: Metadata = { title: "¡Gracias!" };

export default function Pagina() {
  return (
    <main className="mx-auto min-h-[60vh] max-w-[1320px] px-5 pt-14 md:px-10 md:pt-24">
      <Confirmacion />
    </main>
  );
}
