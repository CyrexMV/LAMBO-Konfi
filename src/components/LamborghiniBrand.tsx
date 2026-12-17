import React, { useState } from 'react';
import {
  MODEL_FAMILIES,
  OFFICIAL_BULL_WHITE_PNG,
  OFFICIAL_LAMBO_CREST_SVG,
} from '../data/lamborghiniCatalog';

export const LamborghiniCrest: React.FC<{
  className?: string;
  variant?: 'shield' | 'white-bull';
}> = ({ className = 'w-11 h-12', variant = 'shield' }) => {
  const [failed, setFailed] = useState(false);
  const src =
    variant === 'white-bull' ? OFFICIAL_BULL_WHITE_PNG : OFFICIAL_LAMBO_CREST_SVG;

  if (!failed) {
    return (
      <img
        src={src}
        alt="Automobili Lamborghini"
        onError={() => setFailed(true)}
        className={`object-contain select-none ${className}`}
      />
    );
  }

  return (
    <svg viewBox="0 0 80 92" fill="none" className={className} aria-label="Automobili Lamborghini">
      <path
        d="M8 8 C24 3, 56 3, 72 8 L70 46 C68 67, 54 81, 40 89 C26 81, 12 67, 10 46 Z"
        fill="#111111"
        stroke="#d4a237"
        strokeWidth="3.2"
      />
      <text
        x="40"
        y="22"
        textAnchor="middle"
        fill="#ffc000"
        fontSize="6.7"
        fontWeight="800"
        fontFamily="Barlow Condensed, sans-serif"
      >
        LAMBORGHINI
      </text>
    </svg>
  );
};

export const AdPersonamBadge: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <span
    title="Ad Personam Individualisierung"
    className={`inline-flex items-center justify-center shrink-0 select-none ${className}`}
  >
    <svg viewBox="0 0 28 28" fill="none" className="w-full h-full">
      <polygon
        points="14,1.5 25,7.8 25,20.2 14,26.5 3,20.2 3,7.8"
        fill="#141414"
        stroke="#c8c8c8"
        strokeWidth="1.4"
      />
      <text
        x="14"
        y="17.2"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="8.2"
        fontWeight="700"
        fontFamily="Barlow Condensed, sans-serif"
        letterSpacing="0.4"
      >
        AdP
      </text>
    </svg>
  </span>
);

export const FacetedHexSwatch: React.FC<{
  hex: string;
  highlightHex?: string;
  shadowHex?: string;
  finish?: 'SHINY' | 'MATT';
  selected?: boolean;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  onClick?: () => void;
}> = ({
  hex,
  highlightHex,
  shadowHex,
  finish = 'SHINY',
  selected = false,
  size = 'md',
  label,
  onClick,
}) => {
  const uid = React.useId().replace(/:/g, '');
  const dims =
    size === 'sm' ? 'w-8 h-9' : size === 'lg' ? 'w-14 h-16' : 'w-11 h-12';
  const hi = highlightHex || hex;
  const sh = shadowHex || '#0a0a0a';

  const Tag = onClick ? 'button' : 'div';

  return (
    <Tag
      {...(onClick ? { type: 'button' as const, onClick } : {})}
      title={label}
      className={`group relative inline-flex items-center justify-center transition-transform duration-150 focus:outline-none ${
        onClick ? 'cursor-pointer hover:scale-110' : 'cursor-default'
      } ${dims}`}
    >
      <svg viewBox="0 0 100 112" className="w-full h-full drop-shadow-[0_3px_6px_rgba(0,0,0,0.75)]">
        <defs>
          <linearGradient id={`gradMain-${uid}`} x1="10" y1="8" x2="90" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={hi} />
            <stop offset="48%" stopColor={hex} />
            <stop offset="100%" stopColor={sh} />
          </linearGradient>
          <linearGradient id={`gradSheen-${uid}`} x1="15" y1="10" x2="70" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity={finish === 'SHINY' ? '0.52' : '0.16'} />
            <stop offset="55%" stopColor="#ffffff" stopOpacity={finish === 'SHINY' ? '0.12' : '0.04'} />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {selected && (
          <polygon
            points="50,1 97,28 97,84 50,111 3,84 3,28"
            fill="none"
            stroke="#ffc000"
            strokeWidth="4.5"
          />
        )}

        <polygon
          points="50,6 92,30 92,82 50,106 8,82 8,30"
          fill={`url(#gradMain-${uid})`}
          stroke={selected ? '#000000' : 'rgba(255,255,255,0.18)'}
          strokeWidth={selected ? '2' : '1.2'}
        />

        <polygon
          points="50,6 92,30 50,54 8,30"
          fill={`url(#gradSheen-${uid})`}
        />

        <polygon
          points="92,30 92,82 50,106 50,54"
          fill="#000000"
          fillOpacity={finish === 'SHINY' ? '0.22' : '0.14'}
        />

        {finish === 'SHINY' && (
          <polyline
            points="10,31 50,53 90,31"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.32"
            strokeWidth="1.4"
          />
        )}
      </svg>

      {label && onClick && (
        <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#181818] border border-[#494949] px-2 py-0.5 text-[11px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity z-30 shadow-lg">
          {label}
        </span>
      )}
    </Tag>
  );
};

