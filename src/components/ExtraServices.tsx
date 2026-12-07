import { Plus } from "lucide-react";
import Reveal from "./Reveal";

const precios = [
  ["$5.000", "por producto en la tienda online"],
  ["$3.000", "por producto en el plan Premium"],
];

const cotizables = ["Carga y optimización de imágenes", "Mantenimiento después de la entrega", "Secciones adicionales"];

export default function ExtraServices() {
  return (
    <section className="py-20 md:py-28">
      <div className="contenedor">
        <Reveal><h2 className="titulo">Servicios aparte</h2></Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="h-full rounded-3xl bg-lima p-8 text-noche md:p-10">
              <h3 className="font-titulo text-2xl font-extrabold">Subimos tus productos</h3>
              <dl className="mt-8 grid gap-6 sm:grid-cols-2">
                {precios.map(([precio, detalle]) => (
                  <div key={precio} className="border-t-2 border-noche/20 pt-4">
                    <dt className="font-titulo text-5xl font-extrabold tracking-tight">{precio}</dt>
                    <dd className="mt-1 font-medium">{detalle}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
          <Reveal delay={0.12} className="h-full">
            <div className="h-full rounded-3xl border border-white/10 bg-panel p-8 md:p-10">
              <h3 className="font-titulo text-2xl font-extrabold">Se cotiza aparte</h3>
              <ul className="mt-5 divide-y divide-white/10">
                {cotizables.map((c) => (
                  <li key={c} className="group flex items-center gap-4 py-4 text-lg">
                    <Plus className="shrink-0 text-lima transition duration-300 group-hover:rotate-90" /> {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
