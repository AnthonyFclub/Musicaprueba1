'use client';

import { useState } from 'react';

export default function Home() {
  const [hasEntered, setHasEntered] = useState(false);

  const handleEnter = () => {
    const audio = new Audio('/audio/door-creak.wav');
    audio.play();
    setHasEntered(true);
  };

  return (
    <div className="min-h-screen bg-[#0f0d0a]">
      {/* PANTALLA DE ENTRADA */}
      {!hasEntered && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f0d0a]">
          {/* Fondo borroso */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/hero-background.jpg')",
              filter: 'blur(20px)',
              opacity: 0.3
            }}
          />
          
          {/* Contenido */}
          <div className="relative z-10 text-center px-6">
            <h1 className="text-7xl md:text-9xl font-light text-[#d4c5a9] tracking-widest mb-12 animate-pulse">
            TRASCENDER
            </h1>
            <button
              onClick={handleEnter}
              className="px-20 py-6 border-2 border-[#d4c5a9] text-[#d4c5a9] text-xl tracking-widest font-light hover:bg-[#d4c5a9] hover:text-[#0f0d0a] transition-all duration-500 transform hover:scale-105"
            >
              ENTRAR
            </button>
          </div>
        </div>
      )}

      {/* CONTENIDO PRINCIPAL */}
      <div className={`transition-opacity duration-1000 ${hasEntered ? 'opacity-100' : 'opacity-0'}`}>
        {/* HERO SECTION */}
        <section className="relative h-screen flex flex-col items-center justify-center text-center px-6">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{
              backgroundImage: "url('/images/hero-background.jpg')",
              filter: 'blur(8px)'
            }}
          />
          
          <div className="relative z-10">
            <img 
              src="/images/psicodesia-logo.png" 
              alt="Psicodesia" 
              className="w-[650px] mx-auto mb-12 opacity-90"
            />
            <h1 className="text-5xl md:text-6xl font-light text-[#d4c5a9] tracking-widest mb-4">
              Experiencia Musical 🇲🇽
            </h1>
            <p className="text-2xl md:text-3xl font-light text-[#d4c5a9] tracking-wide">
              Agradecimientos a Dios
            </p>
          </div>
        </section>

        {/* BIOGRAFÍA */}
        <section className="relative py-20 px-6 md:px-20">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-10"
            style={{
              backgroundImage: "url('/images/liminal-space-2.jpg')",
              filter: 'blur(8px)'
            }}
          />
          
          <div className="relative z-10 max-w-4xl mx-auto">
            <h2 className="text-4xl font-light text-[#d4c5a9] mb-8 tracking-wider">BIOGRAFÍA</h2>
            <p className="text-[#8b7355] leading-relaxed text-lg font-light tracking-wide">
              Psicodesia es un proyecto musical experimental que explora los límites entre lo consciente 
              y lo onírico. A través de paisajes sonoros introspectivos y atmósferas envolventes, 
              cada composición invita al oyente a un viaje interior único.
            </p>
          </div>
        </section>

        {/* ÚLTIMOS LANZAMIENTOS */}
        <section className="relative py-20 px-6 md:px-20 bg-[#1a1612]">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-10"
            style={{
              backgroundImage: "url('/images/hero-background.jpg')",
              filter: 'blur(8px)'
            }}
          />
          
          <div className="relative z-10">
            <h2 className="text-4xl font-light text-[#d4c5a9] mb-12 text-center tracking-wider">
              ÚLTIMOS LANZAMIENTOS
            </h2>
            <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
              <div className="group cursor-pointer">
                <div className="overflow-hidden mb-4">
                  <img 
                    src="/images/la-cancion-divina-lanzamiento.jpg"
                    alt="La Canción Divina"
                    className="w-full aspect-square object-cover grayscale opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                    style={{ filter: 'sepia(0.3)' }}
                  />
                </div>
                <h3 className="text-2xl font-light text-[#d4c5a9] tracking-wide">La Canción Divina</h3>
                <p className="text-[#8b7355] tracking-wider">Single • 2024</p>
              </div>

              <div className="group cursor-pointer">
                <div className="overflow-hidden mb-4">
                  <img 
                    src="/images/psicodelia-lanzamiento.jpg"
                    alt="Psicodelia"
                    className="w-full aspect-square object-cover grayscale opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                    style={{ filter: 'sepia(0.3)' }}
                  />
                </div>
                <h3 className="text-2xl font-light text-[#d4c5a9] tracking-wide">Psicodelia</h3>
                <p className="text-[#8b7355] tracking-wider">EP • 2023</p>
              </div>
            </div>
          </div>
        </section>

        {/* GALERÍA */}
        <section className="relative py-20 px-6 md:px-20">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-10"
            style={{
              backgroundImage: "url('/images/liminal-space-2.jpg')",
              filter: 'blur(8px)'
            }}
          />
          
          <div className="relative z-10">
            <h2 className="text-4xl font-light text-[#d4c5a9] mb-12 text-center tracking-wider">
              GALERÍA
            </h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <div className="overflow-hidden aspect-square">
                <img 
                  src="/images/galeria-1.png"
                  alt="Galería 1"
                  className="w-full h-full object-cover grayscale opacity-70 hover:opacity-90 hover:scale-110 transition-all duration-500"
                  style={{ filter: 'sepia(0.3)' }}
                />
              </div>
              <div className="overflow-hidden aspect-square">
                <img 
                  src="/images/galeria-2.png"
                  alt="Galería 2"
                  className="w-full h-full object-cover grayscale opacity-70 hover:opacity-90 hover:scale-110 transition-all duration-500"
                  style={{ filter: 'sepia(0.3)' }}
                />
              </div>
              <div className="overflow-hidden aspect-square">
                <img 
                  src="/images/galeria-3.png"
                  alt="Galería 3"
                  className="w-full h-full object-cover grayscale opacity-70 hover:opacity-90 hover:scale-110 transition-all duration-500"
                  style={{ filter: 'sepia(0.3)' }}
                />
              </div>
              <div className="overflow-hidden aspect-square">
                <img 
                  src="/images/galeria-4.png"
                  alt="Galería 4"
                  className="w-full h-full object-cover grayscale opacity-70 hover:opacity-90 hover:scale-110 transition-all duration-500"
                  style={{ filter: 'sepia(0.3)' }}
                />
              </div>
              <div className="overflow-hidden aspect-square">
                <img 
                  src="/images/galeria-5.png"
                  alt="Galería 5"
                  className="w-full h-full object-cover grayscale opacity-70 hover:opacity-90 hover:scale-110 transition-all duration-500"
                  style={{ filter: 'sepia(0.3)' }}
                />
              </div>
              <div className="overflow-hidden aspect-square">
                <img 
                  src="/images/galeria-6.png"
                  alt="Galería 6"
                  className="w-full h-full object-cover grayscale opacity-70 hover:opacity-90 hover:scale-110 transition-all duration-500"
                  style={{ filter: 'sepia(0.3)' }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section className="relative py-20 px-6 md:px-20 bg-[#1a1612]">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-10"
            style={{
              backgroundImage: "url('/images/hero-background.jpg')",
              filter: 'blur(8px)'
            }}
          />
          
          <div className="relative z-10 max-w-4xl mx-auto">
            <img 
              src="/images/familia-logo.png" 
              alt="Familia" 
              className="w-56 mx-auto mb-16 opacity-90"
            />
            
            <div className="text-center mb-16">
              <h2 className="text-5xl font-light text-[#d4c5a9] mb-6 tracking-wider">
                ÚNETE A LA FAMILIA
              </h2>
              <p className="text-xl text-[#8b7355] leading-relaxed max-w-2xl mx-auto mb-8 tracking-wide">
                Sé parte de una experiencia musical única. Recibe contenido exclusivo, 
                acceso anticipado a nuevos lanzamientos y actualizaciones directas del proyecto.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="text-center p-6 border border-[#8b7355]/30 hover:border-[#d4c5a9]/50 transition-all duration-300">
                <div className="text-4xl mb-4">🎵</div>
                <h3 className="text-xl text-[#d4c5a9] mb-3 tracking-wide">Música Exclusiva</h3>
                <p className="text-[#8b7355] text-sm tracking-wide">
                  Acceso temprano a nuevos tracks y versiones inéditas
                </p>
              </div>
              
              <div className="text-center p-6 border border-[#8b7355]/30 hover:border-[#d4c5a9]/50 transition-all duration-300">
                <div className="text-4xl mb-4">📸</div>
                <h3 className="text-xl text-[#d4c5a9] mb-3 tracking-wide">Behind The Scenes</h3>
                <p className="text-[#8b7355] text-sm tracking-wide">
                  Contenido del proceso creativo y sesiones de estudio
                </p>
              </div>
              
              <div className="text-center p-6 border border-[#8b7355]/30 hover:border-[#d4c5a9]/50 transition-all duration-300">
                <div className="text-4xl mb-4">🎪</div>
                <h3 className="text-xl text-[#d4c5a9] mb-3 tracking-wide">Eventos Privados</h3>
                <p className="text-[#8b7355] text-sm tracking-wide">
                  Invitaciones a shows íntimos y experiencias especiales
                </p>
              </div>
            </div>

            <div className="max-w-2xl mx-auto mb-12">
              <h3 className="text-2xl font-light text-[#d4c5a9] mb-6 text-center tracking-wider">
                MANTENTE CONECTADO
              </h3>
              <form className="space-y-6">
                <input 
                  type="email"
                  placeholder="Tu email"
                  className="w-full px-6 py-4 bg-[#0f0d0a] border border-[#8b7355] text-[#d4c5a9] placeholder-[#8b7355] focus:outline-none focus:border-[#d4c5a9] transition-colors"
                />
                <textarea 
                  placeholder="Tu mensaje (opcional)"
                  rows={5}
                  className="w-full px-6 py-4 bg-[#0f0d0a] border border-[#8b7355] text-[#d4c5a9] placeholder-[#8b7355] focus:outline-none focus:border-[#d4c5a9] transition-colors resize-none"
                />
                <div className="text-center">
                  <button 
                    type="submit"
                    className="px-16 py-5 border-2 border-[#d4c5a9] text-[#d4c5a9] hover:bg-[#d4c5a9] hover:text-[#0f0d0a] transition-all duration-300 tracking-widest font-light text-lg"
                  >
                    ENVIAR
                  </button>
                </div>
              </form>
            </div>

            <div className="text-center">
              <h3 className="text-xl text-[#8b7355] mb-6 tracking-wider">SÍGUENOS</h3>
              <div className="flex justify-center gap-8">
                <a 
                  href="https://instagram.com/psicodesia" 
                  target="_blank" 
                  className="group"
                >
                  <img 
                    src="/images/redes-logo.png" 
                    alt="Instagram" 
                    className="w-16 opacity-70 group-hover:opacity-100 transition-opacity transform group-hover:scale-110 duration-300" 
                  />
                </a>
              </div>
              <p className="text-[#8b7355] mt-6 tracking-wider">
                @psicodesia
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="relative py-8 text-center text-[#8b7355] border-t border-[#8b7355]/30">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-5"
            style={{
              backgroundImage: "url('/images/liminal-space-2.jpg')",
              filter: 'blur(8px)'
            }}
          />
          
          <p className="relative z-10 tracking-wider font-light">© 2024 Psicodesia. Todos los derechos reservados.</p>
        </footer>
      </div>
    </div>
  );
}