export const WheelThumbnailSvg: React.FC<{
  spokeStyle: 'y-spoke' | 'multi-spoke' | 'aero-star';
  finishColor: string;
  accentColor: string;
  caliperHex?: string;
  thumbUrl?: string;
  className?: string;
}> = ({
  spokeStyle,
  finishColor,
  accentColor,
  caliperHex = '#f25c19',
  thumbUrl,
  className = 'w-16 h-16',
}) => {
  const [imgErr, setImgErr] = useState(false);

  if (thumbUrl && !imgErr) {
    return (
      <img
        src={thumbUrl}
        alt="Lamborghini Felge"
        onError={() => setImgErr(true)}
        className={`object-contain select-none ${className}`}
      />
    );
  }

  const angles =
    spokeStyle === 'multi-spoke'
      ? [0, 36, 72, 108, 144, 180, 216, 252, 288, 324]
      : [0, 72, 144, 216, 288];
  return (
    <svg viewBox="0 0 120 120" className={className}>
      <circle cx="60" cy="60" r="54" fill="#111214" stroke="#34373c" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="47" fill="#0b0c0e" stroke={accentColor} strokeWidth="2" />
      <circle cx="60" cy="60" r="34" fill="#2a2c30" stroke="#3e4147" strokeWidth="1" />
      <circle cx="60" cy="60" r="26" fill="none" stroke="#18191c" strokeDasharray="2 4" strokeWidth="5" />
      <path
        d="M84 37 C94 45, 96 63, 88 76 L79 71 C84 62, 83 49, 76 43 Z"
        fill={caliperHex}
        stroke="#0a0a0a"
        strokeWidth="1"
      />
      {angles.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 60 60)`}>
          {spokeStyle === 'y-spoke' && (
            <path
              d="M57 60 L56 34 L44 15 L49 14 L60 31 L71 14 L76 15 L64 34 L63 60 Z"
              fill={finishColor}
              stroke={accentColor}
              strokeWidth="0.9"
            />
          )}
          {spokeStyle === 'multi-spoke' && (
            <path
              d="M58.5 60 L55 14 L60 14 L61.5 60 Z"
              fill={finishColor}
              stroke={accentColor}
              strokeWidth="0.7"
            />
          )}
          {spokeStyle === 'aero-star' && (
            <path
              d="M56 60 L49 16 L57 14 L62 40 L67 15 L72 17 L64 60 Z"
              fill={finishColor}
              stroke={accentColor}
              strokeWidth="1"
            />
          )}
        </g>
      ))}
      <circle cx="60" cy="60" r="10.5" fill="#121316" stroke={accentColor} strokeWidth="1.5" />
      <polygon points="60,54 64,57 63,63 60,65 57,63 56,57" fill="#d4a237" />
    </svg>
  );
};

export const ModelWordmark: React.FC<{
  familyId: 'temerario' | 'revuelto' | 'urus';
  className?: string;
}> = ({ familyId, className = '' }) => {
  const [failed, setFailed] = useState(false);
  const fam = MODEL_FAMILIES.find((f) => f.id === familyId);

  if (fam?.wordmarkSvgUrl && !failed) {
    return (
      <img
        src={fam.wordmarkSvgUrl}
        alt={fam.title}
        onError={() => setFailed(true)}
        className={`h-5 sm:h-7 mx-auto object-contain select-none ${className}`}
      />
    );
  }

  return (
    <div
      className={`font-lambo-cnd italic font-black tracking-[0.28em] uppercase text-white select-none ${className}`}
    >
      {familyId.toUpperCase()}
    </div>
  );
};
