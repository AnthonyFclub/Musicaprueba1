import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-zinc-100 via-zinc-50 to-white font-sans dark:from-black dark:via-zinc-950 dark:to-black">
      <main className="flex min-h-screen w-full max-w-4xl flex-col items-center justify-between py-20 px-6 sm:px-16 text-center sm:text-left">
        
        {/* HEADER */}
        <header className="flex w-full items-center justify-between mb-12">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
            🎧 Mi Música
          </h1>
          <nav className="flex gap-6 text-sm text-zinc-600 dark:text-zinc-400">
            <a href="#about" className="hover:text-zinc-900 dark:hover:text-zinc-200">Sobre mí</a>
            <a href="#music" className="hover:text-zinc-900 dark:hover:text-zinc-200">Escuchar</a>
            <a href="#contact" className="hover:text-zinc-900 dark:hover:text-zinc-200">Contacto</a>
          </nav>
        </header>

        {/* HERO */}
        <section className="flex flex-col items-center sm:items-start gap-6">
          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight text-zinc-900 dark:text-zinc-50">
            Un sabio no enseña con palabras, <br />
            enseña con <span className="text-pink-600">Cumbias</span> 🎵
          </h2>
          <p className="max-w-lg text-lg text-zinc-600 dark:text-zinc-400">
            Bienvenido a mi espacio musical. Aquí puedes explorar mis últimas creaciones, 
            descubrir mi estilo y escuchar mis canciones fácilmente desde cualquier dispositivo.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <a
              href="#music"
              className="rounded-full bg-pink-600 px-6 py-3 text-white font-medium hover:bg-pink-700 transition-colors"
            >
              🎶 Escuchar Ahora
            </a>
            <a
              href="#about"
              className="rounded-full border border-zinc-300 px-6 py-3 text-zinc-800 dark:text-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
            >
              Saber más
            </a>
          </div>
        </section>

        {/* MUSIC SECTION */}
        <section id="music" className="w-full mt-24 flex flex-col items-center sm:items-start">
          <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-6">
            Últimos Lanzamientos
          </h3>
          <div className="flex flex-col sm:flex-row gap-8 w-full justify-center">
            {/* Tarjeta de canción */}
            <div className="flex flex-col items-center sm:items-start gap-3 bg-zinc-100 dark:bg-zinc-900 p-6 rounded-xl w-full sm:w-1/2">
              <Image
                src="/album-cover.jpg" // reemplaza con tu imagen
                alt="Portada del álbum"
                width={400}
                height={400}
                className="rounded-lg object-cover"
              />
              <h4 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Mi Primera Cumbia</h4>
              <audio controls className="w-full mt-2">
                <source src="/mi-cumbia.mp3" type="audio/mpeg" />
                Tu navegador no soporta el reproductor de audio.
              </audio>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <footer id="contact" className="mt-24 text-center sm:text-left w-full border-t border-zinc-200 dark:border-zinc-800 pt-8">
          <p className="text-zinc-600 dark:text-zinc-400">
            © {new Date().getFullYear()} Tu Nombre — Sígueme en{" "}
            <a href="https://instagram.com" target="_blank" className="text-pink-600 hover:underline">Instagram</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
