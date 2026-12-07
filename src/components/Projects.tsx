import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const proyectos = [
  {
    nombre: "TalaHuellas",
    detalle: "Para reportar mascotas perdidas en la provincia de Talagante. Incluye tienda.",
    url: "https://huella-app-six.vercel.app/",
    foto: "/proyectos/talahuellas.jpg",
    ancho: "lg:col-span-2",
  },
  {
    nombre: "Barber Pro",
    detalle: "Reservas de barbería: eliges profesional, abonas y confirmas la hora.",
    url: "https://barber-pro-app.vercel.app/",
    foto: "/proyectos/barberpro.jpg",
    ancho: "",
  },
  {
    nombre: "Forja Deck",
    detalle: "Comunidad de un juego de cartas, con mazos y mercado.",
    url: "https://deck-myl.vercel.app/",
    foto: "/proyectos/forjadeck.jpg",
    ancho: "",
  },
];

export default function Projects() {
  const [principal, ...resto] = proyectos;

  const tarjeta = (p: (typeof proyectos)[number], delay = 0) => (
    <Reveal key={p.nombre} delay={delay} className={p.ancho}>
      <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block">
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-panel">
          <Image
            src={p.foto}
            alt={`Captura de ${p.nombre}`}
            width={1280}
            height={800}
            sizes={p.ancho ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
            className="h-auto w-full transition duration-700 group-hover:scale-105"
          />
        </div>
        <h3 className="font-titulo mt-4 flex items-center gap-2 text-2xl font-extrabold">
          {p.nombre}
          <ArrowUpRight className="text-lima transition group-hover:-translate-y-1 group-hover:translate-x-1" />
        </h3>
        <p className="mt-1 text-niebla">{p.detalle}</p>
      </a>
    </Reveal>
  );

  return (
    <section id="proyectos" className="py-20 md:py-28">
      <div className="contenedor">
        <Reveal><h2 className="titulo">Proyectos que ya están en línea</h2></Reveal>
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-3">
          {tarjeta(principal)}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            {resto.map((p, i) => tarjeta(p, 0.12 * (i + 1)))}
          </div>
        </div>
      </div>
    </section>
  );
}
