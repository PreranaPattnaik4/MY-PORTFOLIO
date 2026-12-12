import React, { useState } from 'react';
import { PlateVariant } from '../data/creativeData';

export const PetalsStudioLogo: React.FC<{ darkSurface?: boolean; size?: 'sm' | 'md' | 'lg' }> = ({
  darkSurface = false,
  size = 'md',
}) => {
  const petalSize = size === 'lg' ? 'w-20 h-14' : size === 'sm' ? 'w-12 h-9' : 'w-16 h-12';
  const wordSize = size === 'lg' ? 'text-3xl md:text-4xl' : size === 'sm' ? 'text-xl' : 'text-2xl md:text-3xl';
  const subSize = size === 'lg' ? 'text-[11px] tracking-[0.28em]' : 'text-[10px] tracking-[0.24em]';

  return (
    <div className="inline-flex flex-col items-center text-center select-none">
      {/* Official Watercolor Multicolored Petal Emblem */}
      <svg viewBox="0 0 120 76" className={`${petalSize} mb-1.5`} fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="petalRose" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#F5C6C0" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#D67C74" stopOpacity="0.72" />
          </radialGradient>
          <radialGradient id="petalCopper" cx="50%" cy="40%" r="70%">
            <stop offset="0%" stopColor="#F0CFA8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#C47849" stopOpacity="0.78" />
          </radialGradient>
          <radialGradient id="petalSage" cx="50%" cy="40%" r="70%">
            <stop offset="0%" stopColor="#B8D4C2" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#5F7E6A" stopOpacity="0.78" />
          </radialGradient>
          <radialGradient id="petalLavender" cx="50%" cy="40%" r="70%">
            <stop offset="0%" stopColor="#D8CBE8" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#8E79A8" stopOpacity="0.72" />
          </radialGradient>
          <radialGradient id="petalAqua" cx="50%" cy="40%" r="70%">
            <stop offset="0%" stopColor="#C6E4E2" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#5D9B96" stopOpacity="0.74" />
          </radialGradient>
        </defs>
        {/* Layered translucent watercolor petals fanning upward */}
        <path d="M60 66 C32 52, 16 30, 28 16 C40 6, 56 28, 60 66Z" fill="url(#petalLavender)" />
        <path d="M60 66 C88 52, 104 30, 92 16 C80 6, 64 28, 60 66Z" fill="url(#petalAqua)" />
        <path d="M60 66 C40 44, 34 16, 48 8 C60 4, 62 32, 60 66Z" fill="url(#petalRose)" />
        <path d="M60 66 C80 44, 86 16, 72 8 C60 4, 58 32, 60 66Z" fill="url(#petalSage)" />
        <path d="M60 66 C48 38, 52 10, 60 4 C68 10, 72 38, 60 66Z" fill="url(#petalCopper)" />
        {/* Delicate stem vein */}
        <path d="M60 68 V24" stroke={darkSurface ? '#FAF8F4' : '#4E544F'} strokeOpacity="0.32" strokeWidth="1" />
      </svg>

      {/* PETALS Wordmark */}
      <span
        className={`font-display font-semibold tracking-[0.14em] uppercase leading-none ${wordSize} ${
          darkSurface ? 'text-[#FAF8F4]' : 'text-[#11241C]'
        }`}
      >
        PETALS
      </span>

      {/* Copper CREATIVE STUDIO lettering beneath */}
      <span className={`mt-1.5 font-sans font-semibold uppercase text-[#B46B43] leading-none ${subSize}`}>
        CREATIVE STUDIO
      </span>
    </div>
  );
};

