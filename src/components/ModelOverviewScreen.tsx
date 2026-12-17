import React, { useMemo, useState } from 'react';
import { ArrowLeft, Globe, Search } from 'lucide-react';
import { createDefaultConfig, PAINT_OPTIONS } from '../data/lamborghiniCatalog';
import { StageCameraMode, VehicleVariant } from '../types/configurator';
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
  const [cameraMode, setCameraMode] = useState<StageCameraMode>('exterior-360');

  const primaryPaint =
    PAINT_OPTIONS.find((p) => p.id === variant.defaultPaintId) || PAINT_OPTIONS[0];
  const secondaryPaint =
    PAINT_OPTIONS.find((p) => p.id === variant.secondaryPreviewPaintId) || PAINT_OPTIONS[1];
  const activePaint =
    PAINT_OPTIONS.find((p) => p.id === selectedPaintId) || primaryPaint;

  const previewConfig = useMemo(
    () => ({
      ...createDefaultConfig(variant.id),
      paintId: selectedPaintId,
    }),
    [variant.id, selectedPaintId]
  );

  return (
    <div className="relative min-h-screen bg-[#08080a] text-white flex flex-col justify-between overflow-hidden">
      {/* Full-Bleed 360° Interactive Showroom Background Stage! */}
      <div className="relative flex-1 min-h-[75vh] w-full flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <VehicleStage
            config={previewConfig}
            cameraMode={cameraMode}
            onChangeCamera={setCameraMode}
            showHud={true}
            initialFrameIndex={0}
          />
        </div>

        {/* Top Floating Header Overlay */}
        <header className="relative z-20 flex items-start justify-between px-4 sm:px-8 pt-6 pointer-events-none">
          <div className="pointer-events-auto bg-black/55 backdrop-blur-md border border-white/15 p-4 sm:p-5">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onBackToIntro}
                aria-label="Modell wechseln"
                title="Modell wechseln"
                className="w-10 h-10 bg-white hover:bg-[#ffc000] text-black flex items-center justify-center transition-colors shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="font-lambo-ultra text-3xl sm:text-5xl tracking-tight uppercase leading-none">
                {variant.name}
              </h1>
            </div>

            {/* 3 KPI Metrics: POWER | MAX SPEED | 0-100 KM/H */}
            <div className="mt-4 flex flex-wrap items-center gap-5 sm:gap-7">
              <div>
                <div className="text-[10px] font-bold tracking-wider uppercase text-[#ababab]">
                  POWER
                </div>
                <div className="font-lambo-cnd font-extrabold text-xl sm:text-2xl text-white">
                  {variant.power}
                </div>
              </div>
              <div className="h-8 w-px bg-white/20" />
              <div>
                <div className="text-[10px] font-bold tracking-wider uppercase text-[#ababab]">
                  MAX SPEED
                </div>
                <div className="font-lambo-cnd font-extrabold text-xl sm:text-2xl text-white">
                  {variant.maxSpeed}
                </div>
              </div>
              <div className="h-8 w-px bg-white/20" />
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

          {/* Top-Right Language & L-Code Stacked Buttons (shifted down slightly below scene HUD or left of HUD) */}
          <div className="pointer-events-auto mt-14 flex flex-col border border-[#dcdcdc] shadow-xl shrink-0">
            <button
              type="button"
              onClick={onOpenLanguageModal}
              title="Sprache ändern"
              aria-label="Sprache ändern"
              className="w-10 h-10 bg-white hover:bg-[#ffc000] text-black flex items-center justify-center border-b border-[#cccccc] transition-colors"
            >
              <Globe className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenLCodeModal}
              title="L-Code laden"
              aria-label="Konfigurationscode laden"
              className="w-10 h-10 bg-white hover:bg-[#ffc000] text-black flex flex-col items-center justify-center transition-colors"
            >
              <span className="text-[8px] font-extrabold leading-none tracking-tighter">123</span>
              <Search className="w-3.5 h-3.5 mt-0.5" />
            </button>
          </div>
        </header>

        {/* Bottom Controls Above 360 Dock */}
        <div className="relative z-20 px-4 sm:px-8 pb-16 pt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pointer-events-none">
          {/* Quick Paint Preview Box with Elongated Horizontal Hexagonal Tiles */}
          <div className="pointer-events-auto bg-black/80 backdrop-blur-md border border-white/20 px-4 py-3 inline-flex flex-col gap-2.5 self-start shadow-2xl">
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
            className="pointer-events-auto bg-[#ffc000] hover:bg-[#cc9a00] active:bg-[#997300] text-black font-lambo-cnd font-extrabold uppercase tracking-[0.08em] text-sm sm:text-base px-9 py-4 transition-all shadow-[0_0_30px_rgba(255,192,0,0.35)] self-stretch sm:self-auto"
          >
            KONFIGURATION STARTEN
          </button>
        </div>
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
