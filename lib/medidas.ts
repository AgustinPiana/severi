import { readFileSync } from "node:fs";
import { join } from "node:path";

/** Lee ancho y alto de un JPG/PNG de /public para mostrar la obra con su proporción real. */
export function proporcionDe(ruta: string | null | undefined): number | null {
  if (!ruta) return null;
  try {
    const b = readFileSync(join(process.cwd(), "public", ruta));
    if (b[0] === 0x89 && b[1] === 0x50) return b.readUInt32BE(16) / b.readUInt32BE(20); // PNG
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xff) return null;
      const m = b[i + 1];
      const largo = b.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc)
        return b.readUInt16BE(i + 7) / b.readUInt16BE(i + 5);
      i += 2 + largo;
    }
  } catch {}
  return null;
}
