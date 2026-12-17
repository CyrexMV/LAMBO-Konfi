import React from 'react';
import {
  CALIPER_OPTIONS,
  INTERIOR_PRIMARY_COLORS,
  INTERIOR_SECONDARY_COLORS,
  INTERIOR_STITCHING_COLORS,
  LIVERY_OPTIONS,
  PAINT_OPTIONS,
  SEATBELT_COLORS,
  VEHICLE_VARIANTS,
  WHEEL_FAMILIES,
  WHEEL_VARIANTS,
} from '../data/lamborghiniCatalog';
import { StageCameraMode, VehicleConfiguration } from '../types/configurator';

interface VehicleStageProps {
  config: VehicleConfiguration;
  cameraMode: StageCameraMode;
  onChangeCamera?: (mode: StageCameraMode) => void;
  studioTheme?: 'white' | 'grey' | 'dark' | 'transparent';
  showCameraSwitcher?: boolean;
  className?: string;
}

export const VehicleStage: React.FC<VehicleStageProps> = ({
  config,
  cameraMode,
  onChangeCamera,
  studioTheme = 'white',
  showCameraSwitcher = true,
  className = '',
}) => {
  const variant = VEHICLE_VARIANTS.find((v) => v.id === config.variantId) || VEHICLE_VARIANTS[3];
  const paint = PAINT_OPTIONS.find((p) => p.id === config.paintId) || PAINT_OPTIONS[0];
  const wheelVariant = WHEEL_VARIANTS.find((w) => w.id === config.wheelVariantId) || WHEEL_VARIANTS[0];
  const wheelFamily = WHEEL_FAMILIES.find((f) => f.id === wheelVariant.familyId) || WHEEL_FAMILIES[0];
  const caliper = CALIPER_OPTIONS.find((c) => c.id === config.caliperId) || CALIPER_OPTIONS[0];
  const livery = LIVERY_OPTIONS.find((l) => l.id === config.liveryId);

  const primaryInt =
    INTERIOR_PRIMARY_COLORS.find((c) => c.id === config.interiorPrimaryColorId) || INTERIOR_PRIMARY_COLORS[0];
  const isUnicolor =
    config.interiorSchemeId === 'unicolor-corsa' || config.interiorSchemeId === 'unicolor-contrast-stitch';
  const secondaryInt = isUnicolor
    ? primaryInt
    : INTERIOR_SECONDARY_COLORS.find((c) => c.id === config.interiorSecondaryColorId) ||
      INTERIOR_SECONDARY_COLORS[0];
  const rawStitch =
    INTERIOR_STITCHING_COLORS.find((c) => c.id === config.interiorStitchingId) || INTERIOR_STITCHING_COLORS[0];
  const stitchHex =
    rawStitch.id === 'stitch-inverse'
      ? (INTERIOR_SECONDARY_COLORS.find((c) => c.id === config.interiorSecondaryColorId)?.hex || '#f25c19')
      : rawStitch.id === 'stitch-tone'
      ? '#4d5057'
      : rawStitch.hex;
  const beltColor = SEATBELT_COLORS.find((b) => b.id === config.seatbeltColorId) || SEATBELT_COLORS[0];

  const hasCarbonRoof =
    config.exteriorCarbonIds.includes('carbon-roof') ||
    config.upperViewId === 'upper-black-matt' ||
    config.upperViewId === 'upper-black-gloss';
  const hasCarbonLower = config.exteriorCarbonIds.includes('carbon-lower-pack');
  const hasCarbonUpper = config.exteriorCarbonIds.includes('carbon-upper-pack');
  const hasRearWing =
    config.exteriorCarbonIds.includes('carbon-rear-wing') || variant.id === 'revuelto-sv';
  const hasBodyStylePack = config.stylePackageId === 'style-body-color';
  const hasInteriorCarbon =
    config.interiorCarbonIds.includes('int-carbon-steering') ||
    config.interiorCarbonIds.includes('int-carbon-pack');
  const hasEmbroideredCrest = config.upholsteryExtraIds.includes('embroidered-crest');
  const hasQCitura = config.upholsteryExtraIds.includes('q-citura-roof-doors');
  const isSpyder = variant.bodyType === 'spyder-v8';
  const isSuv = variant.bodyType === 'suv';

  const isInteriorView = cameraMode === 'interior-cabin' || cameraMode === 'interior-seats';

  // Studio Background matching official Lamborghini screenshots
  const bgStyle = isInteriorView
    ? 'bg-gradient-to-b from-[#17181c] via-[#0f1013] to-[#08080a]'
    : studioTheme === 'transparent'
    ? 'bg-transparent'
    : studioTheme === 'dark'
    ? 'bg-gradient-to-b from-[#0b0b0c] via-[#131417] to-[#050506]'
    : studioTheme === 'grey' || cameraMode === 'exterior-side'
    ? 'bg-gradient-to-b from-[#a8aaad] via-[#b8babe] to-[#9c9ea2]'
    : 'bg-gradient-to-b from-[#ffffff] via-[#fbfbfc] to-[#ededef]';

  const renderWheelSvgGroup = (cx: number, cy: number, r: number, isFront = true) => {
    const spokeAngles =
      wheelFamily.spokeStyle === 'multi-spoke'
        ? [0, 36, 72, 108, 144, 180, 216, 252, 288, 324]
        : [0, 72, 144, 216, 288];
    return (
      <g transform={`translate(${cx}, ${cy})`}>
        {/* Wheel well shadow */}
        <circle cx="0" cy="0" r={r * 1.07} fill="#050506" />
        {/* Tyre */}
        <circle cx="0" cy="0" r={r} fill="#141518" stroke="#26282e" strokeWidth={r * 0.03} />
        <circle
          cx="0"
          cy="0"
          r={r * 0.91}
          fill="none"
          stroke="#22242a"
          strokeWidth={r * 0.05}
        />
        {/* Rim Outer Lip */}
        <circle
          cx="0"
          cy="0"
          r={r * 0.82}
          fill="#0b0c0e"
          stroke={wheelVariant.accentColor}
          strokeWidth={r * 0.025}
        />
        {/* Carbon Ceramic Brake Disc */}
        <circle cx="0" cy="0" r={r * 0.63} fill="#2d3036" stroke="#454952" strokeWidth={1.2} />
        <circle
          cx="0"
          cy="0"
          r={r * 0.52}
          fill="none"
          stroke="#191b1f"
          strokeWidth={r * 0.08}
          strokeDasharray="2 5"
        />
        <circle
          cx="0"
          cy="0"
          r={r * 0.41}
          fill="none"
          stroke="#191b1f"
          strokeWidth={r * 0.06}
          strokeDasharray="2 4"
        />
        {/* Brake Caliper */}
        <g transform={`rotate(${isFront ? -22 : 205})`}>
          <path
            d={`M ${r * 0.36} ${-r * 0.36} C ${r * 0.58} ${-r * 0.24}, ${r * 0.62} ${r * 0.16}, ${r * 0.44} ${r * 0.36} L ${r * 0.28} ${r * 0.24} C ${r * 0.39} ${r * 0.1}, ${r * 0.38} ${-r * 0.14}, ${r * 0.24} ${-r * 0.24} Z`}
            fill={caliper.hex}
            stroke="#0b0b0c"
            strokeWidth={1.2}
          />
          {r > 70 && (
            <text
              x={r * 0.47}
              y={r * 0.03}
              fill={caliper.id === 'ccb-bianco' || caliper.id === 'ccb-giallo' ? '#111111' : '#ffffff'}
              fontSize={r * 0.065}
              fontWeight="700"
              fontFamily="Barlow Condensed, sans-serif"
              textAnchor="middle"
              transform={`rotate(88 ${r * 0.47} ${r * 0.03})`}
            >
              LAMBORGHINI
            </text>
          )}
        </g>
        {/* Spokes */}
        {spokeAngles.map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            {wheelFamily.spokeStyle === 'y-spoke' && (
              <path
                d={`M ${-r * 0.045} 0 L ${-r * 0.055} ${-r * 0.42} L ${-r * 0.24} ${-r * 0.78} L ${-r * 0.16} ${-r * 0.8} L 0 ${-r * 0.48} L ${r * 0.16} ${-r * 0.8} L ${r * 0.24} ${-r * 0.78} L ${r * 0.055} ${-r * 0.42} L ${r * 0.045} 0 Z`}
                fill={wheelVariant.finishColor}
                stroke={wheelVariant.accentColor}
                strokeWidth={r * 0.014}
              />
            )}
            {wheelFamily.spokeStyle === 'multi-spoke' && (
              <path
                d={`M ${-r * 0.03} 0 L ${-r * 0.07} ${-r * 0.8} L ${r * 0.015} ${-r * 0.8} L ${r * 0.03} 0 Z`}
                fill={wheelVariant.finishColor}
                stroke={wheelVariant.accentColor}
                strokeWidth={r * 0.011}
              />
            )}
            {wheelFamily.spokeStyle === 'aero-star' && (
              <path
                d={`M ${-r * 0.06} 0 L ${-r * 0.17} ${-r * 0.78} L ${-r * 0.04} ${-r * 0.8} L ${r * 0.03} ${-r * 0.35} L ${r * 0.12} ${-r * 0.79} L ${r * 0.21} ${-r * 0.76} L ${r * 0.06} 0 Z`}
                fill={wheelVariant.finishColor}
                stroke={wheelVariant.accentColor}
                strokeWidth={r * 0.013}
              />
            )}
          </g>
        ))}
        {/* Center Cap & Bolts */}
        <circle
          cx="0"
          cy="0"
          r={r * 0.19}
          fill={config.wheelDetailsIds.includes('carbon-hubcaps') ? '#18191c' : '#26292e'}
          stroke={wheelVariant.accentColor}
          strokeWidth={r * 0.018}
        />
        {[0, 72, 144, 216, 288].map((b) => (
          <circle
            key={b}
            cx={Math.cos((b * Math.PI) / 180) * r * 0.125}
            cy={Math.sin((b * Math.PI) / 180) * r * 0.125}
            r={r * 0.022}
            fill={config.wheelDetailsIds.includes('titanium-bolts') ? '#bfc6d0' : '#4a4e57'}
          />
        ))}
        {/* Bull Crest Center */}
        <polygon
          points={`0,${-r * 0.07} ${r * 0.055},${-r * 0.03} ${r * 0.045},${r * 0.05} 0,${r * 0.08} ${-r * 0.045},${r * 0.05} ${-r * 0.055},${-r * 0.03}`}
          fill="#d4a237"
        />
      </g>
    );
  };

  // Compute zoom viewBox for Wheel Close-Up mode
  const exteriorViewBox =
    cameraMode === 'wheel-closeup'
      ? '235 160 410 275'
      : '0 0 1000 500';

  return (
    <div className={`relative w-full h-full overflow-hidden select-none transition-colors duration-500 ${bgStyle} ${className}`}>
      {/* Carbon Pattern Definition & Paint Gradients */}
      {!isInteriorView ? (
        <svg
          viewBox={exteriorViewBox}
          className="w-full h-full object-contain transition-all duration-500 ease-out"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="bodyPaintGrad" x1="150" y1="130" x2="830" y2="390" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={paint.highlightHex} />
              <stop offset="42%" stopColor={paint.hex} />
              <stop offset="84%" stopColor={paint.shadowHex} />
              <stop offset="100%" stopColor="#0e0f12" />
            </linearGradient>
            <linearGradient id="bodyTopHighlight" x1="250" y1="150" x2="650" y2="275" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity={paint.finish === 'SHINY' ? '0.52' : '0.16'} />
              <stop offset="55%" stopColor="#ffffff" stopOpacity={paint.finish === 'SHINY' ? '0.12' : '0.03'} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="glassGrad" x1="340" y1="155" x2="600" y2="255" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2c313a" />
              <stop offset="45%" stopColor="#121418" />
              <stop offset="100%" stopColor="#07080a" />
            </linearGradient>
            <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#000000" stopOpacity={studioTheme === 'dark' ? '0.85' : '0.46'} />
              <stop offset="70%" stopColor="#000000" stopOpacity={studioTheme === 'dark' ? '0.45' : '0.16'} />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
            <pattern id="carbonWeave" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="6" height="6" fill="#17181b" />
              <rect width="3" height="3" fill="#292c32" />
              <rect x="3" y="3" width="3" height="3" fill="#22252a" />
            </pattern>
            <filter id="ledGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {cameraMode === 'exterior-top' ? (
            /* TOP-DOWN AERIAL STUDIO VIEW (Ansicht von oben) */
            <g transform="translate(0, 10)">
              <ellipse cx="500" cy="245" rx="340" ry="135" fill="url(#floorShadow)" />
              {/* Main Supercar Fuselage Top Silhouette */}
              <path
                d="M165 245 C170 185, 245 148, 365 144 L670 140 C775 144, 835 178, 845 245 C835 312, 775 346, 670 350 L365 346 C245 342, 170 305, 165 245 Z"
                fill="url(#bodyPaintGrad)"
                stroke="#141518"
                strokeWidth="2"
              />
              {/* Cofango Hood Creases */}
              <path
                d="M175 245 L340 190 M175 245 L340 300 M215 198 L335 172 M215 292 L335 318"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="2"
              />
              {/* Roof & Windshield */}
              <path
                d="M335 186 C385 175, 450 175, 490 184 L485 306 C450 315, 385 315, 335 304 Z"
                fill="url(#glassGrad)"
                stroke="#1b1d22"
                strokeWidth="2"
              />
              {/* Cabin Roof Panel (Carbon / Black / Body color) */}
              <path
                d="M482 186 L608 194 L608 296 L482 304 Z"
                fill={
                  isSpyder
                    ? '#111215'
                    : config.exteriorCarbonIds.includes('carbon-roof')
                    ? 'url(#carbonWeave)'
                    : hasCarbonRoof
                    ? '#141518'
                    : 'url(#bodyPaintGrad)'
                }
                stroke="#0f1013"
                strokeWidth="2"
              />
              {/* Visible V12 / Hybrid Engine Bay (Open Engine Cradle!) */}
              <path
                d="M610 198 L785 210 L785 280 L610 292 Z"
                fill="#121316"
                stroke={config.upperViewId === 'engine-shield-carbon' ? '#494d57' : '#25272d'}
                strokeWidth="3"
              />
              {/* V12 Intake Manifolds & Strut Brace */}
              <rect
                x="630"
                y="214"
                width="125"
                height="22"
                rx="3"
                fill={config.upperViewId === 'engine-shield-carbon' ? 'url(#carbonWeave)' : '#2b2e35'}
              />
              <rect
                x="630"
                y="254"
                width="125"
                height="22"
                rx="3"
                fill={config.upperViewId === 'engine-shield-carbon' ? 'url(#carbonWeave)' : '#2b2e35'}
              />
              <line x1="642" y1="205" x2="735" y2="285" stroke="#d4a237" strokeWidth="2.5" />
              <line x1="642" y1="285" x2="735" y2="205" stroke="#d4a237" strokeWidth="2.5" />
              {/* Livery Diffuser Accent */}
              {livery?.colorHex && (
                <path
                  d="M838 196 C848 225, 848 265, 838 294"
                  fill="none"
                  stroke={livery.colorHex}
                  strokeWidth="4.5"
                />
              )}
              {/* Hexagonal Central High Exhausts */}
              <polygon points="842,226 850,231 850,240 842,243" fill="#23252a" stroke="#555a63" strokeWidth="1.5" />
              <polygon points="842,247 850,250 850,259 842,264" fill="#23252a" stroke="#555a63" strokeWidth="1.5" />
            </g>
          ) : isSuv ? (
            /* LAMBORGHINI URUS SE / PERFORMANTE SUPER-SUV STUDIO RENDER */
            <g>
              <ellipse cx="510" cy="398" rx="395" ry="34" fill="url(#floorShadow)" />

              {/* Rear Spoiler */}
              <path d="M775 162 L836 156 L828 172 L772 175 Z" fill="#141518" />

              {/* Main SUV Angular Body */}
              <path
                d="M138 308 C142 268, 178 242, 245 228 L358 212 L462 152 C558 145, 678 149, 786 164 L854 218 C875 245, 882 282, 874 328 L835 348 L175 348 L138 326 Z"
                fill="url(#bodyPaintGrad)"
                stroke="#18191d"
                strokeWidth="1.6"
              />
              {/* Upper Specular Highlight */}
              <path
                d="M235 232 L362 214 L465 156 C560 150, 675 154, 780 168 L835 212 L440 238 Z"
                fill="url(#bodyTopHighlight)"
              />

              {/* Tettonero / Bi-Colore / Carbon Roof */}
              {(hasCarbonRoof || variant.id === 'urus-se-tettonero') && (
                <path
                  d="M452 156 C552 148, 675 151, 786 164 L750 210 L380 214 Z"
                  fill={config.exteriorCarbonIds.includes('carbon-roof') ? 'url(#carbonWeave)' : '#121316'}
                />
              )}

              {/* Greenhouse Windows */}
              <path
                d="M388 212 L472 163 C556 157, 658 161, 748 174 L778 208 L595 215 Z"
                fill="url(#glassGrad)"
                stroke="#111215"
                strokeWidth="2"
              />
              {/* Visible Interior Seat Hint Through Glass */}
              <path d="M518 182 L536 180 L544 210 L512 211 Z" fill={secondaryInt.hex} opacity="0.88" />
              {/* B & C Pillars */}
              <path d="M565 160 L554 214 L570 214 L580 160 Z" fill="#101114" />
              <path d="M685 166 L672 212 L688 212 L698 168 Z" fill="#101114" />

              {/* Sharp Lamborghini Y-Character Side Creases */}
              <path
                d="M250 264 L795 242 L855 256"
                fill="none"
                stroke="rgba(255,255,255,0.34)"
                strokeWidth="2"
              />
              <path
                d="M365 326 L675 314 L710 282"
                fill="none"
                stroke="rgba(0,0,0,0.48)"
                strokeWidth="2.5"
              />
              {/* Front Fender Y-Badge Vent */}
              <path d="M352 248 L394 244 L380 260 L358 258 Z" fill="#121316" />

              {/* Lower Front Intake, Wheel Arches & Diffuser Cladding */}
              <path
                d="M138 308 L215 302 L225 344 L158 342 Z"
                fill={hasCarbonLower ? 'url(#carbonWeave)' : '#121316'}
              />
              <path
                d="M355 335 L685 335 L692 350 L348 350 Z"
                fill={hasCarbonLower ? 'url(#carbonWeave)' : hasBodyStylePack ? paint.shadowHex : '#141518'}
              />
              {/* Hexagonal Wheel Arches */}
              <path
                d="M206 348 L224 272 L272 250 L334 250 L372 278 L384 348"
                fill="#08090b"
                stroke={hasCarbonLower ? '#353840' : '#18191d'}
                strokeWidth="6"
              />
              <path
                d="M666 348 L684 272 L732 250 L794 250 L832 278 L844 348"
                fill="#08090b"
                stroke={hasCarbonLower ? '#353840' : '#18191d'}
                strokeWidth="6"
              />

              {/* Livery Accent Line */}
              {livery?.colorHex && (
                <path
                  d="M156 342 L380 347 M682 347 L862 338"
                  stroke={livery.colorHex}
                  strokeWidth="3.5"
                />
              )}

              {/* Y-Signature Matrix LED Headlight */}
              <path
                d="M148 265 L208 256 L184 274 L214 282"
                fill="none"
                stroke="#ffffff"
                strokeWidth="3.2"
                filter="url(#ledGlow)"
              />

              {/* Side Mirror */}
              <path
                d="M412 208 L442 202 L446 216 L416 219 Z"
                fill={
                  hasCarbonUpper
                    ? 'url(#carbonWeave)'
                    : config.exteriorDetailIds.includes('mirror-black-gloss')
                    ? '#111215'
                    : paint.hex
                }
              />

              {/* Front & Rear Wheels */}
              {renderWheelSvgGroup(295, 342, 72, true)}
              {renderWheelSvgGroup(755, 342, 72, false)}
            </g>
          ) : (
            /* LAMBORGHINI REVUELTO V12 / TEMERARIO V8 SUPERCAR 3/4 STUDIO RENDER */
            <g>
              {/* Soft Studio Contact Shadow */}
              <ellipse cx="505" cy="392" rx="390" ry="30" fill="url(#floorShadow)" />

              {/* Optional Active Carbon Rear Wing */}
              {hasRearWing && (
                <g>
                  <path d="M815 215 L832 184 L845 184 L832 218 Z" fill="#151619" />
                  <path
                    d="M788 182 L874 174 L868 186 L792 190 Z"
                    fill="url(#carbonWeave)"
                    stroke="#34373f"
                    strokeWidth="1.2"
                  />
                </g>
              )}

              {/* Main Wedged Mid-Engine Supercar Body */}
              <path
                d={
                  isSpyder
                    ? 'M122 318 C134 282, 185 248, 272 228 L412 182 L456 184 L486 216 L635 210 L758 198 C824 205, 868 228, 882 266 L866 336 L790 352 L225 352 L130 342 Z'
                    : 'M122 318 C134 282, 185 248, 272 228 L426 168 C518 156, 624 166, 742 194 C818 204, 868 228, 882 266 L866 336 L790 352 L225 352 L130 342 Z'
                }
                fill="url(#bodyPaintGrad)"
                stroke="#17181c"
                strokeWidth="1.5"
              />

              {/* Glossy Cofango & Roofline Specular Sheen */}
              <path
                d={
                  isSpyder
                    ? 'M146 296 C192 256, 270 232, 412 184 L445 186 L360 245 L210 288 Z'
                    : 'M146 296 C192 256, 270 232, 428 171 C516 160, 616 169, 732 196 L605 222 L355 236 Z'
                }
                fill="url(#bodyTopHighlight)"
              />

              {/* Bi-Colore / Carbon Roof & A-Pillar */}
              {!isSpyder && hasCarbonRoof && (
                <path
                  d="M418 170 C512 158, 612 167, 718 192 L652 218 L345 216 Z"
                  fill={config.exteriorCarbonIds.includes('carbon-roof') ? 'url(#carbonWeave)' : '#121316'}
                />
              )}

              {/* Panoramic Windshield & Side Window with Visible Cabin Seats */}
              <path
                d={
                  isSpyder
                    ? 'M295 226 L416 183 L452 186 L422 232 Z'
                    : 'M295 226 L432 174 C508 166, 586 174, 656 196 L622 232 L415 236 Z'
                }
                fill="url(#glassGrad)"
                stroke="#101114"
                strokeWidth="2"
              />

              {/* Visible Interior Sport Seats Through Glass (matches screenshot!) */}
              <path
                d="M466 188 L488 185 L502 228 L458 229 Z"
                fill={secondaryInt.hex}
                opacity="0.92"
              />
              <path
                d="M472 194 L485 193 L493 226 L465 227 Z"
                fill={primaryInt.hex}
              />
              <path
                d="M418 194 L436 191 L446 226 L412 227 Z"
                fill={secondaryInt.hex}
                opacity="0.78"
              />

              {/* Side Window Pillar Frame */}
              {!isSpyder && (
                <path
                  d="M432 174 L410 235 L426 235 L448 174 Z"
                  fill="#0f1013"
                />
              )}

              {/* Iconic Revuelto / Temerario Side Y-Air Intake Scoop */}
              <path
                d="M558 236 L654 218 L636 318 L578 326 L596 264 Z"
                fill={hasCarbonUpper ? 'url(#carbonWeave)' : '#0c0d10'}
                stroke="#22252b"
                strokeWidth="1.5"
              />
              {/* Flying Buttress Aero Blade */}
              <path
                d="M548 236 L595 264 L574 326 L536 312 Z"
                fill={hasCarbonUpper ? 'url(#carbonWeave)' : hasBodyStylePack ? paint.hex : '#17191d'}
              />

              {/* Sharp Sculpted Door & Fender Crease Lines */}
              <path
                d="M142 296 L288 262 L556 242 M408 328 L636 318"
                fill="none"
                stroke="rgba(255,255,255,0.32)"
                strokeWidth="1.8"
              />

              {/* Aggressive Front Shark-Nose Intake & Y-DRL Headlight */}
              <path
                d="M124 318 L242 288 L266 338 L136 342 Z"
                fill={hasCarbonLower ? 'url(#carbonWeave)' : '#0d0e11'}
                stroke="#1d1f24"
                strokeWidth="1.4"
              />
              {/* Front Splitter Aero Fin */}
              <path
                d="M118 338 L272 346 L266 354 L116 345 Z"
                fill={hasCarbonLower ? 'url(#carbonWeave)' : hasBodyStylePack ? paint.hex : '#16181c'}
              />

              {/* Iconic Lamborghini Big Y-Shaped Daytime Running Light (Revuelto style!) */}
              <g filter="url(#ledGlow)">
                <path
                  d="M214 274 L268 278 L298 256 M268 278 L284 316"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Dual Matrix Projector Pods */}
                <circle cx="268" cy="267" r="3.2" fill="#e6f2ff" />
                <circle cx="280" cy="264" r="2.8" fill="#e6f2ff" />
              </g>

              {/* Nose Lamborghini Shield Emblem */}
              <polygon points="164,296 171,294 173,300 167,304 162,301" fill="#d4a237" />

              {/* Lower Carbon Rocker Skirt & Rear Diffuser */}
              <path
                d="M402 338 L684 338 L692 353 L394 353 Z"
                fill={hasCarbonLower ? 'url(#carbonWeave)' : '#121317'}
              />
              <path
                d="M824 320 L882 304 L874 342 L822 348 Z"
                fill={hasCarbonLower ? 'url(#carbonWeave)' : '#111216'}
              />

              {/* Livery Contrast Pin-Striping (Splitter, Side Skirt & Diffuser) */}
              {livery?.colorHex && (
                <path
                  d="M118 344 L268 351 M402 350 L686 350 M825 344 L875 336"
                  fill="none"
                  stroke={livery.colorHex}
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
              )}

              {/* Aerodynamic Wing Mirror */}
              <path
                d="M432 222 L468 214 L472 227 L440 232 Z"
                fill={
                  hasCarbonUpper
                    ? 'url(#carbonWeave)'
                    : config.exteriorDetailIds.includes('mirror-black-gloss')
                    ? '#111215'
                    : paint.hex
                }
                stroke="#0b0c0e"
                strokeWidth="1"
              />

              {/* Wheel Arch Openings */}
              <path
                d="M258 352 C254 282, 294 248, 344 248 C394 248, 422 286, 418 352 Z"
                fill="#07080a"
              />
              <path
                d="M686 352 C684 280, 722 244, 770 244 C818 244, 846 284, 842 352 Z"
                fill="#07080a"
              />

              {/* Detailed Front & Rear Forged Wheels + Colored CCB Calipers */}
              {renderWheelSvgGroup(338, 332, 74, true)}
              {renderWheelSvgGroup(764, 330, 77, false)}
            </g>
          )}
        </svg>
      ) : (
        /* HIGH-DETAIL LAMBORGHINI CABIN INTERIOR STAGE (Matches Screenshot step_47_shot_2.png!) */
        <svg
          viewBox={cameraMode === 'interior-seats' ? '15 20 560 440' : '0 0 1000 500'}
          className="w-full h-full object-cover transition-all duration-500 ease-out"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="cabinPrimary" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={primaryInt.hex} />
              <stop offset="100%" stopColor="#0c0d0f" />
            </linearGradient>
            <linearGradient id="cabinSecondary" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={secondaryInt.hex} />
              <stop offset="85%" stopColor={secondaryInt.hex} />
              <stop offset="100%" stopColor="#141518" />
            </linearGradient>
            <pattern id="qCituraHex" width="22" height="26" patternUnits="userSpaceOnUse">
              <polygon
                points="11,1 21,7 21,19 11,25 1,19 1,7"
                fill="none"
                stroke={stitchHex}
                strokeWidth="1.15"
                strokeOpacity="0.82"
              />
            </pattern>
            <pattern id="intCarbon" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="6" height="6" fill="#16171a" />
              <rect width="3" height="3" fill="#2c2f36" />
            </pattern>
          </defs>

          {/* Studio Window Daylight Backdrop */}
          <path d="M310 0 L760 0 L810 175 L350 165 Z" fill="#9ea2a8" opacity="0.24" />
          {/* Exterior Paint Glimpse on A-Pillar / Door Frame */}
          <path d="M620 0 L1000 0 L1000 135 L735 70 Z" fill="#151619" />
          <path d="M690 52 L980 142 L980 156 L685 62 Z" fill={paint.hex} opacity="0.85" />

          {/* Far Door Panel with Q-citura & Contrast Trim */}
          <path d="M350 162 L695 168 L675 312 L345 295 Z" fill="url(#cabinPrimary)" stroke="#23252b" />
          {hasQCitura && (
            <path d="M405 186 L565 192 L548 258 L392 248 Z" fill="url(#qCituraHex)" opacity="0.65" />
          )}
          <path
            d="M385 220 L555 272 L542 290 L376 238 Z"
            fill={config.interiorCarbonIds.includes('int-carbon-doors') ? 'url(#intCarbon)' : 'url(#cabinSecondary)'}
          />

          {/* Dashboard Wing, Digital Cluster & 9.1" Passenger Telemetry Display */}
          <path
            d="M585 168 L1000 156 L1000 325 L605 256 Z"
            fill="url(#cabinPrimary)"
            stroke="#24272d"
            strokeWidth="1.5"
          />
          {/* Bold Lower Dashboard Y-Trim Wing in Secondary Contrast Color */}
          <path
            d="M652 216 L1000 264 L1000 342 L918 305 L752 272 L685 236 Z"
            fill="url(#cabinSecondary)"
          />
          {/* Passenger Telemetry Screen ("240 KM/H | 6 GEAR") */}
          {config.equipmentIds.includes('eq-passenger-display') && (
            <g transform="translate(808, 220) rotate(11)">
              <rect
                x="0"
                y="0"
                width="165"
                height="42"
                rx="4"
                fill="#07080a"
                stroke={hasInteriorCarbon ? '#4a4e57' : '#282b32'}
                strokeWidth="2.5"
              />
              <text x="16" y="27" fill="#ffffff" fontSize="15" fontWeight="700" fontFamily="Barlow Condensed">
                284
              </text>
              <text x="44" y="27" fill="#969696" fontSize="8" fontFamily="Open Sans">
                KM/H
              </text>
              <text x="78" y="29" fill="#ffc000" fontSize="18" fontWeight="800" fontFamily="Barlow Condensed">
                7°
              </text>
              <text x="104" y="25" fill="#37d200" fontSize="9" fontWeight="700" fontFamily="Barlow Condensed">
                CORSA
              </text>
              <rect x="138" y="15" width="18" height="10" rx="2" fill={paint.hex} />
            </g>
          )}

          {/* Driver Digital Cockpit Hood & Center Infotainment Stack */}
          <path
            d="M645 138 L715 135 L728 192 L640 190 Z"
            fill={hasInteriorCarbon ? 'url(#intCarbon)' : '#141519'}
            stroke="#2f323a"
            strokeWidth="1.5"
          />
          <circle cx="685" cy="166" r="17" fill="#090a0d" stroke="#f25c19" strokeWidth="2" />
          <text x="685" y="170" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700">
            8500
          </text>

          {/* Center Infotainment Screen & Red Fighter-Jet Start Flap */}
          <path
            d="M625 208 L710 205 L665 275 L585 268 Z"
            fill={hasInteriorCarbon ? 'url(#intCarbon)' : '#121317'}
            stroke="#32353d"
            strokeWidth="1.5"
          />
          {/* Center Console Tunnel */}
          <path d="M335 288 L645 275 L880 445 L335 465 Z" fill="url(#cabinPrimary)" />
          <path
            d="M442 292 L635 296 L798 398 L742 414 L436 312 Z"
            fill="url(#cabinSecondary)"
          />
          {/* Fighter-Jet Red Tamburo Start Stop Cover */}
          <polygon points="562,298 584,298 590,310 556,310" fill="#d61f26" />

          {/* Steering Wheel (Corsa-Tex / Leather + Carbon Package) */}
          <g transform="translate(592, 178)">
            <ellipse
              cx="0"
              cy="0"
              rx="22"
              ry="56"
              fill="none"
              stroke={
                config.interiorCarbonIds.includes('int-carbon-steering')
                  ? 'url(#intCarbon)'
                  : config.steeringWheelId === 'wheel-corsa-tex'
                  ? '#202226'
                  : primaryInt.hex
              }
              strokeWidth="11"
            />
            {/* 12-o'clock Marker */}
            <rect x="-3" y="-61" width="6" height="9" fill={secondaryInt.hex} />
            {/* Steering Hub & Crest */}
            <ellipse cx="-3" cy="2" rx="10" ry="18" fill="#15161a" stroke="#33363e" />
            <polygon points="-3,-4 1,-1 0,5 -3,7 -6,5 -7,-1" fill="#d4a237" />
          </g>

          {/* Far Passenger Sport Seat */}
          <g transform="translate(245, 18) scale(0.72)">
            <path
              d="M95 25 C128 18, 162 34, 174 82 L212 315 L82 325 L64 90 C68 48, 78 29, 95 25 Z"
              fill="url(#cabinPrimary)"
              stroke="#24272e"
              strokeWidth="2"
            />
            {/* Contrast Side Bolsters */}
            <path
              d="M78 58 C95 45, 106 85, 102 155 L92 290 L70 282 L65 110 Z"
              fill="url(#cabinSecondary)"
            />
            <path
              d="M148 56 C168 68, 185 130, 198 288 L175 292 L152 145 Z"
              fill="url(#cabinSecondary)"
            />
            <rect x="108" y="95" width="44" height="170" fill="url(#qCituraHex)" />
            {hasEmbroideredCrest && (
              <polygon points="126,56 135,61 133,73 126,78 119,73 117,61" fill={stitchHex} />
            )}
          </g>

          {/* Foreground Hero Driver Sport Bucket Seat (Full Hexagonal Y/Q-Citura Detail!) */}
          <g transform="translate(0, -8)">
            {/* Outer Carbon / Leather Shell */}
            <path
              d="M72 15 C135 2, 195 28, 224 108 L296 420 L400 470 L32 505 L12 135 C18 62, 38 24, 72 15 Z"
              fill="url(#cabinPrimary)"
              stroke="#252830"
              strokeWidth="2.5"
            />
            {/* Prominent Contrast Color Shoulder & Side Bolsters */}
            <path
              d="M45 55 C62 38, 86 92, 82 195 L98 385 L56 378 L36 160 Z"
              fill="url(#cabinSecondary)"
            />
            <path
              d="M168 48 C206 72, 238 156, 266 365 L228 378 L184 185 C175 130, 160 88, 148 66 Z"
              fill="url(#cabinSecondary)"
            />
            {/* Seat Cushion Contrast Bolster Piping */}
            <path
              d="M64 388 L268 465 L395 495"
              fill="none"
              stroke={stitchHex}
              strokeWidth="3"
            />
            <path
              d="M44 195 L138 455"
              fill="none"
              stroke={stitchHex}
              strokeWidth="2.4"
              strokeDasharray="6 3"
            />
            {/* Center Backrest Corsa-Tex Hexagonal Perforation Insert */}
            <path
              d="M92 128 L172 124 L214 374 L112 384 Z"
              fill="#17181c"
              stroke={stitchHex}
              strokeWidth="1.4"
            />
            <path
              d="M96 132 L168 128 L208 370 L116 380 Z"
              fill="url(#qCituraHex)"
            />

            {/* Headrest Embroidered Lamborghini Bull Shield */}
            {hasEmbroideredCrest && (
              <g transform="translate(124, 62)">
                <polygon
                  points="0,-16 14,-9 12,9 0,17 -12,9 -14,-9"
                  fill="#121316"
                  stroke={stitchHex}
                  strokeWidth="2"
                />
                <circle cx="0" cy="0" r="4.5" fill={stitchHex} />
              </g>
            )}

            {/* Colored Seatbelt Strap Across Bolster */}
            <path
              d="M188 42 L288 372 L264 380 L168 48 Z"
              fill={beltColor.hex}
              opacity="0.92"
              stroke="#0a0a0c"
              strokeWidth="1.2"
            />
            {/* Red Buckle Release */}
            <rect x="282" y="368" width="16" height="12" rx="2" fill="#c81c22" />
          </g>
        </svg>
      )}

      {/* Subtle Bottom Perspective Switcher Pills (Desktop & Interactive Preview) */}
      {showCameraSwitcher && onChangeCamera && (
        <div className="absolute bottom-3 right-3 z-20 flex flex-wrap items-center gap-1 bg-black/75 backdrop-blur-sm p-1 border border-[#313131]">
          {[
            { id: 'exterior-34' as StageCameraMode, label: '3/4 ANSICHT' },
            { id: 'wheel-closeup' as StageCameraMode, label: 'RAD & BREMSE' },
            { id: 'exterior-top' as StageCameraMode, label: 'OBEN' },
            { id: 'interior-cabin' as StageCameraMode, label: 'INTERIEUR' },
            { id: 'interior-seats' as StageCameraMode, label: 'SITZE' },
          ].map((cam) => {
            const active = cameraMode === cam.id;
            return (
              <button
                key={cam.id}
                type="button"
                onClick={() => onChangeCamera(cam.id)}
                className={`px-2.5 py-1 text-[10px] font-lambo-cnd font-bold tracking-wider uppercase transition-colors ${
                  active
                    ? 'bg-[#ffc000] text-black'
                    : 'text-[#dcdcdc] hover:text-white hover:bg-[#222222]'
                }`}
              >
                {cam.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
