export const SITIO = "https://www.empreweb.cl";

// Datos del negocio en el formato que lee Google (schema.org)
export const NEGOCIO = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "EmpreWeb",
  description: "Páginas web, landing pages y tiendas online para pymes y emprendedores.",
  url: SITIO,
  logo: `${SITIO}/favicon.png`,
  image: `${SITIO}/og.png`,
  telephone: "+56977922875",
  priceRange: "$99.990 - $499.990 CLP",
  address: { "@type": "PostalAddress", addressLocality: "Talagante", addressRegion: "Región Metropolitana", addressCountry: "CL" },
  areaServed: ["Talagante", "Chile"],
  sameAs: ["https://www.instagram.com/empre_web/"],
};
