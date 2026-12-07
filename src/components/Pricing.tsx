"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import Reveal from "./Reveal";
import { whatsapp } from "@/lib/contacto";

type Category = "Landing" | "Web" | "Ecommerce";

interface Feature { text: string; included: boolean; }
interface Plan { name: string; price: string; highlight: boolean; features: Feature[]; emprendedor?: string; }

const categorias: { id: Category; nombre: string; detalle: string }[] = [
  { id: "Landing", nombre: "Landing", detalle: "Una sola página para presentar un producto o servicio y recibir contactos." },
  { id: "Web", nombre: "Sitio web", detalle: "Varias páginas para ordenar tus servicios y que te encuentren en Google." },
  { id: "Ecommerce", nombre: "Tienda online", detalle: "Catálogo, carro de compras y gestión de pedidos, administrable por ti." },
];

const pricingData: Record<Category, Plan[]> = {
  Landing: [
    { 
      name: "Plan Starter", price: "99.990", highlight: false, emprendedor: "49.990",
      features: [
        { text: "Una sección", included: true }, { text: "Adaptable a móviles", included: true },
        { text: "Botón de WhatsApp", included: true }, { text: "Formulario contacto", included: true },
        { text: "Soporte asistido", included: true }, { text: "Auto-administrable WP", included: true },
        { text: "Galería de imágenes", included: false }, { text: "Optimización SEO", included: false },
        { text: "Google Analytics", included: false }
      ] 
    },
    { 
      name: "Plan Standard", price: "159.990", highlight: true,
      features: [
        { text: "3 secciones", included: true },
        { text: "Galería de imágenes", included: true },
        { text: "Mapa de ubicación", included: true },
        { text: "Optimización SEO", included: true },
        { text: "Google Analytics", included: false },
        { text: "Integración Pixel Ads", included: false }
      ]
    },
    { 
      name: "Plan Premium", price: "209.990", highlight: false,
      features: [
        { text: "5 secciones", included: true },
        { text: "Google Analytics", included: true },
        { text: "Estadísticas del sitio", included: true },
        { text: "Multi-idioma", included: true },
        { text: "Integración Pixel Ads", included: true }
      ]
    },
  ],
  Web: [
    { 
      name: "Plan Starter", price: "249.990", highlight: false, emprendedor: "129.990",
      features: [
        { text: "Hasta 3 páginas", included: true }, { text: "Adaptable a móviles", included: true },
        { text: "Auto-administrable WP", included: true }, { text: "Botón WhatsApp", included: true },
        { text: "Sección de Blogs", included: false }, { text: "Mapa de ubicación", included: false },
        { text: "Registro de usuarios", included: false }, { text: "Optimización SEO", included: false }
      ] 
    },
    { 
      name: "Plan Standard", price: "329.990", highlight: true,
      features: [
        { text: "Hasta 5 páginas", included: true },
        { text: "Sección de Blogs", included: true },
        { text: "Mapa de ubicación", included: true },
        { text: "Galería de imágenes", included: true },
        { text: "Optimización SEO", included: true },
        { text: "Google Analytics", included: true },
        { text: "ChatBot inteligente", included: false }
      ]
    },
    { 
      name: "Plan Premium", price: "359.990", highlight: false,
      features: [
        { text: "Hasta 10 páginas", included: true },
        { text: "Comentarios en el blog", included: true },
        { text: "Registro de usuarios", included: true },
        { text: "Estadísticas del sitio", included: true },
        { text: "ChatBot inteligente", included: true },
        { text: "Video tutoriales", included: true },
        { text: "Pixel Ads", included: true }
      ]
    },
  ],
  Ecommerce: [
    { 
      name: "Plan Starter", price: "309.990", highlight: false, emprendedor: "159.990",
      features: [
        { text: "Catálogo (50 productos)", included: true }, { text: "Carrito de compras", included: true },
        { text: "Gestión de pedidos", included: true }, { text: "Adaptable a móviles", included: true },
        { text: "Buscador de productos", included: false }, { text: "Cupones de descuento", included: false },
        { text: "Integración Logística", included: false }, { text: "Google Analytics", included: false }
      ] 
    },
    { 
      name: "Plan Standard", price: "399.990", highlight: true,
      features: [
        { text: "Catálogo (100 productos)", included: true },
        { text: "Filtros y Buscador", included: true },
        { text: "Cupones de descuento", included: true },
        { text: "SEO optimizado", included: true },
        { text: "Chilexpress/Starken", included: true },
        { text: "Estadísticas sitio", included: true },
        { text: "Blog de noticias", included: true },
        { text: "Chatbot", included: false }
      ]
    },
    { 
      name: "Plan Premium", price: "499.990", highlight: false,
      features: [
        { text: "Catálogo (150 productos)", included: true },
        { text: "Lista de deseados", included: true },
        { text: "Comentarios y reseñas de productos", included: true },
        { text: "Comentarios en el blog", included: true },
        { text: "Chatbot IA", included: true },
        { text: "Multi-idioma", included: true },
        { text: "Pixel Ads", included: true }
      ]
    },
  ],
};

