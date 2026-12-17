import React from 'react';

export const LamborghiniCrest: React.FC<{ className?: string }> = ({ className = 'w-11 h-12' }) => (
  <svg viewBox="0 0 80 92" fill="none" className={className} aria-label="Automobili Lamborghini">
    <defs>
      <linearGradient id="crestGold" x1="0" y1="0" x2="80" y2="92" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ffe58f" />
        <stop offset="45%" stopColor="#d4a237" />
        <stop offset="100%" stopColor="#7a5610" />
      </linearGradient>
      <linearGradient id="shieldBg" x1="40" y1="2" x2="40" y2="90" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1c1c1c" />
        <stop offset="100%" stopColor="#050505" />
      </linearGradient>
    </defs>
    {/* Classic Lamborghini Shield */}
    <path
      d="M8 8 C24 3, 56 3, 72 8 L70 46 C68 67, 54 81, 40 89 C26 81, 12 67, 10 46 Z"
      fill="url(#shieldBg)"
      stroke="url(#crestGold)"
      strokeWidth="3.2"
    />
    <path
      d="M12 12 C25 8, 55 8, 68 12 L66.5 45 C64.5 64, 52 76.5, 40 84 C28 76.5, 15.5 64, 13.5 45 Z"
      stroke="url(#crestGold)"
      strokeOpacity="0.45"
      strokeWidth="1"
    />
    {/* Top Banner Text */}
    <text
      x="40"
      y="21"
      textAnchor="middle"
      fill="url(#crestGold)"
      fontSize="6.7"
      fontWeight="800"
      letterSpacing="1.1"
      fontFamily="Barlow Condensed, sans-serif"
    >
      LAMBORGHINI
    </text>
    {/* Charging Bull Silhouette */}
    <g fill="url(#crestGold)">
      {/* Horns & Head */}
      <path d="M51 34 C56 30, 61 30, 63 32 C60 32.5, 57 34, 55 36 L58 38 C62 36, 65 36.5, 66 38 C63 39, 59 40, 56 40.5 L53 45 L47 44 L48 37 Z" />
      {/* Muscular Torso & Arching Back */}
      <path d="M23 48 C27 38, 38 35, 49 38 L53 45 C50 51, 43 54, 34 54 L26 53 Z" />
      {/* Front Charging Legs */}
      <path d="M47 49 L56 56 L53 62 L50 61 L52 57 L44 52 Z" />
      <path d="M42 52 L48 61 L44 66 L41 65 L44 61 L38 54 Z" />
      {/* Hind Legs */}
      <path d="M26 51 L19 61 L23 68 L26 67 L23 61 L30 53 Z" />
      <path d="M31 52 L28 63 L32 69 L35 68 L32 63 L35 54 Z" />
      {/* Dynamic Sweeping Tail */}
      <path
        d="M24 47 C17 44, 15 37, 20 33 C23 31, 27 31, 29 33 C25 33, 21 36, 22 41 C22.5 43.5, 24.5 45, 26 46 Z"
      />
    </g>
  </svg>
);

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

        {/* Outer selection ring */}
        {selected && (
          <polygon
            points="50,1 97,28 97,84 50,111 3,84 3,28"
            fill="none"
            stroke="#ffc000"
            strokeWidth="4.5"
          />
        )}

        {/* Base Hexagon */}
        <polygon
          points="50,6 92,30 92,82 50,106 8,82 8,30"
          fill={`url(#gradMain-${uid})`}
          stroke={selected ? '#000000' : 'rgba(255,255,255,0.18)'}
          strokeWidth={selected ? '2' : '1.2'}
        />

        {/* 3D Top-left metallic facet */}
        <polygon
          points="50,6 92,30 50,54 8,30"
          fill={`url(#gradSheen-${uid})`}
        />

        {/* Lower-right shadow facet */}
        <polygon
          points="92,30 92,82 50,106 50,54"
          fill="#000000"
          fillOpacity={finish === 'SHINY' ? '0.22' : '0.14'}
        />

        {/* Glossy specular horizon line for SHINY paints */}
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
  className?: string;
}> = ({ spokeStyle, finishColor, accentColor, caliperHex = '#f25c19', className = 'w-16 h-16' }) => {
  const angles = spokeStyle === 'multi-spoke' ? [0, 36, 72, 108, 144, 180, 216, 252, 288, 324] : [0, 72, 144, 216, 288];
  return (
    <svg viewBox="0 0 120 120" className={className}>
      {/* Outer Tyre / Rim Barrel */}
      <circle cx="60" cy="60" r="54" fill="#111214" stroke="#34373c" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="47" fill="#0b0c0e" stroke={accentColor} strokeWidth="2" />
      {/* Carbon Ceramic Brake Disc */}
      <circle cx="60" cy="60" r="34" fill="#2a2c30" stroke="#3e4147" strokeWidth="1" />
      <circle cx="60" cy="60" r="26" fill="none" stroke="#18191c" strokeDasharray="2 4" strokeWidth="5" />
      {/* Brake Caliper */}
      <path
        d="M84 37 C94 45, 96 63, 88 76 L79 71 C84 62, 83 49, 76 43 Z"
        fill={caliperHex}
        stroke="#0a0a0a"
        strokeWidth="1"
      />
      {/* Spokes */}
      {angles.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 60 60)`}>
          {spokeStyle === 'y-spoke' && (
            <>
              <path
                d="M57 60 L56 34 L44 15 L49 14 L60 31 L71 14 L76 15 L64 34 L63 60 Z"
                fill={finishColor}
                stroke={accentColor}
                strokeWidth="0.9"
              />
            </>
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
      {/* Center Lock / Crest Hub */}
      <circle cx="60" cy="60" r="10.5" fill="#121316" stroke={accentColor} strokeWidth="1.5" />
      <polygon points="60,54 64,57 63,63 60,65 57,63 56,57" fill="#d4a237" />
    </svg>
  );
};

export const ModelWordmark: React.FC<{
  familyId: 'temerario' | 'revuelto' | 'urus';
  className?: string;
}> = ({ familyId, className = '' }) => {
  if (familyId === 'urus') {
    return (
      <div
        className={`font-lambo-cnd italic font-black tracking-[0.38em] uppercase text-white select-none ${className}`}
      >
        URUS
      </div>
    );
  }
  if (familyId === 'temerario') {
    return (
      <div
        className={`font-lambo-cnd italic font-extrabold tracking-[0.26em] uppercase text-white select-none ${className}`}
      >
        TEMERARIO
      </div>
    );
  }
  return (
    <div
      className={`font-lambo-cnd italic font-black tracking-[0.24em] uppercase text-white select-none ${className}`}
    >
      REVUELTO
    </div>
  );
};
