/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useData } from '../context/DataContext.tsx';

interface BrandLogoProps {
  variant?: 'light' | 'dark' | 'maroon';
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showTagline?: boolean;
  className?: string;
  customBrandName?: string;
  customHindiName?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'maroon',
  size = 'md',
  showTagline = false,
  className = '',
  customBrandName,
  customHindiName
}) => {
  let brandName = customBrandName;
  let hindiName = customHindiName;
  let primaryTagline = 'Shadi Aapki, Sajawat Hamari!';
  let secondaryTagline = 'घर की हल्दी से दुल्हन की पैकिंग तक';

  try {
    const data = useData();
    if (data?.settings) {
      if (!brandName) brandName = data.settings.brandName;
      if (!hindiName) hindiName = data.settings.hindiName;
      primaryTagline = data.settings.primaryTagline;
      secondaryTagline = data.settings.secondaryTagline;
    }
  } catch (e) {
    // context fallback
  }

  brandName = brandName || 'REETTI RIWAAJ';
  hindiName = hindiName || 'रीति रिवाज';

  const sizeClasses = {
    sm: { icon: 'w-8 h-8', text: 'text-sm sm:text-base', hindi: 'text-[9px] sm:text-[10px]' },
    md: { icon: 'w-10 h-10 sm:w-11 sm:h-11 xl:w-12 xl:h-12', text: 'text-base sm:text-lg xl:text-xl', hindi: 'text-[10px] sm:text-[11px] xl:text-xs' },
    lg: { icon: 'w-14 h-14 sm:w-16 sm:h-16', text: 'text-xl sm:text-2xl', hindi: 'text-xs sm:text-sm' },
    hero: { icon: 'w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28', text: 'text-3xl sm:text-4xl md:text-5xl', hindi: 'text-sm sm:text-base md:text-lg' }
  }[size];

  return (
    <div className={`inline-flex items-center gap-2.5 xl:gap-3 select-none ${className}`}>
      {/* Brand Logo Emblem */}
      <div
        className={`relative ${sizeClasses.icon} shrink-0 aspect-square rounded-full overflow-hidden bg-[#FFF9F0] flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${
          variant === 'light'
            ? 'border border-[#D6B36A]/70 shadow-lg ring-2 ring-[#D6B36A]/25'
            : 'border border-[#B8863B]/50 shadow-sm ring-1 ring-[#B8863B]/20'
        }`}
      >
        <img
          src="/logo.jpeg"
          alt={`${brandName} Logo`}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Typography Lockup */}
      <div className="flex flex-col justify-center leading-none">
        <div className="flex items-baseline gap-1.5 xl:gap-2">
          <span className={`font-serif tracking-wider font-bold whitespace-nowrap leading-none ${sizeClasses.text} ${
            variant === 'light' ? 'text-white' : 'text-[#4B0718]'
          }`}>
            {brandName}
          </span>
          <span className={`font-hindi font-medium opacity-90 whitespace-nowrap leading-none ${sizeClasses.hindi} ${
            variant === 'light' ? 'text-[#D6B36A]' : 'text-[#B8863B]'
          }`}>
            {hindiName}
          </span>
        </div>

        {showTagline && (
          <div className="flex flex-col mt-1">
            <span className="text-[11px] font-medium tracking-wide text-[#B8863B]">
              {primaryTagline}
            </span>
            <span className="text-[10px] text-stone-500 font-hindi">
              {secondaryTagline}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