export default function Pricing() {
  const [activa, setActiva] = useState<Category>("Landing");
  const categoria = categorias.find((c) => c.id === activa)!;

  return (
    <section id="precios" className="relative py-20 md:py-28">
      <div className="contenedor relative text-center">
        <Reveal>
          <h2 className="titulo">Planes y precios</h2>
          <p className="mt-4 text-lg text-niebla">{categoria.detalle}</p>
        </Reveal>

        <div className="mt-9 inline-flex max-w-full justify-center gap-1 rounded-full border border-white/10 bg-panel p-1.5">
          {categorias.map((c) => (
            <button key={c.id} type="button" aria-pressed={activa === c.id} onClick={() => setActiva(c.id)} className="relative cursor-pointer whitespace-nowrap rounded-full px-3 py-3 text-sm font-bold sm:px-5 sm:text-base">
              {activa === c.id && (
                <motion.span layoutId="pestana" className="absolute inset-0 rounded-full bg-marca" transition={{ type: "spring", stiffness: 350, damping: 30 }} />
              )}
              <span className="relative">{c.nombre}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activa}
            className="mt-14 grid items-stretch gap-6 text-left lg:grid-cols-3"
            initial="oculto"
            animate="visible"
            exit={{ opacity: 0, y: -16, transition: { duration: 0.2 } }}
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          >
            {pricingData[activa].map((plan, i) => {
              const corto = plan.name.replace("Plan ", "");
              const anterior = pricingData[activa][i - 1]?.name.replace("Plan ", "");
              const fuera = plan.features.filter((f) => !f.included).map((f) => f.text);
              return (
                <motion.article
                  key={plan.name}
                  variants={{ oculto: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }}
                  whileHover={{ y: -8 }}
                  className={`relative flex rounded-3xl p-0.5 ${plan.highlight ? "bg-lima" : "bg-white/12"}`}
                >
                  {plan.highlight && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-lima px-4 py-1 text-sm font-bold text-noche">Recomendado</span>
                  )}
                  <div className="flex w-full flex-col rounded-[calc(1.5rem-2px)] bg-panel p-8">
                    <h3 className="font-titulo text-2xl font-bold">{corto}</h3>
                    <p className="font-titulo mt-3 text-5xl font-extrabold tracking-tight">${plan.price}</p>
                    <p className="mt-1 text-sm text-niebla">CLP, pago único</p>
                    <p className="mt-3 text-sm font-bold">Incluye dominio .cl y hosting el primer año</p>
                    {plan.emprendedor && (
                      <div className="mt-5 rounded-2xl border border-dashed border-lima/50 bg-lima/5 p-4">
                        <p className="text-sm font-bold text-lima">Precio emprendedor</p>
                        <p className="font-titulo mt-1 text-3xl font-extrabold tracking-tight">${plan.emprendedor}</p>
                        <p className="mt-1 text-sm text-niebla">Tú pagas tu dominio y tu hosting.</p>
                        <a
                          href={whatsapp(`Hola, quiero cotizar el plan ${corto} de ${categoria.nombre.toLowerCase()} con precio emprendedor ($${plan.emprendedor})`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-block text-sm font-bold underline underline-offset-4"
                        >
                          Cotizar como emprendedor
                        </a>
                      </div>
                    )}
                    <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                      {anterior && <li className="font-bold text-lima">Todo lo de {anterior}, más:</li>}
                      {plan.features.filter((f) => f.included).map((f) => (
                        <li key={f.text} className="flex gap-3">
                          <Check size={20} className="mt-0.5 shrink-0 text-lima" /> {f.text}
                        </li>
                      ))}
                    </ul>
                    {fuera.length > 0 && <p className="mt-5 text-sm leading-relaxed text-niebla">No incluye: {fuera.join(", ")}.</p>}
                    <div className="mt-auto pt-8">
                      <a
                        href={whatsapp(`Hola, quiero cotizar el plan ${corto} de ${categoria.nombre.toLowerCase()} ($${plan.price})`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`boton w-full ${plan.highlight ? "boton-lima" : "boton-marca"}`}
                      >
                        Cotizar {corto}
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
