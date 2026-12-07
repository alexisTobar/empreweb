"use client";
import { motion, useScroll } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const enlaces = [
  { nombre: "Proyectos", href: "#proyectos" },
  { nombre: "Ejemplos", href: "#plantillas" },
  { nombre: "Planes", href: "#precios" },
  { nombre: "Cómo trabajamos", href: "#proceso" },
  { nombre: "Preguntas", href: "#preguntas" },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const { scrollYProgress } = useScroll();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div aria-hidden className="h-1 origin-left bg-lima" style={{ scaleX: scrollYProgress }} />
      <div className="contenedor pt-2">
        <div className="relative flex h-16 items-center justify-between rounded-full border border-white/10 bg-noche/80 pl-6 pr-2 backdrop-blur-xl">
          <a href="#inicio"><img src="/logo.svg" alt="EmpreWeb" width={790} height={162} className="h-7 w-auto" /></a>
          <nav
            id="menu"
            className={`${abierto ? "flex" : "hidden"} absolute inset-x-0 top-full mt-2 flex-col rounded-3xl border border-white/10 bg-panel p-4 lg:static lg:mt-0 lg:flex lg:flex-row lg:gap-8 lg:border-0 lg:bg-transparent lg:p-0`}
          >
            {enlaces.map((e) => (
              <a key={e.href} href={e.href} onClick={() => setAbierto(false)} className="px-2 py-3 font-medium text-niebla transition hover:text-white lg:p-0">{e.nombre}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#contacto" className="boton boton-lima px-5 py-2.5 text-sm">Cotizar</a>
            <button type="button" aria-label={abierto ? "Cerrar menú" : "Abrir menú"} aria-expanded={abierto} aria-controls="menu" onClick={() => setAbierto(!abierto)} className="cursor-pointer rounded-full border border-white/15 p-2.5 lg:hidden">
              {abierto ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
