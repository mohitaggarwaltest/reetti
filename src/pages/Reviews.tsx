/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Star, Sparkles, Quote, CheckCircle, ShieldCheck } from 'lucide-react';
import { useData } from '../context/DataContext.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { ReviewModal } from '../components/ReviewModal.tsx';

export const Reviews: React.FC = () => {
  const { reviews } = useData();
  const { currentUser } = useAuth();
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  const approvedReviews = reviews.filter((r) => r.status === 'approved');
  const avgRating = approvedReviews.length > 0 
    ? (approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length).toFixed(1)
    : '5.0';

  return (
    <div className="min-h-screen bg-[#FFF9F0] pt-28 pb-20">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-14 space-y-4">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#790D25]/10 border border-[#B8863B]/30 text-[#790D25] text-xs font-semibold uppercase tracking-widest">
          <Star className="w-3.5 h-3.5 text-[#B8863B] fill-[#B8863B]" />
          <span>Blessings & Words of Love</span>
        </span>

        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#4B0718]">
          Client Testimonials & <span className="gold-gradient-text">Experiences</span>
        </h1>

        <p className="text-xs sm:text-sm text-stone-600 max-w-xl mx-auto leading-relaxed">
          Every celebration is sacred to us. Read authentic stories from families who trusted Reetti Riwaaj with their most cherished wedding milestones.
        </p>

        {/* Rating KPI Card */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-6">
          <div className="p-4 px-6 rounded-2xl bg-[#F7EBDD] border border-[#B8863B]/30 flex items-center gap-4">
            <div className="text-3xl font-serif font-bold text-[#790D25]">{avgRating}</div>
            <div className="text-left">
              <div className="flex items-center gap-1 text-[#B8863B]">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-[#B8863B]" />
                ))}
              </div>
              <p className="text-[11px] text-stone-600 mt-0.5">
                Based on {approvedReviews.length} verified celebration reviews
              </p>
            </div>
          </div>

          <button
            onClick={() => setReviewModalOpen(true)}
            className="px-6 py-3 bg-[#790D25] hover:bg-[#4B0718] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#D6B36A]" />
            <span>Write a Review</span>
          </button>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {approvedReviews.map((review) => (
            <div
              key={review.id}
              className="relative p-8 rounded-3xl bg-[#FFF9F0] border-2 border-[#B8863B]/25 hover:border-[#B8863B]/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <Quote className="w-8 h-8 text-[#B8863B]/20 absolute top-6 right-6 pointer-events-none" />

              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-[#B8863B]">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#B8863B]" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-serif italic">
                  "{review.reviewText}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#B8863B]/20 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-[#4B0718]">
                    {review.customerName}
                  </h4>
                  {review.eventContext && (
                    <p className="text-[11px] text-[#B8863B] font-medium">
                      {review.eventContext}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1 text-[11px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  <CheckCircle className="w-3 h-3 text-emerald-600" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Moderation Policy Notice */}
        <div className="mt-12 p-4 rounded-xl bg-[#F7EBDD]/60 border border-[#B8863B]/20 text-center text-xs text-stone-600 flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#790D25]" />
          <span>All submitted client reviews undergo editorial verification before being published on our official website.</span>
        </div>
      </div>

      <ReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
      />

    </div>
  );
};
