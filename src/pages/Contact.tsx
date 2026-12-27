/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Calendar,
  Send
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useData } from '../context/DataContext.tsx';
import { useAuth } from '../context/AuthContext.tsx';

export const Contact: React.FC = () => {
  const { settings, services, submitEnquiry, siteContent } = useData();
  const { currentUser } = useAuth();

  const [formData, setFormData] = useState({
    name: currentUser?.fullName || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    eventType: 'Home Haldi & Mehendi',
    service: services[0]?.title || 'Terrace & Living Room Haldi/Mehendi Setups',
    eventDate: '',
    location: '',
    budget: '₹15,000 - ₹30,000',
    message: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setError('Please fill in your Name, Email, and Phone number.');
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      await submitEnquiry({
        userId: currentUser?.uid || 'guest_' + Date.now(),
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        eventType: formData.eventType,
        service: formData.service,
        eventDate: formData.eventDate || 'To be finalized',
        location: formData.location.trim() || 'Home / Venue',
        budget: formData.budget,
        message: formData.message.trim()
      });

      setSubmitted(true);
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#790D25', '#B8863B', '#D6B36A', '#FFF9F0']
      });
    } catch (err) {
      setError('An error occurred while submitting your inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9F0] pt-28 pb-20">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-14 space-y-4">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#790D25]/10 border border-[#B8863B]/30 text-[#790D25] text-xs font-semibold uppercase tracking-widest">
          <Phone className="w-3.5 h-3.5 text-[#B8863B]" />
          <span>{siteContent?.contactPage?.badge || 'Get in Touch'}</span>
        </span>

        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#4B0718]">
          {siteContent?.contactPage?.title ? (
            siteContent.contactPage.title
          ) : (
            <>Let's Plan Your <span className="gold-gradient-text">Celebration</span></>
          )}
        </h1>

        <p className="text-xs sm:text-sm text-stone-600 max-w-xl mx-auto leading-relaxed">
          {siteContent?.contactPage?.subtitle || 'Tell us about your upcoming home Haldi, Mehendi, Roka, or bridal trousseau requirements. Our wedding stylist will craft a personalized quotation.'}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT SIDE: Contact Information & Location (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#4B0718] to-[#790D25] text-white border-2 border-[#B8863B]/40 shadow-xl space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-bold mb-1">
                  {siteContent?.contactPage?.studioTitle || 'Heritage Studio'}
                </h3>
                <p className="text-xs text-[#D6B36A] font-hindi">
                  {siteContent?.contactPage?.studioTagline || 'शादी आपकी, सजावट हमारी!'}
                </p>
              </div>

              <div className="space-y-4 text-xs text-stone-200">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D6B36A] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white text-xs mb-0.5">Location & Studio</strong>
                    <span>{settings.businessAddress}</span>
                    {settings.cityState && <span className="block text-stone-300 text-[11px] mt-0.5">{settings.cityState}</span>}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#D6B36A] shrink-0" />
                  <div>
                    <strong className="block text-white text-xs mb-0.5">Call Us Directly</strong>
                    <a href={`tel:${settings.phone}`} className="hover:text-[#D6B36A]">{settings.phone}</a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#D6B36A] shrink-0" />
                  <div>
                    <strong className="block text-white text-xs mb-0.5">Email Support</strong>
                    <a href={`mailto:${settings.email}`} className="hover:text-[#D6B36A]">{settings.email}</a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#D6B36A] shrink-0" />
                  <div>
                    <strong className="block text-white text-xs mb-0.5">Consultation Hours</strong>
                    <span>{settings.consultationHours || siteContent?.contactPage?.consultationHours || 'Monday – Sunday: 9:30 AM – 8:30 PM (IST)'}</span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Callout */}
              <div className="pt-2">
                <a
                  href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}?text=Namaste%20${encodeURIComponent(settings.brandName)}!%20I%20would%20like%20to%20discuss%20decor%20for%20my%20upcoming%20wedding.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2 shadow"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp Instantly</span>
                </a>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-white/20 flex flex-wrap items-center gap-3">
                <span className="text-xs text-stone-300">Follow Our Creations:</span>
                {settings.instagramUrl && (
                  <a 
                    href={settings.instagramUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    title="Instagram"
                    className="p-2 rounded-full bg-white/10 hover:bg-[#B8863B] text-white transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
                {settings.facebookUrl && (
                  <a 
                    href={settings.facebookUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    title="Facebook"
                    className="p-2 rounded-full bg-white/10 hover:bg-[#B8863B] text-white transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                )}
                {settings.youtubeUrl && (
                  <a 
                    href={settings.youtubeUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    title="YouTube"
                    className="p-2 rounded-full bg-white/10 hover:bg-[#B8863B] text-white transition-colors text-xs font-bold"
                  >
                    ▶
                  </a>
                )}
                {settings.pinterestUrl && (
                  <a 
                    href={settings.pinterestUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    title="Pinterest"
                    className="p-2 rounded-full bg-white/10 hover:bg-[#B8863B] text-white transition-colors text-xs font-serif font-bold"
                  >
                    P
                  </a>
                )}
              </div>
            </div>

            {/* Embedded Google Maps View */}
            {settings.mapEmbedUrl && (
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#B8863B]/30 shadow-md group">
                <div className="h-64">
                  <iframe
                    title="Reetti Riwaaj Heritage Location"
                    src={settings.mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {settings.mapDirectionsUrl && (
                  <div className="p-2.5 bg-white border-t border-[#B8863B]/20 flex items-center justify-between text-xs">
                    <span className="text-stone-600 font-medium">Get directions on Google Maps</span>
                    <a
                      href={settings.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 bg-[#790D25] text-white text-[11px] font-semibold rounded-lg hover:bg-[#4B0718] transition-colors"
                    >
                      Open in Maps ↗
                    </a>
                  </div>
                )}
              </div>
            )}

          </div>

          {/* RIGHT SIDE: Functional Enquiry Form (7 cols on lg) */}
          <div className="lg:col-span-7 p-8 md:p-10 rounded-3xl bg-[#FFF9F0] border-2 border-[#B8863B]/35 shadow-xl">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-[#4B0718]">
                  Enquiry Submitted Successfully!
                </h3>
                <p className="text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>! Your requirements have been safely stored in our central records and synced with our consultation calendar. Our stylist will reach out promptly.
                </p>
                <div className="p-4 bg-[#F7EBDD] rounded-xl text-xs text-[#4B0718] border border-[#B8863B]/30 text-left max-w-md mx-auto space-y-1">
                  <p><strong>Service:</strong> {formData.service}</p>
                  <p><strong>Event:</strong> {formData.eventType}</p>
                  <p><strong>Estimated Budget:</strong> {formData.budget}</p>
                </div>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      eventType: 'Home Haldi & Mehendi',
                      service: services[0]?.title || '',
                      eventDate: '',
                      location: '',
                      budget: '₹15,000 - ₹30,000',
                      message: ''
                    });
                  }}
                  className="px-6 py-2.5 bg-[#790D25] text-white text-xs font-semibold uppercase tracking-wider rounded-lg"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b border-[#B8863B]/20 pb-4 mb-4">
                  <h3 className="font-serif text-2xl font-bold text-[#4B0718]">
                    Send Us Your Event Details
                  </h3>
                  <p className="text-xs text-stone-600 mt-1">
                    Fill out the form below. All fields marked with * are required.
                  </p>
                </div>

                {error && (
                  <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Radhika Sharma"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#B8863B]/35 bg-white focus:outline-none focus:border-[#790D25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#B8863B]/35 bg-white focus:outline-none focus:border-[#790D25]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. radhika@example.com"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#B8863B]/35 bg-white focus:outline-none focus:border-[#790D25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                      Event Type
                    </label>
                    <select
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#B8863B]/35 bg-white focus:outline-none focus:border-[#790D25]"
                    >
                      <option value="Home Haldi & Mehendi">Home Haldi & Mehendi</option>
                      <option value="Roka / Engagement">Roka / Engagement</option>
                      <option value="Bridal Trousseau Packing">Bridal Trousseau Packing</option>
                      <option value="Sagan & Creative Invitation Hampers">Sagan & Creative Invitation Hampers</option>
                      <option value="Gate & Entry Floral Setup">Gate & Entry Floral Setup</option>
                      <option value="Complete Home Celebration Package">Complete Home Celebration Package</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                      Required Service
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#B8863B]/35 bg-white focus:outline-none focus:border-[#790D25]"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                      <option value="Custom Bespoke Decor Package">Custom Bespoke Decor Package</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                      Event Date
                    </label>
                    <input
                      type="date"
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#B8863B]/35 bg-white focus:outline-none focus:border-[#790D25]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                      Event Location / City
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="e.g. Jaipur, Vaishali Nagar or Delhi NCR"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#B8863B]/35 bg-white focus:outline-none focus:border-[#790D25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                      Approximate Budget
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#B8863B]/35 bg-white focus:outline-none focus:border-[#790D25]"
                    >
                      <option value="Under ₹15,000">Under ₹15,000</option>
                      <option value="₹15,000 - ₹30,000">₹15,000 - ₹30,000</option>
                      <option value="₹30,000 - ₹60,000">₹30,000 - ₹60,000</option>
                      <option value="₹60,000 - ₹1,20,000">₹60,000 - ₹1,20,000</option>
                      <option value="₹1,20,000+ (Grand Package)">₹1,20,000+ (Grand Package)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                    Your Message / Specific Ideas
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your vision, favorite flower colors, quantity of platters, or any special family ritual details..."
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#B8863B]/35 bg-white focus:outline-none focus:border-[#790D25]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 bg-gradient-to-r from-[#790D25] to-[#4B0718] hover:from-[#8F122E] hover:to-[#5E091E] text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {submitting ? (
                      <span>Sending Your Enquiry...</span>
                    ) : (
                      <>
                        <span>Send Enquiry</span>
                        <Send className="w-4 h-4 text-[#D6B36A]" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>

    </div>
  );
};
