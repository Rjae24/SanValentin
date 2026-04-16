import React, { useEffect, useRef, useState } from 'react';

const JournalSticker: React.FC<{ icon: string; label: string; x: string; y: string; rotation: string; delay: string }> = ({ 
  icon, label, x, y, rotation, delay 
}) => (
  <div 
    className={`absolute flex flex-col items-center transform transition-all duration-1000 ease-out hover:scale-110 cursor-pointer group ${delay}`}
    style={{ left: x, top: y, rotate: rotation }}
  >
    <div className="text-6xl drop-shadow-md bg-white p-2 rounded-full border border-gray-200 shadow-lg transform group-hover:rotate-12 transition-transform">
      {icon}
    </div>
    <span className="font-journal text-lg mt-2 bg-yellow-100 px-2 py-1 transform -rotate-2 shadow-sm">
      {label}
    </span>
  </div>
);

export const JournalSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="journal-start" ref={sectionRef} className="min-h-screen py-32 px-4 relative bg-journal-paper overflow-hidden">

      {/* Notebook Lines Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px)', backgroundSize: '100% 2rem' }}>
      </div>
      <div className="absolute left-8 md:left-20 top-0 bottom-0 w-1 bg-red-200 opacity-50"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="font-handwriting text-5xl text-center text-gray-800 mb-16 underline decoration-pink-300 decoration-wavy">
          Nuestro Journal de Amor
        </h2>

        <div className={`transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="bg-white shadow-2xl rounded-sm p-8 md:p-12 min-h-[600px] relative transform rotate-1 border-l-8 border-l-gray-300">
            <p className={`font-journal text-2xl md:text-4xl leading-[3rem] text-slate-700 ${isVisible ? 'in-view' : ''}`}>
              <span className="highlight">Querida Posaposa,</span>
              <br/><br/>
              Han pasado <span className="text-deep-red font-magic font-bold text-5xl">4</span> años y cada día sigues siendo mi escena favorita de Grey's Anatomy (la feliz, no la triste). 
              Eres más <span className="text-gold-accent font-magic underline decoration-wavy">mágica</span> que el mundo de Harry Potter y tienes más estilo que cualquier vampiro de Mystic Falls.
              <br/><br/>
              Me encanta verte hacer journal, pegar tus stickers, organizar tus pensamientos y ser tú. 
              Por eso, quise hacerte este pequeño journal digital.
              <br/><br/>
              <span className="text-pink-500 font-bold italic">¡Mira los stickers que pegué para ti!</span>
            </p>


            {/* Stickers Area */}
            <div className="absolute inset-0 pointer-events-none md:pointer-events-auto">
               <JournalSticker 
                  icon="🫓" 
                  label="Arepita Love" 
                  x="80%" 
                  y="10%" 
                  rotation="15deg" 
                  delay="delay-100"
               />
               <JournalSticker 
                  icon="🪄" 
                  label="Accio Amor" 
                  x="5%" 
                  y="40%" 
                  rotation="-10deg" 
                  delay="delay-300"
               />
               <JournalSticker 
                  icon="🩺" 
                  label="Mi Persona" 
                  x="75%" 
                  y="70%" 
                  rotation="5deg" 
                  delay="delay-500"
               />
               <JournalSticker 
                  icon="🐈‍⬛" 
                  label="Michi" 
                  x="10%" 
                  y="85%" 
                  rotation="-5deg" 
                  delay="delay-700"
               />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};