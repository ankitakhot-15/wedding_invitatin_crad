import React from 'react';

export const DharmaChakra: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="chakraGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="35%" stopColor="#E9CC87" />
        <stop offset="70%" stopColor="#D8B568" />
        <stop offset="100%" stopColor="#9C7A32" />
      </linearGradient>
    </defs>
    <circle cx="60" cy="60" r="46" stroke="url(#chakraGold)" strokeWidth="4" />
    <circle cx="60" cy="60" r="39" stroke="url(#chakraGold)" strokeWidth="1.4" strokeOpacity="0.85" />
    <circle cx="60" cy="60" r="14" stroke="url(#chakraGold)" strokeWidth="3" fill="#071B49" fillOpacity="0.55" />
    <circle cx="60" cy="60" r="5" fill="url(#chakraGold)" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
      <g key={deg} transform={`rotate(${deg} 60 60)`}>
        <path
          d="M60 46 L57.5 22 L60 17 L62.5 22 Z"
          fill="url(#chakraGold)"
        />
        <circle cx="60" cy="9" r="3" fill="url(#chakraGold)" />
        <path
          d="M55 14 Q60 11 65 14"
          stroke="url(#chakraGold)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
    ))}
  </svg>
);

export const SacredLotus: React.FC<{ className?: string; tone?: 'gold' | 'sky' }> = ({
  className = 'w-14 h-12',
  tone = 'gold',
}) => {
  const petalOuter = tone === 'sky' ? '#EAF3FA' : '#FFFFFF';
  const petalMid = tone === 'sky' ? '#8DBCE5' : '#EBD296';
  const petalCore = tone === 'sky' ? '#4D86C4' : '#D8B568';

  return (
    <svg
      viewBox="0 0 80 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lotusStroke" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#D8B568" />
          <stop offset="100%" stopColor="#9C7A32" />
        </linearGradient>
      </defs>
      {/* Outer petals */}
      <path
        d="M40 50 C22 48 10 38 7 24 C18 27 29 36 40 50Z"
        fill={petalOuter}
        stroke="url(#lotusStroke)"
        strokeWidth="1.3"
      />
      <path
        d="M40 50 C58 48 70 38 73 24 C62 27 51 36 40 50Z"
        fill={petalOuter}
        stroke="url(#lotusStroke)"
        strokeWidth="1.3"
      />
      {/* Middle petals */}
      <path
        d="M40 50 C26 44 18 31 19 16 C28 22 35 34 40 50Z"
        fill={petalMid}
        stroke="url(#lotusStroke)"
        strokeWidth="1.3"
      />
      <path
        d="M40 50 C54 44 62 31 61 16 C52 22 45 34 40 50Z"
        fill={petalMid}
        stroke="url(#lotusStroke)"
        strokeWidth="1.3"
      />
      {/* Center petal */}
      <path
        d="M40 8 C31 21 31 37 40 51 C49 37 49 21 40 8Z"
        fill={petalCore}
        stroke="url(#lotusStroke)"
        strokeWidth="1.4"
      />
      {/* Base */}
      <path
        d="M24 53 Q40 58 56 53"
        stroke="url(#lotusStroke)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="40" cy="54" r="2.6" fill="#D8B568" />
    </svg>
  );
};

export const BodhiLeaf: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 48 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M24 4 C24 4 21 12 12 18 C5 23 6 36 16 42 C20 44.5 23 48 24 53 C25 48 28 44.5 32 42 C42 36 43 23 36 18 C27 12 24 4 24 4Z"
      fill="currentColor"
      fillOpacity="0.22"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M24 10 V52 M24 22 L16 27 M24 22 L32 27 M24 31 L14 36 M24 31 L34 36 M24 39 L18 42 M24 39 L30 42"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
    />
  </svg>
);

export const BuddhistMandala: React.FC<{ className?: string }> = ({
  className = 'w-80 h-80',
}) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="120" cy="120" r="112" stroke="currentColor" strokeWidth="0.9" strokeDasharray="4 4" />
    <circle cx="120" cy="120" r="96" stroke="currentColor" strokeWidth="1.1" />
    <circle cx="120" cy="120" r="76" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 5" />
    <circle cx="120" cy="120" r="54" stroke="currentColor" strokeWidth="1" />
    <circle cx="120" cy="120" r="30" stroke="currentColor" strokeWidth="0.9" />
    {Array.from({ length: 16 }).map((_, idx) => {
      const deg = idx * 22.5;
      return (
        <g key={deg} transform={`rotate(${deg} 120 120)`}>
          <path
            d="M120 24 C115 36 115 44 120 52 C125 44 125 36 120 24Z"
            stroke="currentColor"
            strokeWidth="0.85"
            fill="currentColor"
            fillOpacity="0.08"
          />
          <path
            d="M120 66 C117 75 117 82 120 88 C123 82 123 75 120 66Z"
            stroke="currentColor"
            strokeWidth="0.8"
          />
        </g>
      );
    })}
  </svg>
);

