import React, { useState, useEffect } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export const Finale: React.FC<{ isOpen: boolean }> = ({ isOpen }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md transition-opacity duration-1000 animate-in fade-in">
      <div className="bg-white p-8 md:p-12 rounded-3xl max-w-2xl w-[90%] text-center border-4 border-gold-accent shadow-[0_0_50px_rgba(255,100,100,0.5)] relative overflow-hidden">
        
        {/* Confetti / Sparkles */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
           {[...Array(20)].map((_, i) => (
             <div key={i} className="absolute animate-float text-gold-accent" style={{
               left: `${Math.random() * 100}%`,
               top: `${Math.random() * 100}%`,
               animationDelay: `${Math.random() * 2}s`,
               fontSize: `${Math.random() * 20 + 10}px`
             }}>✨</div>
           ))}
        </div>

        <div className="relative z-10">
          <div className="flex justify-center mb-6">
            <Heart className="text-red-500 fill-red-500 animate-pulse" size={64} />
          </div>
          
          <h1 className="font-magic text-3xl md:text-5xl text-deep-red mb-6">
            ¡Felices 4 Años!
          </h1>
          
          <p className="font-handwriting text-2xl md:text-4xl text-gray-800 mb-8 leading-relaxed">
            4 años siendo mi persona favorita, <span className="text-pink-600 font-bold">Posaposa</span>. 
            <br/>
            Eres mi magia.
          </p>

          <div className="flex flex-col gap-4 items-center">
             <div className="p-4 bg-pink-50 rounded-lg border border-pink-100 w-full">
                <p className="font-journal text-lg text-gray-600 italic">
                   "You are my person. You will always be my person."
                </p>
             </div>
             
             <button 
                onClick={() => window.location.reload()}
                className="mt-4 px-8 py-3 bg-deep-red text-white font-magic rounded-full hover:bg-red-700 transition-colors shadow-lg flex items-center gap-2"
             >
                <Sparkles size={20}/>
                Volver a vivirlo
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};