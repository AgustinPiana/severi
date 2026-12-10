import Image from "next/image";
import Link from "next/link";
import { Lienzo } from "@/components/Lienzo";
import { Filete, Numero } from "@/components/Filete";
import { FichaGrabado, FichaLamina } from "@/components/Fichas";
import { formatos, grabados, laminas, pesos } from "@/lib/obras";

const hito = laminas.find((l) => l.slug === "estacion-quilmes")!;

const LINEA = [
  { anio: "1928", texto: "Nace en La Boca, Buenos Aires." },
  { anio: "1950", texto: "Egresa de la Academia Nacional de Bellas Artes Prilidiano Pueyrredón." },
  { anio: "Quilmes", texto: "Dirige el Museo Municipal de Artes Visuales «Víctor Roverano» y enseña en la Escuela de Bellas Artes «Carlos Morel»." },
  { anio: "1983", texto: "Representa a la Argentina en la 17ª Bienal de San Pablo." },
  { anio: "2005", texto: "Muere en Quilmes, la ciudad que lo nombró Ciudadano Ilustre." },
];

const LUGARES = [
  {
    slug: "estacion-quilmes",
    titulo: "La estación",
    texto:
      "El andén, el cartel, la locomotora y la gente que llega y se va. Severi pintó la estación como un escenario de todos los días. Es la obra que ya se reprodujo en serigrafías mientras él vivía.",
  },
  {
    slug: "el-balneario",
    titulo: "La ribera",
    texto:
      "El río ancho, el balneario en verano y el muelle de noche. La costa de Quilmes aparece en sus cuadros llena de gente, con un cielo cargado que ocupa medio cuadro.",
  },
  {
    slug: "la-cerveceria",
    titulo: "La cervecería",
    texto:
      "La fachada, las chimeneas y los ciclistas pasando adelante. El paisaje industrial que le dio nombre a Quilmes en todo el país, visto por alguien que lo tenía cerca.",
  },
];

const PREGUNTAS = [
  {
    p: "¿Qué diferencia hay entre un grabado original y una lámina?",
    r: "Un grabado original es obra hecha por el propio Severi: él dibujó la plancha o el taco y supervisó la impresión. Cada ejemplar está firmado y numerado a lápiz (por ejemplo, 12/50 es el ejemplar 12 de una tirada de 50). Una lámina es una reproducción de alta calidad de una pintura, autorizada por la familia.",
  },
  {
    p: "¿Las obras tienen certificado?",
    r: "Sí. Cada grabado se entrega con un certificado de autenticidad firmado por la familia del artista, con los datos de la edición. Las láminas llevan un sello y un certificado de reproducción autorizada.",
  },
  {
    p: "¿Cómo se pagan?",
    r: "Con Mercado Pago: tarjeta de crédito o débito, dinero en cuenta o efectivo en puntos de pago. También aceptamos transferencia bancaria para los grabados.",
  },
  {
    p: "¿Hacen envíos?",
    r: "A todo el país. Los grabados viajan en carpeta rígida y las láminas en tubo de cartón grueso. Si vivís cerca, podés retirar en Quilmes sin costo y ver la obra antes de llevarla.",
  },
  {
    p: "¿Las venden enmarcadas?",
    r: "Se venden sin marco, para que puedas elegirlo. Si querés, te recomendamos marquerías de Quilmes que trabajan con vidrio antirreflejo y paspartú libre de ácido.",
  },
];

