import { buscarObra, precioDeItem, COSTO_ENVIO } from "@/lib/obras";
import { crearPreferencia, type LineaPago } from "@/lib/mercadopago";

type Pedido = {
  items: { slug: string; formato?: string; cantidad: number }[];
  comprador: { nombre: string; email: string; telefono?: string };
  entrega: "retiro" | "envio";
};

export async function POST(req: Request) {
  let pedido: Pedido;
  try {
    pedido = await req.json();
  } catch {
    return Response.json({ error: "Pedido inválido" }, { status: 400 });
  }

  if (!pedido?.items?.length) return Response.json({ error: "El carrito está vacío" }, { status: 400 });
  if (!pedido.comprador?.nombre || !pedido.comprador?.email)
    return Response.json({ error: "Faltan datos del comprador" }, { status: 400 });

  // Los precios se recalculan acá, desde /data/obras.json: nunca se confía en el navegador.
  const lineas: LineaPago[] = [];
  for (const item of pedido.items) {
    const obra = buscarObra(item.slug);
    const precio = precioDeItem(item.slug, item.formato);
    if (!obra || precio === null) return Response.json({ error: `«${item.slug}» no está disponible` }, { status: 409 });
    const cantidad = obra.tipo === "grabado" ? 1 : Math.max(1, Math.min(10, Math.floor(item.cantidad)));
    lineas.push({
      id: item.formato ? `${item.slug}-${item.formato}` : item.slug,
      titulo: obra.tipo === "grabado" ? `${obra.titulo} — grabado original` : `${obra.titulo} — lámina`,
      cantidad,
      precioUnitario: precio,
    });
  }
  if (pedido.entrega === "envio")
    lineas.push({ id: "envio", titulo: "Envío", cantidad: 1, precioUnitario: COSTO_ENVIO });

  const total = lineas.reduce((n, l) => n + l.cantidad * l.precioUnitario, 0);
  const numero = `AS-${Date.now().toString(36).toUpperCase()}`;

  const initPoint = await crearPreferencia(lineas, pedido.comprador);
  if (initPoint) return Response.json({ numero, total, redirigir: initPoint });

  // Modo maqueta: no hay cobro real.
  return Response.json({ numero, total, simulado: true, lineas });
}
