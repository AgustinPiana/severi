"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { buscarObra, precioDeItem } from "@/lib/obras";

export type ItemCarrito = { slug: string; formato?: string; cantidad: number };

type Carrito = {
  items: ItemCarrito[];
  listo: boolean;
  cantidad: number;
  subtotal: number;
  agregar: (item: Omit<ItemCarrito, "cantidad">, cantidad?: number) => void;
  cambiarCantidad: (slug: string, formato: string | undefined, cantidad: number) => void;
  quitar: (slug: string, formato?: string) => void;
  vaciar: () => void;
  aviso: string | null;
};

const CLAVE = "severi-carrito";
const Ctx = createContext<Carrito | null>(null);
const mismo = (a: ItemCarrito, slug: string, formato?: string) => a.slug === slug && a.formato === formato;

export function ProveedorCarrito({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([]);
  const [listo, setListo] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);

  useEffect(() => {
    try {
      const guardado = JSON.parse(localStorage.getItem(CLAVE) ?? "[]") as ItemCarrito[];
      // Descarta lo que ya no exista en los datos
      setItems(guardado.filter((i) => precioDeItem(i.slug, i.formato) !== null));
    } catch {}
    setListo(true);
  }, []);

  useEffect(() => {
    if (listo) localStorage.setItem(CLAVE, JSON.stringify(items));
  }, [items, listo]);

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(null), 2600);
    return () => clearTimeout(t);
  }, [aviso]);

  const agregar = useCallback<Carrito["agregar"]>((item, cantidad = 1) => {
    const obra = buscarObra(item.slug);
    if (!obra) return;
    setItems((prev) => {
      const existente = prev.find((i) => mismo(i, item.slug, item.formato));
      // Un grabado original es un ejemplar único: nunca más de uno
      if (obra.tipo === "grabado") return existente ? prev : [...prev, { ...item, cantidad: 1 }];
      if (existente)
        return prev.map((i) => (mismo(i, item.slug, item.formato) ? { ...i, cantidad: Math.min(i.cantidad + cantidad, 10) } : i));
      return [...prev, { ...item, cantidad }];
    });
    setAviso(`«${obra.titulo}» se sumó al carrito`);
  }, []);

  const cambiarCantidad = useCallback<Carrito["cambiarCantidad"]>((slug, formato, cantidad) => {
    setItems((prev) =>
      prev.map((i) => (mismo(i, slug, formato) ? { ...i, cantidad: Math.max(1, Math.min(10, cantidad)) } : i)),
    );
  }, []);

  const quitar = useCallback<Carrito["quitar"]>((slug, formato) => {
    setItems((prev) => prev.filter((i) => !mismo(i, slug, formato)));
  }, []);

  const vaciar = useCallback(() => setItems([]), []);

  const valor = useMemo<Carrito>(() => {
    const cantidad = items.reduce((n, i) => n + i.cantidad, 0);
    const subtotal = items.reduce((n, i) => n + (precioDeItem(i.slug, i.formato) ?? 0) * i.cantidad, 0);
    return { items, listo, cantidad, subtotal, agregar, cambiarCantidad, quitar, vaciar, aviso };
  }, [items, listo, agregar, cambiarCantidad, quitar, vaciar, aviso]);

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export function useCarrito() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCarrito fuera de ProveedorCarrito");
  return c;
}
