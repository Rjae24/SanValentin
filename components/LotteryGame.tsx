import React, { useState, useEffect } from 'react';
import { LOTTERY_CARDS } from '../constants';
import { LotteryCard } from '../types';

interface LotteryGameProps {
  onComplete: () => void;
}

export const LotteryGame: React.FC<LotteryGameProps> = ({ onComplete }) => {
  const [flippedIds, setFlippedIds] = useState<number[]>([]);

  const handleCardClick = (id: number) => {
    if (flippedIds.includes(id)) return;
    const newFlipped = [...flippedIds, id];
    setFlippedIds(newFlipped);
  };

  useEffect(() => {
    if (flippedIds.length === LOTTERY_CARDS.length) {
      setTimeout(() => {
        onComplete();
      }, 1000);
    }
  }, [flippedIds, onComplete]);

  return (
    <section className="min-h-screen py-20 px-4 bg-pastel-pink flex flex-col items-center justify-center">
      <h2 className="font-magic text-4xl md:text-5xl text-deep-red mb-4 text-center">
        La Lotería del Amor
      </h2>
      <p className="font-journal text-xl text-gray-700 mb-8 text-center max-w-lg">
        Haz clic en cada carta para descubrir un recuerdo de nuestros 4 años juntos.
      </p>

      <div className="grid grid-cols-3 gap-2 md:gap-6 max-w-2xl w-full aspect-square md:aspect-auto">
        {LOTTERY_CARDS.map((card) => (
          <Card 
            key={card.id} 
            data={card} 
            isFlipped={flippedIds.includes(card.id)} 
            onClick={() => handleCardClick(card.id)} 
          />
        ))}
      </div>
    </section>
  );
};

interface CardProps {
  data: LotteryCard;
  isFlipped: boolean;
  onClick: () => void;
}

const Card: React.FC<CardProps> = ({ data, isFlipped, onClick }) => {
  return (
    <div 
      className="relative w-full h-32 md:h-48 cursor-pointer perspective-1000 group"
      onClick={onClick}
    >
      <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* Front of Card (The "Deck" back) */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-white border-4 border-gold-accent rounded-lg shadow-md flex items-center justify-center bg-pattern-diamonds">
          <div className="w-full h-full border-2 border-dashed border-gray-300 rounded m-1 flex items-center justify-center bg-rose-100">
             <span className="text-4xl filter grayscale opacity-50">❤️</span>
          </div>
        </div>

        {/* Back of Card (The Revealed Memory) */}
        <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-white border-2 border-gold-accent rounded-lg shadow-xl overflow-hidden flex flex-col">
          {/* Loteria Style Header */}
          <div className="bg-white p-1 md:p-2 text-center border-b border-gray-200">
             <span className="font-magic font-bold text-xs md:text-sm text-gray-400 absolute top-1 left-2">#{data.id}</span>
          </div>
          
          {/* Image Area */}
          <div className="flex-1 flex items-center justify-center bg-blue-50">
            <span className="text-4xl md:text-6xl animate-wiggle">{data.icon}</span>
          </div>

          {/* Title Area */}
          <div className="bg-white p-2 text-center border-t border-gray-100">
            <h3 className="font-handwriting font-bold text-lg md:text-xl text-deep-red uppercase tracking-wider">{data.title}</h3>
            {/* Tooltip-like overlay for memory text on mobile/desktop */}
             <div className="absolute inset-0 bg-black/80 flex items-center justify-center p-2 opacity-0 hover:opacity-100 transition-opacity duration-300">
                <p className="text-white font-journal text-sm md:text-base leading-tight text-center">{data.memory}</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};