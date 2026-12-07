import type { Metadata } from "next";
import Link from "next/link";
import CambiarCookies from "@/components/CambiarCookies";
import Footer from "@/components/Footer";
import { whatsapp } from "@/lib/contacto";

export const metadata: Metadata = {
  title: "Política de privacidad | EmpreWeb",
  description: "Qué datos recibe EmpreWeb, para qué los usa y cómo pedir que se borren.",
  alternates: { canonical: "/privacidad" },
};

const titulo = "font-titulo mt-10 text-2xl font-extrabold text-white";

export default function Privacidad() {
  return (
    <>
      <header className="mx-auto w-full max-w-3xl px-5 pt-8">
        <Link href="/"><img src="/logo.svg" alt="EmpreWeb, volver al inicio" width={790} height={162} className="h-8 w-auto" /></Link>
      </header>

      <main className="mx-auto w-full max-w-3xl px-5 py-14 text-lg leading-relaxed text-niebla">
        <h1 className="titulo text-white">Política de privacidad</h1>
        <p className="mt-4">Última actualización: diciembre de 2026.</p>
        <p className="mt-4">EmpreWeb, con base en Talagante, Chile, es responsable de los datos que nos dejas en este sitio.</p>

        <h2 className={titulo}>Qué datos recibimos</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Si usas el formulario: tu nombre, tu correo y el mensaje que escribas. El envío se hace con el servicio EmailJS.</li>
          <li>Si nos escribes por WhatsApp: tu número y lo que nos cuentes. WhatsApp aplica además su propia política.</li>
          <li>Si aceptas las cookies: datos de tu visita, como páginas vistas, tipo de dispositivo, ubicación aproximada y los botones de contacto que uses. Los procesan Google Analytics y, cuando hacemos anuncios, Meta.</li>
          <li>El sitio está alojado en Vercel, que registra datos técnicos como la dirección IP para entregar las páginas.</li>
        </ul>

        <h2 className={titulo}>Para qué los usamos</h2>
        <p className="mt-3">Para responderte, cotizar y entregar el servicio que pidas, y para saber cuántas visitas llegan y desde dónde. No vendemos tus datos.</p>

        <h2 className={titulo}>Cookies</h2>
        <p className="mt-3">Las cookies de medición solo se activan si las aceptas. Si las rechazas, el sitio funciona igual.</p>
        <CambiarCookies />

        <h2 className={titulo}>Tus derechos</h2>
        <p className="mt-3">
          Puedes pedirnos ver, corregir o borrar tus datos, oponerte a que los usemos o pedir una copia, según la ley chilena de protección de datos personales. Escríbenos por{" "}
          <a href={whatsapp("Hola, quiero hacer una consulta sobre mis datos personales")} target="_blank" rel="noopener noreferrer" className="text-lima underline underline-offset-4">
            WhatsApp al +56 9 7792 2875
          </a>.
        </p>
      </main>

      <Footer />
    </>
  );
}
