import React, { useState, useRef } from 'react';
import { PhotoMemory } from '../types';
import { initialMemories } from '../initialData';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function MemoryCarousel() {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoMemory | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Scroll function
  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const amount = 340; // width of one card + gap
    scrollContainerRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth'
    });
  };

  return (
    <div className="w-full text-natural-text font-sans">
      
      {/* Short clean heading info */}
      <div className="flex justify-between items-center mb-4 px-2 select-none">
        <span className="text-xs font-semibold uppercase tracking-wider text-natural-muted">Những thước phim kỷ niệm</span>
      </div>

      {/* Outer Slider Wrapper with controllers */}
      <div className="relative group/carousel">
        {/* Scroll Left Button */}
        <button
          id="btn-scroll-left"
          onClick={() => handleScroll('left')}
          className="absolute left-[-16px] top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#FAF7F2] hover:bg-[#F3E9DC] border border-natural-border shadow-md flex items-center justify-center text-natural-text opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 pointer-events-auto cursor-pointer"
          title="Xem ảnh trước"
        >
          <ChevronLeft className="w-6 h-6 animate-pulse" style={{ animationDuration: '4s' }} />
        </button>

        {/* Scroll Right Button */}
        <button
          id="btn-scroll-right"
          onClick={() => handleScroll('right')}
          className="absolute right-[-16px] top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#FAF7F2] hover:bg-[#F3E9DC] border border-natural-border shadow-md flex items-center justify-center text-natural-text opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 pointer-events-auto cursor-pointer"
          title="Xem ảnh kế tiếp"
        >
          <ChevronRight className="w-6 h-6 animate-pulse" style={{ animationDuration: '4s' }} />
        </button>

        {/* Horizontal Scroll Containers */}
        <div
          id="memories-scroll-container"
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto py-4 px-2 hide-scrollbar snap-x scroll-smooth"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {initialMemories.length === 0 ? (
            <div className="w-full flex flex-col items-center justify-center py-10 bg-white/40 rounded-2xl border border-dashed border-natural-border text-center">
              <p className="text-sm font-medium text-natural-muted">Album ảnh kỷ niệm trống</p>
            </div>
          ) : (
            initialMemories.map((memo, idx) => (
              <div
                id={`polaroid-${memo.id}`}
                key={memo.id}
                onClick={() => setSelectedPhoto(memo)}
                className="snap-start flex-shrink-0 cursor-pointer w-[240px] sm:w-[260px]"
              >
                <div 
                  className="polaroid-card group relative"
                  style={{
                    // Slight random tilts for physical scrapbook atmosphere
                    transform: `rotate(${(idx % 2 === 0 ? 1 : -1) * (idx % 3 === 0 ? 1.2 : 0.6)}deg)`
                  }}
                >
                  <div className="relative aspect-square w-full bg-stone-100 overflow-hidden rounded-xs text-natural-text">
                    <img
                      src={memo.url}
                      alt="Memory"
                      referrerPolicy="no-referrer"
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* LIGHTBOX ZOOM MODAL */}
      {selectedPhoto && (
        <div
          id="photo-lightbox-overlay"
          className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            id="photo-lightbox-content"
            className="relative max-w-2xl w-full bg-[#FAF7F2] border border-natural-border rounded-2xl overflow-hidden shadow-2xl p-4 card-open-animation flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              id="btn-close-lightbox"
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-black/80 text-white p-1.5 rounded-full shadow-md cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Photo */}
            <div className="w-full max-h-[80vh] bg-stone-50 rounded-xl overflow-hidden flex items-center justify-center border border-natural-border/40">
              <img
                src={selectedPhoto.url}
                alt="Memory"
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[75vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
