/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Star, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { useData } from '../context/DataContext.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { Link } from 'react-router-dom';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ isOpen, onClose }) => {
  const { submitReview } = useData();
  const { currentUser } = useAuth();

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [customerName, setCustomerName] = useState(currentUser?.fullName || '');
  const [eventContext, setEventContext] = useState('Home Haldi & Mehendi Celebration');
  const [reviewText, setReviewText] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!currentUser) {
      setError('Please log in first to submit your testimonial.');
      return;
    }

    if (!customerName.trim() || !reviewText.trim()) {
      setError('Please provide your name and review details.');
      return;
    }

    setLoading(true);
    try {
      await submitReview({
        userId: currentUser.uid,
        customerName: customerName.trim(),
        rating,
        eventContext,
        reviewText: reviewText.trim()
      });
      setSuccess(true);
    } catch (err) {
      setError('Could not submit review. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    setError(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#FFF9F0] border-2 border-[#B8863B]/40 rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#790D25] to-[#4B0718] text-white p-4 px-6 flex items-center justify-between border-b border-[#B8863B]/30">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D6B36A]" />
            <h3 className="font-serif text-lg font-bold">Share Your Celebration Experience</h3>
          </div>
          <button
            onClick={handleClose}
            className="p-1 text-stone-300 hover:text-white rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {!currentUser ? (
            <div className="text-center py-6 space-y-4">
              <p className="text-sm text-stone-700">
                To maintain authentic and verified testimonials, please login before sharing your celebration review.
              </p>
              <div className="flex items-center justify-center gap-3">
                <Link
                  to="/login"
                  onClick={onClose}
                  className="px-5 py-2 bg-[#790D25] text-white text-xs font-semibold rounded-lg"
                >
                  Login to Continue
                </Link>
                <button
                  onClick={onClose}
                  className="px-4 py-2 border border-stone-300 text-xs rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : success ? (
            <div className="text-center py-6 space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-xl font-bold text-[#4B0718]">Dhanyawad!</h4>
              <p className="text-xs text-stone-600 max-w-sm mx-auto">
                Your review has been submitted for verification. It will appear on the Reetti Riwaaj wall of blessings once approved by our moderation team.
              </p>
              <button
                onClick={handleClose}
                className="mt-4 px-5 py-2 bg-[#790D25] text-white text-xs font-semibold rounded-lg"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-2.5 rounded bg-rose-50 text-xs text-rose-800 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Star Rating Selector */}
              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1.5">
                  Your Overall Rating
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      className="p-1 focus:outline-none transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          (hoverRating || rating) >= star
                            ? 'text-[#B8863B] fill-[#B8863B]'
                            : 'text-stone-300'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-medium text-stone-600 ml-2">
                    {rating} out of 5 Stars
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                  Your Name / Couple Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Ananya & Shreyas"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#B8863B]/30 bg-white focus:outline-none focus:border-[#790D25]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                  Event / Service Delivered
                </label>
                <select
                  value={eventContext}
                  onChange={(e) => setEventContext(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#B8863B]/30 bg-white focus:outline-none focus:border-[#790D25]"
                >
                  <option value="Home Haldi & Mehendi Celebration">Home Haldi & Mehendi Celebration</option>
                  <option value="Bridal Trousseau & Saree Packing">Bridal Trousseau & Saree Packing</option>
                  <option value="Roka & Ring Ceremony Platter">Roka & Ring Ceremony Platter</option>
                  <option value="Sagan Baskets & Invitation Packaging">Sagan Baskets & Invitation Packaging</option>
                  <option value="Complete Home Wedding Floral Decor">Complete Home Wedding Floral Decor</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                  Your Review & Blessings *
                </label>
                <textarea
                  rows={4}
                  required
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share how Reetti Riwaaj elevated your celebrations, the guest compliments you received..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#B8863B]/30 bg-white focus:outline-none focus:border-[#790D25]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2 text-xs text-stone-600 hover:bg-[#F7EBDD] rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2 bg-[#790D25] hover:bg-[#4B0718] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors shadow disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Submit Testimonial'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
