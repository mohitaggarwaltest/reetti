/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Image as ImageIcon, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle, 
  Info, 
  X, 
  Sparkles,
  HelpCircle,
  Copy
} from 'lucide-react';
import { 
  isGoogleDriveUrl, 
  formatGoogleDriveUrl, 
  formatImageUrl 
} from '../utils/imageUtils.ts';

interface DriveImageInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  helpText?: string;
  aspectRatio?: 'video' | 'square' | 'portrait' | 'auto';
}

export const DriveImageInput: React.FC<DriveImageInputProps> = ({
  label,
  value,
  onChange,
  placeholder = 'Paste Google Drive link, web URL, or /images/... path',
  required = false,
  helpText,
  aspectRatio = 'auto'
}) => {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [showDriveGuide, setShowDriveGuide] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState(false);

  const isDrive = isGoogleDriveUrl(value);
  const displayUrl = formatImageUrl(value);

  // Reset image state when value changes
  useEffect(() => {
    setImgError(false);
    setImgLoaded(false);
  }, [value]);

  const handleChange = (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (isGoogleDriveUrl(trimmed)) {
      const converted = formatGoogleDriveUrl(trimmed);
      onChange(converted);
    } else {
      onChange(rawInput);
    }
  };

  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        handleChange(text);
      }
    } catch {
      // Clipboard access denied or unsupported, user can still paste manually
    }
  };

  const handleCopyConverted = () => {
    if (!value) return;
    navigator.clipboard.writeText(value);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
  };

  const getAspectClass = () => {
    switch (aspectRatio) {
      case 'video': return 'aspect-video';
      case 'square': return 'aspect-square max-h-48';
      case 'portrait': return 'aspect-[3/4] max-h-60';
      default: return 'max-h-48';
    }
  };

  return (
    <div className="space-y-2">
      {/* Label and Tips Header */}
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-[#4B0718]">
          {label} {required && <span className="text-rose-600">*</span>}
        </label>
        <button
          type="button"
          onClick={() => setShowDriveGuide(!showDriveGuide)}
          className="text-[11px] text-[#B8863B] hover:text-[#790D25] flex items-center gap-1 font-medium transition-colors"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Drive Link Guide</span>
        </button>
      </div>

      {/* Guide Callout Dropdown */}
      {showDriveGuide && (
        <div className="p-3.5 bg-gradient-to-br from-[#FFF9F0] to-[#F7EBDD] border border-[#B8863B]/40 rounded-xl text-xs space-y-2 text-stone-700 animate-in fade-in duration-200">
          <div className="flex items-center justify-between font-bold text-[#790D25]">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#B8863B]" />
              How to add images using Google Drive:
            </span>
            <button
              type="button"
              onClick={() => setShowDriveGuide(false)}
              className="text-stone-400 hover:text-black p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <ol className="list-decimal pl-4 space-y-1 text-[11px] leading-relaxed">
            <li>Open your photo in <strong>Google Drive</strong>.</li>
            <li>Click <strong>Share</strong> (or right-click → Share).</li>
            <li>Under <em>General Access</em>, change from <strong>Restricted</strong> to <strong>&ldquo;Anyone with the link&rdquo;</strong> (Viewer).</li>
            <li>Click <strong>Copy Link</strong> and paste it directly into this input box.</li>
          </ol>
          <p className="text-[10px] text-stone-500 italic bg-white/70 p-2 rounded-lg border border-[#B8863B]/20">
            Reetti Riwaaj automatically converts your Drive link into a direct high-speed image stream URL.
          </p>
        </div>
      )}

      {/* Input Field with Quick Actions */}
      <div className="relative flex items-center">
        <div className="absolute left-3 text-stone-400 pointer-events-none">
          <ImageIcon className="w-4 h-4" />
        </div>
        <input
          type="text"
          required={required}
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-9 pr-20 py-2 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#790D25] focus:border-transparent bg-white shadow-xs"
        />
        <div className="absolute right-2 flex items-center gap-1">
          {value ? (
            <button
              type="button"
              onClick={() => onChange('')}
              className="p-1 text-stone-400 hover:text-stone-600 rounded-md hover:bg-stone-100"
              title="Clear input"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePasteClipboard}
              className="px-2 py-0.5 text-[10px] bg-[#F7EBDD] text-[#790D25] hover:bg-[#B8863B] hover:text-white rounded font-semibold transition-colors"
              title="Paste from clipboard"
            >
              Paste
            </button>
          )}
          {value && (
            <button
              type="button"
              onClick={handleCopyConverted}
              className="p-1 text-stone-400 hover:text-stone-700 rounded-md hover:bg-stone-100"
              title={copiedNotification ? "Copied!" : "Copy URL"}
            >
              {copiedNotification ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          )}
        </div>
      </div>

      {helpText && (
        <p className="text-[11px] text-stone-500">{helpText}</p>
      )}

      {/* Detection Badge for Google Drive */}
      {isDrive && (
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-medium">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>Google Drive link detected & ready to stream</span>
        </div>
      )}

      {/* Live Visual Preview Card */}
      {value.trim() && (
        <div className="mt-2 rounded-xl overflow-hidden border border-stone-200 bg-stone-50 p-2.5 space-y-2">
          <div className="flex items-center justify-between text-[11px] text-stone-600">
            <span className="font-semibold flex items-center gap-1">
              <span>Live Image Preview</span>
              {imgLoaded && !imgError && (
                <span className="text-emerald-600 font-normal flex items-center gap-0.5">
                  <CheckCircle2 className="w-3 h-3 inline" /> Loaded
                </span>
              )}
            </span>
            <a
              href={displayUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#790D25] hover:underline flex items-center gap-1 font-medium"
            >
              <span>Test direct URL</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className={`relative w-full rounded-lg overflow-hidden bg-stone-200 flex items-center justify-center ${getAspectClass()}`}>
            <img
              src={displayUrl}
              alt="Live thumbnail preview"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              onLoad={() => {
                setImgLoaded(true);
                setImgError(false);
              }}
              onError={() => {
                setImgError(true);
                setImgLoaded(false);
              }}
            />

            {imgError && (
              <div className="absolute inset-0 bg-stone-900/90 text-white p-3 flex flex-col items-center justify-center text-center space-y-1.5">
                <AlertCircle className="w-5 h-5 text-amber-400" />
                <p className="text-xs font-semibold text-amber-200">Unable to load image preview</p>
                <p className="text-[10px] text-stone-300 max-w-xs leading-tight">
                  If using Google Drive: Ensure General Access is set to <strong>&ldquo;Anyone with the link&rdquo;</strong> (Viewer), then re-check.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

