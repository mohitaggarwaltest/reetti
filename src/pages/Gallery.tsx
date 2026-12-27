/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Eye, Camera, Filter } from 'lucide-react';
import { useData } from '../context/DataContext.tsx';
import { GalleryLightbox } from '../components/GalleryLightbox.tsx';
import { formatImageUrl } from '../utils/imageUtils.ts';

interface GalleryProps {
  onOpenEnquiryModal: (serviceTitle?: string) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ onOpenEnquiryModal }) => {
  const { gallery, galleryCategories, siteContent, settings } = useData();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = selectedCategory === 'All'
    ? gallery
    : gallery.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#FFF9F0] pt-28 pb-20">
      
      {/* Header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12 space-y-4">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#790D25]/10 border border-[#B8863B]/30 text-[#790D25] text-xs font-semibold uppercase tracking-widest">
          <Camera className="w-3.5 h-3.5 text-[#B8863B]" />
          <span>{siteContent?.gallerySection?.badge || 'Real Wedding Celebrations'}</span>
        </span>

        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#4B0718]">
          {siteContent?.gallerySection?.title ? (
            siteContent.gallerySection.title
          ) : (
            <>The {settings.brandName} <span className="gold-gradient-text">Showcase Gallery</span></>
          )}
        </h1>

        <p className="text-xs sm:text-sm text-stone-600 max-w-2xl mx-auto leading-relaxed">
          {siteContent?.gallerySection?.subtitle || 'Explore our real event captures, intricate trousseau packaging platters, terrace setups, and festive floral arrangements. Click any photograph to view in full royal resolution.'}
        </p>

        {/* Dynamic Category Filters */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-1.5 p-1 bg-[#F7EBDD] rounded-xl border border-[#B8863B]/30 max-w-3xl mx-auto text-xs">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-3.5 py-1.5 rounded-lg font-medium transition-colors ${
              selectedCategory === 'All'
                ? 'bg-[#790D25] text-white shadow'
                : 'text-stone-700 hover:text-black hover:bg-white/50'
            }`}
          >
            All ({gallery.length})
          </button>
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#790D25] text-white shadow'
                  : 'text-stone-700 hover:text-black hover:bg-white/50'
              }`}
            >
              {cat} ({gallery.filter((g) => g.category === cat).length})
            </button>
          ))}
        </div>
      </div>

      {/* Masonry / Responsive Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 bg-[#F7EBDD]/40 rounded-3xl border border-[#B8863B]/20 p-8">
            <p className="text-sm font-semibold text-[#4B0718]">No images in this category yet.</p>
            <p className="text-xs text-stone-500 mt-1">Our curators are continuously uploading new real event pictures.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                onClick={() => setLightboxIndex(index)}
                className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer border border-[#B8863B]/30 shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 bg-stone-100"
              >
                <img
                  src={formatImageUrl(item.imageUrl)}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

                {/* View Icon Badge */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/30 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-4 h-4" />
                </div>

                {/* Info Text */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#D6B36A] mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-base font-bold text-white group-hover:text-[#D6B36A] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-[11px] text-stone-300 line-clamp-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <GalleryLightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNext={() => setLightboxIndex((prev) => (prev !== null ? (prev + 1) % filteredItems.length : null))}
        onPrev={() => setLightboxIndex((prev) => (prev !== null ? (prev === 0 ? filteredItems.length - 1 : prev - 1) : null))}
        onEnquire={(title) => {
          setLightboxIndex(null);
          onOpenEnquiryModal(title);
        }}
      />

    </div>
  );
};