export const TempleSilhouette: React.FC<{ className?: string }> = ({
  className = 'w-full h-36',
}) => (
  <svg
    viewBox="0 0 1200 220"
    preserveAspectRatio="none"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M0 220 L0 185 L120 185 L145 155 L175 155 L195 130 L215 155 L245 155 L270 185 L380 185 L410 140 L450 140 L485 100 L535 100 L560 72 L585 45 L600 16 L615 45 L640 72 L665 100 L715 100 L750 140 L790 140 L820 185 L930 185 L955 155 L985 155 L1005 130 L1025 155 L1055 155 L1080 185 L1200 185 L1200 220 Z"
      fill="currentColor"
    />
  </svg>
);

export const LotusDivider: React.FC<{ className?: string; dark?: boolean }> = ({
  className = '',
  dark = false,
}) => (
  <div className={`flex items-center justify-center gap-3 sm:gap-4 ${className}`} aria-hidden="true">
    <span
      className={`h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent ${
        dark ? 'to-[#D8B568]/85' : 'to-[#D8B568]/85'
      }`}
    />
    <SacredLotus className="w-9 h-7 shrink-0" tone={dark ? 'gold' : 'sky'} />
    <span
      className={`h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent ${
        dark ? 'to-[#D8B568]/85' : 'to-[#D8B568]/85'
      }`}
    />
  </div>
);

/**
 * Museum-grade Royal Blue & Antique Gold Portrait Illustration of
 * Bodhisattva Dr. Babasaheb Ambedkar for the Opening Curtain HD showcase
 * (paired with an optional uploaded custom HD image when configured).
 */
