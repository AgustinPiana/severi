/**
 * Imagen PROVISORIA generada para la maqueta, hasta tener fotografías de las obras.
 * Cuando una obra tenga `imagen` en /data/obras.json, se muestra la foto real.
 */
import Image from "next/image";

const TINTA = "#1d1a16";
const PALETA = ["#d23a1e", "#1f4fa3", "#f2b705", "#2f6b52", "#c9832a", "#e47c68", "#f4efe4", "#6a2c70"];

function semilla(texto: string) {
  let h = 2166136261;
  for (const c of texto) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

type Props = {
  slug: string;
  titulo: string;
  tipo: "grabado" | "lamina";
  tecnica?: string;
  numeracion?: string;
  dosTintas?: boolean;
  imagen?: string | null;
  prioridad?: boolean;
  sizes?: string;
  className?: string;
  ajuste?: "cover" | "contain";
};

export function Lienzo({ imagen, titulo, prioridad, sizes = "(min-width: 1024px) 33vw, 100vw", className = "", ajuste = "cover", ...resto }: Props) {
  if (imagen)
    return (
      <Image src={imagen} alt={titulo} fill sizes={sizes} priority={prioridad} className={`${ajuste === "contain" ? "object-contain" : "object-cover"} ${className}`} />
    );
  return resto.tipo === "grabado" ? (
    <Grabado titulo={titulo} className={className} {...resto} />
  ) : (
    <Pintura titulo={titulo} className={className} slug={resto.slug} />
  );
}

function Pintura({ slug, titulo, className }: { slug: string; titulo: string; className: string }) {
  const r = semilla(slug);
  const pick = () => PALETA[Math.floor(r() * (PALETA.length - 1))];
  const W = 400, H = 500;
  const horizonte = H * (0.34 + r() * 0.18);
  const cielo = pick();
  let suelo = pick();
  if (suelo === cielo) suelo = PALETA[(PALETA.indexOf(cielo) + 3) % 7];
  const formas = Array.from({ length: 7 }, (_, i) => {
    const x = -20 + (i / 7) * W + r() * 30;
    const w = 50 + r() * 70;
    const alto = 80 + r() * (horizonte + 40);
    const base = horizonte + 30 + r() * 140;
    const inc = (r() - 0.5) * 40;
    return {
      d: `M${x},${base} L${x + inc},${base - alto} L${x + w + inc * 0.6},${base - alto + (r() - 0.5) * 50} L${x + w},${base} Z`,
      fill: pick(),
    };
  });
  const sol = { x: 60 + r() * 280, y: 50 + r() * (horizonte - 90), r: 28 + r() * 30 };
  const trazos = Array.from({ length: 4 }, () => {
    const y = horizonte + 60 + r() * 240;
    return `M${-10},${y} C${120},${y - 40 + r() * 80} ${260},${y - 40 + r() * 80} ${W + 10},${y + (r() - 0.5) * 60}`;
  });
  const id = `g-${slug}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${titulo} (imagen provisoria)`} className={`absolute inset-0 h-full w-full ${className}`}>
      <defs>
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={Math.floor(r() * 99)} />
          <feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0.05  0 0 0 0.55 0" />
        </filter>
      </defs>
      <rect width={W} height={H} fill={cielo} />
      <rect y={horizonte} width={W} height={H - horizonte} fill={suelo} />
      <circle cx={sol.x} cy={sol.y} r={sol.r} fill="#f7d14a" stroke={TINTA} strokeWidth="5" />
      {formas.map((f, i) => (
        <path key={i} d={f.d} fill={f.fill} stroke={TINTA} strokeWidth="5" strokeLinejoin="round" />
      ))}
      {trazos.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={TINTA} strokeWidth={3 + (i % 2) * 3} strokeLinecap="round" opacity="0.85" />
      ))}
      <rect width={W} height={H} filter={`url(#${id})`} opacity="0.35" />
    </svg>
  );
}

