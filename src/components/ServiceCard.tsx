/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { ServiceItem } from '../types/index.ts';
import { formatImageUrl } from '../utils/imageUtils.ts';

interface ServiceCardProps {
  service: ServiceItem;
  onExplore: (service: ServiceItem) => void;
  onEnquire: (serviceTitle: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onExplore,
  onEnquire
}) => {
  return (
    <div className="group relative bg-[#FFF9F0] rounded-2xl overflow-hidden border border-[#B8863B]/30 hover:border-[#B8863B] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
      {/* Service Image Container */}
      <div className="relative h-56 w-full overflow-hidden bg-stone-100">
        <img
          src={formatImageUrl(service.imageUrl)}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        
        {/* Category Tag */}
        <div className="absolute top-3 left-3 bg-[#4B0718]/85 backdrop-blur-sm text-[#D6B36A] px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border border-[#B8863B]/40">
          {service.category.includes('PACKING') ? 'Trousseau & Gifting' : 'Home Celebration'}
        </div>

        {service.startingPrice && (
          <div className="absolute bottom-3 right-3 bg-[#FFF9F0]/90 backdrop-blur-sm text-[#790D25] px-2.5 py-1 rounded-md text-[11px] font-semibold border border-[#B8863B]/30">
            {service.startingPrice}
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-grow justify-between bg-gradient-to-b from-[#FFF9F0] to-[#F7EBDD]/40">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#4B0718] mb-2 group-hover:text-[#790D25] transition-colors leading-snug">
            {service.title}
          </h3>
          <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed mb-4">
            {service.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 border-t border-[#B8863B]/20 flex items-center justify-between gap-3">
          <button
            onClick={() => onExplore(service)}
            className="text-xs font-semibold text-[#B8863B] hover:text-[#790D25] transition-colors flex items-center gap-1 group/btn"
          >
            <span>Explore More</span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => onEnquire(service.title)}
            className="px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider bg-[#790D25] hover:bg-[#4B0718] text-white rounded-md transition-colors shadow-sm flex items-center gap-1.5"
          >
            <Sparkles className="w-3 h-3 text-[#D6B36A]" />
            <span>Enquire Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};
