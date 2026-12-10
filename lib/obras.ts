import datos from "@/data/obras.json";

export type EstadoGrabado = "disponible" | "ultimo" | "vendido";

export type Grabado = {
  slug: string;
  titulo: string;
  tecnica: string;
  anio: number;
  papel: string;
  huella: string;
  ejemplar: number;
  tirada: number;
  estado: EstadoGrabado;
  precio: number;
  tema: string;
  imagen: string | null;
  descripcion: string;
};

export type Lamina = {
  slug: string;
  titulo: string;
  original: string;
  anio: number | null;
  tema: string;
  destacada?: boolean;
  tituloAConfirmar?: boolean;
  imagen: string | null;
  descripcion: string;
};

export type Formato = { id: string; nombre: string; medida: string; precio: number };

export type Obra =
  | ({ tipo: "grabado" } & Grabado)
  | ({ tipo: "lamina" } & Lamina);

export const grabados = datos.grabados as Grabado[];
export const laminas = datos.laminas as Lamina[];
export const formatos = datos.formatosLamina as Formato[];

export const todasLasObras: Obra[] = [
  ...grabados.map((g) => ({ tipo: "grabado" as const, ...g })),
  ...laminas.map((l) => ({ tipo: "lamina" as const, ...l })),
];

export function buscarObra(slug: string): Obra | undefined {
  return todasLasObras.find((o) => o.slug === slug);
}

export const etiquetaEstado: Record<EstadoGrabado, string> = {
  disponible: "Disponible",
  ultimo: "Último ejemplar",
  vendido: "Vendido",
};

export const precioDesde = Math.min(...formatos.map((f) => f.precio));

const fmt = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});
// Precios ocultos en la maqueta: se definen con la familia. Para mostrarlos, devolver fmt.format(n).
export const pesos = (n: number) => (MOSTRAR_PRECIOS ? fmt.format(n) : "$ xxxx");
export const MOSTRAR_PRECIOS = false;

/** Precio de un ítem del carrito, calculado siempre desde los datos (nunca desde el cliente). */
export function precioDeItem(slug: string, formato?: string): number | null {
  const obra = buscarObra(slug);
  if (!obra) return null;
  if (obra.tipo === "grabado") return obra.estado === "vendido" ? null : obra.precio;
  const f = formatos.find((x) => x.id === formato);
  return f ? f.precio : null;
}

export const COSTO_ENVIO = 9500;
