/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Sparkles, Check, HeartHandshake } from 'lucide-react';
import { ServiceItem } from '../types/index.ts';
import { formatImageUrl } from '../utils/imageUtils.ts';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onEnquire: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onEnquire
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#FFF9F0] border-2 border-[#B8863B]/40 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="bg-[#4B0718] text-white p-4 px-6 flex items-center justify-between border-b border-[#B8863B]/30">
          <span className="text-xs font-semibold tracking-wider uppercase text-[#D6B36A]">
            {service.category}
          </span>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-stone-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Content */}
        <div className="overflow-y-auto">
          {/* Image Banner */}
          <div className="relative h-64 w-full bg-stone-900 overflow-hidden">
            <img
              src={formatImageUrl(service.imageUrl)}
              alt={service.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-white mb-1">
                  {service.title}
                </h3>
                {service.startingPrice && (
                  <span className="inline-block px-3 py-1 bg-[#B8863B] text-[#4B0718] text-xs font-bold rounded-md">
                    Starting from {service.startingPrice}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Details Body */}
          <div className="p-6 space-y-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#790D25] mb-2">
                About this Service
              </h4>
              <p className="text-sm text-stone-700 leading-relaxed">
                {service.description}
              </p>
            </div>

            {service.inclusions && service.inclusions.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#790D25] mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#B8863B]" />
                  <span>Package Inclusions & Highlights</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {service.inclusions.map((inc, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-stone-800 bg-[#F7EBDD]/60 p-2.5 rounded-lg border border-[#B8863B]/20">
                      <Check className="w-4 h-4 text-[#790D25] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="p-4 rounded-xl bg-gradient-to-r from-[#790D25]/10 to-[#B8863B]/10 border border-[#B8863B]/30 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <HeartHandshake className="w-6 h-6 text-[#790D25] shrink-0" />
                <div>
                  <h5 className="text-xs font-bold text-[#4B0718]">Custom Themes Available</h5>
                  <p className="text-[11px] text-stone-600">We match your bridal outfits, home architecture, and floral choices.</p>
                </div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onEnquire(service.title);
                }}
                className="px-5 py-2.5 bg-[#790D25] hover:bg-[#4B0718] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all shadow shrink-0"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
