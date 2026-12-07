declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

// Si la persona no aceptó las cookies, gtag y fbq no existen y no se envía nada
export function medir(contacto: "whatsapp" | "formulario") {
  window.gtag?.("event", "generate_lead", { method: contacto });
  window.fbq?.("track", contacto === "whatsapp" ? "Contact" : "Lead");
}