export const BabasahebAmbedkarArt: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 360 460"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Royal Blue and Gold Portrait of Dr. Babasaheb Ambedkar"
  >
    <defs>
      <radialGradient id="babaBackdrop" cx="50%" cy="38%" r="65%">
        <stop offset="0%" stopColor="#1E5299" />
        <stop offset="55%" stopColor="#0C265E" />
        <stop offset="100%" stopColor="#051234" />
      </radialGradient>
      <radialGradient id="babaHalo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F5DDA0" stopOpacity="0.85" />
        <stop offset="45%" stopColor="#D8B568" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#8DBCE5" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="babaSuit" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#163F7A" />
        <stop offset="55%" stopColor="#0B2254" />
        <stop offset="100%" stopColor="#051335" />
      </linearGradient>
      <linearGradient id="babaSkin" x1="20%" y1="0%" x2="80%" y2="100%">
        <stop offset="0%" stopColor="#E6BA95" />
        <stop offset="55%" stopColor="#CF9A72" />
        <stop offset="100%" stopColor="#A9744E" />
      </linearGradient>
      <linearGradient id="babaGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF8E2" />
        <stop offset="45%" stopColor="#D8B568" />
        <stop offset="100%" stopColor="#9A762A" />
      </linearGradient>
    </defs>

    {/* Royal Navy Sky & Luminous Halo */}
    <rect width="360" height="460" fill="url(#babaBackdrop)" />
    <circle cx="180" cy="176" r="145" fill="url(#babaHalo)" />

    {/* Sacred Ashoka / Dharma Chakra behind portrait */}
    <g opacity="0.52" stroke="url(#babaGold)">
      <circle cx="180" cy="172" r="88" strokeWidth="2.4" />
      <circle cx="180" cy="172" r="78" strokeWidth="1" strokeDasharray="3 4" />
      {Array.from({ length: 24 }).map((_, i) => (
        <line
          key={i}
          x1="180"
          y1="172"
          x2="180"
          y2="86"
          strokeWidth="1.1"
          transform={`rotate(${i * 15} 180 172)`}
        />
      ))}
    </g>

    {/* Framed Temple Archway */}
    <path
      d="M28 460 V175 C28 84 96 26 180 26 C264 26 332 84 332 175 V460"
      stroke="url(#babaGold)"
      strokeWidth="2"
      strokeOpacity="0.6"
    />

    {/* Royal Navy Suit Shoulders & Lapels */}
    <path
      d="M42 460 C46 364 96 312 180 312 C264 312 314 364 318 460 Z"
      fill="url(#babaSuit)"
      stroke="#8DBCE5"
      strokeOpacity="0.35"
      strokeWidth="1.5"
    />
    {/* Jacket Lapels */}
    <path d="M138 316 L176 410 L146 392 L120 338 Z" fill="#0E2C66" stroke="#D8B568" strokeOpacity="0.4" />
    <path d="M222 316 L184 410 L214 392 L240 338 Z" fill="#0E2C66" stroke="#D8B568" strokeOpacity="0.4" />

    {/* White Dress Shirt Collar & Royal Silk Tie */}
    <path d="M148 312 L180 342 L212 312 L198 296 L162 296 Z" fill="#FFFFFF" />
    <path d="M172 332 L188 332 L193 416 L180 434 L167 416 Z" fill="#123B70" stroke="#D8B568" strokeWidth="1.2" />
    <path d="M174 352 L186 346 M172 374 L188 368 M171 396 L189 390" stroke="#D8B568" strokeWidth="2" />
    {/* Fountain Pen Clip */}
    <rect x="230" y="378" width="5" height="24" rx="2" fill="url(#babaGold)" />

    {/* Neck */}
    <path d="M158 260 H202 V314 C202 325 158 325 158 314 Z" fill="url(#babaSkin)" />
    <path d="M158 265 Q180 282 202 265" fill="#9E6A44" opacity="0.35" />

    {/* Ears */}
    <ellipse cx="127" cy="196" rx="8" ry="16" fill="#C28C66" />
    <ellipse cx="233" cy="196" rx="8" ry="16" fill="#C28C66" />

    {/* Noble Face */}
    <path
      d="M130 176 C130 124 230 124 230 176 C230 232 210 272 180 274 C150 272 130 232 130 176 Z"
      fill="url(#babaSkin)"
    />

    {/* Hairline & Distinguished Combed Hair */}
    <path
      d="M128 174 C126 122 156 102 184 102 C214 102 234 124 232 174 C228 148 214 134 182 132 C152 132 136 146 128 174 Z"
      fill="#1B2230"
    />
    <path d="M155 112 Q184 104 214 118" stroke="#6B7EA3" strokeWidth="1.5" strokeOpacity="0.45" />

    {/* Forehead & Brows */}
    <path d="M144 166 Q158 161 170 166" stroke="#2B211C" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M190 166 Q202 161 216 166" stroke="#2B211C" strokeWidth="3.2" strokeLinecap="round" />

    {/* Eyes */}
    <ellipse cx="158" cy="182" rx="8" ry="5" fill="#FFFDF9" />
    <ellipse cx="202" cy="182" rx="8" ry="5" fill="#FFFDF9" />
    <circle cx="158" cy="182" r="3.6" fill="#1C1917" />
    <circle cx="202" cy="182" r="3.6" fill="#1C1917" />
    <circle cx="159.5" cy="180.8" r="1.2" fill="#FFFFFF" />
    <circle cx="203.5" cy="180.8" r="1.2" fill="#FFFFFF" />

    {/* Iconic Round Rim Spectacles */}
    <circle cx="157" cy="182" r="17" stroke="#221E1C" strokeWidth="2.6" fill="#8DBCE5" fillOpacity="0.1" />
    <circle cx="203" cy="182" r="17" stroke="#221E1C" strokeWidth="2.6" fill="#8DBCE5" fillOpacity="0.1" />
    <path d="M174 181 Q180 177 186 181" stroke="#221E1C" strokeWidth="2.4" />
    <line x1="129" y1="181" x2="140" y2="182" stroke="#221E1C" strokeWidth="2" />
    <line x1="220" y1="182" x2="231" y2="181" stroke="#221E1C" strokeWidth="2" />

    {/* Nose & Serene Smile */}
    <path d="M180 183 L176 212 Q180 216 186 212" stroke="#9B6744" strokeWidth="2" strokeLinecap="round" />
    <path d="M164 234 Q180 242 196 234" stroke="#854E34" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M172 246 Q180 250 188 246" stroke="#9E6A44" strokeWidth="1.2" strokeLinecap="round" />

    {/* Golden Lotus Garland Base */}
    <g transform="translate(180, 428)">
      <path d="M-42 6 Q0 -12 42 6" stroke="url(#babaGold)" strokeWidth="2" fill="none" />
      <circle cx="0" cy="-2" r="4" fill="url(#babaGold)" />
    </g>
  </svg>
);
