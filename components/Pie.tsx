import Link from "next/link";
import { Filete } from "@/components/Filete";

export function Pie() {
  return (
    <footer className="mt-28 bg-tinta text-papel md:mt-40">
      <div className="mx-auto max-w-[1320px] px-5 pt-16 pb-10 md:px-10 md:pt-24">
        <p className="max-w-3xl font-serif text-[2rem] leading-[1.1] md:text-[3.4rem]">
          ¿Buscás una obra en particular o querés regalar un Severi?
        </p>
        <p className="mt-5 max-w-xl text-papel/70">
          Escribinos y te respondemos personalmente. También coordinamos visitas en Quilmes para ver los grabados en persona.
        </p>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-lg">
          <a href="mailto:obra@aldoseveri.com.ar" className="subrayado">obra@aldoseveri.com.ar</a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="subrayado">Instagram</a>
          <a href="https://wa.me/" target="_blank" rel="noreferrer" className="subrayado">WhatsApp</a>
        </div>

        <Filete className="mt-16 text-papel md:mt-24" />

        <div className="mt-10 grid gap-8 text-sm text-papel/60 md:grid-cols-3">
          <div>
            <p className="font-serif text-xl text-papel">Aldo Severi</p>
            <p className="mt-1">La Boca, 1928 — Quilmes, 2005</p>
          </div>
          <ul className="space-y-1.5">
            <li><Link href="/#grabados" className="hover:text-papel">Grabados originales</Link></li>
            <li><Link href="/#laminas" className="hover:text-papel">Láminas</Link></li>
            <li><Link href="/#preguntas" className="hover:text-papel">Envíos y autenticidad</Link></li>
          </ul>
          <p className="md:text-right">
            Sitio de muestra: imágenes de referencia, datos y precios ilustrativos.
            <br />
            Diseño: <a href="https://keep-ds.com" target="_blank" rel="noreferrer" className="hover:text-papel">Keep</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
