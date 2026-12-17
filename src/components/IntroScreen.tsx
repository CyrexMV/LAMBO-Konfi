import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  createDefaultConfig,
  MODEL_FAMILIES,
  VEHICLE_VARIANTS,
} from '../data/lamborghiniCatalog';
import { ModelFamilyId, VehicleVariant } from '../types/configurator';
import { LamborghiniCrest, ModelWordmark } from './LamborghiniBrand';
import { VehicleStage } from './VehicleStage';

interface IntroScreenProps {
  onSelectVariant: (variant: VehicleVariant) => void;
  onOpenPrivacy: () => void;
  cookieAccepted: boolean;
  onAcceptCookies: () => void;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({
  onSelectVariant,
  onOpenPrivacy,
  cookieAccepted,
  onAcceptCookies,
}) => {
  const [familyIdx, setFamilyIdx] = useState<number>(1); // Default Revuelto or Temerario; let's start on Temerario (0) like live site!
  const [activeFamilyIndex, setActiveFamilyIndex] = useState<number>(0);

  const currentFamily = MODEL_FAMILIES[activeFamilyIndex];
  const familyVariants = VEHICLE_VARIANTS.filter((v) => v.familyId === currentFamily.id);

  const [selectedVariantByFamily, setSelectedVariantByFamily] = useState<Record<ModelFamilyId, string>>({
    temerario: 'temerario-spyder',
    revuelto: 'revuelto',
    urus: 'urus-se-performante',
  });

  const activeVariantId = selectedVariantByFamily[currentFamily.id];
  const activeVariant =
    familyVariants.find((v) => v.id === activeVariantId) || familyVariants[0];

  const previewConfig = createDefaultConfig(activeVariant.id);
  // Give Urus / Revuelto SV distinct hero rims for visual variety
  if (activeVariant.id === 'revuelto-sv') {
    previewConfig.wheelVariantId = 'triguero-gold';
  }

  const prevSlide = () => {
    setActiveFamilyIndex((prev) => (prev - 1 + MODEL_FAMILIES.length) % MODEL_FAMILIES.length);
  };

  const nextSlide = () => {
    setActiveFamilyIndex((prev) => (prev + 1) % MODEL_FAMILIES.length);
  };

  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col justify-between overflow-hidden">
      {/* Top Centered Lamborghini Crest */}
      <header className="pt-6 pb-2 flex flex-col items-center justify-center z-20">
        <LamborghiniCrest className="w-11 h-12 drop-shadow-[0_2px_10px_rgba(255,192,0,0.2)]" />
      </header>

      {/* Main Center Carousel Stage */}
      <main className="relative flex-1 flex flex-col items-center justify-center px-4 py-2 max-w-6xl mx-auto w-full">
        {/* Left/Right Carousel Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Vorheriges Modell"
          className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 border border-[#313131] bg-black/70 hover:border-[#ffc000] hover:text-[#ffc000] flex items-center justify-center transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Nächstes Modell"
          className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 border border-[#313131] bg-black/70 hover:border-[#ffc000] hover:text-[#ffc000] flex items-center justify-center transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Wordmark + Giant Ultra-Condensed Headline */}
        <div className="text-center z-20 mt-1 pointer-events-none">
          <ModelWordmark
            familyId={currentFamily.id}
            className="text-lg md:text-2xl mb-1 text-[#f5f5f5]"
          />
          <h1 className="font-lambo-ultra text-4xl sm:text-6xl md:text-7xl lg:text-[84px] leading-[0.94] tracking-tight text-[#f5f5f5] uppercase select-none drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]">
            {activeVariant.slogan}
          </h1>
        </div>

        {/* Hero Vehicle Render */}
        <div className="w-full max-w-4xl h-[230px] sm:h-[300px] md:h-[345px] -mt-2 sm:-mt-4 z-10">
          <VehicleStage
            config={previewConfig}
            cameraMode="exterior-34"
            studioTheme="transparent"
            showCameraSwitcher={false}
          />
        </div>

        {/* Carousel Progress Dashes (1/3, 2/3, 3/3) */}
        <div className="flex items-center gap-2.5 my-2 z-20">
          {MODEL_FAMILIES.map((fam, idx) => (
            <button
              key={fam.id}
              type="button"
              onClick={() => setActiveFamilyIndex(idx)}
              aria-label={`Modellreihe ${fam.title}`}
              className={`h-1.5 transition-all ${
                idx === activeFamilyIndex
                  ? 'w-7 bg-white'
                  : 'w-2 bg-[#494949] hover:bg-[#969696]'
              }`}
            />
          ))}
        </div>

        {/* Horizontal Variant Tabs (Active = #ffc000 text & #ffc000 bottom line) */}
        <div className="w-full max-w-3xl grid grid-cols-2 sm:flex sm:justify-center gap-4 sm:gap-6 mt-2 mb-6 px-2 z-20">
          {familyVariants.map((variant) => {
            const isSelected = variant.id === activeVariant.id;
            return (
              <button
                key={variant.id}
                type="button"
                onClick={() =>
                  setSelectedVariantByFamily((prev) => ({
                    ...prev,
                    [currentFamily.id]: variant.id,
                  }))
                }
                className={`flex-1 max-w-[240px] pb-2.5 pt-1 text-center text-xs sm:text-sm font-semibold tracking-wide transition-colors border-b-2 ${
                  isSelected
                    ? 'text-[#ffc000] border-[#ffc000]'
                    : 'text-[#969696] border-[#313131] hover:text-[#dcdcdc]'
                }`}
              >
                {variant.shortTabName}
              </button>
            );
          })}
        </div>

        {/* Primary Lamborghini Amber CTA: ENTDECKEN */}
        <button
          type="button"
          onClick={() => onSelectVariant(activeVariant)}
          aria-label="Zur Modellauswahlseite gehen"
          className="bg-[#ffc000] hover:bg-[#cc9a00] active:bg-[#997300] text-black font-lambo-cnd font-extrabold uppercase tracking-[0.08em] text-sm sm:text-base px-10 py-3.5 transition-colors z-20"
        >
          ENTDECKEN
        </button>
      </main>

      {/* Legal WLTP Footer Bar (#181818) */}
      <footer className="bg-[#181818] border-t border-[#313131] px-4 sm:px-8 py-3.5 text-center z-20">
        <p className="text-[11px] leading-relaxed text-[#dcdcdc] max-w-5xl mx-auto">
          {activeVariant.wltpNotice}
        </p>
        <button
          type="button"
          onClick={onOpenPrivacy}
          className="mt-1.5 text-[11px] font-lambo-cnd font-bold uppercase tracking-wider text-[#ffc000] hover:underline"
        >
          PRIVACY &amp; LEGAL
        </button>
      </footer>

      {/* Authentic Initial Cookie Policy Modal Overlay (as seen on live configurator) */}
      {!cookieAccepted && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-[#111111]/95 border border-[#313131] p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={onAcceptCookies}
              aria-label="Cookie-Banner schließen"
              className="absolute top-4 right-4 text-[#969696] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="font-lambo-cnd font-bold uppercase tracking-wider text-sm text-white mb-3">
              COOKIE POLICY
            </h2>
            <p className="text-xs leading-relaxed text-[#ababab] mb-6">
              Diese Website verwendet technische Cookies und, vorbehaltlich der Zustimmung des Nutzers,
              Profilierungs- und Analyse-Cookies, um die Nutzung des Lamborghini Car Configurator zu
              verbessern. Um der Verwendung zuzustimmen, wählen Sie „Alle Cookies akzeptieren“ oder
              schließen Sie dieses Banner, um nur mit technisch notwendigen Einstellungen fortzufahren.
            </p>
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={onAcceptCookies}
                className="w-full py-3 bg-[#ffc000] hover:bg-[#cc9a00] text-black font-lambo-cnd font-extrabold uppercase tracking-wider text-xs transition-colors"
              >
                ALLE COOKIES AKZEPTIEREN
              </button>
              <button
                type="button"
                onClick={onAcceptCookies}
                className="w-full py-3 bg-[#262626] hover:bg-[#313131] text-white font-lambo-cnd font-bold uppercase tracking-wider text-xs transition-colors"
              >
                ALLE ABLEHNEN
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
