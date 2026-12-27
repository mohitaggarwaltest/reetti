/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Clock, 
  Sparkles, 
  LogOut, 
  Star, 
  CheckCircle2, 
  AlertCircle, 
  Edit3, 
  Save, 
  X,
  MessageSquare
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';
import { useData } from '../context/DataContext.tsx';
import { ReviewModal } from '../components/ReviewModal.tsx';

export const UserDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, logout, updateProfile } = useAuth();
  const { enquiries, reviews } = useData();

  const [activeTab, setActiveTab] = useState<'enquiries' | 'reviews' | 'profile'>('enquiries');
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  // Edit profile state
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(currentUser?.fullName || '');
  const [editPhone, setEditPhone] = useState(currentUser?.phone || '');
  const [profileSuccess, setProfileSuccess] = useState(false);

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#FFF9F0] pt-32 pb-20 flex items-center justify-center px-4">
        <div className="text-center p-8 bg-white rounded-3xl border border-[#B8863B]/30 shadow-xl max-w-md">
          <p className="text-sm font-semibold text-[#4B0718] mb-4">Please log in to view your dashboard</p>
          <Link
            to="/login"
            className="px-6 py-2.5 bg-[#790D25] text-white text-xs font-bold uppercase rounded-lg"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  // Filter user's own enquiries and reviews
  const myEnquiries = enquiries.filter(
    (e) => e.userId === currentUser.uid || e.email === currentUser.email
  );

  const myReviews = reviews.filter(
    (r) => r.userId === currentUser.uid || r.customerName.toLowerCase() === currentUser.fullName.toLowerCase()
  );

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({ fullName: editName, phone: editPhone });
    setIsEditingProfile(false);
    setProfileSuccess(true);
    setTimeout(() => setProfileSuccess(false), 3000);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'New':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'Contacted':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'In Discussion':
        return 'bg-purple-50 text-purple-800 border-purple-200';
      case 'Confirmed':
        return 'bg-emerald-50 text-emerald-800 border-emerald-300 font-bold';
      case 'Completed':
        return 'bg-stone-100 text-stone-700 border-stone-200';
      case 'Cancelled':
        return 'bg-rose-50 text-rose-800 border-rose-200';
      default:
        return 'bg-stone-50 text-stone-700 border-stone-200';
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9F0] pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Welcome Card */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-[#4B0718] to-[#790D25] text-white border-2 border-[#B8863B]/40 shadow-xl mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#B8863B] text-[#4B0718] flex items-center justify-center text-2xl font-serif font-bold shadow-md">
              {currentUser.fullName.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-2xl md:text-3xl font-bold">
                  Namaste, {currentUser.fullName}
                </h1>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-white/20 text-[#D6B36A] rounded">
                  {currentUser.role === 'admin' ? 'Royal Administrator' : 'Valued Patron'}
                </span>
              </div>
              <p className="text-xs text-stone-300 mt-1 flex items-center gap-4">
                <span>{currentUser.email}</span>
                {currentUser.phone && <span>· {currentUser.phone}</span>}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setReviewModalOpen(true)}
              className="px-4 py-2 bg-[#B8863B] hover:bg-[#D6B36A] text-[#4B0718] text-xs font-bold uppercase rounded-lg transition-colors flex items-center gap-1.5 shadow"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Submit a Review</span>
            </button>

            <button
              onClick={async () => {
                await logout();
                navigate('/');
              }}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-[#B8863B]/30 mb-8 pb-1">
          <button
            onClick={() => setActiveTab('enquiries')}
            className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-t-xl transition-colors ${
              activeTab === 'enquiries'
                ? 'bg-[#790D25] text-white shadow'
                : 'text-[#4B0718] hover:bg-[#F7EBDD]'
            }`}
          >
            My Enquiries ({myEnquiries.length})
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-t-xl transition-colors ${
              activeTab === 'reviews'
                ? 'bg-[#790D25] text-white shadow'
                : 'text-[#4B0718] hover:bg-[#F7EBDD]'
            }`}
          >
            My Reviews ({myReviews.length})
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-t-xl transition-colors ${
              activeTab === 'profile'
                ? 'bg-[#790D25] text-white shadow'
                : 'text-[#4B0718] hover:bg-[#F7EBDD]'
            }`}
          >
            Edit Profile
          </button>
        </div>

        {/* TAB 1: MY ENQUIRIES */}
        {activeTab === 'enquiries' && (
          <div className="space-y-4">
            {myEnquiries.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-[#B8863B]/30 p-8 space-y-3">
                <Calendar className="w-10 h-10 text-[#B8863B] mx-auto opacity-70" />
                <h3 className="font-serif text-lg font-bold text-[#4B0718]">No Enquiries Found</h3>
                <p className="text-xs text-stone-500 max-w-sm mx-auto">
                  You haven't submitted any celebration decoration or trousseau enquiries yet.
                </p>
                <Link
                  to="/services"
                  className="inline-block mt-2 px-5 py-2 bg-[#790D25] text-white text-xs font-semibold rounded-lg"
                >
                  Explore Services & Inquire
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {myEnquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="p-6 rounded-2xl bg-white border border-[#B8863B]/30 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-6"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full border ${getStatusBadge(enq.status)}`}>
                          Status: {enq.status}
                        </span>
                        <span className="text-xs text-stone-400">
                          {new Date(enq.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                      </div>

                      <h3 className="font-serif text-lg font-bold text-[#4B0718]">
                        {enq.service}
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-1 gap-x-4 text-xs text-stone-600">
                        <p><strong>Event:</strong> {enq.eventType}</p>
                        <p><strong>Date:</strong> {enq.eventDate}</p>
                        <p><strong>Location:</strong> {enq.location}</p>
                      </div>

                      {enq.message && (
                        <p className="text-xs text-stone-500 italic bg-[#F7EBDD]/50 p-2.5 rounded-lg border border-[#B8863B]/20">
                          "{enq.message}"
                        </p>
                      )}

                      {enq.adminNotes && (
                        <div className="text-xs text-[#790D25] bg-[#790D25]/5 p-2.5 rounded-lg border border-[#790D25]/20">
                          <strong>Note from Reetti Riwaaj Team:</strong> {enq.adminNotes}
                        </div>
                      )}
                    </div>

                    <div className="shrink-0 flex flex-col gap-2">
                      <span className="text-xs font-semibold text-stone-600">
                        Budget: {enq.budget}
                      </span>
                      <a
                        href={`https://wa.me/919876543210?text=Hello%20Reetti%20Riwaaj,%20following%20up%20on%20my%20enquiry%20for%20${encodeURIComponent(enq.service)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-300 rounded-lg text-xs font-semibold hover:bg-emerald-100 transition-colors text-center"
                      >
                        WhatsApp Follow-up
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MY REVIEWS */}
        {activeTab === 'reviews' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs text-stone-600">
                Reviews you have shared with the community.
              </p>
              <button
                onClick={() => setReviewModalOpen(true)}
                className="px-4 py-2 bg-[#790D25] text-white text-xs font-semibold rounded-lg flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D6B36A]" />
                <span>Write New Review</span>
              </button>
            </div>

            {myReviews.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-[#B8863B]/30 p-8 space-y-3">
                <Star className="w-10 h-10 text-[#B8863B] mx-auto opacity-70" />
                <h3 className="font-serif text-lg font-bold text-[#4B0718]">No Reviews Yet</h3>
                <p className="text-xs text-stone-500 max-w-sm mx-auto">
                  Have we decorated or packaged for your wedding recently? We would love to hear your feedback!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {myReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-6 rounded-2xl bg-white border border-[#B8863B]/30 shadow-sm space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[#B8863B]">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#B8863B]" />
                        ))}
                      </div>

                      <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                        rev.status === 'approved' 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : rev.status === 'rejected'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {rev.status === 'approved' ? 'Published' : rev.status === 'pending' ? 'Pending Approval' : 'Rejected'}
                      </span>
                    </div>

                    <p className="text-xs text-stone-700 font-serif italic">
                      "{rev.reviewText}"
                    </p>

                    <div className="pt-2 border-t border-stone-100 text-[11px] text-stone-500">
                      {rev.eventContext} · {new Date(rev.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: EDIT PROFILE */}
        {activeTab === 'profile' && (
          <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl border border-[#B8863B]/35 shadow-md">
            <h3 className="font-serif text-xl font-bold text-[#4B0718] mb-4">
              Your Profile Information
            </h3>

            {profileSuccess && (
              <div className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Profile updated successfully!</span>
              </div>
            )}

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:border-[#790D25]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                  Email Address (Immutable)
                </label>
                <input
                  type="email"
                  disabled
                  value={currentUser.email}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-200 bg-stone-100 text-stone-500 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                  Phone / WhatsApp Number
                </label>
                <input
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:border-[#790D25]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B0718] mb-1">
                  Account Role
                </label>
                <div className="text-xs font-semibold text-stone-700 bg-[#F7EBDD] p-2.5 rounded-lg border border-[#B8863B]/20">
                  {currentUser.role.toUpperCase()}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#790D25] hover:bg-[#4B0718] text-white text-xs font-bold uppercase rounded-xl transition-colors shadow"
                >
                  Save Profile Changes
                </button>
              </div>
            </form>
          </div>
        )}

      </div>

      <ReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
      />

    </div>
  );
};
