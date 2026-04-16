import React from 'react';
import { Heart } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-b from-pastel-pink to-journal-paper p-4 text-center">
      {/* Background decorations */}
      <div className="absolute top-10 left-10 opacity-30 animate-float pointer-events-none">
        <Heart size={120} className="text-pink-200 fill-pink-200" />
      </div>
      <div className="absolute top-1/4 right-20 opacity-20 animate-float pointer-events-none" style={{ animationDelay: '2s' }}>
        <Heart size={80} className="text-deep-red fill-deep-red" />
      </div>
      <div className="absolute bottom-10 left-1/4 opacity-20 animate-float pointer-events-none" style={{ animationDelay: '1.5s' }}>
        <Heart size={100} className="text-pink-300 fill-pink-300" />
      </div>
      
      {/* Main Content */}
      <div className="z-10 glass p-10 md:p-16 rounded-[40px] premium-shadow transform -rotate-1 max-w-3xl border-2 border-white/50">
        <div className="mb-6 flex justify-center">
           <div className="w-20 h-1 bg-gradient-to-r from-transparent via-gold-accent to-transparent"></div>
        </div>
        
        <h1 className="font-handwriting text-7xl md:text-9xl text-deep-red mb-4 drop-shadow-md">
          Para mi Chiquita
        </h1>
        
        <div className="flex items-center justify-center gap-4 mb-8">
           <div className="h-[1px] w-12 bg-gray-300"></div>
           <h2 className="font-magic text-xl md:text-2xl text-gray-500 tracking-[0.3em] uppercase">
             Love Edition • 2025
           </h2>
           <div className="h-[1px] w-12 bg-gray-300"></div>
        </div>

        <p className="font-journal text-2xl md:text-3xl text-slate-600 leading-relaxed mb-10 max-w-xl mx-auto">
          Bienvenida a tu pequeño <span className="text-deep-red font-bold">rincón mágico</span>. <br/>
          He guardado algunos secretos para ti...
        </p>

        <button 
          onClick={() => document.getElementById('journal-start')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-deep-red text-white font-magic px-8 py-4 rounded-full shadow-lg hover:bg-red-700 transition-all hover:scale-105 active:scale-95"
        >
          Abrir mi Diario
        </button>

        <div className="mt-12 animate-bounce text-gold-accent flex flex-col items-center gap-2">
          <span className="font-journal text-sm">Desliza para descubrir</span>
          <div className="text-2xl">↓</div>
        </div>
      </div>

    </section>
  );
};