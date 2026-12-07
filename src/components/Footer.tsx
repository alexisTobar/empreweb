import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 pb-28 pt-14 text-niebla">
      <div className="contenedor flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <img src="/logo.svg" alt="EmpreWeb" width={790} height={162} className="h-8 w-auto self-start sm:self-auto" />
        <p>
          Talagante, Chile ·{" "}
          <a href="https://www.instagram.com/empre_web/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">
            Instagram @empre_web
          </a>
        </p>
      </div>
      <p className="contenedor mt-8 text-sm">© {new Date().getFullYear()} EmpreWeb. Todos los derechos reservados.{" "}
        <Link href="/privacidad" className="underline underline-offset-4 hover:text-white">Política de privacidad</Link></p>
    </footer>
  );
}