export default function Inicio() {
  return (
    <main>
      {/* 1 · HERO */}
      <section className="mx-auto grid max-w-[1320px] gap-10 px-5 pt-8 md:px-10 md:pt-12 lg:grid-cols-12 lg:gap-14">
        <div className="flex flex-col justify-end lg:col-span-5 lg:pb-6">
          <p className="text-[0.8rem] tracking-[0.18em] text-gris uppercase">La Boca 1928 — Quilmes 2005</p>
          <h1 className="mt-4 font-serif text-[clamp(3.6rem,15vw,7.6rem)] leading-[0.9]">
            Aldo
            <br />
            Severi
          </h1>
          <p className="mt-6 max-w-md text-[1.2rem] leading-snug md:text-[1.35rem]">
            El tango, la murga, el fútbol y la ribera de Quilmes, con el color intenso de un pintor del barrio.
            <span className="text-gris"> Obra gráfica original y láminas autorizadas por su familia.</span>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="#grabados" className="boton boton-tinta">
              Grabados originales
            </Link>
            <Link href="#laminas" className="boton boton-linea">
              Láminas
            </Link>
          </div>
        </div>

        <figure className="lg:col-span-7">
          <Link href={`/obra/${hito.slug}`} className="group relative block aspect-[6/5] overflow-hidden lg:aspect-[7/6]">
            <div className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.03]">
              <Lienzo slug={hito.slug} titulo={hito.titulo} tipo="lamina" imagen={hito.imagen} prioridad sizes="(min-width: 1024px) 58vw, 100vw" />
            </div>
          </Link>
          <figcaption className="mt-3 flex justify-between gap-4 text-[0.85rem] text-gris">
            <span>
              <em className="font-serif text-tinta not-italic">{hito.titulo}</em>, óleo
            </span>
            {!hito.imagen && <span>Imagen provisoria</span>}
          </figcaption>
        </figure>
      </section>

      {/* 2 · SOBRE SEVERI */}
      <section id="biografia" className="mx-auto mt-24 max-w-[1320px] px-5 md:mt-40 md:px-10">
        <Numero n={1}>Sobre Severi</Numero>
        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7" data-revelar>
            <h2 className="font-serif text-[clamp(2.2rem,6vw,4.2rem)] leading-[1.02]">
              Quilmeño por adopción, pintor de lo que tenía alrededor.
            </h2>
            <div className="mt-8 grid gap-5 text-[1.05rem] text-tinta/85 md:grid-cols-2 md:gap-8">
              <p>
                Nació en La Boca en 1928 y eligió Quilmes para vivir. Acá pintó, enseñó en la Escuela de Bellas Artes
                «Carlos Morel» y dirigió el Museo Municipal de Artes Visuales «Víctor Roverano». La ciudad lo declaró
                Ciudadano Ilustre.
              </p>
              <p>
                Fue pintor, dibujante, grabador, ilustrador, muralista, ceramista y vitralista. Su obra es expresionista y
                popular: el tango, el fútbol, la murga, el circo, los billares y el bandoneón, con un color intenso y
                desafiante. «El organillero» y «Concierto de bandoneón» circularon en estampillas del Correo Argentino.
              </p>
            </div>
          </div>

          <figure className="lg:col-span-4 lg:col-start-9" data-revelar>
            <div className="relative aspect-[6/5] overflow-hidden bg-white">
              <Image src="/obras/estacion-quilmes-dibujo.jpg" alt="Dibujo a tinta de la estación de Quilmes, firmado por Aldo Severi" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-[0.85rem] text-gris">
              <span className="font-serif text-tinta">Estación Quilmes</span>, tinta sobre papel. El dibujo fue la base de todo su trabajo.
            </figcaption>
          </figure>
        </div>

        <ol className="mt-16 grid gap-0 md:mt-24 md:grid-cols-5" data-revelar>
          {LINEA.map((h, i) => (
            <li key={h.anio} className="relative border-t border-tinta/20 pt-5 pb-8 md:pr-8">
              <span
                className={`absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full ${["bg-rojo", "bg-azul", "bg-amarillo", "bg-rojo", "bg-azul"][i]}`}
              />
              <p className={`font-serif text-3xl ${h.anio === "Quilmes" ? "italic" : "tabular-nums"}`}>{h.anio}</p>
              <p className="mt-2 text-[0.95rem] text-gris">{h.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <Filete className="mx-auto mt-16 max-w-[1320px] px-5 md:mt-24 md:px-10" />

      {/* 3 · GRABADOS */}
      <section id="grabados" className="mx-auto mt-16 max-w-[1320px] px-5 md:mt-24 md:px-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Numero n={2}>Obra gráfica</Numero>
            <h2 className="mt-6 font-serif text-[clamp(2.6rem,7vw,5rem)] leading-[0.95]">Grabados originales</h2>
          </div>
          <div className="self-end lg:col-span-5 lg:col-start-8">
            <p className="text-[1.1rem]">
              Hechos por el propio Severi: aguafuertes, litografías y xilografías de tiradas cortas, firmadas y numeradas a
              lápiz. Cuando un ejemplar se vende, no vuelve.
            </p>
            <p className="mt-3 text-[0.9rem] text-gris">Stock limitado · Con certificado de la familia</p>
          </div>
        </div>
        <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {grabados.map((g, i) => (
            <FichaGrabado key={g.slug} g={g} n={i + 1} />
          ))}
        </div>
      </section>

      {/* 4 · LA REPRODUCCIÓN TIENE HISTORIA */}
      <section className="mt-28 bg-papel-2 md:mt-40">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12" data-revelar>
          <div className="lg:col-span-4">
            <Numero n={3}>Un antecedente</Numero>
            <div className="mt-6 h-1 w-16 bg-amarillo" />
          </div>
          <div className="lg:col-span-8">
            <p className="font-serif text-[clamp(1.8rem,4.2vw,3.2rem)] leading-[1.12]">
              Reproducir a Severi no es nuevo. Su óleo «Estación Quilmes» ya se editó en serigrafías en vida del artista,
              con la supervisión de su esposa, Giugliana Fiorini.
            </p>
            <p className="mt-8 max-w-2xl text-tinta/80">
              Las láminas de este sitio siguen ese criterio: cada reproducción la aprueba la familia, se imprime sobre papel
              de algodón con tintas de pigmento y se entrega con certificado. La idea es que su obra siga circulando por las
              casas de Quilmes, como él quería que circulara.
            </p>
          </div>
        </div>
      </section>

      {/* 5 · LÁMINAS */}
      <section id="laminas" className="mx-auto mt-28 max-w-[1320px] px-5 md:mt-40 md:px-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Numero n={4}>Reproducciones autorizadas</Numero>
            <h2 className="mt-6 font-serif text-[clamp(2.6rem,7vw,5rem)] leading-[0.95]">Láminas</h2>
          </div>
          <div className="self-end lg:col-span-5 lg:col-start-8">
            <p className="text-[1.1rem]">
              Sus pinturas, impresas en giclée sobre papel de algodón 308 g, en tres tamaños.
            </p>
            <table className="mt-5 w-full text-[0.92rem]">
              <tbody>
                {formatos.map((f) => (
                  <tr key={f.id} className="border-t border-tinta/15">
                    <td className="py-2">{f.nombre}</td>
                    <td className="py-2 text-gris tabular-nums">{f.medida}</td>
                    <td className="py-2 text-right tabular-nums">{pesos(f.precio)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-8 md:gap-y-16">
          {laminas.map((l, i) => (
            <div
              key={l.slug}
              className={i === 0 ? "col-span-2 md:row-span-2" : i === laminas.length - 1 && laminas.length % 2 === 0 ? "col-span-2 md:col-span-1" : ""}
            >
              <FichaLamina l={l} ancha={i === 0} />
            </div>
          ))}
        </div>
      </section>

      {/* 6 · EL QUILMES DE SEVERI */}
      <section id="quilmes" className="mt-28 bg-azul text-papel md:mt-40">
        <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-10 md:py-32">
          <Numero n={5} claro>
            Ribera, estación, cervecería
          </Numero>
          <h2 className="mt-6 max-w-4xl font-serif text-[clamp(2.6rem,7vw,5.4rem)] leading-[0.95]">El Quilmes de Severi</h2>
          <p className="mt-6 max-w-xl text-papel/80">
            Vivió en Quilmes hasta su muerte y la pintó una y otra vez. Tres lugares para recorrer la ciudad a través de su
            obra.
          </p>

          <div className="mt-16 space-y-20 md:space-y-28">
            {LUGARES.map((lugar, i) => (
              <article key={lugar.slug} className="grid items-center gap-8 md:grid-cols-12 md:gap-12" data-revelar>
                <Link
                  href={`/obra/${lugar.slug}`}
                  className={`group relative block aspect-[5/4] overflow-hidden md:col-span-7 ${i % 2 ? "md:order-2 md:col-start-6" : ""}`}
                >
                  <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]">
                    <Lienzo slug={lugar.slug} titulo={lugar.titulo} tipo="lamina" imagen={`/obras/${lugar.slug}.jpg`} sizes="(min-width: 768px) 58vw, 100vw" />
                  </div>
                </Link>
                <div className={`md:col-span-5 ${i % 2 ? "md:order-1 md:col-start-1" : ""}`}>
                  <p className="font-serif text-6xl text-amarillo">{["I", "II", "III"][i]}</p>
                  <h3 className="mt-3 font-serif text-[2.2rem] leading-tight">{lugar.titulo}</h3>
                  <p className="mt-4 text-papel/80">{lugar.texto}</p>
                  <Link href={`/obra/${lugar.slug}`} className="subrayado mt-6 inline-block">
                    Ver la lámina →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7 · PREGUNTAS */}
      <section id="preguntas" className="mx-auto mt-28 grid max-w-[1320px] gap-10 px-5 md:mt-40 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Numero n={6}>Antes de comprar</Numero>
          <h2 className="mt-6 font-serif text-[clamp(2.2rem,5vw,3.6rem)] leading-[1]">Autenticidad, envíos y pagos</h2>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          {PREGUNTAS.map((q) => (
            <details key={q.p} className="group border-t border-tinta/20 last:border-b">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-[1.15rem] [&::-webkit-details-marker]:hidden">
                {q.p}
                <span className="mt-1 text-rojo transition-transform duration-300 group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="-mt-1 max-w-2xl pb-7 text-tinta/80">{q.r}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
