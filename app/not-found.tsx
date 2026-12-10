import Link from "next/link";

export default function NoEncontrado() {
  return (
    <main className="mx-auto min-h-[60vh] max-w-[1320px] px-5 pt-16 md:px-10 md:pt-28">
      <p className="font-serif text-7xl text-rojo">404</p>
      <h1 className="mt-4 font-serif text-[clamp(2.2rem,5vw,3.6rem)] leading-none">Esta obra no está en la muestra.</h1>
      <Link href="/" className="boton boton-tinta mt-10">Volver al inicio</Link>
    </main>
  );
}
