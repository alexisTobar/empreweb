const NUMERO = "56977922875";

export const whatsapp = (mensaje: string) => `https://wa.me/${NUMERO}?text=${encodeURIComponent(mensaje)}`;
