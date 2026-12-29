import React, { useRef, useState, useEffect } from 'react';
import { Shirt } from '../types';

interface ShirtCardProps {
  shirt: Shirt;
  onDelete: (id: string) => void;
}

export const ShirtCard: React.FC<ShirtCardProps> = ({ shirt, onDelete }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const index = Math.round(scrollLeft / clientWidth);
      setCurrentIndex(index);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', handleScroll);
      return () => el.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onDelete(shirt.id);
  };

  const scrollPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (scrollRef.current) {
      const width = scrollRef.current.clientWidth;
      scrollRef.current.scrollBy({ left: -width, behavior: 'smooth' });
    }
  };

  const scrollNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (scrollRef.current) {
      const width = scrollRef.current.clientWidth;
      scrollRef.current.scrollBy({ left: width, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="group relative w-full aspect-[3/4] overflow-hidden rounded-xl shadow-sm bg-gray-100 dark:bg-gray-800">
        <div
          ref={scrollRef}
          className="scrollbar-hide flex h-full w-full snap-x snap-mandatory overflow-x-auto scroll-smooth"
        >
          {shirt.media.map((item, idx) => (
            <div
              key={`${shirt.id}-media-${idx}`}
              className="w-full h-full flex-shrink-0 snap-center relative"
            >
              {item.type === 'image' ? (
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-500"
                  style={{ backgroundImage: `url("${item.url}")` }}
                  aria-label={`Image of ${shirt.name}`}
                />
              ) : (
                <div className="relative w-full h-full bg-gray-900/50 flex items-center justify-center">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover"
                  >
                    <source src={item.url} type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-black/10"></div>
                  <span className="material-symbols-outlined absolute text-3xl text-white/80 drop-shadow-lg">
                    play_circle
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Navigation Arrows */}
        {shirt.media.length > 1 && (
          <>
            {/* Prev Button */}
            <button
              onClick={scrollPrev}
              className={`absolute left-2 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-all hover:bg-black/50 active:scale-95 ${
                currentIndex === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
              aria-label="Previous image"
            >
               <span className="material-symbols-outlined !text-xl">chevron_left</span>
            </button>

            {/* Next Button */}
            <button
              onClick={scrollNext}
              className={`absolute right-2 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-all hover:bg-black/50 active:scale-95 ${
                currentIndex === shirt.media.length - 1 ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
              aria-label="Next image"
            >
               <span className="material-symbols-outlined !text-xl">chevron_right</span>
            </button>
          </>
        )}

        {/* Pagination Dots */}
        {shirt.media.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10 p-1.5 rounded-full bg-black/10 backdrop-blur-[2px]">
            {shirt.media.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? 'bg-white opacity-100 scale-110'
                    : 'bg-white opacity-40 hover:opacity-60'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex items-start justify-between px-1 gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-gray-900 dark:text-white truncate" title={shirt.name}>
            {shirt.name}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
            {shirt.category}
          </p>
        </div>
        <button 
          type="button"
          onClick={handleDelete}
          className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 active:scale-90 transition-all"
          title="Excluir camisa"
          aria-label="Delete shirt"
        >
          <span className="material-symbols-outlined !text-[20px]">delete</span>
        </button>
      </div>
    </div>
  );
};