export const CustomArtworkPlate: React.FC<{
  variant: PlateVariant;
  title?: string;
  className?: string;
}> = ({ variant, title, className = '' }) => {
  switch (variant) {
    case 'flora':
    case 'kindness':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#F4EFE6] flex items-center justify-center p-6 ${className}`}>
          <svg viewBox="0 0 440 440" className="w-full h-full max-h-[340px]" fill="none" aria-hidden="true">
            <circle cx="220" cy="210" r="148" fill="#E4ECE4" fillOpacity="0.7" />
            <path d="M220 340 C220 265, 215 190, 224 105" stroke="#5F7367" strokeWidth="1.8" />
            <path d="M220 250 C170 232, 152 192, 186 172 C208 190, 218 220, 220 250Z" fill="#7D9984" fillOpacity="0.35" stroke="#5F7367" />
            <path d="M221 210 C272 190, 290 150, 256 130 C234 148, 224 180, 221 210Z" fill="#D9A394" fillOpacity="0.35" stroke="#B46B43" />
            <circle cx="224" cy="96" r="24" fill="#F2D0C7" fillOpacity="0.6" stroke="#B46B43" />
            <path d="M120 130 Q180 105 245 125 T345 110" stroke="#5F7367" strokeOpacity="0.3" strokeDasharray="3 5" />
            <text x="220" y="395" textAnchor="middle" fill="#5F7367" fontSize="10" letterSpacing="3">
              {variant === 'kindness' ? 'THE LITTLE SEEDS OF KINDNESS' : 'FLORA · WHISPERS IN THE WIND'}
            </text>
          </svg>
          {title && <span className="sr-only">{title}</span>}
        </div>
      );

    case 'vespera':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#1D2523] flex items-center justify-center p-6 ${className}`}>
          <svg viewBox="0 0 440 440" className="w-full h-full max-h-[340px]" fill="none" aria-hidden="true">
            <circle cx="220" cy="195" r="128" fill="#8E7391" fillOpacity="0.16" stroke="#D9C3A3" strokeOpacity="0.35" />
            <path d="M250 112 A64 64 0 1 0 250 240 A50 50 0 1 1 250 112Z" fill="#D9C3A3" fillOpacity="0.72" />
            <path d="M150 325 C165 255, 190 218, 220 218 C250 218, 275 255, 290 325" stroke="#FAF8F4" strokeOpacity="0.6" strokeWidth="1.5" />
            <circle cx="220" cy="196" r="22" stroke="#FAF8F4" strokeOpacity="0.6" />
            <text x="220" y="390" textAnchor="middle" fill="#D9C3A3" fontSize="10" letterSpacing="3">
              VESPERA · TWILIGHT CHARACTER STUDY
            </text>
          </svg>
        </div>
      );

    case 'aura':
    case 'affirmations':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#F5EDF0] flex items-center justify-center p-6 ${className}`}>
          <svg viewBox="0 0 440 440" className="w-full h-full max-h-[340px]" fill="none" aria-hidden="true">
            <circle cx="220" cy="200" r="140" fill="#E9C5C7" fillOpacity="0.35" />
            <circle cx="220" cy="200" r="95" stroke="#7F8FA6" strokeOpacity="0.45" strokeDasharray="4 6" />
            <path d="M220 95 L230 170 L305 180 L230 190 L220 265 L210 190 L135 180 L210 170 Z" fill="#FAF8F4" stroke="#B46B43" strokeOpacity="0.65" />
            <circle cx="145" cy="125" r="4" fill="#7F8FA6" fillOpacity="0.55" />
            <circle cx="300" cy="130" r="5" fill="#B46B43" fillOpacity="0.5" />
            <circle cx="290" cy="275" r="4" fill="#7F8FA6" fillOpacity="0.55" />
            <text x="220" y="390" textAnchor="middle" fill="#6E5A67" fontSize="10" letterSpacing="3">
              {variant === 'affirmations' ? 'I BELIEVE IN ME · DREAMERS' : 'AURA · STARBERRY SKIES'}
            </text>
          </svg>
        </div>
      );

    case 'rubi':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#F3EAE2] flex items-center justify-center p-6 ${className}`}>
          <svg viewBox="0 0 440 440" className="w-full h-full max-h-[340px]" fill="none" aria-hidden="true">
            <polygon points="220,76 320,176 220,316 120,176" fill="#9E3B33" fillOpacity="0.16" stroke="#9E3B33" strokeOpacity="0.65" />
            <polygon points="220,108 286,176 220,280 154,176" stroke="#B46B43" strokeOpacity="0.7" />
            <circle cx="220" cy="176" r="24" fill="#9E3B33" fillOpacity="0.25" stroke="#1C2621" strokeOpacity="0.45" />
            <text x="220" y="390" textAnchor="middle" fill="#9E3B33" fontSize="10" letterSpacing="3">
              RUBI · CHARACTER PALETTE &amp; SILHOUETTE
            </text>
          </svg>
        </div>
      );

    case 'alora':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#E5F0EE] flex items-center justify-center p-6 ${className}`}>
          <svg viewBox="0 0 440 440" className="w-full h-full max-h-[340px]" fill="none" aria-hidden="true">
            <circle cx="220" cy="195" r="136" fill="#5A9E96" fillOpacity="0.14" stroke="#5A9E96" strokeOpacity="0.45" />
            <path d="M95 255 Q160 220 220 255 T345 255" stroke="#5A9E96" strokeWidth="1.6" />
            <path d="M115 280 Q170 252 220 280 T325 280" stroke="#93512E" strokeOpacity="0.45" strokeWidth="1.3" />
            <path d="M220 110 C196 155, 198 205, 220 255 C242 205, 244 155, 220 110Z" fill="#5A9E96" fillOpacity="0.28" stroke="#11241C" strokeOpacity="0.55" />
            <circle cx="220" cy="145" r="15" fill="#F2C6BD" fillOpacity="0.75" stroke="#93512E" strokeOpacity="0.6" />
            <text x="220" y="390" textAnchor="middle" fill="#11241C" fontSize="10" letterSpacing="3">
              ALORA · THE LITTLE MERMAID
            </text>
          </svg>
        </div>
      );

    case 'dottie':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#FAF4EB] flex items-center justify-center p-6 ${className}`}>
          <svg viewBox="0 0 440 440" className="w-full h-full max-h-[340px]" fill="none" aria-hidden="true">
            <circle cx="220" cy="195" r="138" fill="#F2D7A4" fillOpacity="0.24" />
            {/* Dottie Pencil centerpiece */}
            <rect x="204" y="110" width="32" height="165" rx="4" fill="#F4C768" stroke="#11241C" strokeWidth="1.5" />
            <polygon points="204,110 236,110 220,76" fill="#F5DFC4" stroke="#11241C" strokeWidth="1.5" />
            <polygon points="215,87 225,87 220,76" fill="#181B19" />
            <rect x="204" y="260" width="32" height="18" rx="3" fill="#E8939A" stroke="#11241C" strokeWidth="1.4" />
            {/* 4 Crayon companions: Berry Pink, Bun Black, Bloo Blue, Sunny Yellow */}
            <rect x="114" y="168" width="22" height="106" rx="4" fill="#D96B8A" fillOpacity="0.85" stroke="#11241C" strokeOpacity="0.6" />
            <rect x="152" y="152" width="22" height="122" rx="4" fill="#2E3230" fillOpacity="0.88" stroke="#11241C" strokeOpacity="0.6" />
            <rect x="266" y="152" width="22" height="122" rx="4" fill="#4A86B8" fillOpacity="0.85" stroke="#11241C" strokeOpacity="0.6" />
            <rect x="304" y="168" width="22" height="106" rx="4" fill="#F0C04E" fillOpacity="0.88" stroke="#11241C" strokeOpacity="0.6" />
            <text x="220" y="390" textAnchor="middle" fill="#93512E" fontSize="10" letterSpacing="3">
              DOTTIE PENCIL &amp; THE CRAYONS
            </text>
          </svg>
        </div>
      );

    case 'pip':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#F5EFE6] flex items-center justify-center p-6 ${className}`}>
          <svg viewBox="0 0 440 440" className="w-full h-full max-h-[340px]" fill="none" aria-hidden="true">
            <circle cx="220" cy="198" r="136" fill="#E4ECE4" fillOpacity="0.68" />
            <circle cx="220" cy="186" r="64" fill="#D47A42" fillOpacity="0.34" stroke="#93512E" strokeWidth="1.6" />
            <path d="M262 215 C318 205, 326 128, 278 106 C250 96, 238 135, 256 168" fill="#D47A42" fillOpacity="0.28" stroke="#93512E" strokeWidth="1.6" />
            <ellipse cx="220" cy="216" rx="34" ry="26" fill="#FAF5EA" fillOpacity="0.85" />
            <path d="M194 218 Q220 236 246 218" stroke="#2B241F" strokeWidth="1.5" />
            <ellipse cx="220" cy="236" rx="8" ry="10" fill="#7A4B2A" stroke="#2B241F" strokeWidth="1.2" />
            <text x="220" y="390" textAnchor="middle" fill="#5F7367" fontSize="10" letterSpacing="3">
              PIP · WOODLAND SQUIRREL COMPANION
            </text>
          </svg>
        </div>
      );

    case 'konark':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#EFE2CE] flex items-center justify-center p-6 ${className}`}>
          <svg viewBox="0 0 440 360" className="w-full h-full max-h-[300px]" fill="none" aria-hidden="true">
            <circle cx="220" cy="165" r="105" stroke="#8C4A27" strokeWidth="2.5" />
            <circle cx="220" cy="165" r="88" stroke="#B46B43" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="220" cy="165" r="22" fill="#B46B43" fillOpacity="0.25" stroke="#8C4A27" strokeWidth="2" />
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const x1 = 220 + Math.cos(angle) * 22;
              const y1 = 165 + Math.sin(angle) * 22;
              const x2 = 220 + Math.cos(angle) * 105;
              const y2 = 165 + Math.sin(angle) * 105;
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8C4A27" strokeWidth="1.5" />;
            })}
            <text x="220" y="320" textAnchor="middle" fill="#8C4A27" fontSize="10" letterSpacing="3">
              KONARK SUN TEMPLE · CHARIOT WHEEL
            </text>
          </svg>
        </div>
      );

    case 'odisha':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#F4E9DC] flex items-center justify-center p-6 ${className}`}>
          <svg viewBox="0 0 440 360" className="w-full h-full max-h-[300px]" fill="none" aria-hidden="true">
            <rect x="60" y="45" width="320" height="230" stroke="#9E3B33" strokeWidth="2" />
            <rect x="74" y="59" width="292" height="202" stroke="#C88A2E" strokeWidth="1.2" strokeDasharray="5 4" />
            {/* Lotus motif */}
            <path d="M220 96 C200 135, 198 180, 220 218 C242 180, 240 135, 220 96Z" fill="#9E3B33" fillOpacity="0.22" stroke="#9E3B33" />
            <path d="M220 218 C178 195, 165 152, 185 128 C202 150, 212 185, 220 218Z" fill="#C88A2E" fillOpacity="0.22" stroke="#8C4A27" />
            <path d="M220 218 C262 195, 275 152, 255 128 C238 150, 228 185, 220 218Z" fill="#5F7367" fillOpacity="0.25" stroke="#11241C" />
            <text x="220" y="320" textAnchor="middle" fill="#8C4A27" fontSize="10" letterSpacing="3">
              ODISHA CRAFTS &amp; PATTACHITRA MOTIFS
            </text>
          </svg>
        </div>
      );

    case 'dance':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#221A17] flex items-center justify-center p-6 ${className}`}>
          <svg viewBox="0 0 440 360" className="w-full h-full max-h-[300px]" fill="none" aria-hidden="true">
            <circle cx="220" cy="165" r="105" stroke="#D9C3A3" strokeOpacity="0.32" />
            <path d="M220 82 C205 118, 245 142, 218 185 C195 220, 238 242, 218 268" stroke="#D9C3A3" strokeWidth="2" strokeLinecap="round" />
            <path d="M168 145 Q220 115 272 145" stroke="#B46B43" strokeWidth="2" />
            <circle cx="220" cy="72" r="11" stroke="#D9C3A3" strokeWidth="1.5" />
            <text x="220" y="320" textAnchor="middle" fill="#D9C3A3" fontSize="10" letterSpacing="3">
              CLASSICAL DANCE · ODISSI RHYTHM
            </text>
          </svg>
        </div>
      );

    case 'pickthelooks':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#EFE6DA] flex items-center justify-center p-6 ${className}`}>
          <svg viewBox="0 0 480 320" className="w-full h-full max-h-[260px]" fill="none" aria-hidden="true">
            <rect x="45" y="32" width="175" height="236" fill="#FAF8F4" stroke="#B46B43" strokeOpacity="0.35" />
            <rect x="242" y="32" width="192" height="110" fill="#9E3B33" fillOpacity="0.14" stroke="#9E3B33" strokeOpacity="0.3" />
            <rect x="242" y="158" width="192" height="110" fill="#11241C" fillOpacity="0.08" stroke="#11241C" strokeOpacity="0.2" />
            <text x="132" y="148" textAnchor="middle" fill="#11241C" fontSize="14" fontFamily="Georgia, serif" fontWeight="600">
              PICK THE LOOKS
            </text>
            <text x="132" y="170" textAnchor="middle" fill="#93512E" fontSize="9" letterSpacing="2">
              ETHNIC · ELEGANT · TIMELESS
            </text>
            <text x="338" y="92" textAnchor="middle" fill="#9E3B33" fontSize="9" letterSpacing="2">
              TEXTILE &amp; COLOR MOODBOARD
            </text>
            <text x="338" y="218" textAnchor="middle" fill="#11241C" fontSize="9" letterSpacing="2">
              EDITORIAL INSTAGRAM LAYOUTS
            </text>
          </svg>
        </div>
      );

    case 'canva':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#F2ECE3] flex items-center justify-center p-6 ${className}`}>
          <svg viewBox="0 0 480 320" className="w-full h-full max-h-[260px]" fill="none" aria-hidden="true">
            {[0, 1, 2].map((col) =>
              [0, 1].map((row) => (
                <g key={`${col}-${row}`} transform={`translate(${88 + col * 120}, ${56 + row * 105})`}>
                  <rect x="0" y="0" width="84" height="84" rx="10" fill="#FAF8F4" stroke="#5F7367" strokeOpacity="0.25" />
                  <circle cx="42" cy="42" r="20" fill={col === 1 ? '#B46B43' : '#5F7367'} fillOpacity="0.22" />
                  <path d="M42 24 C32 36, 32 48, 42 60 C52 48, 52 36, 42 24Z" stroke="#11241C" strokeOpacity="0.55" />
                </g>
              ))
            )}
            <text x="240" y="295" textAnchor="middle" fill="#5F7367" fontSize="9" letterSpacing="3">
              WATERCOLOR STICKERS · PATTERNS · TEMPLATES
            </text>
          </svg>
        </div>
      );

    case 'creativity_book':
    case 'storybook_spread':
    default:
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#F1EDE4] flex items-center justify-center p-6 ${className}`}>
          <svg viewBox="0 0 480 340" className="w-full h-full max-h-[280px]" fill="none" aria-hidden="true">
            <rect x="55" y="42" width="185" height="236" fill="#FAF8F4" stroke="#11241C" strokeOpacity="0.16" />
            <rect x="240" y="42" width="185" height="236" fill="#FAF8F4" stroke="#11241C" strokeOpacity="0.16" />
            <circle cx="147" cy="145" r="46" fill="#5F7367" fillOpacity="0.16" stroke="#5F7367" />
            <path d="M147 185 V105" stroke="#B46B43" strokeWidth="1.5" />
            <line x1="270" y1="108" x2="390" y2="108" stroke="#11241C" strokeOpacity="0.24" strokeWidth="2" />
            <line x1="270" y1="130" x2="375" y2="130" stroke="#11241C" strokeOpacity="0.18" strokeWidth="2" />
            <line x1="270" y1="152" x2="385" y2="152" stroke="#11241C" strokeOpacity="0.18" strokeWidth="2" />
            <text x="240" y="314" textAnchor="middle" fill="#5F7367" fontSize="9" letterSpacing="3">
              ILLUSTRATED BOOK SPREAD &amp; LAYOUT
            </text>
          </svg>
        </div>
      );
  }
};

export const EditorialImage: React.FC<{
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  plateVariant?: PlateVariant;
}> = ({ src, alt, className = '', fallbackTitle, plateVariant = 'botanical' }) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className={`relative w-full h-full overflow-hidden ${className}`}>
        <CustomArtworkPlate variant={plateVariant} title={fallbackTitle} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
