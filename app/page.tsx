import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      
      {/* NAVEGACIÓN */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-sm z-50 border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">🎧 Mi Música</h1>
          <div className="flex gap-6 text-sm">
            <a href="#sobre-mi" className="hover:text-pink-500 transition">Sobre mí</a>
            <a href="#escuchar" className="hover:text-pink-500 transition">Escuchar</a>
            <a href="#galeria" className="hover:text-pink-500 transition">Galería</a>
            <a href="#contacto" className="hover:text-pink-500 transition">Contacto</a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-4xl text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            Un sabio no enseña con palabras,<br />
            enseña con <span className="text-pink-600">Cumbias</span> 🎵
          </h2>
          <p className="text-xl text-zinc-400 mb-8 max-w-2xl mx-auto">
            Bienvenido a mi espacio musical. Aquí puedes explorar mis últimas creaciones, 
            descubrir mi estilo y escuchar mis canciones desde cualquier dispositivo.
          </p>
          <div className="flex gap-4 justify-center">
            <a 
              href="#escuchar" 
              className="bg-pink-600 hover:bg-pink-700 px-8 py-4 rounded-full font-semibold transition"
            >
              🎶 Escuchar Ahora
            </a>
            <a 
              href="#sobre-mi" 
              className="border border-zinc-700 hover:bg-zinc-900 px-8 py-4 rounded-full font-semibold transition"
            >
              Saber más
            </a>
          </div>
        </div>
      </section>

      {/* BIOGRAFÍA */}
      <section id="sobre-mi" className="py-20 px-6 bg-zinc-900">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-4xl font-bold mb-8 text-center">Sobre mí</h3>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-full h-96 bg-zinc-800 rounded-2xl flex items-center justify-center">
                <span className="text-6xl">🎤</span>
              </div>
            </div>
            <div>
              <p className="text-lg text-zinc-300 mb-4">
                Soy un artista apasionado por la música que fusiona ritmos tradicionales 
                con sonidos modernos. Mi objetivo es llevar la cumbia a nuevos horizontes 
                y conectar con personas de todo el mundo.
              </p>
              <p className="text-lg text-zinc-300 mb-6">
                Con más de 5 años de experiencia en la industria musical, he tenido la 
                oportunidad de colaborar con grandes artistas y presentarme en escenarios 
                importantes de Latinoamérica.
              </p>
              <div className="flex gap-4">
                <a href="https://instagram.com" target="_blank" className="bg-pink-600 hover:bg-pink-700 p-3 rounded-full transition">
                  📷 Instagram
                </a>
                <a href="https://spotify.com" target="_blank" className="bg-green-600 hover:bg-green-700 p-3 rounded-full transition">
                  🎵 Spotify
                </a>
                <a href="https://youtube.com" target="_blank" className="bg-red-600 hover:bg-red-700 p-3 rounded-full transition">
                  ▶️ YouTube
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ÚLTIMOS LANZAMIENTOS */}
      <section id="escuchar" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-center">Últimos Lanzamientos</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Canción 1 */}
            <div className="bg-zinc-900 rounded-2xl overflow-hidden hover:scale-105 transition">
              <div className="h-64 bg-zinc-800 flex items-center justify-center">
                <span className="text-6xl">🎵</span>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2">Mi Cumbia Favorita</h4>
                <p className="text-zinc-400 mb-4">2024</p>
                <audio controls className="w-full">
                  <source src="/mi-cumbia.mp3" type="audio/mpeg" />
                  Tu navegador no soporta el reproductor de audio.
                </audio>
              </div>
            </div>

            {/* Canción 2 */}
            <div className="bg-zinc-900 rounded-2xl overflow-hidden hover:scale-105 transition">
              <div className="h-64 bg-zinc-800 flex items-center justify-center">
                <span className="text-6xl">🎶</span>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2">Ritmo Latino</h4>
                <p className="text-zinc-400 mb-4">2024</p>
                <audio controls className="w-full">
                  <source src="/ritmo-latino.mp3" type="audio/mpeg" />
                  Tu navegador no soporta el reproductor de audio.
                </audio>
              </div>
            </div>

            {/* Canción 3 */}
            <div className="bg-zinc-900 rounded-2xl overflow-hidden hover:scale-105 transition">
              <div className="h-64 bg-zinc-800 flex items-center justify-center">
                <span className="text-6xl">🎼</span>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2">Noche de Fiesta</h4>
                <p className="text-zinc-400 mb-4">2023</p>
                <audio controls className="w-full">
                  <source src="/noche-fiesta.mp3" type="audio/mpeg" />
                  Tu navegador no soporta el reproductor de audio.
                </audio>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALERÍA DE FOTOS Y VIDEOS */}
      <section id="galeria" className="py-20 px-6 bg-zinc-900">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-center">Galería</h3>
          
          {/* Videos */}
          <div className="mb-16">
            <h4 className="text-2xl font-semibold mb-6">Videos</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="aspect-video bg-zinc-800 rounded-xl flex items-center justify-center">
                <span className="text-4xl">▶️ Video 1</span>
              </div>
              <div className="aspect-video bg-zinc-800 rounded-xl flex items-center justify-center">
                <span className="text-4xl">▶️ Video 2</span>
              </div>
            </div>
          </div>

          {/* Fotos */}
          <div>
            <h4 className="text-2xl font-semibold mb-6">Fotos</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <div key={num} className="aspect-square bg-zinc-800 rounded-xl flex items-center justify-center hover:scale-105 transition">
                  <span className="text-3xl">📸</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FORMULARIO DE CONTACTO */}
      <section id="contacto" className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-4xl font-bold mb-8 text-center">Contáctame</h3>
          <p className="text-center text-zinc-400 mb-12">
            ¿Tienes alguna pregunta o quieres colaborar? Escríbeme
          </p>
          <form className="space-y-6">
            <div>
              <label className="block mb-2 font-semibold">Nombre</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg focus:border-pink-600 focus:outline-none"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label className="block mb-2 font-semibold">Email</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg focus:border-pink-600 focus:outline-none"
                placeholder="tu@email.com"
              />
            </div>
            <div>
              <label className="block mb-2 font-semibold">Mensaje</label>
              <textarea 
                rows={5}
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg focus:border-pink-600 focus:outline-none"
                placeholder="Escribe tu mensaje aquí..."
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-pink-600 hover:bg-pink-700 py-4 rounded-lg font-bold transition"
            >
              Enviar Mensaje
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6 border-t border-zinc-800 text-center text-zinc-400">
        <p>© {new Date().getFullYear()} Mi Música - Todos los derechos reservados</p>
        <div className="flex gap-6 justify-center mt-4">
          <a href="https://instagram.com" target="_blank" className="hover:text-pink-500">Instagram</a>
          <a href="https://spotify.com" target="_blank" className="hover:text-pink-500">Spotify</a>
          <a href="https://youtube.com" target="_blank" className="hover:text-pink-500">YouTube</a>
        </div>
      </footer>

    </div>
  );
}