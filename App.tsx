import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { JournalSection } from './components/JournalSection';
import { LotteryGame } from './components/LotteryGame';
import { MatchGame } from './components/MatchGame';
import { Finale } from './components/Finale';
import { CursorCat } from './components/CursorCat';
import { AudioPlayer } from './components/AudioPlayer';
import { StatsSection } from './components/StatsSection';
import { BowlingMoment } from './components/BowlingMoment';
import { Lock } from 'lucide-react';

const App: React.FC = () => {
  const [lotteryCompleted, setLotteryCompleted] = useState(false);
  const [matchGameUnlocked, setMatchGameUnlocked] = useState(false);
  const [isFinaleOpen, setIsFinaleOpen] = useState(false);

  const handleLotteryComplete = () => {
    setLotteryCompleted(true);
    // Smooth scroll to match game
    setTimeout(() => {
      setMatchGameUnlocked(true);
      document.getElementById('match-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-journal-paper font-journal">
      <CursorCat />
      <AudioPlayer />
      
      <main className="flex flex-col">
        <Hero />
        <JournalSection />
        
        {/* New Personalized Sections */}
        <StatsSection />
        <BowlingMoment />

        {/* Lottery Section */}
        <LotteryGame onComplete={handleLotteryComplete} />

        {/* Match Game Section (Locked initially) */}
        <div id="match-section" className="relative transition-all duration-1000">
           {!matchGameUnlocked ? (
             <div className="h-64 flex flex-col items-center justify-center bg-gray-100 border-t-4 border-dashed border-gray-300">
                <Lock className="text-gray-400 mb-2" size={48} />
                <p className="font-journal text-xl text-gray-500">
                  Completa la Lotería para desbloquear el siguiente nivel...
                </p>
             </div>
           ) : (
             <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000">
               <div className="bg-pink-100 py-4 text-center">
                  <h2 className="font-magic text-3xl text-deep-red">¡Nivel Desbloqueado!</h2>
                  <p className="font-handwriting text-xl text-gray-700">Gana el juego para ver tu mensaje final</p>
               </div>
               <MatchGame onWin={() => setIsFinaleOpen(true)} />
             </div>
           )}
        </div>
      </main>

      <Finale isOpen={isFinaleOpen} />

      <footer className="bg-pink-100 py-6 text-center font-journal text-gray-500">
        <p>Hecho con ❤️ para mi Chiquita</p>
        <p className="text-sm">14 de Febrero, 2026</p>
      </footer>
    </div>
  );
};

export default App;