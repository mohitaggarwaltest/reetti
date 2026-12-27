/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Search, SlidersHorizontal, ArrowRight, Check } from 'lucide-react';
import { useData } from '../context/DataContext.tsx';
import { ServiceCard } from '../components/ServiceCard.tsx';
import { ServiceDetailModal } from '../components/ServiceDetailModal.tsx';
import { ServiceItem } from '../types/index.ts';

interface ServicesProps {
  onOpenEnquiryModal: (serviceTitle?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenEnquiryModal }) => {
  const { services, serviceCategories, siteContent } = useData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [detailService, setDetailService] = useState<ServiceItem | null>(null);

  const publishedServices = services.filter((s) => s.isPublished);

  const filteredServices = publishedServices
    .filter((s) => {
      if (selectedCategory === 'All') return true;
      return s.category === selectedCategory;
    })
    .filter((s) => {
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      return (
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    });

  const getCategoryCount = (catName: string) => {
    return publishedServices.filter((s) => s.category === catName).length;
  };

  return (
    <div className="min-h-screen bg-[#FFF9F0] pt-28 pb-20">
      
      {/* Page Header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12 space-y-4">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#790D25]/10 border border-[#B8863B]/30 text-[#790D25] text-xs font-semibold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 text-[#B8863B]" />
          <span>{siteContent?.servicesSection?.badge || 'Our Offerings'}</span>
        </span>

        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#4B0718]">
          {siteContent?.servicesSection?.title ? (
            siteContent.servicesSection.title
          ) : (
            <>Curated Wedding <span className="gold-gradient-text">Decor & Gifting</span></>
          )}
        </h1>

        <p className="text-xs sm:text-sm text-stone-600 max-w-2xl mx-auto leading-relaxed">
          {siteContent?.servicesSection?.subtitle || 'From custom zardozi trousseau packaging to festive marigold home backdrops, discover our transparent and customizable celebration collections.'}
        </p>

        {/* Filter & Search Bar */}
        <div className="max-w-4xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Dynamic Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 p-1 bg-[#F7EBDD] rounded-xl border border-[#B8863B]/30 text-xs">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-3.5 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === 'All' ? 'bg-[#790D25] text-white shadow' : 'text-stone-700 hover:text-black hover:bg-white/40'
              }`}
            >
              All Services ({publishedServices.length})
            </button>
            {serviceCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === cat ? 'bg-[#790D25] text-white shadow' : 'text-stone-700 hover:text-black hover:bg-white/40'
                }`}
              >
                {cat} ({getCategoryCount(cat)})
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Haldi, Trousseau..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white border border-[#B8863B]/40 focus:outline-none focus:border-[#790D25]"
            />
          </div>

        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredServices.length === 0 ? (
          <div className="text-center py-20 bg-[#F7EBDD]/40 rounded-3xl border border-[#B8863B]/20 p-8">
            <Sparkles className="w-8 h-8 text-[#B8863B] mx-auto mb-2 opacity-60" />
            <p className="text-sm font-semibold text-[#4B0718]">No services found matching your search</p>
            <p className="text-xs text-stone-500 mt-1">Try resetting the category filter or searching for other items.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 bg-[#790D25] text-white text-xs rounded-lg font-semibold hover:bg-[#4B0718]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onExplore={(srv) => setDetailService(srv)}
                onEnquire={(title) => onOpenEnquiryModal(title)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <ServiceDetailModal
        service={detailService}
        onClose={() => setDetailService(null)}
        onEnquire={(title) => {
          setDetailService(null);
          onOpenEnquiryModal(title);
        }}
      />

    </div>
  );
};
