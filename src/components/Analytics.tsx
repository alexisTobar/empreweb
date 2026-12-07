"use client";
import Link from "next/link";
import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { medir } from "@/lib/medir";

// El ID de medición es público. Queda fijo solo en la web publicada, para no contar las pruebas locales
const GA = process.env.NEXT_PUBLIC_GA_ID || (process.env.NODE_ENV === "production" ? "G-3CJWSWRM19" : undefined);
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const CLAVE = "cookies";

const avisos = new Set<() => void>();
const suscribir = (aviso: () => void) => {
  avisos.add(aviso);
  return () => void avisos.delete(aviso);
};
const leer = () => localStorage.getItem(CLAVE) ?? "";
const decidir = (valor: "si" | "no") => {
  localStorage.setItem(CLAVE, valor);
  avisos.forEach((aviso) => aviso());
};

export default function Analytics() {
  // En el servidor no se sabe la respuesta, así que no se pinta nada
  const respuesta = useSyncExternalStore(suscribir, leer, () => null);

  useEffect(() => {
    const alHacerClic = (e: MouseEvent) => {
      if ((e.target as Element).closest('a[href^="https://wa.me/"]')) medir("whatsapp");
    };
    document.addEventListener("click", alHacerClic);
    return () => document.removeEventListener("click", alHacerClic);
  }, []);

  if (!GA && !PIXEL) return null;

  return (
    <>
      {respuesta === "si" && GA && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} />
          <Script id="ga">{`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${GA}');`}</Script>
        </>
      )}
      {respuesta === "si" && PIXEL && (
        <Script id="pixel">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','PageView');`}</Script>
      )}
      {respuesta === "" && (
        <div role="region" aria-label="Aviso de cookies" className="fixed inset-x-3 bottom-24 z-50 rounded-2xl bg-white p-5 text-noche shadow-2xl sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-sm">
          <p>Usamos cookies de Google y Meta para saber cuántas visitas llegan y desde qué anuncios. <Link href="/privacidad" className="underline underline-offset-4">Más información</Link></p>
          <div className="mt-4 flex gap-2">
            <button type="button" onClick={() => decidir("si")} className="boton boton-marca px-5 py-2.5 text-sm">Aceptar</button>
            <button type="button" onClick={() => decidir("no")} className="boton border border-noche/25 px-5 py-2.5 text-sm">No, gracias</button>
          </div>
        </div>
      )}
    </>
  );
}
