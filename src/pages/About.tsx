/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Sparkles, 
  Heart, 
  Crown, 
  Clock, 
  CheckCircle2, 
  Languages, 
  ArrowRight,
  ShieldCheck,
  Briefcase,
  Wrench,
  Code2,
  Mail,
  Phone,
  Calendar,
  Layers,
  Star
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo.tsx';
import { useData } from '../context/DataContext.tsx';

interface AboutProps {
  onOpenEnquiryModal: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenEnquiryModal }) => {
  const { siteContent, settings } = useData();
  const [langTab, setLangTab] = useState<'both' | 'en' | 'hi'>('both');

  const timelineSteps = siteContent?.aboutPage?.timeline && siteContent.aboutPage.timeline.length > 0
    ? siteContent.aboutPage.timeline
    : [
        {
          id: 'time-1',
          step: '01',
          title: 'The Sacred Roka & Sagan',
          desc: 'Beginning the auspicious journey with customized shagun envelopes, dry fruit baskets, and engagement ring platters.',
          icon: '💍'
        },
        {
          id: 'time-2',
          step: '02',
          title: 'Vibrant Haldi & Genda Phool',
          desc: 'Drenching your terrace or courtyard with fresh yellow marigold curtains, brass urli centerpieces, and floral chadas.',
          icon: '🌼'
        },
        {
          id: 'time-3',
          step: '03',
          title: 'Joyful Intimate Mehendi',
          desc: 'Styling colorful floor mattress bolsters, brass lanterns, quirky photobooth frames, and evening fairy lighting.',
          icon: '🌿'
        },
        {
          id: 'time-4',
          step: '04',
          title: 'The Royal Bridal Trousseau',
          desc: 'Bespoke packing of sarees, bridal lehengas, footwear, and cosmetics into antique gold-bordered velvet trays.',
          icon: '🎁'
        }
      ];

  const teamMembers = siteContent?.aboutPage?.team && siteContent.aboutPage.team.length > 0
    ? siteContent.aboutPage.team
    : [
        {
          id: 'team-1',
          role: 'Founder',
          title: 'Founder & Creative Director',
          hindiRole: 'संस्थापक एवं क्रिएटिव डायरेक्टर',
          name: 'Jyoti Aggarwal',
          initials: 'JA',
          quote: '“Bringing royal banquet-grade aesthetics into the intimacy of family homes.”',
          bio: 'The creative visionary behind Reetti Riwaaj. Driven by a deep reverence for Indian cultural heritage, she conceptualized Reetti Riwaaj to democratize luxury decor and trousseau presentation without banquet hall markups.',
          skills: ['Bespoke Trousseau Design', 'Traditional Heritage Aesthetics', 'Creative Styling'],
          badgeColor: 'bg-[#790D25] text-white',
          icon: 'Crown'
        },
        {
          id: 'team-2',
          role: 'Manager',
          title: 'Operations & Client Relations Manager',
          hindiRole: 'प्रबंधक (ऑपरेशंस एवं क्लाइंट रिलेशन)',
          name: 'Aarav Singhania',
          initials: 'AS',
          quote: '“Flawless timelines, clear communication, and total peace of mind for families.”',
          bio: 'The organizational backbone of Reetti Riwaaj. Coordinates client consultations, event delivery schedules, customized packages, and vendor logistics.',
          skills: ['Client Concierge', 'Logistics & Timelines', 'Vendor Synchronization'],
          badgeColor: 'bg-[#B8863B] text-white',
          icon: 'Briefcase'
        },
        {
          id: 'team-3',
          role: 'Executor',
          title: 'On-Site Production & Execution Lead',
          hindiRole: 'मुख्य निष्पादक (ऑन-साइट प्रोडक्शन हेड)',
          name: 'Vikas Mehra',
          initials: 'VM',
          quote: '“Turning living rooms and courtyards into vibrant, Instagram-worthy mandaps.”',
          bio: 'The on-ground master of ceremonies and stage setups. Leading our seasoned team of local karigars and master florists.',
          skills: ['Rapid Home Staging', 'Fresh Floral Artistry', 'Artisan Karigar Direction'],
          badgeColor: 'bg-[#4B0718] text-[#D6B36A]',
          icon: 'Wrench'
        },
        {
          id: 'team-4',
          role: 'Developer',
          title: 'Lead Platform Engineer & Digital Architect',
          hindiRole: 'मुख्य डेवलपर (डिजिटल प्लेटफॉर्म आर्किटेक्ट)',
          name: 'Mohit Aggarwal',
          initials: 'MA',
          quote: '“Crafting seamless, high-performance technology worthy of royal traditions.”',
          bio: 'Architect of the digital ecosystem powering Reetti Riwaaj. Designed the full-stack architecture with React 19, Vite, real-time Google Sheets cloud sync, zero-trust admin security, and responsive UI.',
          skills: ['React 19 & Vite Stack', 'Cloud Database Architecture', 'Zero-Trust Admin Security'],
          badgeColor: 'bg-[#1E293B] text-[#D6B36A]',
          icon: 'Code2'
        }
      ];

  return (
    <div className="min-h-screen bg-[#FFF9F0] pt-28 pb-20">
      
      {/* Hero Header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#790D25]/10 border border-[#B8863B]/30 text-[#790D25] text-xs font-semibold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 text-[#B8863B]" />
          <span>{siteContent?.aboutPage?.badge || 'Our Roots & Story'}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#4B0718]">
          {siteContent?.aboutPage?.title ? (
            siteContent.aboutPage.title
          ) : (
            <>Celebrating Traditions, <span className="gold-gradient-text">Crafting Memories</span></>
          )}
        </h1>

        <p className="font-hindi text-base sm:text-xl text-[#790D25] font-medium">
          {siteContent?.aboutPage?.subtitle || `"${settings.secondaryTagline}"`}
        </p>

        {/* Language Presentation Toggle */}
        <div className="pt-2 flex items-center justify-center gap-2">
          <div className="inline-flex p-1 bg-[#F7EBDD] rounded-xl border border-[#B8863B]/30 text-xs">
            <button
              onClick={() => setLangTab('both')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                langTab === 'both' ? 'bg-[#790D25] text-white shadow' : 'text-stone-700 hover:text-black'
              }`}
            >
              Dual (English & हिंदी)
            </button>
            <button
              onClick={() => setLangTab('en')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                langTab === 'en' ? 'bg-[#790D25] text-white shadow' : 'text-stone-700 hover:text-black'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLangTab('hi')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                langTab === 'hi' ? 'bg-[#790D25] text-white shadow' : 'text-stone-700 hover:text-black'
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Story Presentation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* English Narrative Card */}
          {(langTab === 'both' || langTab === 'en') && (
            <div className={`${langTab === 'both' ? 'lg:col-span-6' : 'lg:col-span-12'} p-8 rounded-3xl bg-[#FFF9F0] border-2 border-[#B8863B]/30 shadow-lg flex flex-col justify-between`}>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#790D25]">
                  <Crown className="w-4 h-4 text-[#B8863B]" />
                  <span>Welcome to {settings.brandName}</span>
                </div>
                
                <h2 className="font-serif text-2xl font-bold text-[#4B0718]">
                  Where Celebrations Feel Like Family
                </h2>

                <p className="text-sm text-stone-700 leading-relaxed">
                  Welcome to <strong>{settings.brandName}</strong>! We specialize in making your home weddings and celebrations truly magical and unforgettable.
                </p>

                <p className="text-sm text-stone-700 leading-relaxed">
                  {siteContent?.aboutPage?.introEnglish || 'We believe that a wedding is not just a union of two souls, but a beautiful festival filled with sacred rituals, rich traditions, and deep emotions. On this special occasion, every single gift you give and every function you host deserves that extra touch of elegance and joy!'}
                </p>

                <div className="p-5 rounded-2xl bg-[#F7EBDD]/80 border border-[#B8863B]/30 space-y-2 mt-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#790D25]">
                    Our Vision
                  </h4>
                  <p className="text-xs text-stone-700 leading-relaxed">
                    Forget the heavy budgets of massive banquet hall decorators! The mission of {settings.brandName} is to transform your intimate home functions—like Haldi, Mehendi, and Roka—into grand, Instagram-worthy celebrations without breaking the bank.
                  </p>
                  <p className="text-xs text-stone-700 leading-relaxed">
                    From the vibrant yellow hues of your home Haldi to the premium boutique packaging of the bridal trousseau, we handle everything with love and absolute perfection. You focus on welcoming your guests, and leave all the decor and packaging worries to us!
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#B8863B]/20 flex items-center justify-between text-xs text-stone-500">
                <span>Intimate Home Focus</span>
                <span className="font-serif italic text-[#B8863B]">{settings.primaryTagline}</span>
              </div>
            </div>
          )}

          {/* Hindi Narrative Card */}
          {(langTab === 'both' || langTab === 'hi') && (
            <div className={`${langTab === 'both' ? 'lg:col-span-6' : 'lg:col-span-12'} p-8 rounded-3xl bg-gradient-to-br from-[#FFF9F0] to-[#F7EBDD] border-2 border-[#B8863B]/30 shadow-lg flex flex-col justify-between font-hindi`}>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#790D25]">
                  <Sparkles className="w-4 h-4 text-[#B8863B]" />
                  <span>{settings.hindiName} की जुबानी</span>
                </div>

                <h2 className="text-2xl font-bold text-[#4B0718]">
                  {settings.hindiName} में आपका स्वागत है!
                </h2>

                <p className="text-sm text-stone-800 leading-relaxed">
                  {settings.hindiName} में हम आपके घर की शादियों और उत्सवों को और भी ज्यादा यादगार और खूबसूरत बनाने का काम करते हैं।
                </p>

                <p className="text-sm text-stone-800 leading-relaxed">
                  {siteContent?.aboutPage?.introHindi || 'हमारा मानना है कि शादी सिर्फ दो लोगों का मिलन नहीं, बल्कि रिवाजों, परंपराओं और ढेर सारे जज्बातों का एक बहुत प्यारा त्योहार है। इस पावन अवसर पर आपके हर एक तोहफे और हर एक फंक्शन में वो खास रौनक होनी ही चाहिए!'}
                </p>

                <div className="p-5 rounded-2xl bg-white/70 border border-[#B8863B]/30 space-y-2 mt-4">
                  <h4 className="text-xs font-bold tracking-wider text-[#790D25]">
                    हमारी सोच (Our Vision)
                  </h4>
                  <p className="text-xs text-stone-800 leading-relaxed font-semibold">
                    बड़े बैंक्वेट हॉल्स के लाखों रुपये वसूलने वाले डेकोरेटर्स के चक्कर छोड़िए!
                  </p>
                  <p className="text-xs text-stone-800 leading-relaxed">
                    {settings.hindiName} का मकसद है आपके घर के फंक्शंस (जैसे हल्दी, मेहंदी और रोका) को बिना बड़े खर्चे के एकदम ग्रैंड, रॉयल और प्रीमियम लुक देना।
                  </p>
                  <p className="text-xs text-[#790D25] leading-relaxed font-medium">
                    "{settings.secondaryTagline}" – हर एक चीज को हम बहुत ही प्यार और नए अंदाज से सजाते हैं।
                  </p>
                  <p className="text-xs text-stone-800 leading-relaxed">
                    आप अपने घर में आने वाले मेहमानों का स्वागत कीजिए, और तैयारियों की सारी चिंता हम पर छोड़ दीजिए!
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#B8863B]/20 flex items-center justify-between text-xs text-stone-500">
                <span>शुद्ध देशी अंदाज, मॉडर्न फिनिश</span>
                <span className="text-[#B8863B] font-bold">{settings.primaryTagline}</span>
              </div>
            </div>
          )}

        </div>

        {/* ============================================================ */}
        {/* SECTION: MEET OUR CORE LEADERSHIP & CRAFT TEAM */}
        {/* ============================================================ */}
        <div className="space-y-10 pt-4">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#790D25]/10 border border-[#B8863B]/30 text-[#790D25] text-xs font-semibold uppercase tracking-widest">
              <Crown className="w-3.5 h-3.5 text-[#B8863B]" />
              <span>The Pillars Behind Every Celebration</span>
            </div>
            
            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#4B0718]">
              Meet the {settings.brandName} Leadership & Craft Team
            </h3>
            
            <p className="font-hindi text-sm text-[#790D25] font-semibold">
              कला, प्रबंधन, ज़मीनी कारीगरी और तकनीक — एक सूत्र में बंधे
            </p>
            
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Every flawless Haldi setup, designer trousseau hamper, and digital booking is backed by passionate pillars working together in perfect harmony.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {teamMembers.map((member) => (
              <div 
                key={member.id || member.role}
                className="bg-white rounded-3xl p-6 border-2 border-[#B8863B]/30 hover:border-[#790D25] shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Subtle Top Gradient Card Glow */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#B8863B] via-[#D6B36A] to-[#790D25]" />
                
                <div>
                  {/* Role Badge and Avatar Header */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#790D25] to-[#4B0718] text-[#D6B36A] flex items-center justify-center font-serif text-lg font-bold shadow-md border border-[#B8863B]/40 group-hover:scale-105 transition-transform">
                      {member.initials || member.name.charAt(0)}
                    </div>
                    <div className="flex flex-col items-end">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${member.badgeColor || 'bg-[#790D25] text-white'} shadow-xs`}>
                        {member.role}
                      </span>
                      {member.hindiRole && (
                        <span className="text-[10px] font-hindi text-[#790D25] font-medium mt-0.5">
                          {member.hindiRole}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Member Identity */}
                  <div className="space-y-1 mb-3">
                    <h4 className="font-serif text-lg font-bold text-[#4B0718] group-hover:text-[#790D25] transition-colors">
                      {member.name}
                    </h4>
                    <p className="text-[11px] font-semibold text-[#B8863B] uppercase tracking-wide">
                      {member.title}
                    </p>
                  </div>

                  {/* Personal Quote */}
                  {member.quote && (
                    <p className="text-xs italic text-[#790D25] bg-[#FFF9F0] border-l-2 border-[#B8863B] pl-2.5 py-1.5 mb-3 rounded-r-lg font-serif">
                      {member.quote}
                    </p>
                  )}

                  {/* Detailed Bio */}
                  <p className="text-xs text-stone-600 leading-relaxed mb-4">
                    {member.bio}
                  </p>
                </div>

                {/* Skills / Key Responsibilities */}
                {member.skills && member.skills.length > 0 && (
                  <div className="pt-3 border-t border-stone-100">
                    <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider mb-2">
                      Core Expertise
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {member.skills.map((skill) => (
                        <span 
                          key={skill}
                          className="px-2 py-0.5 rounded-md bg-[#F7EBDD] text-[#4B0718] text-[10px] font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Visual Break Banner */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl h-80 border-2 border-[#B8863B]/40">
          <img
            src="/images/haldi_mehendi_setup_1793530653738.jpg"
            alt="Intimate Home Celebrations with Reetti Riwaaj"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#4B0718]/90 via-[#4B0718]/60 to-transparent flex items-center p-8 md:p-14">
            <div className="max-w-md text-white space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D6B36A]">
                The Magic of Home Weddings
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-bold">
                No Banquet Markup. Just Pure Joy & Aesthetics.
              </h3>
              <p className="text-xs text-stone-200">
                We transform terraces, drawing rooms, and verandas into photogenic royal courtyards.
              </p>
              <button
                onClick={onOpenEnquiryModal}
                className="mt-2 px-6 py-2.5 bg-[#B8863B] text-[#4B0718] font-bold text-xs uppercase tracking-wider rounded-lg shadow hover:bg-[#D6B36A] transition-colors"
              >
                Book Your Function
              </button>
            </div>
          </div>
        </div>

        {/* Brand Story Timeline */}
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B8863B]">
              Step-by-Step Excellence
            </span>
            <h3 className="text-3xl font-serif font-bold text-[#4B0718]">
              The {settings.brandName} Journey
            </h3>
            <p className="text-xs text-stone-600">
              How we journey alongside your family from the first auspicious shagun to the final bidaai packaging.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {timelineSteps.map((step) => (
              <div 
                key={step.id || step.step}
                className="p-6 rounded-2xl bg-[#FFF9F0] border border-[#B8863B]/30 hover:border-[#B8863B] shadow-sm hover:shadow-md transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{step.icon}</span>
                  <span className="text-xs font-mono font-bold text-[#B8863B] px-2 py-0.5 bg-[#F7EBDD] rounded">
                    {step.step}
                  </span>
                </div>
                <h4 className="font-serif text-base font-bold text-[#4B0718]">
                  {step.title}
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
