import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Compass,
  Loader2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCw,
  Sparkles,
  SunMoon,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  LAMBORGHINI_ANIMATIONS,
  LAMBORGHINI_ENVIRONMENTS,
  VEHICLE_VARIANTS,
} from '../data/lamborghiniCatalog';
import {
  fetchLamborghiniRenderBundle,
  ResolvedRenderBundle,
} from '../services/lamborghiniRenderApi';
import {
  LamborghiniAnimationTrigger,
  LamborghiniEnvironmentId,
  StageCameraMode,
  VehicleConfiguration,
} from '../types/configurator';

interface VehicleStageProps {
  config: VehicleConfiguration;
  cameraMode?: StageCameraMode;
  onChangeCamera?: (mode: StageCameraMode) => void;
  defaultEnvironment?: LamborghiniEnvironmentId;
  compact?: boolean;
  showHud?: boolean;
  initialFrameIndex?: number;
  resolution?: { width: number; height: number };
  className?: string;
}

export const VehicleStage: React.FC<VehicleStageProps> = ({
  config,
  cameraMode = 'exterior-360',
  onChangeCamera,
  defaultEnvironment = 'envstudionewnight',
  compact = false,
  showHud = true,
  initialFrameIndex = 2, // 40° classic 3/4 hero angle
  resolution = { width: 1280, height: 945 },
  className = '',
}) => {
  const variant =
    VEHICLE_VARIANTS.find((v) => v.id === config.variantId) || VEHICLE_VARIANTS[3];

  const [bundle, setBundle] = useState<ResolvedRenderBundle | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [preloadedCount, setPreloadedCount] = useState<number>(0);

  // Environment & Animation Triggers
  const [environmentId, setEnvironmentId] =
    useState<LamborghiniEnvironmentId>(defaultEnvironment);
  const [activeAnimations, setActiveAnimations] = useState<
    LamborghiniAnimationTrigger[]
  >([]);
  const [openDrawer, setOpenDrawer] = useState<'env' | 'anim' | null>(null);

  // True 360° Turntable Rotation State (0..17 exterior, 0..N-1 interior)
  const [extFrameIndex, setExtFrameIndex] = useState<number>(initialFrameIndex);
  const [intFrameIndex, setIntFrameIndex] = useState<number>(0);
  const [detailOverlayCam, setDetailOverlayCam] = useState<
    null | 'rims' | 'top' | 'engine'
  >(null);

  // Modern UX: Auto-Rotate, Zoom, Fullscreen, Drag Hint
  const [autoRotate, setAutoRotate] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);

  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const dragStartXRef = useRef<number>(0);
  const dragAccumRef = useRef<number>(0);

  const isInterior =
    cameraMode === 'interior-360' ||
    cameraMode === 'interior-cabin' ||
    cameraMode === 'interior-seats';

  // Sync automatic camera hints from configurator tabs while ALWAYS allowing immediate 360° drag!
  useEffect(() => {
    if (cameraMode === 'wheel-closeup') {
      setDetailOverlayCam('rims');
    } else if (cameraMode === 'exterior-top') {
      setDetailOverlayCam('top');
    } else if (cameraMode === 'exterior-engine') {
      setDetailOverlayCam('engine');
    } else {
      setDetailOverlayCam(null);
      if (cameraMode === 'exterior-side') {
        setExtFrameIndex(4); // Side profile on 360 turntable
      } else if (cameraMode === 'exterior-rear') {
        setExtFrameIndex(8); // Rear 3/4 on 360 turntable
      } else if (cameraMode === 'interior-seats') {
        setIntFrameIndex(4); // Front sport seats view
      } else if (cameraMode === 'interior-cabin') {
        setIntFrameIndex(0); // Cabin side cockpit view
      }
    }
  }, [cameraMode]);

  // Reset unsupported animations when switching model bodyType
  useEffect(() => {
    setActiveAnimations((prev) =>
      prev.filter((animId) => {
        const meta = LAMBORGHINI_ANIMATIONS.find((a) => a.id === animId);
        return (
          !meta?.supportedBodies ||
          meta.supportedBodies.includes(variant.bodyType)
        );
      })
    );
  }, [variant.bodyType]);

  // Fetch live official Lamborghini renders whenever configuration, environment, or animations change
  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetchLamborghiniRenderBundle(
      config,
      environmentId,
      activeAnimations,
      resolution
    )
      .then((res) => {
        if (cancelled) return;
        setBundle(res);
        setLoading(false);

        // Preload all 18 360° exterior frames + interior frames in background for zero-flicker 360° spinning!
        let loaded = 0;
        setPreloadedCount(0);
        const urlsToPreload = [
          ...res.exterior360,
          ...res.interior360.map((i) => i.url),
        ];
        urlsToPreload.forEach((u) => {
          const img = new Image();
          img.onload = () => {
            if (!cancelled) {
              loaded += 1;
              setPreloadedCount(loaded);
            }
          };
          img.src = u;
        });
      })
      .catch(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    config,
    environmentId,
    activeAnimations,
    resolution.width,
    resolution.height,
  ]);

  // Auto-Rotate Turntable Timer
  useEffect(() => {
    if (!autoRotate || isDragging) return;
    const interval = window.setInterval(() => {
      setDetailOverlayCam(null);
      if (isInterior) {
        const count = bundle?.interior360.length || 8;
        setIntFrameIndex((prev) => (prev + 1) % count);
      } else {
        setExtFrameIndex((prev) => (prev + 1) % 18);
      }
    }, isInterior ? 1600 : 210);
    return () => window.clearInterval(interval);
  }, [autoRotate, isDragging, isInterior, bundle?.interior360.length]);

  // Step rotation helper (works anywhere — immediately exits any fixed detail view into smooth 360°!)
  const stepRotation = useCallback(
    (delta: number) => {
      setHasInteracted(true);
      setDetailOverlayCam(null);
      if (isInterior) {
        const count = bundle?.interior360.length || 8;
        setIntFrameIndex((prev) => (prev + delta + count * 10) % count);
      } else {
        setExtFrameIndex((prev) => (prev + delta + 180) % 18);
      }
    },
    [isInterior, bundle?.interior360.length]
  );

  // Pointer Drag 360° Handler (Mouse + Touch unified via Pointer Events)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Ignore clicks on HUD buttons
    if ((e.target as HTMLElement).closest('[data-hud-control="true"]')) {
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    setAutoRotate(false);
    setHasInteracted(true);
    dragStartXRef.current = e.clientX;
    dragAccumRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartXRef.current;
    dragStartXRef.current = e.clientX;
    dragAccumRef.current += dx;

    // Sensitivity: 18px per 20° exterior step, 42px per interior panoramic step
    const threshold = isInterior ? 42 : 18;
    if (Math.abs(dragAccumRef.current) >= threshold) {
      const steps = Math.trunc(dragAccumRef.current / threshold);
      dragAccumRef.current -= steps * threshold;
      // Dragging right rotates car clockwise / naturally
      stepRotation(-steps);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      setIsDragging(false);
    }
  };

  // Mouse wheel subtle zoom when Ctrl/pinch or zoom buttons used
  const toggleFullscreen = () => {
    if (!stageContainerRef.current) return;
    if (!document.fullscreenElement) {
      stageContainerRef.current.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleAnimation = (animId: LamborghiniAnimationTrigger) => {
    setActiveAnimations((prev) =>
      prev.includes(animId)
        ? prev.filter((a) => a !== animId)
        : [...prev, animId]
    );
  };

  // Resolve current active photograph URL
  let activeImageUrl = variant.overviewHeroImageUrl;
  let currentAngleLabel = `${extFrameIndex * 20}°`;

  if (bundle) {
    if (isInterior && bundle.interior360.length > 0) {
      const safeIdx = intFrameIndex % bundle.interior360.length;
      activeImageUrl = bundle.interior360[safeIdx].url;
      currentAngleLabel = bundle.interior360[safeIdx].label;
    } else if (detailOverlayCam === 'rims') {
      activeImageUrl = bundle.exteriorDetails.rims;
      currentAngleLabel = 'Felgen & Bremse Detail';
    } else if (detailOverlayCam === 'top') {
      activeImageUrl = bundle.exteriorDetails.top;
      currentAngleLabel = 'Ansicht von oben';
    } else if (detailOverlayCam === 'engine') {
      activeImageUrl = bundle.exteriorDetails.engine;
      currentAngleLabel = 'Motorraum Detail';
    } else {
      activeImageUrl =
        bundle.exterior360[extFrameIndex % bundle.exterior360.length] ||
        bundle.exteriorDetails.hero34;
      currentAngleLabel = `${(extFrameIndex % 18) * 20}°`;
    }
  }

  const supportedAnimations = LAMBORGHINI_ANIMATIONS.filter(
    (a) => !a.supportedBodies || a.supportedBodies.includes(variant.bodyType)
  );

  const currentEnvMeta =
    LAMBORGHINI_ENVIRONMENTS.find((e) => e.id === environmentId) ||
    LAMBORGHINI_ENVIRONMENTS[0];

  const handleDownloadSnapshot = () => {
    window.open(activeImageUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      ref={stageContainerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ touchAction: 'pan-y' }}
      className={`relative w-full h-full overflow-hidden select-none bg-[#0a0a0c] ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      } ${className}`}
    >
      {/* Photorealistic Official Lamborghini Cloud Render */}
      <div className="w-full h-full flex items-center justify-center overflow-hidden">
        <img
          src={activeImageUrl}
          alt={`${variant.name} — ${currentAngleLabel}`}
          draggable={false}
          style={{
            transform: `scale(${zoomLevel})`,
          }}
          className="w-full h-full object-cover transition-transform duration-200 ease-out pointer-events-none"
        />
      </div>

      {/* Subtle Edge Vignettes for Modern Showroom Depth */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

      {/* Subtle Loading Spinner Pill (Non-blocking so previous frame stays crisp during transition!) */}
      {loading && (
        <div className="pointer-events-none absolute top-4 right-4 z-30 flex items-center gap-2 bg-black/75 backdrop-blur-md border border-white/15 px-3 py-1.5 text-[11px] font-lambo-cnd font-bold tracking-wider uppercase text-[#ffc000]">
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          <span>LIVE RENDERING…</span>
        </div>
      )}

      {/* Left/Right Quick 360° Step Chevrons on Compact Views (Intro & Overview & Summary) */}
      {compact && (
        <>
          <button
            type="button"
            data-hud-control="true"
            onClick={() => stepRotation(-1)}
            title="Links drehen"
            className="absolute left-3 bottom-3 z-20 w-8 h-8 bg-black/65 hover:bg-black/90 border border-white/15 hover:border-[#ffc000] text-white flex items-center justify-center backdrop-blur-md transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div
            data-hud-control="true"
            className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] font-lambo-cnd font-bold uppercase tracking-widest text-white/90"
          >
            <RotateCw className="w-3 h-3 text-[#ffc000]" />
            <span>360° ZIEHEN ZUM DREHEN • {currentAngleLabel}</span>
            <button
              type="button"
              onClick={() => setAutoRotate((r) => !r)}
              className="ml-1 text-[#ffc000] hover:underline"
            >
              {autoRotate ? 'PAUSE' : 'AUTO'}
            </button>
          </div>
          <button
            type="button"
            data-hud-control="true"
            onClick={() => stepRotation(1)}
            title="Rechts drehen"
            className="absolute right-3 bottom-3 z-20 w-8 h-8 bg-black/65 hover:bg-black/90 border border-white/15 hover:border-[#ffc000] text-white flex items-center justify-center backdrop-blur-md transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

      {/* FULL MODERN GLASSMORPHIC 360° SHOWROOM HUD (Main Configurator & Overview) */}
      {showHud && !compact && (
        <>
          {/* Top-Right Scene & Fullscreen Floating Controls */}
          <div
            data-hud-control="true"
            className="absolute top-4 right-4 z-30 flex items-center gap-1.5"
          >
            {/* Environment Drawer Toggle */}
            <button
              type="button"
              onClick={() =>
                setOpenDrawer((d) => (d === 'env' ? null : 'env'))
              }
              className={`px-3 py-2 backdrop-blur-md border text-[11px] font-lambo-cnd font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
                openDrawer === 'env'
                  ? 'bg-[#ffc000] text-black border-[#ffc000]'
                  : 'bg-black/70 hover:bg-black/90 text-white border-white/20'
              }`}
            >
              <SunMoon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{currentEnvMeta.shortLabel}</span>
            </button>

            {/* Interactive Car Animations Drawer Toggle (Doors, Wing, Hood, Roof) */}
            <button
              type="button"
              onClick={() =>
                setOpenDrawer((d) => (d === 'anim' ? null : 'anim'))
              }
              className={`px-3 py-2 backdrop-blur-md border text-[11px] font-lambo-cnd font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
                openDrawer === 'anim' || activeAnimations.length > 0
                  ? 'bg-[#ffc000] text-black border-[#ffc000]'
                  : 'bg-black/70 hover:bg-black/90 text-white border-white/20'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                ANIMATIONEN
                {activeAnimations.length > 0 ? ` (${activeAnimations.length})` : ''}
              </span>
            </button>

            {/* Zoom In / Out */}
            <button
              type="button"
              onClick={() =>
                setZoomLevel((z) => (z >= 1.35 ? 1 : Number((z + 0.18).toFixed(2))))
              }
              title="Zoom umschalten"
              className="w-9 h-9 bg-black/70 hover:bg-black/90 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-colors"
            >
              {zoomLevel > 1 ? (
                <ZoomOut className="w-4 h-4 text-[#ffc000]" />
              ) : (
                <ZoomIn className="w-4 h-4" />
              )}
            </button>

            {/* High-Res Photo Snapshot */}
            <button
              type="button"
              onClick={handleDownloadSnapshot}
              title="Original HD-Render öffnen"
              className="w-9 h-9 bg-black/70 hover:bg-black/90 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-colors"
            >
              <Camera className="w-4 h-4" />
            </button>

            {/* Fullscreen */}
            <button
              type="button"
              onClick={toggleFullscreen}
              title="Vollbildmodus"
              className="w-9 h-9 bg-black/70 hover:bg-black/90 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-colors"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4 text-[#ffc000]" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Environment Picker Popover (Real Lamborghini Environment Thumbnails!) */}
          {openDrawer === 'env' && (
            <div
              data-hud-control="true"
              className="absolute top-16 right-4 z-40 w-72 sm:w-80 bg-black/90 backdrop-blur-xl border border-white/20 p-3 shadow-2xl"
            >
              <div className="text-[10px] font-lambo-cnd font-extrabold uppercase tracking-widest text-[#ababab] mb-2">
                SZENE &amp; LICHTUMGEBUNG WÄHLEN
              </div>
              <div className="grid grid-cols-2 gap-2">
                {LAMBORGHINI_ENVIRONMENTS.map((env) => {
                  const active = env.id === environmentId;
                  return (
                    <button
                      key={env.id}
                      type="button"
                      onClick={() => {
                        setEnvironmentId(env.id);
                        setOpenDrawer(null);
                      }}
                      className={`group relative overflow-hidden border text-left transition-all ${
                        active
                          ? 'border-[#ffc000] ring-1 ring-[#ffc000]'
                          : 'border-white/15 hover:border-white/50'
                      }`}
                    >
                      <img
                        src={env.thumbUrl}
                        alt={env.label}
                        className="w-full h-14 object-cover group-hover:scale-105 transition-transform"
                      />
                      <div
                        className={`px-2 py-1 text-[10px] font-lambo-cnd font-bold uppercase tracking-wider flex items-center justify-between ${
                          active
                            ? 'bg-[#ffc000] text-black'
                            : 'bg-black/85 text-white'
                        }`}
                      >
                        <span>{env.label}</span>
                        {active && <span>●</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Vehicle Animations Popover (Open Scissor Doors, Active Rear Wing, Hood, Roof!) */}
          {openDrawer === 'anim' && (
            <div
              data-hud-control="true"
              className="absolute top-16 right-4 z-40 w-72 sm:w-80 bg-black/90 backdrop-blur-xl border border-white/20 p-3 shadow-2xl"
            >
              <div className="text-[10px] font-lambo-cnd font-extrabold uppercase tracking-widest text-[#ababab] mb-2">
                FAHRZEUG-ANIMATIONEN LIVE TESTEN
              </div>
              <div className="grid grid-cols-2 gap-2">
                {supportedAnimations.map((anim) => {
                  const active = activeAnimations.includes(anim.id);
                  return (
                    <button
                      key={anim.id}
                      type="button"
                      onClick={() => toggleAnimation(anim.id)}
                      className={`group relative overflow-hidden border text-left transition-all ${
                        active
                          ? 'border-[#ffc000] ring-1 ring-[#ffc000]'
                          : 'border-white/15 hover:border-white/50'
                      }`}
                    >
                      <img
                        src={anim.thumbUrl}
                        alt={anim.label}
                        className="w-full h-14 object-cover bg-[#181818]"
                      />
                      <div
                        className={`px-2 py-1 text-[10px] font-lambo-cnd font-bold uppercase tracking-wider flex items-center justify-between ${
                          active
                            ? 'bg-[#ffc000] text-black'
                            : 'bg-black/85 text-white'
                        }`}
                      >
                        <span>{anim.label}</span>
                        <span>{active ? 'AN' : 'AUS'}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Interactive 360° Drag Hint Ring (Fades nicely once user rotates, or shows degree compass) */}
          {!hasInteracted && (
            <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
              <div className="px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-[#ffc000]/60 text-white flex items-center gap-2 shadow-2xl animate-pulse">
                <Compass className="w-4 h-4 text-[#ffc000]" />
                <span className="text-xs font-lambo-cnd font-bold uppercase tracking-widest">
                  360° RUNDUM DREHEN (ZIEHEN)
                </span>
              </div>
            </div>
          )}

          {/* Bottom Modern Glassmorphic 360° Orbit & Perspective Dock */}
          <div
            data-hud-control="true"
            className="absolute bottom-3 inset-x-3 z-30 flex flex-col sm:flex-row items-center justify-between gap-2 pointer-events-auto"
          >
            {/* Left: 360° Orbit Scrubber + Auto-Spin + Angle Readout */}
            <div className="flex items-center gap-2 bg-black/75 backdrop-blur-md border border-white/15 px-3 py-1.5 shadow-xl">
              <button
                type="button"
                onClick={() => setAutoRotate((r) => !r)}
                title={autoRotate ? '360° Rotation pausieren' : '360° Auto-Rotation starten'}
                className={`w-7 h-7 flex items-center justify-center border transition-colors ${
                  autoRotate
                    ? 'bg-[#ffc000] border-[#ffc000] text-black'
                    : 'border-white/25 text-white hover:border-[#ffc000] hover:text-[#ffc000]'
                }`}
              >
                {autoRotate ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => stepRotation(-1)}
                title="20° nach links drehen"
                className="p-1 text-white/80 hover:text-[#ffc000]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Smooth 360° Slider Scrubber */}
              <input
                type="range"
                min={0}
                max={isInterior ? Math.max(0, (bundle?.interior360.length || 8) - 1) : 17}
                value={isInterior ? intFrameIndex : extFrameIndex}
                onChange={(e) => {
                  setHasInteracted(true);
                  setDetailOverlayCam(null);
                  const val = Number(e.target.value);
                  if (isInterior) {
                    setIntFrameIndex(val);
                  } else {
                    setExtFrameIndex(val);
                  }
                }}
                aria-label="360 Grad Fahrzeugrotation"
                className="w-24 sm:w-32 accent-[#ffc000] cursor-pointer h-1 bg-white/25"
              />

              <button
                type="button"
                onClick={() => stepRotation(1)}
                title="20° nach rechts drehen"
                className="p-1 text-white/80 hover:text-[#ffc000]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <span className="text-[11px] font-lambo-cnd font-bold uppercase tracking-wider text-[#ffc000] min-w-[54px] text-right">
                {currentAngleLabel}
              </span>

              {preloadedCount > 0 && preloadedCount < 18 && (
                <span className="hidden xl:inline text-[9px] text-white/50 font-mono">
                  {Math.min(100, Math.round((preloadedCount / 18) * 100))}%
                </span>
              )}
            </div>

            {/* Right: Instant Exterior 360 / Wheel / Top / Engine / Interior 360 Switcher */}
            <div className="flex flex-wrap items-center gap-1 bg-black/75 backdrop-blur-md border border-white/15 p-1 shadow-xl">
              {[
                {
                  id: 'ext360',
                  label: '360° EXTERIEUR',
                  active: !isInterior && detailOverlayCam === null,
                  onClick: () => {
                    setDetailOverlayCam(null);
                    onChangeCamera?.('exterior-360');
                  },
                },
                {
                  id: 'rims',
                  label: 'RAD & BREMSE',
                  active: !isInterior && detailOverlayCam === 'rims',
                  onClick: () => {
                    onChangeCamera?.('wheel-closeup');
                    setDetailOverlayCam('rims');
                  },
                },
                {
                  id: 'top',
                  label: 'OBEN',
                  active: !isInterior && detailOverlayCam === 'top',
                  onClick: () => {
                    onChangeCamera?.('exterior-top');
                    setDetailOverlayCam('top');
                  },
                },
                {
                  id: 'engine',
                  label: 'MOTOR',
                  active: !isInterior && detailOverlayCam === 'engine',
                  onClick: () => {
                    onChangeCamera?.('exterior-engine');
                    setDetailOverlayCam('engine');
                  },
                },
                {
                  id: 'int360',
                  label: '360° INTERIEUR',
                  active: isInterior,
                  onClick: () => {
                    setDetailOverlayCam(null);
                    onChangeCamera?.('interior-360');
                  },
                },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={btn.onClick}
                  className={`px-2.5 py-1 text-[10px] font-lambo-cnd font-extrabold tracking-wider uppercase transition-all ${
                    btn.active
                      ? 'bg-[#ffc000] text-black'
                      : 'text-[#dcdcdc] hover:text-white hover:bg-white/10'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
