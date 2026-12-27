/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Menu, 
  X, 
  User, 
  LogOut, 
  LayoutDashboard, 
  ShieldCheck, 
  PhoneCall, 
  ChevronDown,
  Sparkles,
  MessageCircle,
  Clock,
  Calendar
} from 'lucide-react';
import { BrandLogo } from './BrandLogo.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { useData } from '../context/DataContext.tsx';

interface NavbarProps {
  onOpenEnquiryModal?: (prefilledService?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiryModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout, isAdmin } = useAuth();
  const { siteContent } = useData();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on page change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close menus on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setUserDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Our Services', path: '/services' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Reviews', path: '/reviews' },
    { label: 'Contact Us', path: '/contact' }
  ];

  const handleLogout = async () => {
    await logout();
    setUserDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate('/');
  };

  const handleOpenConsultation = () => {
    setMobileMenuOpen(false);
    if (onOpenEnquiryModal) {
      onOpenEnquiryModal();
    } else {
      navigate('/contact');
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#FFF9F0]/95 backdrop-blur-md shadow-md border-b border-[#B8863B]/25' 
          : 'bg-gradient-to-b from-[#FFF9F0]/95 via-[#FFF9F0]/85 to-transparent backdrop-blur-[2px]'
      }`}
    >
      {/* Dynamic Announcement Ribbon (Editable in Admin Panel) */}
      {siteContent?.sectionVisibility?.announcement && siteContent?.announcement?.enabled && (
        <div className="bg-gradient-to-r from-[#4B0718] via-[#790D25] to-[#4B0718] text-white py-1 px-4 text-center text-[11px] sm:text-xs border-b border-[#B8863B]/30 flex items-center justify-center gap-2">
          <span>{siteContent.announcement.text}</span>
          {siteContent.announcement.linkText && (
            <Link
              to={siteContent.announcement.linkUrl || '/contact'}
              className="underline font-semibold text-[#D6B36A] hover:text-white transition-colors ml-1"
            >
              {siteContent.announcement.linkText} →
            </Link>
          )}
        </div>
      )}

      {/* Top Navbar Bar (Fixed height across all screens) */}
      <div className="max-w-7xl mx-auto w-full px-3.5 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-2 sm:gap-4 xl:gap-8">
        
        {/* Zone 1: Brand Wordmark / Emblem */}
        <Link to="/" className="shrink-0 flex items-center group py-1" aria-label="Reetti Riwaaj Home">
          <BrandLogo size="md" variant="maroon" />
        </Link>

        {/* Zone 2: Navigation Links (Desktop - lg & up) */}
        <nav className="hidden lg:flex items-center justify-center gap-4 xl:gap-7 shrink-0">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative inline-flex items-center h-10 px-1 text-[13px] xl:text-sm tracking-wide font-medium transition-colors whitespace-nowrap group ${
                  isActive 
                    ? 'text-[#790D25] font-semibold' 
                    : 'text-[#32131C]/90 hover:text-[#790D25]'
                }`}
              >
                <span>{link.label}</span>
                {isActive ? (
                  <span className="absolute bottom-1 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#B8863B] via-[#D6B36A] to-[#790D25] rounded-full shadow-xs" />
                ) : (
                  <span className="absolute bottom-1 left-0 right-0 h-[2px] bg-[#B8863B]/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Actions (Desktop - lg & up) */}
        <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0">
          {/* Quick Consultation CTA */}
          <button
            onClick={handleOpenConsultation}
            className="flex items-center gap-1.5 px-3.5 xl:px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#790D25] to-[#4B0718] hover:from-[#8F122E] hover:to-[#5E091E] rounded-md shadow-sm hover:shadow transition-all transform hover:-translate-y-0.5 border border-[#B8863B]/30 h-9 shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D6B36A]" />
            <span className="whitespace-nowrap">Book Consultation</span>
          </button>

          {/* User Authentication state */}
          {currentUser ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 py-1.5 px-3 rounded-md bg-[#F7EBDD] hover:bg-[#ebdcc9] border border-[#B8863B]/30 text-xs font-medium text-[#4B0718] transition-colors h-9"
                aria-expanded={userDropdownOpen}
              >
                <div className="w-6 h-6 rounded-full bg-[#790D25] text-white flex items-center justify-center font-serif text-xs font-bold shrink-0">
                  {currentUser.fullName.charAt(0).toUpperCase()}
                </div>
                <span className="max-w-[100px] truncate">{currentUser.fullName}</span>
                {isAdmin && (
                  <span className="px-1.5 py-0.5 bg-[#790D25] text-[10px] text-white rounded font-bold">
                    Admin
                  </span>
                )}
                <ChevronDown className="w-3.5 h-3.5 text-[#B8863B]" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-[#FFF9F0] border border-[#B8863B]/30 rounded-xl shadow-xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-4 py-2.5 border-b border-[#B8863B]/20 bg-[#F7EBDD]/50">
                    <p className="text-xs font-bold text-[#4B0718] truncate">{currentUser.fullName}</p>
                    <p className="text-[11px] text-stone-500 truncate">{currentUser.email}</p>
                    {isAdmin && (
                      <span className="inline-block mt-1 text-[10px] font-semibold text-[#790D25] bg-[#790D25]/15 px-2 py-0.5 rounded border border-[#790D25]/20">
                        Verified Admin
                      </span>
                    )}
                  </div>

                  <Link
                    to="/dashboard"
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#32131C] hover:bg-[#F7EBDD] transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#B8863B]" />
                    <span>My Dashboard</span>
                  </Link>

                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-[#790D25] hover:bg-[#790D25]/10 transition-colors"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#790D25]" />
                      <span>Admin Control Panel</span>
                    </Link>
                  )}

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-rose-800 hover:bg-rose-50 transition-colors border-t border-[#B8863B]/20 mt-1 font-medium"
                  >
                    <LogOut className="w-4 h-4 text-rose-600" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3 py-1.5 h-9 flex items-center text-xs font-semibold text-[#4B0718] hover:text-[#790D25] hover:bg-[#F7EBDD] rounded-md transition-colors"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-3.5 py-1.5 h-9 flex items-center text-xs font-semibold text-[#B8863B] border border-[#B8863B] hover:bg-[#B8863B] hover:text-white rounded-md transition-colors whitespace-nowrap shadow-xs"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Zone 4: Mobile & Tablet Actions (< lg) */}
        <div className="flex items-center gap-1 sm:gap-2 lg:hidden shrink-0">
          {/* Quick Book Button on Mobile */}
          <button
            onClick={handleOpenConsultation}
            className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#790D25] to-[#4B0718] rounded-md shadow-xs border border-[#B8863B]/30 h-8 sm:h-9"
            title="Book Consultation"
          >
            <Sparkles className="w-3 h-3 text-[#D6B36A]" />
            <span className="hidden xs:inline sm:inline">Book</span>
          </button>

          {/* Quick Phone Call CTA */}
          <a
            href="tel:+919876543210"
            className="p-1.5 sm:p-2 text-[#790D25] hover:bg-[#F7EBDD] rounded-md transition-colors"
            title="Call Reetti Riwaaj"
            aria-label="Call Reetti Riwaaj"
          >
            <PhoneCall className="w-4 h-4 sm:w-5 sm:h-5" />
          </a>
          
          {/* Mobile Hamburger Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 sm:p-2 text-[#4B0718] hover:bg-[#F7EBDD] rounded-md focus:outline-none transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Full Navigation Drawer (Placed directly below top bar) */}
      {mobileMenuOpen && (
        <div className="lg:hidden w-full bg-[#FFF9F0] border-t border-[#B8863B]/30 shadow-2xl px-5 pt-3 pb-6 max-h-[calc(100vh-4.5rem)] overflow-y-auto animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-2">
            
            {/* Nav Links */}
            <div className="space-y-1 py-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between text-sm py-2.5 px-3.5 rounded-xl transition-all ${
                      isActive 
                        ? 'bg-[#790D25] text-white font-semibold shadow-sm' 
                        : 'text-[#32131C] hover:bg-[#F7EBDD] font-medium'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D6B36A]" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Quick Consultation Highlight Card */}
            <div className="p-3 rounded-xl bg-gradient-to-r from-[#F7EBDD] to-[#FFF9F0] border border-[#B8863B]/30 mt-1 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#4B0718] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#B8863B]" />
                  <span>Free Wedding Consultation</span>
                </p>
                <p className="text-[11px] text-stone-600">Direct tailor-made setups for home functions</p>
              </div>
              <button
                onClick={handleOpenConsultation}
                className="px-3 py-1.5 bg-[#790D25] text-white text-xs font-semibold rounded-lg shrink-0 hover:bg-[#4B0718]"
              >
                Inquire
              </button>
            </div>

            {/* User State & Quick Actions */}
            <div className="pt-3 border-t border-[#B8863B]/20 flex flex-col gap-2">
              {currentUser ? (
                <>
                  <div className="px-3.5 py-2 rounded-xl bg-[#F7EBDD]/60 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#4B0718]">{currentUser.fullName}</p>
                      <p className="text-[11px] text-stone-500">{currentUser.email}</p>
                    </div>
                    {isAdmin && (
                      <span className="text-[10px] font-bold text-[#790D25] bg-[#790D25]/15 px-2 py-0.5 rounded border border-[#790D25]/25">
                        Admin
                      </span>
                    )}
                  </div>

                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 px-3.5 rounded-xl bg-[#F7EBDD] text-xs font-semibold text-[#4B0718] flex items-center gap-2 hover:bg-[#ebdcc9] transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#B8863B]" />
                    <span>My Dashboard</span>
                  </Link>

                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-2 px-3.5 rounded-xl bg-[#790D25]/10 text-xs font-bold text-[#790D25] flex items-center gap-2 hover:bg-[#790D25]/20 transition-colors"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#790D25]" />
                      <span>Admin Control Panel</span>
                    </Link>
                  )}

                  <button
                    onClick={handleLogout}
                    className="py-2 px-3.5 rounded-xl text-xs font-semibold text-rose-700 hover:bg-rose-50 flex items-center gap-2 text-left transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 text-center text-xs font-semibold text-[#4B0718] border border-[#B8863B]/40 rounded-xl bg-white hover:bg-[#F7EBDD] transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 text-center text-xs font-semibold text-white bg-gradient-to-r from-[#790D25] to-[#4B0718] rounded-xl hover:from-[#8F122E] hover:to-[#5E091E] shadow-sm transition-colors"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>

            {/* Helpline quick dial */}
            <div className="pt-2 text-center">
              <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] text-[#790D25] font-semibold hover:underline"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp Helpline: +91 98765 43210</span>
              </a>
            </div>

          </div>
        </div>
      )}
    </header>
  );
};
