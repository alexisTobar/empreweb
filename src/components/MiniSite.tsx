import { ShoppingBag, Star, Clock, MapPin } from "lucide-react";

export type Plantilla = {
  id: string;
  rubro: string;
  marca: string;
  titulo: string;
  boton: string;
  items: [string, string][];
  fondo: string;
  tinta: string;
  acento: string;
  foto: string;
  diseno: "lado" | "centro" | "tienda";
};

export const plantillas: Plantilla[] = [
  { id: "restaurante", rubro: "restaurante", marca: "Brasa Sur", titulo: "Comida al fuego, directo a tu mesa", boton: "Reservar mesa",
    items: [["Costillar", "$12.900"], ["Empanadas", "$2.500"], ["Pastel de choclo", "$8.900"]],
    fondo: "#1b0f0a", tinta: "#fff4e6", acento: "#ff7a1a", foto: "radial-gradient(circle at 35% 35%,#ffd08a,#ff7a1a 45%,#7a1f06)", diseno: "lado" },
  { id: "tienda", rubro: "tienda", marca: "Lana Viva", titulo: "Tejidos hechos a mano", boton: "Comprar",
    items: [["Chaleco", "$34.990"], ["Gorro", "$9.990"], ["Bufanda", "$14.990"]],
    fondo: "#f4efe6", tinta: "#2b2118", acento: "#b4532a", foto: "linear-gradient(135deg,#e9c6a0,#b4532a)", diseno: "tienda" },
  { id: "clinica", rubro: "consulta", marca: "Clínica Sonríe", titulo: "Agenda tu hora sin llamar", boton: "Pedir hora",
    items: [["Limpieza", "30 min"], ["Ortodoncia", "Evaluación"], ["Urgencias", "Hoy"]],
    fondo: "#eefaf8", tinta: "#0b3b38", acento: "#0fa893", foto: "linear-gradient(160deg,#b8f0e6,#0fa893)", diseno: "lado" },
  { id: "barberia", rubro: "barbería", marca: "Navaja 21", titulo: "Corte, barba y buena conversa", boton: "Reservar",
    items: [["Corte", "$10.000"], ["Barba", "$7.000"], ["Combo", "$15.000"]],
    fondo: "#101010", tinta: "#f5f0e1", acento: "#d9b45a", foto: "repeating-linear-gradient(45deg,#d9b45a 0 14px,#1f1a10 14px 28px)", diseno: "centro" },
  { id: "gimnasio", rubro: "gimnasio", marca: "Pulso Fit", titulo: "Tu primera clase es hoy", boton: "Inscribirme",
    items: [["Funcional", "Lun a vie"], ["Spinning", "19:00"], ["Boxeo", "Sábado"]],
    fondo: "#0c0c14", tinta: "#ffffff", acento: "#c6f432", foto: "linear-gradient(135deg,#c6f432,#12b886 60%,#0c0c14)", diseno: "centro" },
  { id: "constructora", rubro: "constructora", marca: "Obra Firme", titulo: "Ampliaciones con plazo claro", boton: "Pedir presupuesto",
    items: [["Quinchos", "A medida"], ["Segundo piso", "Planos"], ["Remodelación", "Visita"]],
    fondo: "#f3f5f7", tinta: "#14202e", acento: "#f2b705", foto: "conic-gradient(from 200deg at 60% 40%,#14202e,#4a6076,#f2b705,#14202e)", diseno: "lado" },
];

// Todo se mide en cqw para que la maqueta se escale igual en cualquier tamaño
export default function MiniSite({ p }: { p: Plantilla }) {
  const Icono = p.diseno === "tienda" ? ShoppingBag : p.diseno === "centro" ? Star : p.id === "clinica" ? Clock : MapPin;
  const boton = (
    <span className="inline-block rounded-full px-[3.5cqw] py-[1.6cqw] text-[2.6cqw] font-bold" style={{ background: p.acento, color: p.fondo }}>
      {p.boton}
    </span>
  );

  return (
    <div aria-hidden className="@container w-full select-none text-left" style={{ background: p.fondo, color: p.tinta }}>
      <div className="flex items-center justify-between px-[5cqw] py-[3cqw]">
        <span className="font-titulo text-[3.4cqw] font-extrabold">{p.marca}</span>
        <span className="flex items-center gap-[3cqw] text-[2.3cqw] opacity-70">
          <span>Inicio</span><span>Servicios</span><span>Contacto</span>
          <Icono className="h-[3.4cqw] w-[3.4cqw]" />
        </span>
      </div>

      {p.diseno === "centro" ? (
        <div className="relative flex h-[40cqw] flex-col items-center justify-center overflow-hidden px-[8cqw] text-center">
          <div className="absolute inset-0 opacity-30" style={{ background: p.foto }} />
          <p className="font-titulo relative text-[7cqw] font-extrabold leading-[1]">{p.titulo}</p>
          <div className="relative mt-[3cqw]">{boton}</div>
        </div>
      ) : (
        <div className={`flex h-[40cqw] items-center gap-[4cqw] px-[5cqw] ${p.diseno === "tienda" ? "flex-row-reverse" : ""}`}>
          <div className="w-1/2">
            <p className="font-titulo text-[6cqw] font-extrabold leading-[1.02]">{p.titulo}</p>
            <div className="mt-[3.5cqw]">{boton}</div>
          </div>
          <div className={`h-[34cqw] w-1/2 ${p.diseno === "tienda" ? "rounded-full" : "rounded-[3cqw]"}`} style={{ background: p.foto }} />
        </div>
      )}

      <div className="grid grid-cols-3 gap-[2.5cqw] px-[5cqw] pb-[5cqw] pt-[3cqw]">
        {p.items.map(([nombre, dato], i) => (
          <div key={nombre} className="rounded-[2cqw] p-[2.2cqw]" style={{ background: `${p.tinta}12` }}>
            <div className="h-[11cqw] rounded-[1.4cqw]" style={{ background: p.foto, filter: `hue-rotate(${i * 14}deg)` }} />
            <p className="mt-[1.6cqw] text-[2.5cqw] font-bold">{nombre}</p>
            <p className="text-[2.2cqw] opacity-70">{dato}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
