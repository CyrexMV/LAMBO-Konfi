import React, { useState } from 'react';
import { ArrowLeft, Globe, Search } from 'lucide-react';
import { createDefaultConfig, PAINT_OPTIONS } from '../data/lamborghiniCatalog';
import { VehicleVariant } from '../types/configurator';
import { VehicleStage } from './VehicleStage';

interface ModelOverviewScreenProps {
  variant: VehicleVariant;
  onBackToIntro: () => void;
  onStartConfiguration: (initialPaintId: string) => void;
  onOpenLanguageModal: () => void;
  onOpenLCodeModal: () => void;
  onOpenPrivacy: () => void;
}

export const ModelOverviewScreen: React.FC<ModelOverviewScreenProps> = ({
  variant,
  onBackToIntro,
  onStartConfiguration,
  onOpenLanguageModal,
  onOpenLCodeModal,
  onOpenPrivacy,
}) => {
  const [selectedPaintId, setSelectedPaintId] = useState<string>(variant.defaultPaintId);

  const primaryPaint =
    PAINT_OPTIONS.find((p) => p.id === variant.defaultPaintId) || PAINT_OPTIONS[0];
  const secondaryPaint =
    PAINT_OPTIONS.find((p) => p.id === variant.secondaryPreviewPaintId) || PAINT_OPTIONS[1];
  const activePaint =
    PAINT_OPTIONS.find((p) => p.id === selectedPaintId) || primaryPaint;

  const previewConfig = {
    ...createDefaultConfig(variant.id),
    paintId: selectedPaintId,
  };

  return (
    <div className="relative min-h-screen bg-[#0b0b0c] text-white flex flex-col justify-between overflow-hidden">
      {/* Top Bar: Back Button + Model Title & KPI Metrics on Left, Globe & L-Code on Right */}
      <header className="relative z-20 flex items-start justify-between px-4 sm:px-8 pt-6">
        <div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBackToIntro}
              aria-label="Modell wechseln"
              title="Modell wechseln"
              className="w-10 h-10 bg-white hover:bg-[#e5e5e5] text-black flex items-center justify-center transition-colors shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-lambo-ultra text-4xl sm:text-5xl md:text-6xl tracking-tight uppercase leading-none">
              {variant.name}
            </h1>
          </div>

          {/* 3 KPI Metrics: POWER | MAX SPEED | 0-100 KM/H */}
          <div className="mt-5 flex flex-wrap items-center gap-5 sm:gap-7 pl-0 sm:pl-14">
            <div>
              <div className="text-[10px] font-bold tracking-wider uppercase text-[#ababab]">
                POWER
              </div>
              <div className="font-lambo-cnd font-extrabold text-xl sm:text-2xl text-white">
                {variant.power}
              </div>
            </div>
            <div className="h-8 w-px bg-[#494949]" />
            <div>
              <div className="text-[10px] font-bold tracking-wider uppercase text-[#ababab]">
                MAX SPEED
              </div>
              <div className="font-lambo-cnd font-extrabold text-xl sm:text-2xl text-white">
                {variant.maxSpeed}
              </div>
            </div>
            <div className="h-8 w-px bg-[#494949]" />
            <div>
              <div className="text-[10px] font-bold tracking-wider uppercase text-[#ababab]">
                0-100 KM/H
              </div>
              <div className="font-lambo-cnd font-extrabold text-xl sm:text-2xl text-white">
                {variant.accel}
              </div>
            </div>
          </div>
        </div>

        {/* Top-Right Stacked Crisp White Square Buttons: Sprache & L-Code */}
        <div className="flex flex-col border border-[#dcdcdc] shadow-lg shrink-0">
          <button
            type="button"
            onClick={onOpenLanguageModal}
            title="Sprache ändern"
            aria-label="Sprache ändern"
            className="w-11 h-11 bg-white hover:bg-[#eaeaea] text-black flex items-center justify-center border-b border-[#cccccc] transition-colors"
          >
            <Globe className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onOpenLCodeModal}
            title="L-Code laden"
            aria-label="Konfigurationscode laden"
            className="w-11 h-11 bg-white hover:bg-[#eaeaea] text-black flex flex-col items-center justify-center transition-colors"
          >
            <span className="text-[8px] font-extrabold leading-none tracking-tighter">123</span>
            <Search className="w-3.5 h-3.5 mt-0.5" />
          </button>
        </div>
      </header>

      {/* Center Hero Studio Stage */}
      <main className="relative flex-1 flex items-center justify-center px-4 my-2">
        <div className="w-full max-w-5xl h-[280px] sm:h-[380px] md:h-[440px]">
          <VehicleStage
            config={previewConfig}
            cameraMode="exterior-34"
            studioTheme="transparent"
            showCameraSwitcher={false}
          />
        </div>
      </main>

      {/* Bottom Controls Row: Quick Exterior Hex Tiles (Left) + KONFIGURATION STARTEN (Right) */}
      <div className="relative z-20 px-4 sm:px-8 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        {/* Quick Paint Preview Box with Elongated Horizontal Hexagonal Tiles */}
        <div className="bg-[#181818]/95 border border-[#313131] px-4 py-3 inline-flex flex-col gap-2.5 self-start">
          <div className="flex items-center gap-3">
            {[primaryPaint, secondaryPaint].map((pt) => {
              const selected = pt.id === selectedPaintId;
              return (
                <button
                  key={pt.id}
                  type="button"
                  onClick={() => setSelectedPaintId(pt.id)}
                  className={`relative p-[2px] transition-transform hover:scale-105 ${
                    selected ? 'bg-[#ffc000]' : 'bg-[#494949]'
                  } clip-hex-wide`}
                  aria-label={pt.name}
                >
                  <div
                    className="w-20 h-9 clip-hex-wide relative"
                    style={{
                      background: `linear-gradient(135deg, ${pt.highlightHex} 0%, ${pt.hex} 52%, ${pt.shadowHex} 100%)`,
                    }}
                  />
                </button>
              );
            })}
          </div>
          <div className="text-[10px] font-bold tracking-wider uppercase text-white">
            {activePaint.adPersonam ? 'AD PERSONAM : ' : 'STANDARD : '}
            {activePaint.name}
          </div>
        </div>

        {/* Solid #ffc000 Rectangular CTA: KONFIGURATION STARTEN */}
        <button
          type="button"
          onClick={() => onStartConfiguration(selectedPaintId)}
          className="bg-[#ffc000] hover:bg-[#cc9a00] active:bg-[#997300] text-black font-lambo-cnd font-extrabold uppercase tracking-[0.08em] text-sm sm:text-base px-8 py-4 transition-colors self-stretch sm:self-auto"
        >
          KONFIGURATION STARTEN
        </button>
      </div>

      {/* WLTP Legal Footer */}
      <footer className="bg-[#181818] border-t border-[#313131] px-4 sm:px-8 py-3 text-center z-20">
        <p className="text-[11px] leading-relaxed text-[#ababab] max-w-5xl mx-auto">
          {variant.wltpNotice}
        </p>
        <button
          type="button"
          onClick={onOpenPrivacy}
          className="mt-1 text-[11px] font-lambo-cnd font-bold uppercase tracking-wider text-[#ffc000] hover:underline"
        >
          PRIVACY &amp; LEGAL
        </button>
      </footer>
    </div>
  );
};
