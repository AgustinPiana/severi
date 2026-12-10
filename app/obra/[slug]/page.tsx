import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Lienzo } from "@/components/Lienzo";
import { ZoomObra } from "@/components/ZoomObra";
import { ComprarGrabado, ComprarLamina } from "@/components/Comprar";
import { Estado, FichaGrabado, FichaLamina } from "@/components/Fichas";
import { Filete } from "@/components/Filete";
import { proporcionDe } from "@/lib/medidas";
import { buscarObra, formatos, grabados, laminas, todasLasObras } from "@/lib/obras";

export function generateStaticParams() {
  return todasLasObras.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: PageProps<"/obra/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const obra = buscarObra(slug);
  if (!obra) return {};
  return {
    title: obra.titulo,
    description: obra.descripcion,
  };
}

export default async function PaginaObra({ params }: PageProps<"/obra/[slug]">) {
  const { slug } = await params;
  const obra = buscarObra(slug);
  if (!obra) notFound();

  const esGrabado = obra.tipo === "grabado";
  const relacionadas = esGrabado
    ? grabados.filter((g) => g.slug !== slug && g.estado !== "vendido").slice(0, 3)
    : laminas.filter((l) => l.slug !== slug).slice(0, 3);

  return (
    <main>
      <div className="mx-auto max-w-[1320px] px-5 pt-6 md:px-10 md:pt-10">
        <nav className="text-[0.85rem] text-gris" aria-label="Ruta">
          <Link href="/" className="subrayado">Inicio</Link>
          <span className="mx-2">/</span>
          <Link href={esGrabado ? "/#grabados" : "/#laminas"} className="subrayado">
            {esGrabado ? "Grabados originales" : "Láminas"}
          </Link>
        </nav>

        <div className="mt-6 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-16">
          <figure className="lg:col-span-7">
            <ZoomObra proporcion={proporcionDe(obra.imagen)}>
              {esGrabado ? (
                <Lienzo slug={obra.slug} titulo={obra.titulo} tipo="grabado" tecnica={obra.tecnica} numeracion={`${obra.ejemplar}/${obra.tirada}`} dosTintas={obra.tecnica.includes("dos")} imagen={obra.imagen} prioridad sizes="(min-width: 1024px) 58vw, 100vw" />
              ) : (
                <Lienzo slug={obra.slug} titulo={obra.titulo} tipo="lamina" imagen={obra.imagen} ajuste="contain" prioridad sizes="(min-width: 1024px) 58vw, 100vw" />
              )}
            </ZoomObra>
            <figcaption className="mt-3 flex justify-between text-[0.85rem] text-gris">
              <span className="hidden md:inline">Pasá el cursor para ver el detalle</span>
              <span className="md:hidden">Tocá la imagen para ampliar</span>
              <span>{obra.imagen ? (obra.tipo === "lamina" && obra.tituloAConfirmar ? "Título a confirmar" : "") : "Imagen provisoria"}</span>
            </figcaption>
          </figure>

          <div className="lg:col-span-5 lg:pt-4">
            <p className="text-[0.8rem] tracking-[0.18em] text-rojo uppercase">
              {esGrabado ? "Grabado original" : "Lámina autorizada"}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.6rem,6vw,4.4rem)] leading-[0.98]">{obra.titulo}</h1>
            <p className="mt-5 text-[1.08rem] text-tinta/85">{obra.descripcion}</p>

            <dl className="mt-8 grid grid-cols-[8.5rem_1fr] text-[0.95rem]">
              {(esGrabado
                ? [
                    ["Técnica", obra.tecnica],
                    ["Año", String(obra.anio)],
                    ["Papel", obra.papel],
                    ["Huella", obra.huella],
                    ["Ejemplar", `${obra.ejemplar}/${obra.tirada}`],
                    ["Firma", "Firmado y numerado a lápiz"],
                  ]
                : [
                    ["Original", obra.original + (obra.anio ? `, ${obra.anio}` : "")],
                    ["Impresión", "Giclée, tintas de pigmento"],
                    ["Papel", "Algodón 100 %, 308 g"],
                    ["Edición", "Abierta, autorizada por la familia"],
                  ]
              ).map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="border-t border-tinta/15 py-2.5 text-gris">{k}</dt>
                  <dd className="border-t border-tinta/15 py-2.5 tabular-nums">{v}</dd>
                </div>
              ))}
              {esGrabado && (
                <>
                  <dt className="border-y border-tinta/15 py-2.5 text-gris">Estado</dt>
                  <dd className="border-y border-tinta/15 py-2.5"><Estado estado={obra.estado} /></dd>
                </>
              )}
            </dl>

            {esGrabado ? <ComprarGrabado g={obra} /> : <ComprarLamina slug={obra.slug} formatos={formatos} />}

            <p className="mt-10 border-l-2 border-amarillo pl-4 text-[0.92rem] text-tinta/75">
              Se entrega con certificado de autenticidad firmado por la familia Severi. Envío a todo el país o retiro sin
              costo en Quilmes.
            </p>
          </div>
        </div>

        <Filete className="mt-24 md:mt-32" />

        <section className="mt-14">
          <h2 className="font-serif text-[2.2rem] leading-tight">{esGrabado ? "Otros grabados disponibles" : "Otras láminas"}</h2>
          <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {relacionadas.map((r) =>
              esGrabado ? (
                <FichaGrabado key={r.slug} g={r as (typeof grabados)[number]} n={grabados.indexOf(r as (typeof grabados)[number]) + 1} />
              ) : (
                <FichaLamina key={r.slug} l={r as (typeof laminas)[number]} />
              ),
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
