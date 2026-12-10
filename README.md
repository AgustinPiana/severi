# Aldo Severi — obra gráfica y láminas (maqueta)

Maqueta funcional de una tienda para la obra de Aldo Severi (La Boca 1928 – Quilmes 2005).
Next.js (App Router) + Tailwind CSS. Lista para Vercel: importar el repo y deployar, sin variables de entorno.

## Qué es real y qué es de muestra

- **Imágenes**: todas son provisorias, generadas por código (`components/Lienzo.tsx`). No son obras de Severi.
- **Datos**: los títulos de los grabados, años, ediciones, medidas y precios son ilustrativos. Los datos biográficos sí son reales.
- **Pagos**: el checkout es una simulación. No se cobra nada.
- **Contacto**: el email, Instagram y WhatsApp del pie son de ejemplo.

## Editar las obras

Todo está en [`data/obras.json`](data/obras.json):

- `grabados`: obra gráfica original. `estado` puede ser `disponible`, `ultimo` o `vendido`.
- `laminas`: reproducciones. Todas usan los tamaños y precios de `formatosLamina`.
- Para usar una foto real, subila a `public/obras/` y poné su ruta en `imagen`, por ejemplo `"/obras/estacion-quilmes.jpg"`.

## Mercado Pago

Ya está todo preparado en [`lib/mercadopago.ts`](lib/mercadopago.ts) y [`app/api/checkout/route.ts`](app/api/checkout/route.ts).
La API recalcula los precios desde el JSON, así que el navegador nunca define cuánto se cobra.
Para activarlo: `npm install mercadopago`, cargar `MP_ACCESS_TOKEN` y `NEXT_PUBLIC_SITE_URL` en Vercel y descomentar el bloque de `crearPreferencia`.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```
