"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";

const faqs = [
  { q: "¿Cómo se paga?", a: "La mitad al partir y la otra mitad cuando te entregamos la web. La carga de productos adicionales se hace después de la entrega." },
  { q: "¿Quién paga el dominio y el hosting?", a: "En los planes van incluidos el primer año y desde el segundo los renuevas tú. Con el precio emprendedor, disponible en los planes Starter, los pagas tú desde el inicio y te ayudamos a elegirlos." },
  { q: "¿Cuánto se demora?", a: "Lo habitual son 7 a 14 días hábiles, según cuántos proyectos tengamos en curso. El plazo máximo garantizado es de 30 días hábiles." },
  { q: "¿Cuánto cuesta que ustedes suban más productos?", a: "$5.000 por producto en la tienda online y $3.000 en el plan Premium. Los cargamos a mano, con descripciones y atributos pensados para que Google los encuentre." },
  { q: "¿Qué cubre la garantía?", a: "La actualización y corrección de información técnica de la web después de la entrega, sin costo adicional." },
  { q: "¿Incluye mantenimiento?", a: "Los primeros días son gratis y la cantidad depende de tu plan. Después, el mantenimiento es opcional y se cotiza aparte." },
];

export default function FAQ() {
  const [abierta, setAbierta] = useState<number | null>(0);

  return (
    <section id="preguntas" className="py-20 md:py-28">
      <div className="contenedor grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <h2 className="titulo">Preguntas frecuentes</h2>
        </Reveal>
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const activa = abierta === i;
            return (
              <Reveal key={faq.q} delay={i * 0.05}>
                <div className={`rounded-2xl border transition-colors ${activa ? "border-cielo/60 bg-marca/15" : "border-white/10 bg-panel"}`}>
                  <button type="button" aria-expanded={activa} onClick={() => setAbierta(activa ? null : i)} className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left text-lg font-bold">
                    {faq.q}
                    <motion.span animate={{ rotate: activa ? 45 : 0 }} className="shrink-0 text-lima"><Plus /></motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {activa && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <p className="px-5 pb-5 leading-relaxed text-niebla">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
