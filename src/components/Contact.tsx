"use client";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Reveal from "./Reveal";
import { medir } from "@/lib/medir";
import { whatsapp } from "@/lib/contacto";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    emailjs.sendForm(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!, 
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!, 
      form.current!, 
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
    )
    .then(() => {
      setStatus("success");
      medir("formulario");
      form.current?.reset();
    })
    .catch(() => {
      setStatus("error");
    });
  };

  return (
    <section id="contacto" className="py-20 md:py-28">
      <Reveal className="contenedor">
      <div className="grid gap-10 rounded-[2rem] bg-linear-to-br from-marca to-[#06307a] p-7 md:grid-cols-2 md:gap-16 md:p-14">
        <div>
          <h2 className="titulo">Cuéntanos qué vende tu negocio</h2>
          <p className="mt-5 text-lg text-white/80">Con eso te decimos qué plan te sirve. Respondemos en menos de 24 horas.</p>
          <a href={whatsapp("Hola, vi su web y quiero cotizar")} target="_blank" rel="noopener noreferrer" className="boton boton-lima mt-8">
            WhatsApp +56 9 7792 2875
          </a>
        </div>

        <form ref={form} onSubmit={sendEmail} className="space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">Nombre</span>
            <input name="user_name" type="text" autoComplete="name" required disabled={status === "sending"} className="campo" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">Email</span>
            <input name="user_email" type="email" autoComplete="email" required disabled={status === "sending"} className="campo" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">¿Qué necesitas?</span>
            <textarea name="message" rows={4} required disabled={status === "sending"} className="campo resize-y" />
          </label>
          <button type="submit" disabled={status === "sending"} className="boton boton-lima w-full disabled:opacity-60">
            {status === "sending" ? "Enviando…" : "Enviar mensaje"}
          </button>
          <p role="status" className="font-medium">
            {status === "success" && "Recibido. Te contactaremos pronto."}
            {status === "error" && (
              <>
                No se pudo enviar.{" "}
                <a href={whatsapp("Hola, intenté enviar el formulario de su web y no funcionó")} target="_blank" rel="noopener noreferrer" className="text-lima underline underline-offset-4">
                  Escríbenos por WhatsApp
                </a>
              </>
            )}
          </p>
        </form>
      </div>
      </Reveal>
    </section>
  );
}
