import React, { useEffect, useState, useRef } from 'react';
import { Trophy, Utensils, Star, Heart } from 'lucide-react';

interface StatItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
  delay: number;
}

const StatItem: React.FC<StatItemProps> = ({ icon, label, value, color, delay }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);
  const numericValue = parseInt(value) || 0;
  const isInfinity = value === '∞';

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isInfinity) return;
    
    let start = 0;
    const duration = 2000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function: easeOutExpo
      const currentCount = progress === 1 ? numericValue : Math.floor(numericValue * (1 - Math.pow(2, -10 * progress)));
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, numericValue, isInfinity]);

  return (
    <div 
      ref={itemRef}
      className={`flex flex-col items-center p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border-b-8 ${color} transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="mb-4 text-5xl animate-float">{icon}</div>
      <span className="font-magic text-4xl md:text-5xl text-deep-red mb-1 drop-shadow-sm">
        {isInfinity ? '∞' : `+${count.toLocaleString()}`}
      </span>
      <span className="font-journal text-xl text-gray-600 uppercase tracking-tighter text-center">{label}</span>
      <div className="mt-4 w-12 h-1 bg-gray-100 rounded-full"></div>
    </div>
  );
};


export const StatsSection: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-journal-paper relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 text-pink-100 opacity-50 rotate-12">
            <Heart size={200} fill="currentColor" />
        </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-handwriting text-5xl md:text-6xl text-deep-red mb-4">
            Nuestros Récords Mundiales
          </h2>
          <p className="font-journal text-xl text-gray-600">
            4 años acumulando momentos que no tienen precio (y muchas arepas).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <StatItem 
            icon="🫓" 
            label="Arepas Devoradas" 
            value="1460" 
            color="border-orange-400" 
            delay={100}
          />
          <StatItem 
            icon="🎳" 
            label="Strikes de Amor" 
            value="∞" 
            color="border-blue-400" 
            delay={300}
          />
          <StatItem 
            icon="🍴" 
            label="Citas Favoritas" 
            value="48" 
            color="border-pink-400" 
            delay={500}
          />
          <StatItem 
            icon="✨" 
            label="Días Felices" 
            value="1461" 
            color="border-yellow-400" 
            delay={700}
          />
        </div>
        
        <div className="mt-16 text-center">
            <div className="inline-block bg-gold-accent/10 border-2 border-dashed border-gold-accent p-6 rounded-lg rotate-1">
                <p className="font-magic text-xl text-gold-accent">
                    Premio a la mejor "Chiquita" del mundo: <br/>
                    <span className="text-3xl font-bold">🏆 POSAPOSA 🏆</span>
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};
