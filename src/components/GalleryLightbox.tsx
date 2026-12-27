/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { GalleryItem } from '../types/index.ts';
import { formatImageUrl } from '../utils/imageUtils.ts';

interface GalleryLightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  onEnquire?: (title: string) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  currentIndex,
  onClose,
  onNext,
  onPrev,
  onEnquire
}) => {
  if (currentIndex === null || !items[currentIndex]) return null;

  const currentItem = items[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNext, onPrev]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Top Controls */}
      <div className="absolute top-0 left-0 right-0 p-4 md:p-6 flex items-center justify-between text-white z-20 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-3">
          <span className="text-xs uppercase tracking-widest text-[#D6B36A] font-semibold px-2.5 py-1 bg-white/10 rounded">
            {currentItem.category}
          </span>
          <span className="text-xs text-stone-300 font-mono">
            {currentIndex + 1} / {items.length}
          </span>
        </div>

        <button
          onClick={onClose}
          className="p-2 text-stone-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          title="Close (Esc)"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Prev / Next Arrows */}
      <button
        onClick={onPrev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-3 text-white bg-black/40 hover:bg-[#790D25] rounded-full border border-white/20 transition-all z-20 focus:outline-none"
        title="Previous (Left Arrow)"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={onNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-3 text-white bg-black/40 hover:bg-[#790D25] rounded-full border border-white/20 transition-all z-20 focus:outline-none"
        title="Next (Right Arrow)"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Image Container */}
      <div className="max-w-5xl max-h-[85vh] p-4 flex flex-col items-center justify-center">
        <img
          src={formatImageUrl(currentItem.imageUrl)}
          alt={currentItem.title}
          className="max-h-[68vh] max-w-full object-contain rounded-lg shadow-2xl border border-[#B8863B]/30"
          referrerPolicy="no-referrer"
        />

        {/* Caption Card */}
        <div className="mt-4 text-center max-w-xl text-white">
          <h3 className="text-xl font-serif font-bold text-[#FFF9F0] mb-1">
            {currentItem.title}
          </h3>
          {currentItem.description && (
            <p className="text-xs text-stone-300 leading-relaxed mb-3">
              {currentItem.description}
            </p>
          )}

          {onEnquire && (
            <button
              onClick={() => {
                onClose();
                onEnquire(currentItem.title);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#790D25] hover:bg-[#B8863B] rounded-md transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D6B36A]" />
              <span>Enquire for this Setup</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
