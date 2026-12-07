"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import MiniSite, { plantillas } from "./MiniSite";

const datos = [
  ["7 a 14", "días hábiles de entrega habitual"],
  ["50 / 50", "mitad al partir, mitad al entregar"],
  ["$0", "de mensualidad"],
];

export default function Hero() {
  const [i, setI] = useState(0);
  const quieto = useReducedMotion();
  const p = plantillas[i];

  useEffect(() => {
    if (quieto) return;
    const t = setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % plantillas.length);
    }, 3200);
    return () => clearInterval(t);
  }, [quieto]);

  return (
    <section id="inicio" className="relative overflow-hidden pb-20 pt-32 md:pt-40">
      <svg aria-hidden viewBox="0 0 128 128" fill="none" className="pointer-events-none absolute -right-40 top-[30rem] lg:-top-10 w-[52rem] max-w-none text-marca/30">
        <motion.path
          d="M28 64H100A36 36 0 1 0 92 87"
          stroke="currentColor"
          strokeWidth="16"
          strokeLinecap="round"
          initial={quieto ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>

      <div className="contenedor relative grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
        <motion.div className="min-w-0" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="font-titulo text-5xl font-extrabold leading-[0.98] tracking-tight md:text-7xl">
            La web que tu
            <span className="block overflow-hidden pb-[0.12em] text-lima">
              <AnimatePresence initial={false}>
                <motion.span
                  key={p.rubro}
                  className="block whitespace-nowrap"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                >
                  {p.rubro}
                </motion.span>
              </AnimatePresence>
            </span>
            necesita.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-niebla md:text-xl">
            Landing pages, sitios y tiendas online hechos en Talagante. Pagas una vez y es tuya.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#precios" className="boton boton-lima">Planes desde $99.990 <ArrowRight size={18} /></a>
            <a href="#proyectos" className="boton boton-linea">Ver proyectos</a>
          </div>
        </motion.div>

        <motion.div
          className="relative min-w-0 [perspective:1600px]"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.div
            className="overflow-hidden rounded-2xl border border-white/15 bg-panel shadow-[0_40px_90px_-30px_rgba(10,108,255,0.65)]"
            initial={{ rotateY: -12, rotateX: 6 }}
            whileHover={{ rotateY: 0, rotateX: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 16 }}
          >
            <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 flex-1 rounded-md bg-white/5 px-3 py-1 text-xs text-niebla">tu{p.id}.cl</span>
            </div>
            <div className="relative aspect-[100/70] overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.div
                  key={p.id}
                  className="absolute inset-0"
                  style={{ background: p.fondo }}
                  initial={{ clipPath: "inset(0 0 0 100%)" }}
                  animate={{ clipPath: "inset(0 0 0 0%)" }}
                  exit={{ opacity: 0.99 }}
                  transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                >
                  <MiniSite p={p} />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

        </motion.div>
      </div>

      <dl className="contenedor relative mt-16 grid sm:grid-cols-3">
        {datos.map(([n, t]) => (
          <div key={n} className="border-t border-white/15 py-5 sm:pr-6">
            <dt className="font-titulo text-4xl font-extrabold">{n}</dt>
            <dd className="mt-1 text-niebla">{t}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
