/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useData } from '../context/DataContext.tsx';
import { useAuth } from '../context/AuthContext.tsx';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledService?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  prefilledService = ''
}) => {
  const { submitEnquiry, services } = useData();
  const { currentUser } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Home Haldi & Mehendi',
    service: '',
    eventDate: '',
    location: '',
    budget: '₹15,000 - ₹30,000',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser) {
      setFormData((prev) => ({
        ...prev,
        name: currentUser.fullName || prev.name,
        email: currentUser.email || prev.email,
        phone: currentUser.phone || prev.phone
      }));
    }
  }, [currentUser]);

  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({ ...prev, service: prefilledService }));
    } else if (services.length > 0 && !formData.service) {
      setFormData((prev) => ({ ...prev, service: services[0].title }));
    }
  }, [prefilledService, services]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setError('Please provide your name, email, and phone number.');
      return;
    }
    if (!formData.email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }

    setLoading(true);
    try {
      await submitEnquiry({
        userId: currentUser?.uid || 'guest_' + Date.now(),
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        eventType: formData.eventType,
        service: formData.service || (services[0]?.title ?? 'Custom Celebration Decor'),
        eventDate: formData.eventDate || 'To be finalized',
        location: formData.location.trim() || 'Home / Venue',
        budget: formData.budget,
        message: formData.message.trim()
      });

      setSuccess(true);

      // Trigger celebratory festive confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#790D25', '#B8863B', '#D6B36A', '#F7EBDD']
      });
    } catch (err) {
      setError('An error occurred while submitting your enquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetAndClose = () => {
    setSuccess(false);
    setError(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#FFF9F0] border-2 border-[#B8863B]/40 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#790D25] to-[#4B0718] text-white p-5 flex items-center justify-between border-b border-[#B8863B]/30">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D6B36A]" />
            <div>
              <h3 className="font-serif text-lg font-bold">Book Your Celebration Consultation</h3>
              <p className="text-xs text-[#D6B36A] font-hindi">शादी आपकी, सजावट हमारी!</p>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className="p-1 rounded-full text-stone-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto">
          {success ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-serif font-bold text-[#4B0718]">
                Badhaai Ho! Your Enquiry is Received
              </h4>
              <p className="text-sm text-stone-600 max-w-md mx-auto">
                Our celebration stylist will get in touch with you over call or WhatsApp within 2-4 hours to discuss your vision, customize your moodboard, and finalize bookings.
              </p>
              <div className="p-4 bg-[#F7EBDD] rounded-xl text-xs text-[#4B0718] border border-[#B8863B]/30 text-left space-y-1">
                <p><strong>Selected Service:</strong> {formData.service}</p>
                <p><strong>Event:</strong> {formData.eventType}</p>
                <p><strong>Contact:</strong> {formData.name} ({formData.phone})</p>
              </div>
              <button
                onClick={resetAndClose}
                className="px-6 py-2.5 bg-[#790D25] hover:bg-[#4B0718] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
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
                    placeholder="e.g. Ananya Sharma"
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-[#B8863B]/30 bg-white focus:outline-none focus:border-[#790D25]"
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
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-[#B8863B]/30 bg-white focus:outline-none focus:border-[#790D25]"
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
                    placeholder="e.g. ananya@example.com"
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-[#B8863B]/30 bg-white focus:outline-none focus:border-[#790D25]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                    Event Type
                  </label>
                  <select
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-[#B8863B]/30 bg-white focus:outline-none focus:border-[#790D25]"
                  >
                    <option value="Home Haldi & Mehendi">Home Haldi & Mehendi</option>
                    <option value="Roka / Engagement">Roka / Engagement</option>
                    <option value="Bridal Trousseau & Saree Packing">Bridal Trousseau & Saree Packing</option>
                    <option value="Sagan & Invitation Hampers">Sagan & Invitation Hampers</option>
                    <option value="Gate & Entry Floral Setup">Gate & Entry Floral Setup</option>
                    <option value="Complete Wedding Gifting Package">Complete Wedding Gifting Package</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                    Selected Service
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-[#B8863B]/30 bg-white focus:outline-none focus:border-[#790D25]"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                    <option value="Custom Decor & Packing Package">Custom Decor & Packing Package</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                    Tentative Event Date
                  </label>
                  <input
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-[#B8863B]/30 bg-white focus:outline-none focus:border-[#790D25]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                    Event City / Address
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Jaipur, Vaishali Nagar or Delhi NCR"
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-[#B8863B]/30 bg-white focus:outline-none focus:border-[#790D25]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                    Approximate Budget
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-[#B8863B]/30 bg-white focus:outline-none focus:border-[#790D25]"
                  >
                    <option value="Under ₹15,000">Under ₹15,000</option>
                    <option value="₹15,000 - ₹30,000">₹15,000 - ₹30,000</option>
                    <option value="₹30,000 - ₹60,000">₹30,000 - ₹60,000</option>
                    <option value="₹60,000 - ₹1,20,000">₹60,000 - ₹1,20,000</option>
                    <option value="₹1,20,000+ (Luxury Custom Package)">₹1,20,000+ (Luxury Custom Package)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                  Specific Requests or Ideas (Optional)
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your theme preferences, color palette, or number of platters needed..."
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-[#B8863B]/30 bg-white focus:outline-none focus:border-[#790D25]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2 text-xs font-medium text-stone-600 hover:bg-[#F7EBDD] rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#790D25] to-[#4B0718] hover:from-[#8F122E] hover:to-[#5E091E] text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <span>Send Enquiry</span>
                      <Sparkles className="w-3.5 h-3.5 text-[#D6B36A]" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
