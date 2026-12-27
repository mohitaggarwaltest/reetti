/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  Crown, 
  Palette, 
  CheckCircle, 
  ShieldAlert, 
  Calendar, 
  Clock, 
  ChevronDown,
  Quote,
  Layers,
  Heart
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo.tsx';
import { ServiceCard } from '../components/ServiceCard.tsx';
import { ServiceDetailModal } from '../components/ServiceDetailModal.tsx';
import { GalleryLightbox } from '../components/GalleryLightbox.tsx';
import { ReviewModal } from '../components/ReviewModal.tsx';
import { useData } from '../context/DataContext.tsx';
import { ServiceItem } from '../types/index.ts';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../animations/gsapConfig.ts';
import { formatImageUrl } from '../utils/imageUtils.ts';

interface HomeProps {
  onOpenEnquiryModal: (serviceTitle?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenEnquiryModal }) => {
  const navigate = useNavigate();
  const { services, gallery, reviews, siteContent, galleryCategories, settings } = useData();

  // Modals & Lightbox states
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  // Gallery category filter
  const [galleryFilter, setGalleryFilter] = useState('All');

  // Reviews carousel state
  const approvedReviews = reviews.filter((r) => r.status === 'approved');
  const [currentReviewIdx, setCurrentReviewIdx] = useState(0);

  // GSAP animation container refs
  const heroRef = useRef<HTMLDivElement>(null);
  const welcomeRef = useRef<HTMLDivElement>(null);
  const whyChooseRef = useRef<HTMLDivElement>(null);

  // Auto carousel timer for reviews
  useEffect(() => {
    if (approvedReviews.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentReviewIdx((prev) => (prev + 1) % approvedReviews.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [approvedReviews.length]);

  // GSAP Entrance Animations
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Hero animation
      gsap.from('.hero-anim-item', {
        y: 35,
        opacity: 0,
        stagger: 0.15,
        duration: 1.1,
        ease: 'power3.out'
      });

      // Floating floral / diya animation
      gsap.to('.floating-petal', {
        y: -15,
        rotation: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        duration: 3,
        stagger: 0.5
      });

      // Scroll-triggered welcome section
      if (welcomeRef.current) {
        gsap.from('.welcome-card', {
          scrollTrigger: {
            trigger: welcomeRef.current,
            start: 'top 80%',
          },
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'power2.out'
        });
      }

      // Feature cards stagger
      if (whyChooseRef.current) {
        gsap.from('.feature-card', {
          scrollTrigger: {
            trigger: whyChooseRef.current,
            start: 'top 85%',
          },
          y: 30,
          opacity: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: 'power2.out'
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const publishedServices = services.filter((s) => s.isPublished);

  // Filter gallery images
  const filteredGallery = galleryFilter === 'All'
    ? gallery
    : gallery.filter((item) => item.category === galleryFilter);

  const renderFeatureIcon = (iconName: string) => {
    switch (iconName?.toLowerCase()) {
      case 'crown': return <Crown className="w-6 h-6" />;
      case 'palette': return <Palette className="w-6 h-6" />;
      case 'heart': return <Heart className="w-6 h-6" />;
      case 'clock': return <Clock className="w-6 h-6" />;
      case 'calendar': return <Calendar className="w-6 h-6" />;
      case 'layers': return <Layers className="w-6 h-6" />;
      case 'star': return <Star className="w-6 h-6" />;
      case 'check': case 'checkcircle': return <CheckCircle className="w-6 h-6" />;
      case 'sparkles':
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  const isVisible = (secKey: keyof typeof siteContent.sectionVisibility) => {
    return siteContent?.sectionVisibility?.[secKey] !== false;
  };

  return (
    <div className="min-h-screen bg-[#FFF9F0] overflow-hidden">
      
      {/* ============================================================ */}
      {/* SECTION 1: HERO BANNER (Full-screen Luxury Indian Wedding) */}
      {/* ============================================================ */}
      {isVisible('hero') && (
        <section 
          ref={heroRef}
          className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
        >
          {/* Background Wedding Photography with Dark Gradient Scrim */}
          <div className="absolute inset-0 z-0">
            <img
              src={formatImageUrl(siteContent?.hero?.backgroundImage || '/images/hero_wedding_decor_1793530650227.jpg')}
              alt="Royal Wedding Decoration Backdrop"
              className="w-full h-full object-cover object-center transform scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Layered Luxury Scrim: Deep burgundy tone with soft golden warmth */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#4B0718] via-[#4B0718]/75 to-black/60" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#790D25]/30 to-[#4B0718]/90" />
          </div>

          {/* Floating Festive Elements */}
          <div className="absolute top-28 left-8 md:left-20 floating-petal pointer-events-none opacity-80 z-10 hidden sm:block">
            <div className="w-12 h-12 rounded-full border border-[#D6B36A]/50 bg-[#790D25]/40 backdrop-blur-sm flex items-center justify-center text-[#D6B36A] shadow-lg">
              🌸
            </div>
          </div>
          <div className="absolute bottom-28 right-8 md:right-24 floating-petal pointer-events-none opacity-80 z-10 hidden sm:block">
            <div className="w-14 h-14 rounded-full border border-[#D6B36A]/50 bg-[#4B0718]/60 backdrop-blur-sm flex items-center justify-center text-[#D6B36A] shadow-lg">
              🪔
            </div>
          </div>

          {/* Hero Center Card Content */}
          <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
            
            {/* Animated Brand Medallion Emblem */}
            <div className="hero-anim-item mb-4">
              <BrandLogo variant="light" size="hero" />
            </div>

            {/* Hindi Callout */}
            {siteContent?.hero?.badge && (
              <div className="hero-anim-item inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#D6B36A]/40 text-[#D6B36A] text-xs sm:text-sm font-hindi font-medium mb-4">
                <Sparkles className="w-4 h-4 text-[#D6B36A]" />
                <span>{siteContent.hero.badge}</span>
              </div>
            )}

            {/* Primary Tagline */}
            <h1 className="hero-anim-item font-serif text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-3 drop-shadow-md">
              {siteContent?.hero?.title || settings.primaryTagline}
            </h1>

            {/* Subheading */}
            {siteContent?.hero?.subtitle && (
              <h2 className="hero-anim-item font-hindi text-lg sm:text-2xl text-[#F7EBDD] font-medium tracking-wide mb-4">
                {siteContent.hero.subtitle}
              </h2>
            )}

            {/* Supporting Text */}
            <p className="hero-anim-item text-xs sm:text-base text-stone-200 max-w-2xl font-light leading-relaxed mb-8">
              {siteContent?.hero?.description || 'Celebrating sacred traditions, creating memories, and adding a royal touch to your intimate home functions, Haldi-Mehendi ceremonies, and bespoke bridal trousseau hampers.'}
            </p>

            {/* CTA Buttons */}
            <div className="hero-anim-item flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <button
                onClick={() => navigate(siteContent?.hero?.primaryCtaLink || '/services')}
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-[#B8863B] to-[#D6B36A] hover:from-[#C7964B] hover:to-[#E5C279] text-[#4B0718] font-bold text-xs uppercase tracking-widest rounded-lg shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <span>{siteContent?.hero?.primaryCtaText || 'Explore Our Services'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onOpenEnquiryModal()}
                className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-[#D6B36A]/60 text-white font-semibold text-xs uppercase tracking-widest rounded-lg transition-all flex items-center justify-center gap-2"
              >
                <span>{siteContent?.hero?.secondaryCtaText || 'Book Consultation'}</span>
                <Sparkles className="w-4 h-4 text-[#D6B36A]" />
              </button>
            </div>

            {/* Scroll Down Indicator */}
            <div className="hero-anim-item mt-12 flex flex-col items-center text-stone-300 text-[11px] tracking-widest uppercase opacity-80 animate-bounce">
              <span>Scroll to Discover</span>
              <ChevronDown className="w-4 h-4 text-[#D6B36A] mt-1" />
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/* SECTION 2: WELCOME TO REETTI RIWAAJ (Two-Column Story)       */}
      {/* ============================================================ */}
      {isVisible('welcome') && (
        <section ref={welcomeRef} className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Visual Showcase Frame */}
            <div className="lg:col-span-5 relative welcome-card">
              <div className="relative mx-auto rounded-3xl overflow-hidden shadow-2xl border-2 border-[#B8863B]/40 group aspect-[4/3] lg:aspect-[3/4]">
                <img
                  src={formatImageUrl(siteContent?.welcome?.imageUrl || '/images/royal_entry_decor_1793530653573.jpg')}
                  alt="Traditional Indian Home Celebration"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4B0718]/90 via-transparent to-transparent opacity-80" />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#FFF9F0]/90 backdrop-blur-md border border-[#B8863B]/30 text-[#4B0718]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#790D25]">
                    {siteContent?.welcome?.badgeTitle || 'Intimate Home Weddings'}
                  </p>
                  <p className="text-sm font-serif font-bold">
                    {siteContent?.welcome?.badgeSubtitle || 'Grand Aesthetics, Friendly Budgets'}
                  </p>
                </div>
              </div>

              {/* Decorative Gold Accent Frame Behind */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#B8863B]/30 rounded-3xl -z-10 hidden sm:block" />
            </div>

            {/* Right Column: Glassmorphism Story Card */}
            <div className="lg:col-span-7 welcome-card flex flex-col gap-6">
              
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#B8863B] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#790D25]" />
                  <span>{siteContent?.welcome?.badge || 'Our Philosophy & Roots'}</span>
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#4B0718] leading-tight">
                  {siteContent?.welcome?.title || 'Where Traditions Meet Elegance'}
                </h2>
                <p className="text-base font-hindi text-[#790D25] font-medium">
                  {siteContent?.welcome?.hindiSubtitle || `${settings.hindiName} में आपका स्वागत है!`}
                </p>
              </div>

              <div className="space-y-4 text-sm text-stone-700 leading-relaxed">
                <p>
                  {siteContent?.welcome?.paragraph1 || `Welcome to ${settings.brandName}! At ${settings.brandName}, we specialize in making your home weddings and celebrations truly magical and unforgettable.`}
                </p>
                <p>
                  {siteContent?.welcome?.paragraph2 || 'We believe that a wedding is not just a union of two souls, but a beautiful festival filled with sacred rituals, rich traditions, and deep emotions.'}
                </p>
                
                {/* Highlighted Vision Box */}
                <div className="p-5 rounded-2xl bg-[#F7EBDD] border-l-4 border-[#790D25] space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#790D25]">
                    {siteContent?.welcome?.visionTitle || 'Our Vision: Forget Banquet Hall Markups!'}
                  </h4>
                  <p className="text-xs text-stone-700 leading-relaxed">
                    {siteContent?.welcome?.visionText || 'Forget the heavy budgets of massive banquet hall decorators! Our mission is to transform your intimate home functions into grand, Instagram-worthy celebrations without breaking the bank.'}
                  </p>
                </div>

                <p className="text-xs text-stone-600 italic">
                  {siteContent?.welcome?.closingNote || 'From the vibrant yellow hues of your home Haldi to the premium boutique packaging of the bridal trousseau, we handle everything with love and absolute perfection.'}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#790D25] hover:text-[#B8863B] transition-colors"
                >
                  <span>Read Our Full Story (हिंदी & English)</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => onOpenEnquiryModal()}
                  className="px-5 py-2.5 bg-[#790D25] hover:bg-[#4B0718] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors shadow-sm"
                >
                  {siteContent?.welcome?.ctaText || 'Plan Your Home Decor'}
                </button>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/* SECTION 3: OUR SERVICES PREVIEW                             */}
      {/* ============================================================ */}
      {isVisible('services') && (
        <section className="py-20 bg-gradient-to-b from-[#FFF9F0] via-[#F7EBDD]/50 to-[#FFF9F0] border-y border-[#B8863B]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8863B]">
                {siteContent?.servicesSection?.badge || 'Handcrafted Decor & Bespoke Packaging'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#4B0718]">
                {siteContent?.servicesSection?.title || 'Our Signature Services'}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600">
                {siteContent?.servicesSection?.subtitle || 'From exquisite bride & groom trousseau platters to vibrant terrace Haldi setups, explore our curated collections loaded dynamically.'}
              </p>
            </div>

            {/* Services Grid (Showing first 6 services) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {publishedServices.slice(0, 6).map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onExplore={(srv) => setSelectedService(srv)}
                  onEnquire={(title) => onOpenEnquiryModal(title)}
                />
              ))}
            </div>

            {/* View All Services Button */}
            <div className="mt-14 text-center">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#790D25] to-[#4B0718] hover:from-[#8F122E] hover:to-[#5E091E] text-white font-bold text-xs uppercase tracking-widest rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                <span>{siteContent?.servicesSection?.ctaText || 'View All Services & Packages'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/* SECTION 4: WHY CHOOSE US? (Dynamic Feature Cards)            */}
      {/* ============================================================ */}
      {isVisible('whyChooseUs') && (
        <section ref={whyChooseRef} className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B8863B]">
              {siteContent?.whyChooseUs?.badge || 'The Reetti Riwaaj Promise'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#4B0718]">
              {siteContent?.whyChooseUs?.title || 'Why Celebrations Choose Us'}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              {siteContent?.whyChooseUs?.subtitle || 'A fusion of royal heritage aesthetics, transparent pricing, and attentive personal craftsmanship.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(siteContent?.whyChooseUs?.features || []).map((feat, idx) => (
              <div 
                key={feat.id || idx}
                className="feature-card p-6 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 hover:border-[#B8863B] shadow-sm hover:shadow-md transition-all space-y-3"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  idx % 2 === 0 ? 'bg-[#790D25]/10 text-[#790D25]' : 'bg-[#B8863B]/10 text-[#B8863B]'
                }`}>
                  {renderFeatureIcon(feat.icon)}
                </div>
                <h3 className="font-serif text-lg font-bold text-[#4B0718]">
                  {feat.title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/* SECTION 5: GALLERY PREVIEW (Dynamic Categories)              */}
      {/* ============================================================ */}
      {isVisible('gallery') && (
        <section className="py-20 bg-[#F7EBDD]/40 border-t border-[#B8863B]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#B8863B]">
                  {siteContent?.gallerySection?.badge || 'Celebration Portfolio'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#4B0718]">
                  {siteContent?.gallerySection?.title || 'Moments Crafted by Reetti Riwaaj'}
                </h2>
              </div>

              {/* Dynamic Filter buttons */}
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FFF9F0] rounded-xl border border-[#B8863B]/30">
                {['All', ...galleryCategories.slice(0, 5)].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setGalleryFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                      galleryFilter === cat
                        ? 'bg-[#790D25] text-white shadow-sm'
                        : 'text-[#32131C] hover:bg-[#F7EBDD]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Masonry / Showcase Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGallery.slice(0, 6).map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer border border-[#B8863B]/30 shadow-sm hover:shadow-xl transition-all"
                >
                  <img
                    src={formatImageUrl(item.imageUrl)}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#D6B36A] mb-1">
                      {item.category}
                    </span>
                    <h4 className="font-serif text-base font-bold text-white group-hover:text-[#D6B36A] transition-colors leading-snug">
                      {item.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-7 py-3 border border-[#790D25] text-[#790D25] hover:bg-[#790D25] hover:text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>{siteContent?.gallerySection?.ctaText || 'Explore Complete Gallery'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/* SECTION 6: CUSTOMER REVIEWS (Carousel & Submission)          */}
      {/* ============================================================ */}
      {isVisible('reviews') && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B8863B]">
              {siteContent?.reviewsSection?.badge || 'Heartfelt Words'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#4B0718]">
              {siteContent?.reviewsSection?.title || 'Love & Blessings from Our Customers'}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              {siteContent?.reviewsSection?.subtitle || 'Real stories and verified experiences from families whose celebrations we have had the honor to style.'}
            </p>
          </div>

          {/* Carousel Container */}
          {approvedReviews.length > 0 && (
            <div className="relative max-w-3xl mx-auto bg-gradient-to-br from-[#FFF9F0] to-[#F7EBDD] p-8 md:p-12 rounded-3xl border-2 border-[#B8863B]/30 shadow-xl">
              <Quote className="w-12 h-12 text-[#B8863B]/30 absolute top-6 left-6 -z-0" />
              
              <div className="relative z-10 text-center space-y-5">
                {/* Stars */}
                <div className="flex items-center justify-center gap-1">
                  {[...Array(approvedReviews[currentReviewIdx].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[#B8863B] fill-[#B8863B]" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm md:text-base font-serif italic text-[#32131C] leading-relaxed max-w-xl mx-auto">
                  "{approvedReviews[currentReviewIdx].reviewText}"
                </p>

                {/* Author & Event */}
                <div>
                  <h4 className="font-bold text-sm text-[#4B0718]">
                    {approvedReviews[currentReviewIdx].customerName}
                  </h4>
                  {approvedReviews[currentReviewIdx].eventContext && (
                    <p className="text-xs text-[#B8863B] font-medium">
                      {approvedReviews[currentReviewIdx].eventContext}
                    </p>
                  )}
                </div>

                {/* Navigation Indicators & Buttons */}
                <div className="flex items-center justify-center gap-4 pt-4">
                  <button
                    onClick={() => setCurrentReviewIdx((prev) => (prev === 0 ? approvedReviews.length - 1 : prev - 1))}
                    className="p-2 rounded-full border border-[#B8863B]/40 hover:bg-[#790D25] hover:text-white transition-colors"
                    aria-label="Previous Review"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {approvedReviews.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentReviewIdx(i)}
                        className={`h-2 rounded-full transition-all ${
                          currentReviewIdx === i ? 'w-6 bg-[#790D25]' : 'w-2 bg-[#B8863B]/40'
                        }`}
                        aria-label={`Go to slide ${i + 1}`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={() => setCurrentReviewIdx((prev) => (prev + 1) % approvedReviews.length)}
                    className="p-2 rounded-full border border-[#B8863B]/40 hover:bg-[#790D25] hover:text-white transition-colors"
                    aria-label="Next Review"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Submit Review Action */}
          <div className="mt-10 text-center flex items-center justify-center gap-4">
            <button
              onClick={() => setReviewModalOpen(true)}
              className="px-6 py-2.5 bg-[#FFF9F0] border border-[#B8863B] text-[#790D25] hover:bg-[#790D25] hover:text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#B8863B]" />
              <span>Share Your Review</span>
            </button>
            
            <Link
              to="/reviews"
              className="text-xs font-semibold text-[#4B0718] hover:text-[#790D25] underline transition-colors"
            >
              View All Reviews ({reviews.length})
            </Link>
          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/* SECTION 7: CALL TO ACTION (Royal Maroon & Gold Banner)       */}
      {/* ============================================================ */}
      {isVisible('ctaBanner') && (
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-r from-[#4B0718] via-[#790D25] to-[#4B0718] p-10 md:p-16 text-center text-white border-2 border-[#B8863B]/50 shadow-2xl relative overflow-hidden">
            
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#D6B36A] font-bold">
                {siteContent?.ctaBanner?.badge || 'Reserve Your Date Today'}
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold leading-tight">
                {siteContent?.ctaBanner?.title || "Let's Make Your Celebrations Unforgettable!"}
              </h2>
              <p className="text-xs sm:text-sm text-stone-200 leading-relaxed font-light">
                {siteContent?.ctaBanner?.subtitle || '"From the smallest rituals to the grandest celebrations, let us add a touch of Reetti Riwaaj to your special moments."'}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button
                  onClick={() => onOpenEnquiryModal()}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#B8863B] hover:bg-[#D6B36A] text-[#4B0718] font-bold text-xs uppercase tracking-widest rounded-lg shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <span>{siteContent?.ctaBanner?.primaryButtonText || 'Book Your Consultation'}</span>
                  <Sparkles className="w-4 h-4 text-[#4B0718]" />
                </button>

                <Link
                  to="/contact"
                  className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-xs uppercase tracking-widest rounded-lg transition-all text-center"
                >
                  {siteContent?.ctaBanner?.secondaryButtonText || 'Contact Us'}
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Modals & Lightbox */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onEnquire={(title) => {
          setSelectedService(null);
          onOpenEnquiryModal(title);
        }}
      />

      <GalleryLightbox
        items={filteredGallery}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNext={() => setLightboxIndex((prev) => (prev !== null ? (prev + 1) % filteredGallery.length : null))}
        onPrev={() => setLightboxIndex((prev) => (prev !== null ? (prev === 0 ? filteredGallery.length - 1 : prev - 1) : null))}
        onEnquire={(title) => {
          setLightboxIndex(null);
          onOpenEnquiryModal(title);
        }}
      />

      <ReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
      />

    </div>
  );
};
