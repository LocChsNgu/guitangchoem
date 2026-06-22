import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { initialLetters } from '../initialData';
import MemoryCarousel from './MemoryCarousel';

export default function LetterEnvelope() {
  const [isOpen, setIsOpen] = useState(false);
  const currentLetter = initialLetters[0];

  return (
    <div className="w-full">
      {/* Dynamic Floating Style Keyframes */}
      <style>{`
        @keyframes float-envelope {
          0%, 100% {
            transform: translateY(0) rotate(-0.5deg);
          }
          50% {
            transform: translateY(-8px) rotate(0.5deg);
          }
        }
        .animate-envelope-float {
          animation: float-envelope 4.2s ease-in-out infinite;
        }
      `}</style>

      {!isOpen ? (
        /* CLOSED STATE: Styled Physical 3D Touch Envelope */
        <div id="envelope-closed-view" className="w-full py-16 flex flex-col items-center justify-center">
          <div 
            id="sealed-envelope-card"
            onClick={() => setIsOpen(true)}
            className="animate-envelope-float relative w-full max-w-[340px] sm:max-w-md aspect-[12/8] bg-[#E9E1CE] border border-neutral-300 rounded-2xl shadow-2xl cursor-pointer hover:scale-[1.03] transition-all duration-300 group overflow-hidden"
          >
            {/* Subtle paper grain / shadow overlay */}
            <div className="absolute inset-0 bg-black/[0.02] pointer-events-none" />

            {/* Left flap triangle */}
            <div 
              className="absolute left-0 top-0 bottom-0 w-1/2 bg-gradient-to-r from-stone-400/5 via-transparent to-transparent pointer-events-none z-10" 
              style={{ 
                clipPath: 'polygon(0 0, 100% 50%, 0 100%)',
                borderRight: '1px solid rgba(139, 131, 114, 0.15)'
              }}
            />

            {/* Right flap triangle */}
            <div 
              className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-stone-400/5 via-transparent to-transparent pointer-events-none z-10" 
              style={{ 
                clipPath: 'polygon(100% 0, 0 50%, 100% 100%)',
                borderLeft: '1px solid rgba(139, 131, 114, 0.15)'
              }}
            />

            {/* Bottom flap triangle */}
            <div 
              className="absolute bottom-0 left-0 right-0 h-2/3 pointer-events-none z-10" 
              style={{ 
                clipPath: 'polygon(0 100%, 50% 0, 100% 100%)',
                background: 'linear-gradient(to top, #DFD7C2 0%, #E9E1CE 100%)',
                borderTop: '1px solid rgba(139, 131, 114, 0.2)'
              }}
            />

            {/* Top flap triangle */}
            <div 
              className="absolute top-0 left-0 right-0 h-2/3 pointer-events-none z-20" 
              style={{ 
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                background: 'linear-gradient(to bottom, #EBE3D0 0%, #DFD7C2 100%)',
                borderBottom: '1px solid rgba(139, 131, 114, 0.25)'
              }}
            />

            {/* Center Sticker / Wax Seal with deep romance styling */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-30 select-none">
              <div className="w-14 h-14 bg-gradient-to-br from-[#C18C8C] to-[#A36D6D] rounded-full flex items-center justify-center shadow-lg border border-[#C18C8C]/20 transition-transform duration-300 group-hover:scale-110 active:scale-95 cursor-pointer relative">
                <Heart className="w-6 h-6 text-[#FAF7F2] fill-current animate-pulse" />
                <span className="absolute -inset-1.5 rounded-full border border-[#C18C8C]/20 animate-ping" style={{ animationDuration: '2.5s' }} />
              </div>

              <span className="mt-4 font-sans text-xs font-semibold tracking-wider text-[#736A56] uppercase">
                Bấm để mở thư ❤️
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* OPEN STATE: Immersive scrolling continuous envelope document */
        <div id="envelope-open-view" className="w-full max-w-2xl mx-auto my-4 px-4 select-text animate-fade-in card-open-animation">
          {/* Top Floating back navigation */}
          <div className="flex justify-between items-center mb-6 select-none">
            <button 
              id="btn-close-letter"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-1.5 px-4.5 py-2 bg-white/70 hover:bg-[#FAF7F2] text-stone-750 text-xs font-semibold rounded-full border border-natural-border/60 hover:border-natural-border shadow-xs cursor-pointer transition-all active:scale-95"
            >
              ← Gấp thư lại
            </button>
            <span className="text-xs text-natural-muted font-sans font-semibold uppercase tracking-wider">Thư tình yêu</span>
          </div>

          {/* Pristine Paper Sheet holding the pure letter contents */}
          <div 
            id="pristine-letter-sheet"
            className="relative bg-[#FDFCF0] border border-natural-border rounded-3xl p-6 sm:p-10 shadow-lg shadow-neutral-150/10 overflow-hidden mb-6"
          >
            {/* Subtle romantic corner washes */}
            <div className="absolute top-0 left-0 w-36 h-36 bg-gradient-to-br from-[#C18C8C]/5 via-transparent to-transparent pointer-events-none rounded-br-full" />
            <div className="absolute bottom-0 right-0 w-36 h-36 bg-gradient-to-tl from-[#8FA382]/5 via-transparent to-transparent pointer-events-none rounded-tl-full" />

            {/* Pure Elegant Sans-Serif Content */}
            <div 
              className="relative z-10 font-sans text-stone-700 text-[15px] sm:text-[17px] leading-relaxed sm:leading-loose tracking-normal whitespace-pre-wrap font-normal"
            >
              {currentLetter?.content}
            </div>
          </div>

          {/* Elegant floral divider line */}
          <div className="flex items-center justify-center gap-2.5 my-8 select-none">
            <div className="h-px w-20 bg-natural-border" />
            <Heart className="w-4 h-4 text-[#C18C8C] fill-current" />
            <div className="h-px w-20 bg-natural-border" />
          </div>

          {/* Horizontal Keepsake Polaroids Displayed inside open envelope */}
          <div className="bg-white/30 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-natural-border/60 shadow-lg shadow-neutral-100/30 mb-8">
            <div className="mb-4 text-center select-none">
              <span className="text-xs font-semibold uppercase tracking-wider text-natural-muted">Album ảnh đi kèm</span>
            </div>
            <MemoryCarousel />
          </div>

          {/* Bottom sealing helper */}
          <div className="flex justify-center select-none pb-12">
            <button 
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-1.5 px-6 py-2.5 bg-[#C18C8C] hover:bg-[#A97474] active:scale-95 text-white text-xs font-semibold rounded-full shadow-md shadow-[#C18C8C]/15 cursor-pointer transition-all"
            >
              Gấp lại thư & Gửi yêu thương ❤️
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
