/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  Youtube, 
  ArrowUp, 
  Sparkles,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import { BrandLogo } from './BrandLogo.tsx';
import { useData } from '../context/DataContext.tsx';

export const Footer: React.FC = () => {
  const { settings, subscribeNewsletter, serviceCategories } = useData();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatusMessage({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    setSubmitting(true);
    setStatusMessage(null);
    try {
      const res = await subscribeNewsletter(email);
      setStatusMessage({ type: 'success', text: res.message });
      setEmail('');
    } catch (err) {
      setStatusMessage({ type: 'error', text: 'Unable to subscribe. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#4B0718] text-[#FFF9F0] border-t-2 border-[#B8863B]/40 pt-16 pb-8 overflow-hidden">
      {/* Decorative Traditional Floral Border Overlay */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#B8863B] via-[#D6B36A] to-[#B8863B]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Newsletter Section Banner */}
        <div className="relative mb-16 p-8 rounded-2xl bg-gradient-to-r from-[#790D25]/80 via-[#5E091E]/90 to-[#4B0718]/90 border border-[#B8863B]/35 backdrop-blur-md shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-[#D6B36A] text-xs font-semibold uppercase tracking-widest mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Stay Connected with {settings.brandName}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-2">
                Get Inspired by Royal Celebrations & Exclusive Gifting Ideas
              </h3>
              <p className="text-sm text-stone-300 max-w-xl">
                Subscribe for handpicked Haldi-Mehendi decor inspirations, trousseau trends, seasonal offers, and celebration guides.
              </p>
            </div>

            <div className="lg:col-span-5">
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3 rounded-lg bg-black/30 border border-[#B8863B]/50 text-white placeholder-stone-400 text-sm focus:outline-none focus:border-[#D6B36A] transition-colors"
                  required
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 bg-[#B8863B] hover:bg-[#D6B36A] text-[#4B0718] font-bold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
                >
                  {submitting ? (
                    <span className="inline-block animate-spin">⏳</span>
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>

              {statusMessage && (
                <div className={`mt-2 text-xs flex items-center gap-1.5 ${
                  statusMessage.type === 'success' ? 'text-amber-300' : 'text-rose-300'
                }`}>
                  {statusMessage.type === 'success' ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 5-Column Luxury Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#B8863B]/20">
          
          {/* COLUMN 1: Brand & Taglines (4 cols on lg) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <BrandLogo variant="light" size="lg" />
            
            <div className="space-y-1">
              <p className="text-base font-serif italic text-[#D6B36A]">
                "{settings.primaryTagline}"
              </p>
              <p className="text-xs font-hindi text-stone-300">
                "{settings.secondaryTagline}"
              </p>
            </div>

            <p className="text-xs text-stone-300 leading-relaxed max-w-sm">
              We specialize in turning intimate home celebrations, Haldi, Mehendi, Roka, and bridal trousseau gifting into grand, unforgettable royal experiences. Desi Reeti Riwaaj in a modern, luxurious way!
            </p>

            {/* Direct WhatsApp Badge */}
            <a
              href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}?text=Namaste%20${encodeURIComponent(settings.brandName)}!%20I%20would%20like%20to%20enquire%20about%20wedding%20decor%20and%20gifting.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-900/60 hover:bg-emerald-800/80 border border-emerald-500/40 text-emerald-200 text-xs rounded-lg transition-colors w-fit"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Direct WhatsApp Consultation</span>
            </a>
          </div>

          {/* COLUMN 2: Quick Links (2 cols on lg) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D6B36A] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-300">
              <li>
                <Link to="/" className="hover:text-[#D6B36A] transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#D6B36A] transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#D6B36A] transition-colors">Our Services</Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#D6B36A] transition-colors">Showcase Gallery</Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-[#D6B36A] transition-colors">Client Reviews</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D6B36A] transition-colors">Contact & Booking</Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: Categories & Specialties (2 cols on lg) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D6B36A] mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-300">
              {serviceCategories.map((cat) => (
                <li key={cat}>
                  <Link to={`/services`} className="hover:text-[#D6B36A] transition-colors line-clamp-1">
                    {cat}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/gallery" className="hover:text-[#D6B36A] transition-colors">Event Gallery</Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 4 & 5: Contact Info & Map (4 cols on lg) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D6B36A] mb-1">
              Heritage Studio & Location
            </h4>

            <div className="space-y-2 text-xs text-stone-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B8863B] shrink-0 mt-0.5" />
                <span>{settings.businessAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B8863B] shrink-0" />
                <a href={`tel:${settings.phone}`} className="hover:text-[#D6B36A]">{settings.phone}</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B8863B] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#D6B36A]">{settings.email}</a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {settings.instagramUrl && (
                <a 
                  href={settings.instagramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="Instagram"
                  title="Instagram"
                  className="w-8 h-8 rounded-full bg-[#790D25] border border-[#B8863B]/40 flex items-center justify-center hover:bg-[#B8863B] hover:text-[#4B0718] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {settings.facebookUrl && (
                <a 
                  href={settings.facebookUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="Facebook"
                  title="Facebook"
                  className="w-8 h-8 rounded-full bg-[#790D25] border border-[#B8863B]/40 flex items-center justify-center hover:bg-[#B8863B] hover:text-[#4B0718] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {settings.youtubeUrl && (
                <a 
                  href={settings.youtubeUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="YouTube"
                  title="YouTube"
                  className="w-8 h-8 rounded-full bg-[#790D25] border border-[#B8863B]/40 flex items-center justify-center hover:bg-[#B8863B] hover:text-[#4B0718] transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              )}
              {settings.pinterestUrl && (
                <a 
                  href={settings.pinterestUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="Pinterest"
                  title="Pinterest"
                  className="w-8 h-8 rounded-full bg-[#790D25] border border-[#B8863B]/40 flex items-center justify-center hover:bg-[#B8863B] hover:text-[#4B0718] transition-colors text-xs font-serif font-bold"
                >
                  P
                </a>
              )}
              {settings.twitterUrl && (
                <a 
                  href={settings.twitterUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="Twitter / X"
                  title="Twitter / X"
                  className="w-8 h-8 rounded-full bg-[#790D25] border border-[#B8863B]/40 flex items-center justify-center hover:bg-[#B8863B] hover:text-[#4B0718] transition-colors text-xs font-bold"
                >
                  𝕏
                </a>
              )}
              {settings.linkedinUrl && (
                <a 
                  href={settings.linkedinUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="w-8 h-8 rounded-full bg-[#790D25] border border-[#B8863B]/40 flex items-center justify-center hover:bg-[#B8863B] hover:text-[#4B0718] transition-colors text-xs font-bold"
                >
                  in
                </a>
              )}
            </div>

            {/* Embedded Location Map Preview */}
            {settings.mapEmbedUrl && (
              <div className="mt-2 w-full h-28 rounded-lg overflow-hidden border border-[#B8863B]/30 relative bg-black/20 group">
                <iframe
                  title="Reetti Riwaaj Location Map"
                  src={settings.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'contrast(1.05) opacity(0.85)' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                {settings.mapDirectionsUrl && (
                  <a
                    href={settings.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-1 right-1 px-2 py-0.5 bg-black/75 hover:bg-[#790D25] text-[10px] text-white rounded flex items-center gap-1 transition-colors"
                  >
                    <span>Directions</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          
          <div className="flex items-center gap-2">
            <span>© 2026 {settings.brandName}. All Rights Reserved.</span>
            <span aria-hidden="true">·</span>
            <span className="font-hindi text-[#D6B36A]">{settings.hindiName}</span>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/contact" className="hover:text-[#D6B36A] transition-colors">Privacy Policy</Link>
            <span aria-hidden="true">·</span>
            <Link to="/contact" className="hover:text-[#D6B36A] transition-colors">Terms & Conditions</Link>
            <span aria-hidden="true">·</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-[#D6B36A] hover:text-white transition-colors"
              title="Back to Top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
