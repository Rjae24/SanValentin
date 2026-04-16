import React, { useState } from 'react';
import { Target, Heart } from 'lucide-react';

export const BowlingMoment: React.FC = () => {
  const [hasPlayed, setHasPlayed] = useState(false);
  const [isStriking, setIsStriking] = useState(false);

  const handleStrike = () => {
    if (hasPlayed) return;
    setIsStriking(true);
    
    // Simulate strike
    setTimeout(() => {
        setIsStriking(false);
        setHasPlayed(true);
    }, 1000);
  };

  return (
    <section className="py-20 bg-blue-50 flex flex-col items-center justify-center overflow-hidden relative">
      <div className="max-w-xl text-center px-4">
        <h3 className="font-magic text-3xl text-blue-900 mb-6">Tu Turno en el Bowling</h3>
        <p className="font-journal text-xl text-gray-600 mb-10">
            Haz clic en la bola para ver si puedes ganarme una vez más...
        </p>

        <div className="relative h-64 flex items-center justify-center">
            {/* Pins */}
            <div className="absolute top-0 flex gap-2 justify-center w-full">
                {[...Array(5)].map((_, i) => (
                    <div 
                        key={i} 
                        className={`text-4xl transition-all duration-500 transform ${hasPlayed ? 'translate-y-20 rotate-45 opacity-0' : 'translate-y-0'}`}
                        style={{ transitionDelay: `${i * 100}ms` }}
                    >
                        🎳
                    </div>
                ))}
            </div>

            {/* Ball */}
            <button 
                onClick={handleStrike}
                disabled={hasPlayed}
                className={`text-6xl cursor-pointer transition-all duration-1000 transform hover:scale-110
                    ${isStriking ? '-translate-y-40 scale-50 opacity-0' : ''}
                    ${hasPlayed ? 'translate-y-[-100px] opacity-0' : 'translate-y-20'}
                `}
            >
                🔮
            </button>

            {/* Message after strike */}
            {hasPlayed && (
                <div className="absolute inset-0 flex flex-col items-center justify-center animate-in zoom-in duration-700">
                    <div className="bg-white p-6 rounded-2xl shadow-2xl border-4 border-blue-400 rotate-2">
                        <Heart className="text-red-500 fill-red-500 mx-auto mb-2 animate-wiggle" size={48} />
                        <h4 className="font-magic text-2xl text-blue-900">¡STRIKE DE AMOR!</h4>
                        <p className="font-journal text-lg text-gray-600 mt-2">
                            No importa cuántos pinos caigan, <br/>
                            tú siempre eres mi premio mayor.
                        </p>
                    </div>
                </div>
            )}
        </div>
      </div>
      
      {/* Decorative bowling icons */}
      <div className="absolute top-10 left-10 opacity-10 -rotate-12 transition-transform hover:scale-110">
          <Target size={120} />
      </div>
    </section>
  );
};
