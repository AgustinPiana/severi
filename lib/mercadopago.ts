/**
 * Integración con Mercado Pago — PREPARADA, NO ACTIVA.
 *
 * Hoy el checkout es una simulación. Para cobrar de verdad:
 *
 * 1. `npm install mercadopago`
 * 2. En Vercel → Settings → Environment Variables:
 *      MP_ACCESS_TOKEN = (Access Token de producción de la cuenta de la familia)
 *      NEXT_PUBLIC_SITE_URL = https://el-dominio-final.com.ar
 * 3. Descomentar el bloque de abajo. `crearPreferencia` devuelve `init_point`,
 *    la URL de Checkout Pro a la que se redirige al comprador.
 * 4. Crear app/api/mercadopago/webhook/route.ts para recibir la notificación
 *    de pago aprobado y marcar el grabado como vendido (cuando los datos
 *    pasen a una base o CMS; con el JSON se marca a mano).
 */

export type LineaPago = { id: string; titulo: string; cantidad: number; precioUnitario: number };

export const mercadoPagoActivo = Boolean(process.env.MP_ACCESS_TOKEN);

export async function crearPreferencia(lineas: LineaPago[], comprador: { nombre: string; email: string }) {
  if (!mercadoPagoActivo) return null;

  // import { MercadoPagoConfig, Preference } from "mercadopago";
  // const cliente = new MercadoPagoConfig({ accessToken: process.env.MP_ACCESS_TOKEN! });
  // const sitio = process.env.NEXT_PUBLIC_SITE_URL;
  // const preferencia = await new Preference(cliente).create({
  //   body: {
  //     items: lineas.map((l) => ({
  //       id: l.id,
  //       title: l.titulo,
  //       quantity: l.cantidad,
  //       unit_price: l.precioUnitario,
  //       currency_id: "ARS",
  //     })),
  //     payer: { name: comprador.nombre, email: comprador.email },
  //     back_urls: {
  //       success: `${sitio}/checkout/confirmacion`,
  //       failure: `${sitio}/checkout`,
  //       pending: `${sitio}/checkout/confirmacion`,
  //     },
  //     auto_return: "approved",
  //     notification_url: `${sitio}/api/mercadopago/webhook`,
  //   },
  // });
  // return preferencia.init_point as string;

  void lineas;
  void comprador;
  return null;
}
