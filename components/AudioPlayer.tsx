import React, { useState, useRef, useEffect } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';

export const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // We'll use a representative romantic track as a placeholder.
    // In a real scenario, the user would provide the file.
    if (audioRef.current) {
        audioRef.current.volume = 0.4;
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play failed, user interaction required"));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3 bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg border border-pink-200">
      <audio 
        ref={audioRef}
        loop
        src="/song.flac"

      />
      
      <button 
        onClick={togglePlay}
        className={`p-2 rounded-full transition-all ${isPlaying ? 'bg-deep-red text-white' : 'bg-pink-100 text-deep-red'}`}
      >
        <Music size={20} className={isPlaying ? 'animate-spin-slow' : ''} />
      </button>

      <div className="flex flex-col">
        <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Soundtrack</span>
        <span className="text-xs font-magic text-gray-700">Bruno Mars - Just the Way You Are</span>
      </div>

      <button onClick={toggleMute} className="text-gray-400 hover:text-deep-red transition-colors">
        {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
      
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
};
