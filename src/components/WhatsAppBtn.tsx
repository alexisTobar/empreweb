import { MessageCircle } from "lucide-react";
import { whatsapp } from "@/lib/contacto";

export default function WhatsAppBtn() {
  return (
    <a
      href={whatsapp("Hola, vi su web y quiero cotizar")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-5 right-5 z-40 rounded-full bg-[#1fb855] p-4 text-white shadow-lg"
    >
      <MessageCircle size={28} />
    </a>
  );
}
