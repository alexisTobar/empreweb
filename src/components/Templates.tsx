import { ArrowUpRight } from "lucide-react";
import MiniSite, { plantillas } from "./MiniSite";
import Reveal from "./Reveal";
import { whatsapp } from "@/lib/contacto";

export default function Templates() {
  return (
    <section id="plantillas" className="py-20 md:py-28">
      <div className="contenedor">
        <Reveal>
          <h2 className="titulo max-w-3xl">Ejemplos por rubro</h2>
          <p className="mt-5 max-w-2xl text-lg text-niebla">
            Son diseños con negocios inventados, para partir de algo. El tuyo lleva tus colores, tus fotos y tus textos.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plantillas.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.12}>
              <a
                href={whatsapp(`Hola, quiero una web como la plantilla de ${p.rubro} (${p.marca})`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-3xl border border-white/10 bg-panel transition duration-500 hover:-translate-y-2 hover:border-cielo/60 hover:shadow-[0_30px_60px_-25px_rgba(56,189,248,0.6)]"
              >
                <div className="overflow-hidden">
                  <div className="transition duration-700 group-hover:scale-[1.07]">
                    <MiniSite p={p} />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 p-5">
                  <span className="font-titulo text-xl font-bold capitalize">{p.rubro}</span>
                  <span className="flex items-center gap-1 text-sm font-bold text-lima">
                    Quiero una así
                    <ArrowUpRight size={18} className="transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
