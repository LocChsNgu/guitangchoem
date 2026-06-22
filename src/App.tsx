import React, { useState, useEffect } from 'react';
import LetterEnvelope from './components/LetterEnvelope';
import { Heart, Sparkles } from 'lucide-react';

interface Petal {
  id: number;
  left: string;
  delay: string;
  duration: string;
  size: string;
  rotate: string;
  opacity: number;
}

export default function App() {
  const [petals, setPetals] = useState<Petal[]>([]);

  // Generate beautiful drifting tulip petals for that romantic atmosphere
  useEffect(() => {
    const generated: Petal[] = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      // Randomize spawning positions and speeds
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 12}s`,
      duration: `${10 + Math.random() * 15}s`,
      size: `${10 + Math.random() * 16}px`,
      rotate: `${Math.random() * 360}deg`,
      opacity: 0.4 + Math.random() * 0.4,
    }));
    setPetals(generated);
  }, []);

  return (
    <div className="min-h-screen bg-natural-bg bg-[radial-gradient(#e5dfd3_1px,transparent_1.5px)] [background-size:24px_24px] relative overflow-hidden flex flex-col justify-between selection:bg-rose-100 selection:text-stone-700">
      
      {/* Overlay Vignette for rich, natural atmospheric depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(220,210,190,0.18)_100%)] pointer-events-none z-10" />

      {/* Background drifting vintage petals animation layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {petals.map((petal) => (
          <div
            key={petal.id}
            className="absolute bg-gradient-to-tr from-[#FFB7C5] to-[#F8C3CD] rounded-tl-[80%] rounded-br-[80%] rounded-bl-[80%]"
            style={{
              left: petal.left,
              top: '-5%',
              width: petal.size,
              height: petal.size,
              transform: `rotate(${petal.rotate})`,
              opacity: petal.opacity,
              animation: `fallDown ${petal.duration} linear infinite`,
              animationDelay: petal.delay,
            }}
          />
        ))}
      </div>

      {/* Embedded inline falling animation keyframes inside style block */}
      <style>{`
        @keyframes fallDown {
          0% {
            transform: translateY(-10vh) translateX(0) rotate(0deg);
          }
          50% {
            transform: translateY(50vh) translateX(50px) rotate(180deg);
          }
          100% {
            transform: translateY(110vh) translateX(100px) rotate(360deg);
          }
        }
        
        /* Entrance animation for dialogue box and cards */
        .card-open-animation {
          animation: cardSlideOpen 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes cardSlideOpen {
          from {
            opacity: 0;
            transform: scale(0.92) translateY(15px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>

      {/* Interactive Hub Panels */}
      <main className="relative z-10 max-w-3xl mx-auto w-full px-4 sm:px-6 flex-1 py-12 flex flex-col items-center justify-center gap-6">
        
        {/* Centerpiece Layout containing the beautiful physical interactive envelope and matching content */}
        <section id="tulip-envelope-section" className="w-full flex justify-center">
          <LetterEnvelope />
        </section>

      </main>
    </div>
  );
}