function Grabado({ slug, titulo, tecnica = "", numeracion, dosTintas, className }: Omit<Props, "imagen" | "prioridad" | "sizes"> & { className: string }) {
  const r = semilla(slug);
  const W = 400, H = 500, m = 46;
  const pw = W - m * 2, ph = H - m * 2 - 26;
  const t = tecnica.toLowerCase();
  const madera = t.includes("xilo");
  const lito = t.includes("lito");
  const rojo = "#b8321f";
  const id = `p-${slug}`;
  const manchas = Array.from({ length: 6 }, () => ({
    cx: m + r() * pw, cy: m + r() * ph, rx: 30 + r() * 80, ry: 20 + r() * 70, rot: r() * 180,
  }));
  const lineas = Array.from({ length: madera ? 16 : 26 }, () => {
    const x = m + r() * pw, y = m + r() * ph;
    return `M${x},${y} q${(r() - 0.5) * 120},${(r() - 0.5) * 120} ${(r() - 0.5) * 200},${(r() - 0.5) * 160}`;
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${titulo} (imagen provisoria)`} className={`absolute inset-0 h-full w-full ${className}`}>
      <defs>
        <pattern id={`${id}-h`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform={`rotate(${30 + r() * 30})`}>
          <line x1="0" y1="0" x2="0" y2="6" stroke={TINTA} strokeWidth={madera ? 2.4 : 0.9} />
        </pattern>
        <clipPath id={`${id}-c`}>
          <rect x={m} y={m} width={pw} height={ph} />
        </clipPath>
        <filter id={`${id}-b`}><feGaussianBlur stdDeviation="5" /></filter>
        <filter id={`${id}-n`}>
          <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" />
          <feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0.35 0" />
        </filter>
      </defs>
      <rect width={W} height={H} fill="#f3eee3" />
      {/* huella de la plancha */}
      <rect x={m - 3} y={m - 3} width={pw + 6} height={ph + 6} fill="#e9e1d1" />
      <g clipPath={`url(#${id}-c)`}>
        <rect x={m} y={m} width={pw} height={ph} fill={madera ? TINTA : "#efe8da"} />
        {madera ? (
          <>
            {manchas.map((s, i) => (
              <ellipse key={i} cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} transform={`rotate(${s.rot} ${s.cx} ${s.cy})`} fill={i % 3 === 0 ? "url(#" + id + "-h)" : "#efe8da"} />
            ))}
            {dosTintas &&
              manchas.slice(0, 2).map((s, i) => (
                <ellipse key={`r${i}`} cx={s.cx + 20} cy={s.cy - 10} rx={s.rx * 0.6} ry={s.ry * 0.6} fill={rojo} opacity="0.92" style={{ mixBlendMode: "multiply" }} />
              ))}
            {lineas.map((d, i) => (
              <path key={i} d={d} fill="none" stroke={i % 2 ? "#efe8da" : TINTA} strokeWidth={3 + (i % 3) * 2} strokeLinecap="round" />
            ))}
          </>
        ) : (
          <>
            {manchas.map((s, i) => (
              <ellipse key={i} cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} transform={`rotate(${s.rot} ${s.cx} ${s.cy})`} fill={lito && i % 2 ? TINTA : `url(#${id}-h)`} opacity={lito ? 0.55 : 0.9} filter={lito ? `url(#${id}-b)` : undefined} />
            ))}
            {lineas.map((d, i) => (
              <path key={i} d={d} fill="none" stroke={TINTA} strokeWidth={lito ? 4 : 1.4} strokeLinecap="round" opacity={lito ? 0.8 : 1} />
            ))}
          </>
        )}
      </g>
      <rect width={W} height={H} filter={`url(#${id}-n)`} opacity="0.5" />
      {numeracion && (
        <text x={m} y={H - m + 8} fontFamily="Georgia, serif" fontStyle="italic" fontSize="13" fill="#8d8474">
          {numeracion}
        </text>
      )}
    </svg>
  );
}
