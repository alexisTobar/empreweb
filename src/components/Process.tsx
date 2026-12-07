"use client";
import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import Reveal from "./Reveal";

const pasos = [
  ["Nos cuentas", "Escribes por WhatsApp o el formulario. Respondemos en menos de 24 horas."],
  ["Pagas el 50%", "Con eso partimos el diseño y la construcción."],
  ["Construimos", "Lo habitual son 7 a 14 días hábiles. El máximo, 30."],
  ["Entregamos", "Pagas el 50% restante. La garantía cubre correcciones técnicas sin costo."],
];

export default function Process() {
  const lista = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: lista, offset: ["start 85%", "end 55%"] });

  return (
    <section id="proceso" className="bg-white py-20 text-noche md:py-28">
      <div className="contenedor">
        <Reveal><h2 className="titulo max-w-2xl">Del primer mensaje a tu web publicada</h2></Reveal>
        <div ref={lista} className="mt-14">
          <div aria-hidden className="mb-10 hidden h-1.5 rounded bg-noche/10 lg:block">
            <motion.div className="h-full origin-left rounded bg-marca" style={{ scaleX: scrollYProgress }} />
          </div>
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {pasos.map(([titulo, detalle], i) => (
              <li key={titulo}>
                <Reveal delay={i * 0.1}>
                  <span className="font-titulo flex h-14 w-14 items-center justify-center rounded-full bg-noche text-2xl font-extrabold text-lima">{i + 1}</span>
                  <h3 className="font-titulo mt-5 text-2xl font-extrabold">{titulo}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-noche/70">{detalle}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
