---
name: diseno-humano
description: Reglas para diseñar o rediseñar páginas de EmpreWeb sin que parezcan generadas por IA. Úsala siempre que se cree, maquete, rediseñe o revise cualquier sección, landing o web de este proyecto (en Figma o en código), aunque no se pida "que no parezca IA".
---

# Diseño humano para EmpreWeb

EmpreWeb vende páginas web a pymes chilenas. Su propia web es la muestra del trabajo:
si parece plantilla, el cliente asume que recibirá una plantilla.

La web tiene que verse actual y lucirse: animada, con color y con producto a la vista.
"Que no parezca hecha con IA" no significa minimalista (el dueño rechazó una versión plana
y sin movimiento). Significa que cada efecto y cada texto sean propios de este negocio.

## Qué hacer

- Mostrar el producto: maquetas de webs por rubro que se mueven, no iconos en cuadritos.
- Animar con Framer Motion: portada que cambia sola, entradas al hacer scroll, hover con
  respuesta. Respetar "reducir movimiento".
- Fondo oscuro `#060a17`, azul de marca `#0a6cff`, lima `#c6f432` para destacar.
- Títulos en Bricolage Grotesque, texto en Schibsted Grotesk.
- Variar la composición entre secciones.

## Evitar

- Fotos de stock presentadas como proyectos. Las maquetas se rotulan como ejemplos.
- Precios tachados, cifras o testimonios inventados.
- Palabras vacías: "elite", "de alto impacto", "soluciones que escalan".

## Texto

Español de Chile, tuteo, frases cortas. Escribe como hablaría el dueño con un cliente
por WhatsApp. Cada cifra debe salir de los datos del sitio (planes, preguntas frecuentes).
Si falta un dato, pregunta al dueño en vez de rellenar.

## Flujo

1. Boceto en Figma (escritorio 1440 y móvil 390) si se pide.
2. Maquetar con Tailwind y Framer Motion.
3. Revisar con Playwright en 390, 768 y 1440 px: capturas completas, sin scroll
   horizontal, sin errores en consola, pestañas y preguntas frecuentes funcionando.
4. Mirar las capturas y corregir antes de entregar. Pregunta final: ¿podría esta página
   ser de otra empresa cambiando solo el logo? Si la respuesta es sí, falta trabajo.
