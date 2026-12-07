"use client";

export default function CambiarCookies() {
  const reiniciar = () => {
    localStorage.removeItem("cookies");
    // Al recargar se apaga la medición y vuelve a aparecer el aviso
    location.reload();
  };

  return (
    <button type="button" onClick={reiniciar} className="boton boton-linea mt-4 px-5 py-2.5 text-sm">
      Cambiar mi elección de cookies
    </button>
  );
}
