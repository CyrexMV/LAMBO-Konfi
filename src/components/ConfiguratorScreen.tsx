import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Grid,
  List,
  Menu,
  Minus,
  Plus,
  Redo2,
  Undo2,
  X,
} from 'lucide-react';
import {
  ACCESSORIES_OPTIONS,
  CALIPER_OPTIONS,
  COLOR_FAMILY_FILTERS,
  EQUIPMENT_OPTIONS,
  EXTERIOR_CARBON_OPTIONS,
  EXTERIOR_DETAIL_OPTIONS,
  FLOOR_MAT_OPTIONS,
  INTERIOR_CARBON_OPTIONS,
  INTERIOR_PRIMARY_COLORS,
  INTERIOR_SCHEMES,
  INTERIOR_SECONDARY_COLORS,
  INTERIOR_STITCHING_COLORS,
  LIVERY_OPTIONS,
  PAINT_OPTIONS,
  SEAT_OPTIONS,
  SEATBELT_COLORS,
  STEERING_WHEEL_OPTIONS,
  STYLE_PACKAGE_OPTIONS,
  TYRE_OPTIONS,
  UPHOLSTERY_EXTRA_OPTIONS,
  UPPER_VIEW_OPTIONS,
  VEHICLE_VARIANTS,
  WHEEL_DETAIL_OPTIONS,
  WHEEL_FAMILIES,
  WHEEL_VARIANTS,
} from '../data/lamborghiniCatalog';
import {
  ColorFamily,
  PaintFinish,
  StageCameraMode,
  VehicleConfiguration,
} from '../types/configurator';
import {
  AdPersonamBadge,
  FacetedHexSwatch,
  LamborghiniCrest,
  WheelThumbnailSvg,
} from './LamborghiniBrand';
import { VehicleStage } from './VehicleStage';

export type PrimaryArea = 'exterior' | 'interior' | 'equipment';

interface ConfiguratorScreenProps {
  config: VehicleConfiguration;
  onUpdateConfig: (updater: (prev: VehicleConfiguration) => VehicleConfiguration) => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onReset: () => void;
  onOpenSummary: () => void;
  onOpenInquiry: () => void;
  onSwitchModel: () => void;
  onOpenLCodeModal: () => void;
  onOpenLanguageModal: () => void;
  onOpenPrivacy: () => void;
  initialJumpTarget?: { area: PrimaryArea; path: string[] } | null;
  onClearJumpTarget?: () => void;
}

export const ConfiguratorScreen: React.FC<ConfiguratorScreenProps> = ({
  config,
  onUpdateConfig,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onReset,
  onOpenSummary,
  onOpenInquiry,
  onSwitchModel,
  onOpenLCodeModal,
  onOpenLanguageModal,
  onOpenPrivacy,
  initialJumpTarget,
  onClearJumpTarget,
}) => {
  const variant = VEHICLE_VARIANTS.find((v) => v.id === config.variantId) || VEHICLE_VARIANTS[3];

  const [area, setArea] = useState<PrimaryArea>('exterior');
  const [navPath, setNavPath] = useState<string[]>([]);
  const [cameraMode, setCameraMode] = useState<StageCameraMode>('exterior-360');
  const [wltpExpanded, setWltpExpanded] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Exterior Paint filter states
  const [colorFamily, setColorFamily] = useState<ColorFamily>('ALL');
  const [paintFinish, setPaintFinish] = useState<PaintFinish>('SHINY');
  const [paintViewMode, setPaintViewMode] = useState<'grid' | 'list'>('grid');

  // Wheel family filter state
  const currentWheelVariant =
    WHEEL_VARIANTS.find((w) => w.id === config.wheelVariantId) || WHEEL_VARIANTS[0];
  const [selectedWheelFamilyId, setSelectedWheelFamilyId] = useState<string>(
    currentWheelVariant.familyId
  );

  // Equipment & Accessories filter pills
  const [equipmentFilter, setEquipmentFilter] = useState<string>('Alle');
  const [accessoriesFilter, setAccessoriesFilter] = useState<string>('Alle');

  // "MEHR INFORMATIONEN" modal state
  const [infoModalItem, setInfoModalItem] = useState<{
    title: string;
    description: string;
    adPersonam?: boolean;
    onApply?: () => void;
    isSelected?: boolean;
  } | null>(null);

  // Handle jump from Summary "BEARBEITEN"
  useEffect(() => {
    if (initialJumpTarget) {
      setArea(initialJumpTarget.area);
      setNavPath(initialJumpTarget.path);
      onClearJumpTarget?.();
    }
  }, [initialJumpTarget, onClearJumpTarget]);

  // Context-aware automatic camera switching while keeping full 360° drag rotation available at all times
  useEffect(() => {
    const leaf = navPath[navPath.length - 1];
    if (area === 'interior') {
      if (leaf === 'seatsbelts' || leaf === 'seats' || leaf === 'seatbelts') {
        setCameraMode('interior-seats');
      } else {
        setCameraMode('interior-cabin');
      }
      return;
    }

    if (area === 'exterior') {
      if (leaf === 'calipers') {
        setCameraMode('wheel-closeup');
      } else if (leaf === 'wheels-list' || leaf === 'wheels') {
        setCameraMode('exterior-side');
      } else if (leaf === 'upperview') {
        setCameraMode('exterior-top');
      } else {
        setCameraMode('exterior-360');
      }
      return;
    }

    setCameraMode('exterior-360');
  }, [area, navPath]);

  const switchArea = (nextArea: PrimaryArea) => {
    setArea(nextArea);
    setNavPath([]);
  };

  const pushPath = (segment: string) => {
    setNavPath((prev) => [...prev, segment]);
  };

  const popPath = () => {
    setNavPath((prev) => prev.slice(0, -1));
  };

  // Filtered paints grouped by palette
  const groupedPaints = useMemo(() => {
    const filtered = PAINT_OPTIONS.filter(
      (p) =>
        p.finish === paintFinish &&
        (colorFamily === 'ALL' || p.family === colorFamily)
    );
    const groups: Record<string, typeof PAINT_OPTIONS> = {};
    for (const p of filtered) {
      if (!groups[p.palette]) groups[p.palette] = [];
      groups[p.palette].push(p);
    }
    return groups;
  }, [colorFamily, paintFinish]);

  const toggleMultiOption = (
    field:
      | 'wheelDetailsIds'
      | 'exteriorDetailIds'
      | 'exteriorCarbonIds'
      | 'upholsteryExtraIds'
      | 'interiorCarbonIds'
      | 'equipmentIds'
      | 'accessoriesIds',
    id: string
  ) => {
    onUpdateConfig((prev) => {
      const exists = prev[field].includes(id);
      return {
        ...prev,
        [field]: exists ? prev[field].filter((x) => x !== id) : [...prev[field], id],
      };
    });
  };

  // Breadcrumb label resolution
  const LABEL_MAP: Record<string, string> = {
    colors: 'Außenfarbe',
    wheels: 'Felgen',
    'wheels-list': 'Felgen',
    tyres: 'Reifen',
    'wheel-details': 'Details',
    calipers: 'Bremse und bremssättel',
    upperview: 'Ansicht von oben',
    details: 'Details',
    'style-packages': 'Style-Pakete',
    'extra-details': 'Zusätzliche Details',
    carbon: 'Carbon',
    liveries: 'Lackierungen und Aufkleber',
    interiorscheme: 'Farbe und ausstattung',
    'scheme-detail':
      INTERIOR_SCHEMES.find((s) => s.id === config.interiorSchemeId)?.name ||
      'Ausstattung',
    seatsbelts: 'Sitze und Gurte',
    upholstery: 'Zusätzliche Polsterungen',
    floormats: 'Fussmatten',
    steering: 'Lenkrad',
    'interior-carbon': 'Carbon',
    ausstattung: 'Ausstattung',
    accessori: 'Accessori Originali',
  };

  const areaTitle =
    area === 'exterior' ? 'EXTERIEUR' : area === 'interior' ? 'INTERIEUR' : 'OPTIONEN';

  const topFloatingLabel =
    navPath.length === 0
      ? variant.name
      : navPath.length === 1
      ? areaTitle
      : (LABEL_MAP[navPath[navPath.length - 2]] || areaTitle).toUpperCase();

  const currentSectionTitle =
    navPath.length > 0 ? LABEL_MAP[navPath[navPath.length - 1]] || areaTitle : '';

  const renderCategoryRow = (title: string, onClick: () => void, subtitle?: string) => (
    <button
      key={title}
      type="button"
      onClick={onClick}
      className="w-full bg-[#181818] hover:bg-[#232323] border border-transparent hover:border-[#313131] px-4 py-3.5 flex items-center justify-between text-left transition-colors"
    >
      <div>
        <div className="font-lambo-cnd font-bold uppercase tracking-wider text-sm text-white">
          {title}
        </div>
        {subtitle && <div className="text-xs text-[#969696] mt-0.5">{subtitle}</div>}
      </div>
      <ChevronRight className="w-4 h-4 text-[#dcdcdc] shrink-0" />
    </button>
  );

  const renderCheckboxRow = (item: {
    id: string;
    name: string;
    description: string;
    adPersonam?: boolean;
    checked: boolean;
    onToggle: () => void;
    swatchColor?: string;
    customThumb?: React.ReactNode;
  }) => (
    <div
      key={item.id}
      className="border-b border-[#313131] py-3.5 px-1 flex items-center justify-between gap-3"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        {item.customThumb ? (
          <div className="shrink-0">{item.customThumb}</div>
        ) : item.swatchColor ? (
          <div
            className="w-3.5 h-10 rounded-sm border border-white/20 shrink-0"
            style={{ backgroundColor: item.swatchColor }}
          />
        ) : null}
        <div className="min-w-0">
          <div
            onClick={item.onToggle}
            className="text-xs sm:text-[13px] font-medium text-white cursor-pointer hover:text-[#ffc000] transition-colors"
          >
            {item.name}
          </div>
          <button
            type="button"
            onClick={() =>
              setInfoModalItem({
                title: item.name,
                description: item.description,
                adPersonam: item.adPersonam,
                isSelected: item.checked,
                onApply: item.onToggle,
              })
            }
            className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#dcdcdc] underline hover:text-[#ffc000]"
          >
            MEHR INFORMATIONEN
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {item.adPersonam && <AdPersonamBadge />}
        <button
          type="button"
          onClick={item.onToggle}
          aria-pressed={item.checked}
          className={`w-5 h-5 border flex items-center justify-center transition-colors ${
            item.checked
              ? 'bg-[#ffc000] border-[#ffc000] text-black'
              : 'border-[#dcdcdc] bg-transparent hover:border-[#ffc000]'
          }`}
        >
          {item.checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
        </button>
      </div>
    </div>
  );

  const renderInteriorRadioSwatchRow = (
    swatch: { id: string; name: string; hex: string },
    selected: boolean,
    onSelect: () => void
  ) => (
    <button
      key={swatch.id}
      type="button"
      onClick={onSelect}
      className={`w-full px-3.5 py-3 flex items-center justify-between text-left transition-colors ${
        selected
          ? 'bg-[#141414] border border-[#dcdcdc]'
          : 'bg-black border-b border-[#262626] hover:bg-[#121212]'
      }`}
    >
      <div className="flex items-center gap-3.5">
        <FacetedHexSwatch hex={swatch.hex} size="sm" finish="MATT" />
        <span className="text-xs font-semibold text-white">{swatch.name}</span>
      </div>
      <span
        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
          selected ? 'border-white' : 'border-[#969696]'
        }`}
      >
        {selected && <span className="w-2 h-2 rounded-full bg-white" />}
      </span>
    </button>
  );

  const renderActiveSubPanel = () => {
    const leaf = navPath[navPath.length - 1];

    // ================= EXTERIEUR =================
    if (area === 'exterior') {
      if (!leaf) {
        return (
          <div className="space-y-2">
            <div className="text-xs text-[#dcdcdc] mb-2">Ihre Konfiguration startet hier</div>
            {renderCategoryRow('AUSSENFARBE', () => pushPath('colors'))}
            {renderCategoryRow('FELGEN', () => pushPath('wheels'))}
            {renderCategoryRow('ANSICHT VON OBEN', () => pushPath('upperview'))}
            {renderCategoryRow('DETAILS', () => pushPath('details'))}
            {renderCategoryRow('CARBON', () => pushPath('carbon'))}
            {renderCategoryRow('LACKIERUNGEN UND AUFKLEBER', () => pushPath('liveries'))}
          </div>
        );
      }

      if (leaf === 'colors') {
        const activePaint = PAINT_OPTIONS.find((p) => p.id === config.paintId);
        return (
          <div>
            {/* 11 Point-top Hex Color Family Filter Strip */}
            <div className="bg-[#181818] px-3 py-2.5 flex items-center gap-2 overflow-x-auto mb-3">
              {COLOR_FAMILY_FILTERS.map((fam) => {
                const isSelected = colorFamily === fam.id;
                return (
                  <button
                    key={fam.id}
                    type="button"
                    onClick={() => setColorFamily(fam.id)}
                    title={fam.label}
                    className={`relative w-8 h-9 shrink-0 flex items-center justify-center transition-transform ${
                      isSelected ? 'scale-110' : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div
                      className={`w-full h-full clip-hex-point flex items-center justify-center ${
                        isSelected ? 'ring-2 ring-[#ffc000]' : ''
                      }`}
                      style={{
                        background:
                          fam.id === 'ALL'
                            ? '#ffffff'
                            : `linear-gradient(135deg, #ffffff33 0%, ${fam.hex} 55%, #00000088 100%)`,
                      }}
                    >
                      {fam.id === 'ALL' && (
                        <span className="text-[8px] font-extrabold text-black tracking-tighter">
                          ALL
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* SHINY | MATT Segmented Toggle + Grid/List View Toggle */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex-1 grid grid-cols-2 border border-[#313131]">
                {(['SHINY', 'MATT'] as PaintFinish[]).map((fin) => {
                  const active = paintFinish === fin;
                  return (
                    <button
                      key={fin}
                      type="button"
                      onClick={() => setPaintFinish(fin)}
                      className={`py-2 text-xs font-bold tracking-wider uppercase transition-colors ${
                        active
                          ? 'bg-white text-black'
                          : 'bg-[#181818] text-[#dcdcdc] hover:text-white'
                      }`}
                    >
                      {fin}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setPaintViewMode((m) => (m === 'grid' ? 'list' : 'grid'))}
                title={paintViewMode === 'grid' ? 'Listenansicht' : 'Rasteransicht'}
                className="w-9 h-9 bg-[#181818] border border-[#313131] hover:border-white flex items-center justify-center text-white"
              >
                {paintViewMode === 'grid' ? (
                  <List className="w-4 h-4" />
                ) : (
                  <Grid className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Currently Selected Paint Indicator */}
            {activePaint && (
              <div className="mb-4 text-xs text-[#dcdcdc] flex items-center gap-2">
                <span className="text-[#969696]">Ausgewählt:</span>
                <span className="font-semibold text-white">{activePaint.name}</span>
                <span className="text-[#969696]">({activePaint.palette} – {activePaint.finish})</span>
                {activePaint.adPersonam && <AdPersonamBadge className="w-4 h-4" />}
              </div>
            )}

            {/* Palette Groups */}
            <div className="space-y-5">
              {Object.entries(groupedPaints).map(([paletteName, paints]) => (
                <div key={paletteName}>
                  <div className="text-[11px] font-semibold text-[#dcdcdc] mb-2.5">
                    {paletteName}
                  </div>
                  {paintViewMode === 'grid' ? (
                    <div className="flex flex-wrap gap-2.5">
                      {paints.map((pt) => (
                        <FacetedHexSwatch
                          key={pt.id}
                          hex={pt.hex}
                          highlightHex={pt.highlightHex}
                          shadowHex={pt.shadowHex}
                          finish={pt.finish}
                          selected={config.paintId === pt.id}
                          label={pt.name}
                          onClick={() =>
                            onUpdateConfig((prev) => ({ ...prev, paintId: pt.id }))
                          }
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {paints.map((pt) => {
                        const selected = config.paintId === pt.id;
                        return (
                          <button
                            key={pt.id}
                            type="button"
                            onClick={() =>
                              onUpdateConfig((prev) => ({ ...prev, paintId: pt.id }))
                            }
                            className={`w-full px-3 py-2 flex items-center justify-between text-left ${
                              selected
                                ? 'bg-[#181818] border border-white'
                                : 'border-b border-[#262626] hover:bg-[#141414]'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <FacetedHexSwatch
                                hex={pt.hex}
                                highlightHex={pt.highlightHex}
                                shadowHex={pt.shadowHex}
                                finish={pt.finish}
                                size="sm"
                              />
                              <span className="text-xs font-medium text-white">{pt.name}</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                              {pt.adPersonam && <AdPersonamBadge />}
                              <span
                                className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                  selected ? 'border-[#ffc000]' : 'border-[#969696]'
                                }`}
                              >
                                {selected && (
                                  <span className="w-2 h-2 rounded-full bg-[#ffc000]" />
                                )}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      }

      if (leaf === 'wheels') {
        return (
          <div className="space-y-2">
            {renderCategoryRow('FELGEN', () => pushPath('wheels-list'), currentWheelVariant.name)}
            {renderCategoryRow(
              'REIFEN',
              () => pushPath('tyres'),
              TYRE_OPTIONS.find((t) => t.id === config.tyreId)?.name
            )}
            {renderCategoryRow('DETAILS', () => pushPath('wheel-details'))}
            {renderCategoryRow(
              'BREMSE UND BREMSSÄTTEL',
              () => pushPath('calipers'),
              CALIPER_OPTIONS.find((c) => c.id === config.caliperId)?.name
            )}
          </div>
        );
      }

      if (leaf === 'wheels-list') {
        const activeFamily =
          WHEEL_FAMILIES.find((f) => f.id === selectedWheelFamilyId) || WHEEL_FAMILIES[0];
        const variantsForFamily = WHEEL_VARIANTS.filter(
          (w) => w.familyId === activeFamily.id
        );
        const caliperHex =
          CALIPER_OPTIONS.find((c) => c.id === config.caliperId)?.hex || '#f25c19';

        return (
          <div>
            <div className="text-[11px] text-[#dcdcdc] mb-2">Felgen nach Familie filtern</div>
            <div className="flex items-center gap-3 mb-4 overflow-x-auto pb-1">
              {WHEEL_FAMILIES.map((fam) => {
                const isSelectedFam = fam.id === activeFamily.id;
                const sampleVar =
                  WHEEL_VARIANTS.find((w) => w.familyId === fam.id) || WHEEL_VARIANTS[0];
                return (
                  <button
                    key={fam.id}
                    type="button"
                    onClick={() => setSelectedWheelFamilyId(fam.id)}
                    className={`relative p-3 border transition-colors shrink-0 ${
                      isSelectedFam
                        ? 'bg-[#1f1f1f] border-[#ffc000]'
                        : 'bg-[#111111] border-[#262626] hover:border-[#494949]'
                    }`}
                  >
                    {fam.adPersonam && (
                      <div className="absolute top-1.5 right-1.5">
                        <AdPersonamBadge className="w-4 h-4" />
                      </div>
                    )}
                    <WheelThumbnailSvg
                      spokeStyle={fam.spokeStyle}
                      finishColor={sampleVar.finishColor}
                      accentColor={sampleVar.accentColor}
                      caliperHex={caliperHex}
                      thumbUrl={fam.thumbUrl}
                      className="w-20 h-20"
                    />
                  </button>
                );
              })}
            </div>

            <div className="text-sm font-bold text-white mb-1">{activeFamily.name}</div>
            <div className="text-xs text-[#ababab] mb-4">
              Ausgewählt: <span className="text-white font-medium">{currentWheelVariant.name}</span>
            </div>

            <div>
              {variantsForFamily.map((wv) =>
                renderCheckboxRow({
                  id: wv.id,
                  name: wv.name,
                  description: `Geschmiedetes Leichtmetallrad der Familie ${activeFamily.name} in exklusivem Lamborghini-Finish.`,
                  adPersonam: wv.adPersonam,
                  checked: config.wheelVariantId === wv.id,
                  onToggle: () =>
                    onUpdateConfig((prev) => ({ ...prev, wheelVariantId: wv.id })),
                  customThumb: (
                    <WheelThumbnailSvg
                      spokeStyle={activeFamily.spokeStyle}
                      finishColor={wv.finishColor}
                      accentColor={wv.accentColor}
                      caliperHex={caliperHex}
                      thumbUrl={wv.thumbUrl || activeFamily.thumbUrl}
                      className="w-12 h-12"
                    />
                  ),
                })
              )}
            </div>
          </div>
        );
      }

      if (leaf === 'tyres') {
        return (
          <div>
            {TYRE_OPTIONS.map((t) =>
              renderCheckboxRow({
                id: t.id,
                name: t.name,
                description: t.description,
                checked: config.tyreId === t.id,
                onToggle: () => onUpdateConfig((prev) => ({ ...prev, tyreId: t.id })),
              })
            )}
          </div>
        );
      }

      if (leaf === 'wheel-details') {
        return (
          <div>
            {WHEEL_DETAIL_OPTIONS.map((d) =>
              renderCheckboxRow({
                id: d.id,
                name: d.name,
                description: d.description,
                adPersonam: d.adPersonam,
                checked: config.wheelDetailsIds.includes(d.id),
                onToggle: () => toggleMultiOption('wheelDetailsIds', d.id),
              })
            )}
          </div>
        );
      }

      if (leaf === 'calipers') {
        return (
          <div>
            {CALIPER_OPTIONS.map((cal) =>
              renderCheckboxRow({
                id: cal.id,
                name: cal.name,
                description: cal.description,
                adPersonam: cal.adPersonam,
                checked: config.caliperId === cal.id,
                swatchColor: cal.hex,
                customThumb: cal.thumbUrl ? (
                  <img
                    src={cal.thumbUrl}
                    alt={cal.name}
                    className="w-10 h-12 object-contain"
                  />
                ) : undefined,
                onToggle: () =>
                  onUpdateConfig((prev) => ({ ...prev, caliperId: cal.id })),
              })
            )}
          </div>
        );
      }

      if (leaf === 'upperview') {
        return (
          <div>
            {UPPER_VIEW_OPTIONS.map((opt) =>
              renderCheckboxRow({
                id: opt.id,
                name: opt.name,
                description: opt.description,
                adPersonam: opt.adPersonam,
                checked: config.upperViewId === opt.id,
                customThumb: opt.thumbUrl ? (
                  <img
                    src={opt.thumbUrl}
                    alt={opt.name}
                    className="w-14 h-11 object-contain"
                  />
                ) : undefined,
                onToggle: () =>
                  onUpdateConfig((prev) => ({ ...prev, upperViewId: opt.id })),
              })
            )}
          </div>
        );
      }

      if (leaf === 'details') {
        return (
          <div className="space-y-2">
            {renderCategoryRow(
              'STYLE-PAKETE',
              () => pushPath('style-packages'),
              STYLE_PACKAGE_OPTIONS.find((s) => s.id === config.stylePackageId)?.name
            )}
            {renderCategoryRow('ZUSÄTZLICHE DETAILS', () => pushPath('extra-details'))}
          </div>
        );
      }

      if (leaf === 'style-packages') {
        return (
          <div>
            {STYLE_PACKAGE_OPTIONS.map((sp) =>
              renderCheckboxRow({
                id: sp.id,
                name: sp.name,
                description: sp.description,
                adPersonam: sp.adPersonam,
                checked: config.stylePackageId === sp.id,
                onToggle: () =>
                  onUpdateConfig((prev) => ({ ...prev, stylePackageId: sp.id })),
              })
            )}
          </div>
        );
      }

      if (leaf === 'extra-details') {
        return (
          <div>
            {EXTERIOR_DETAIL_OPTIONS.map((ed) =>
              renderCheckboxRow({
                id: ed.id,
                name: ed.name,
                description: ed.description,
                checked: config.exteriorDetailIds.includes(ed.id),
                onToggle: () => toggleMultiOption('exteriorDetailIds', ed.id),
              })
            )}
          </div>
        );
      }

      if (leaf === 'carbon') {
        return (
          <div>
            <div className="grid grid-cols-2 border border-[#313131] mb-4">
              {(['shiny', 'matt'] as const).map((fin) => {
                const active = config.exteriorCarbonFinish === fin;
                return (
                  <button
                    key={fin}
                    type="button"
                    onClick={() =>
                      onUpdateConfig((prev) => ({ ...prev, exteriorCarbonFinish: fin }))
                    }
                    className={`py-2 text-xs font-bold uppercase tracking-wider ${
                      active ? 'bg-white text-black' : 'bg-[#181818] text-[#dcdcdc]'
                    }`}
                  >
                    {fin === 'shiny' ? 'GLÄNZEND (SHINY)' : 'MATT'}
                  </button>
                );
              })}
            </div>
            {EXTERIOR_CARBON_OPTIONS.map((cb) =>
              renderCheckboxRow({
                id: cb.id,
                name: `${cb.name} (${config.exteriorCarbonFinish === 'shiny' ? 'glänzend' : 'matt'})`,
                description: cb.description,
                adPersonam: cb.adPersonam,
                checked: config.exteriorCarbonIds.includes(cb.id),
                onToggle: () => toggleMultiOption('exteriorCarbonIds', cb.id),
              })
            )}
          </div>
        );
      }

      if (leaf === 'liveries') {
        return (
          <div>
            {LIVERY_OPTIONS.map((liv) =>
              renderCheckboxRow({
                id: liv.id,
                name: liv.name,
                description: liv.description,
                adPersonam: liv.adPersonam,
                swatchColor: liv.colorHex || '#313131',
                checked: config.liveryId === liv.id,
                onToggle: () =>
                  onUpdateConfig((prev) => ({ ...prev, liveryId: liv.id })),
              })
            )}
          </div>
        );
      }
    }

    // ================= INTERIEUR =================
    if (area === 'interior') {
      if (!leaf) {
        return (
          <div className="space-y-2">
            {renderCategoryRow('FARBE UND AUSSTATTUNG', () => pushPath('interiorscheme'))}
            {renderCategoryRow('SITZE UND GURTE', () => pushPath('seatsbelts'))}
            {renderCategoryRow('ZUSÄTZLICHE POLSTERUNGEN', () => pushPath('upholstery'))}
            {renderCategoryRow('FUSSMATTEN', () => pushPath('floormats'))}
            {renderCategoryRow('LENKRAD', () => pushPath('steering'))}
            {renderCategoryRow('CARBON', () => pushPath('interior-carbon'))}
            {renderCategoryRow('OPTIONEN', () => {
              setArea('equipment');
              setNavPath(['accessori']);
            })}
          </div>
        );
      }

      if (leaf === 'interiorscheme') {
        return (
          <div className="space-y-2.5">
            {INTERIOR_SCHEMES.map((scheme) => {
              const selected = config.interiorSchemeId === scheme.id;
              return (
                <button
                  key={scheme.id}
                  type="button"
                  onClick={() => {
                    onUpdateConfig((prev) => ({ ...prev, interiorSchemeId: scheme.id }));
                    pushPath('scheme-detail');
                  }}
                  className={`w-full p-4 bg-[#181818] hover:bg-[#222222] border flex items-center justify-between text-left transition-colors ${
                    selected ? 'border-[#ffc000]' : 'border-[#262626]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <LamborghiniCrest className="w-8 h-9 shrink-0 opacity-90" />
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                        <span>{scheme.name}</span>
                        {scheme.adPersonam && <AdPersonamBadge className="w-4 h-4" />}
                      </div>
                      <div className="text-[11px] text-[#ababab] mt-0.5">{scheme.subtitle}</div>
                      <div className="mt-1.5 text-xs font-semibold flex items-center gap-1.5">
                        <span className="text-[#969696]">Status:</span>
                        {selected ? (
                          <span className="text-white inline-flex items-center gap-1">
                            <span className="w-3.5 h-3.5 rounded-full border border-[#ffc000] text-[#ffc000] inline-flex items-center justify-center text-[9px]">
                              ✓
                            </span>
                            Ausgewählt
                          </span>
                        ) : (
                          <span className="text-[#969696]">⊘ Nichts</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#dcdcdc] shrink-0" />
                </button>
              );
            })}
          </div>
        );
      }

      if (leaf === 'scheme-detail') {
        const showSecondary =
          config.interiorSchemeId !== 'unicolor-corsa' &&
          config.interiorSchemeId !== 'unicolor-contrast-stitch';

        return (
          <div className="space-y-6">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#dcdcdc] mb-2">
                HAUPTFARBE
              </div>
              <div className="space-y-1">
                {INTERIOR_PRIMARY_COLORS.map((sw) =>
                  renderInteriorRadioSwatchRow(
                    sw,
                    config.interiorPrimaryColorId === sw.id,
                    () =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        interiorPrimaryColorId: sw.id,
                      }))
                  )
                )}
              </div>
            </div>

            {showSecondary && (
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#dcdcdc] mb-2">
                  ZWEITE FARBE
                </div>
                <div className="space-y-1">
                  {INTERIOR_SECONDARY_COLORS.map((sw) =>
                    renderInteriorRadioSwatchRow(
                      sw,
                      config.interiorSecondaryColorId === sw.id,
                      () =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          interiorSecondaryColorId: sw.id,
                        }))
                    )
                  )}
                </div>
              </div>
            )}

            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#dcdcdc] mb-2">
                NÄHTE
              </div>
              <div className="space-y-1">
                {INTERIOR_STITCHING_COLORS.map((sw) =>
                  renderInteriorRadioSwatchRow(
                    sw,
                    config.interiorStitchingId === sw.id,
                    () =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        interiorStitchingId: sw.id,
                      }))
                  )
                )}
              </div>
            </div>
          </div>
        );
      }

      if (leaf === 'seatsbelts') {
        return (
          <div className="space-y-6">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#dcdcdc] mb-2">
                SITZE
              </div>
              {SEAT_OPTIONS.map((s) =>
                renderCheckboxRow({
                  id: s.id,
                  name: s.name,
                  description: s.description,
                  adPersonam: s.adPersonam,
                  checked: config.seatTypeId === s.id,
                  onToggle: () =>
                    onUpdateConfig((prev) => ({ ...prev, seatTypeId: s.id })),
                })
              )}
            </div>

            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#dcdcdc] mb-2">
                SICHERHEITSGURTE
              </div>
              <div className="space-y-1">
                {SEATBELT_COLORS.map((belt) =>
                  renderInteriorRadioSwatchRow(
                    belt,
                    config.seatbeltColorId === belt.id,
                    () =>
                      onUpdateConfig((prev) => ({ ...prev, seatbeltColorId: belt.id }))
                  )
                )}
              </div>
            </div>
          </div>
        );
      }

      if (leaf === 'upholstery') {
        return (
          <div>
            {UPHOLSTERY_EXTRA_OPTIONS.map((u) =>
              renderCheckboxRow({
                id: u.id,
                name: u.name,
                description: u.description,
                adPersonam: u.adPersonam,
                checked: config.upholsteryExtraIds.includes(u.id),
                onToggle: () => toggleMultiOption('upholsteryExtraIds', u.id),
              })
            )}
          </div>
        );
      }

      if (leaf === 'floormats') {
        return (
          <div>
            {FLOOR_MAT_OPTIONS.map((m) =>
              renderCheckboxRow({
                id: m.id,
                name: m.name,
                description: m.description,
                adPersonam: m.adPersonam,
                checked: config.floorMatId === m.id,
                onToggle: () =>
                  onUpdateConfig((prev) => ({ ...prev, floorMatId: m.id })),
              })
            )}
          </div>
        );
      }

      if (leaf === 'steering') {
        return (
          <div>
            {STEERING_WHEEL_OPTIONS.map((sw) =>
              renderCheckboxRow({
                id: sw.id,
                name: sw.name,
                description: sw.description,
                checked: config.steeringWheelId === sw.id,
                onToggle: () =>
                  onUpdateConfig((prev) => ({ ...prev, steeringWheelId: sw.id })),
              })
            )}
          </div>
        );
      }

      if (leaf === 'interior-carbon') {
        return (
          <div>
            {INTERIOR_CARBON_OPTIONS.map((ic) =>
              renderCheckboxRow({
                id: ic.id,
                name: ic.name,
                description: ic.description,
                adPersonam: ic.adPersonam,
                checked: config.interiorCarbonIds.includes(ic.id),
                onToggle: () => toggleMultiOption('interiorCarbonIds', ic.id),
              })
            )}
          </div>
        );
      }
    }

    // ================= OPTIONEN (EQUIPMENT & ACCESSORI) =================
    if (area === 'equipment') {
      if (!leaf) {
        return (
          <div className="space-y-2">
            {renderCategoryRow(
              'AUSSTATTUNG',
              () => pushPath('ausstattung'),
              `${config.equipmentIds.length} ausgewählt`
            )}
            {renderCategoryRow(
              'ACCESSORI ORIGINALI',
              () => pushPath('accessori'),
              `${config.accessoriesIds.length} ausgewählt`
            )}
          </div>
        );
      }

      if (leaf === 'ausstattung') {
        const categories = [
          'Alle',
          'Advanced Driving Assistant System',
          'Infotainment & Connectivity',
          'Convenience',
          'Tyres',
        ];
        const filtered = EQUIPMENT_OPTIONS.filter(
          (e) => equipmentFilter === 'Alle' || e.category === equipmentFilter
        );
        return (
          <div>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {categories.map((cat) => {
                const active = equipmentFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setEquipmentFilter(cat)}
                    className={`px-3 py-1.5 text-[11px] font-lambo-cnd font-bold uppercase tracking-wider transition-colors ${
                      active
                        ? 'bg-white text-black'
                        : 'bg-[#181818] text-[#dcdcdc] hover:bg-[#282828]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <div>
              {filtered.map((eq) =>
                renderCheckboxRow({
                  id: eq.id,
                  name: eq.name,
                  description: eq.description,
                  checked: config.equipmentIds.includes(eq.id),
                  onToggle: () => toggleMultiOption('equipmentIds', eq.id),
                })
              )}
            </div>
          </div>
        );
      }

      if (leaf === 'accessori') {
        const categories = ['Alle', 'Exterior', 'Care & safety', 'Charging Equipment'];
        const filtered = ACCESSORIES_OPTIONS.filter(
          (a) => accessoriesFilter === 'Alle' || a.category === accessoriesFilter
        );
        return (
          <div>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {categories.map((cat) => {
                const active = accessoriesFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setAccessoriesFilter(cat)}
                    className={`px-3 py-1.5 text-[11px] font-lambo-cnd font-bold uppercase tracking-wider transition-colors ${
                      active
                        ? 'bg-white text-black'
                        : 'bg-[#181818] text-[#dcdcdc] hover:bg-[#282828]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <div>
              {filtered.map((acc) =>
                renderCheckboxRow({
                  id: acc.id,
                  name: acc.name,
                  description: acc.description,
                  checked: config.accessoriesIds.includes(acc.id),
                  onToggle: () => toggleMultiOption('accessoriesIds', acc.id),
                })
              )}
            </div>
          </div>
        );
      }
    }

    return null;
  };

  return (
    <div className="h-screen w-full bg-black text-white flex flex-col lg:flex-row overflow-hidden">
      {/* STAGE AREA (Top on portrait/tablet, Left 60% on wide landscape desktop) */}
      <div className="relative w-full h-[42vh] sm:h-[46vh] lg:h-full lg:flex-1 shrink-0">
        {/* Top-Left Floating Dark Box ("REVUELTO ≡" or "← EXTERIEUR") */}
        <div className="absolute top-4 left-4 z-30">
          {navPath.length === 0 ? (
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="bg-black hover:bg-[#181818] text-white px-4 py-2.5 flex items-center gap-3 shadow-lg border border-[#313131]"
            >
              <span className="font-lambo-cnd font-extrabold uppercase tracking-wider text-sm">
                {variant.name}
              </span>
              <Menu className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={popPath}
              className="bg-black hover:bg-[#181818] text-white px-4 py-2.5 flex items-center gap-2.5 shadow-lg border border-[#313131]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="font-lambo-cnd font-extrabold uppercase tracking-wider text-sm">
                {topFloatingLabel}
              </span>
            </button>
          )}
        </div>

        <VehicleStage
          config={config}
          cameraMode={cameraMode}
          onChangeCamera={setCameraMode}
          showHud={true}
        />
      </div>

      {/* CONFIGURATION PANEL (Bottom on portrait/tablet, Right 460px sidebar on wide desktop) */}
      <div className="flex-1 lg:flex-none lg:w-[480px] xl:w-[520px] bg-black lg:border-l lg:border-[#262626] flex flex-col min-h-0">
        {/* Top Accordion ("Consumption and emission +") or Current Subcategory Header */}
        {navPath.length === 0 ? (
          <div className="border-b border-[#313131] bg-black shrink-0">
            <button
              type="button"
              onClick={() => setWltpExpanded((v) => !v)}
              className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-white hover:bg-[#141414]"
            >
              <span>Verbrauch und Emissionen (WLTP)</span>
              {wltpExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </button>
            {wltpExpanded && (
              <div className="px-4 pb-3 text-[11px] leading-relaxed text-[#ababab]">
                {variant.wltpNotice}
              </div>
            )}
          </div>
        ) : (
          <div className="py-2.5 px-4 text-center text-xs font-bold text-white border-b border-[#1f1f1f] shrink-0">
            {currentSectionTitle}
          </div>
        )}

        {/* Undo / Redo / RESET Toolbar */}
        <div className="px-5 py-2.5 flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title="Rückgängig machen"
            className={`p-1 transition-colors ${
              canUndo ? 'text-white hover:text-[#ffc000]' : 'text-[#494949] cursor-not-allowed'
            }`}
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            title="Wiederholen"
            className={`p-1 transition-colors ${
              canRedo ? 'text-white hover:text-[#ffc000]' : 'text-[#494949] cursor-not-allowed'
            }`}
          >
            <Redo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onReset}
            className="text-[11px] font-bold uppercase tracking-wider text-white hover:text-[#ffc000] transition-colors"
          >
            RESET
          </button>
        </div>

        {/* 3 Primary Tabs: EXTERIEUR | INTERIEUR | OPTIONEN */}
        <div className="grid grid-cols-3 px-4 gap-2 shrink-0">
          {(
            [
              { id: 'exterior', label: 'EXTERIEUR', tip: 'Außenoptionen konfigurieren' },
              {
                id: 'interior',
                label: 'INTERIEUR',
                tip: 'Innenausstattungsoptionen konfigurieren',
              },
              { id: 'equipment', label: 'OPTIONEN', tip: 'Ausrüstung konfigurieren' },
            ] as { id: PrimaryArea; label: string; tip: string }[]
          ).map((tab) => {
            const active = area === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                title={tab.tip}
                onClick={() => switchArea(tab.id)}
                className={`pb-2.5 pt-1 text-xs font-semibold uppercase tracking-wider transition-colors border-b-2 ${
                  active
                    ? 'text-white border-[#ffc000]'
                    : 'text-[#969696] border-[#313131] hover:text-[#dcdcdc]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Inner Breadcrumb Bar when inside a Subcategory */}
        {navPath.length > 0 && (
          <div className="px-4 pt-3 pb-1 flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={popPath}
              aria-label="Zurück"
              className="w-7 h-7 bg-[#181818] hover:bg-[#282828] border border-[#313131] flex items-center justify-center text-white shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <div className="text-[11px] uppercase tracking-wider truncate">
              <span
                onClick={() => setNavPath([])}
                className="text-[#ababab] hover:text-white cursor-pointer"
              >
                {areaTitle}
              </span>
              {navPath.map((seg, i) => {
                const isLast = i === navPath.length - 1;
                return (
                  <React.Fragment key={seg}>
                    <span className="text-[#666666] mx-1.5">/</span>
                    <span
                      onClick={() => !isLast && setNavPath(navPath.slice(0, i + 1))}
                      className={
                        isLast
                          ? 'text-white font-bold'
                          : 'text-[#ababab] hover:text-white cursor-pointer'
                      }
                    >
                      {LABEL_MAP[seg] || seg}
                    </span>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        )}

        {/* Scrollable Content List */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {renderActiveSubPanel()}

          {/* WLTP Footer inside Root Menu */}
          {navPath.length === 0 && (
            <div className="mt-8 bg-[#181818] p-4 text-[11px] text-[#ababab] leading-relaxed">
              <p>{variant.wltpNotice}</p>
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="mt-2 block mx-auto font-lambo-cnd font-bold uppercase tracking-wider text-[#ffc000] hover:underline"
              >
                PRIVACY &amp; LEGAL
              </button>
            </div>
          )}
        </div>

        {/* Sticky 50/50 Bottom Footer: IHR FAHRZEUG (White) | ANFRAGE STELLEN (#ffc000) */}
        <div className="grid grid-cols-2 shrink-0 border-t border-[#313131]">
          <button
            type="button"
            onClick={onOpenSummary}
            className="py-4 bg-[#f5f5f5] hover:bg-white text-black font-lambo-cnd font-extrabold uppercase tracking-[0.06em] text-sm transition-colors"
          >
            IHR FAHRZEUG
          </button>
          <button
            type="button"
            onClick={onOpenInquiry}
            className="py-4 bg-[#ffc000] hover:bg-[#cc9a00] text-black font-lambo-cnd font-extrabold uppercase tracking-[0.06em] text-sm transition-colors"
          >
            ANFRAGE STELLEN
          </button>
        </div>
      </div>

      {/* Full-Screen #000000 Hamburger Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-6 sm:p-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <LamborghiniCrest className="w-8 h-9" />
              <span className="font-lambo-cnd font-extrabold uppercase tracking-widest text-lg">
                {variant.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="w-10 h-10 border border-[#313131] hover:border-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="max-w-md w-full mx-auto space-y-2 my-auto">
            {[
              {
                label: 'Modell wechseln',
                action: () => {
                  setDrawerOpen(false);
                  onSwitchModel();
                },
              },
              {
                label: 'Zusammenfassung (Ihr Fahrzeug)',
                action: () => {
                  setDrawerOpen(false);
                  onOpenSummary();
                },
              },
              {
                label: 'L-Code laden / eingeben',
                action: () => {
                  setDrawerOpen(false);
                  onOpenLCodeModal();
                },
              },
              {
                label: 'Sprache & Verkaufsregion ändern',
                action: () => {
                  setDrawerOpen(false);
                  onOpenLanguageModal();
                },
              },
              {
                label: 'RESET (Konfiguration zurücksetzen)',
                action: () => {
                  setDrawerOpen(false);
                  onReset();
                },
              },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className="w-full py-4 px-5 bg-[#181818] hover:bg-[#242424] border-l-2 border-transparent hover:border-[#ffc000] flex items-center justify-between text-left font-lambo-cnd font-bold uppercase tracking-wider text-base transition-all"
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 text-[#969696]" />
              </button>
            ))}
          </nav>

          <div className="text-center text-xs text-[#969696]">
            Automobili Lamborghini S.p.A. — Car Configurator Deutschland
          </div>
        </div>
      )}

      {/* "MEHR INFORMATIONEN" Detail Modal */}
      {infoModalItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#181818] border border-[#313131] p-6 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setInfoModalItem(null)}
              className="absolute top-4 right-4 text-[#969696] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 mb-2 pr-6">
              <h3 className="font-lambo-cnd font-bold uppercase tracking-wider text-lg text-white">
                {infoModalItem.title}
              </h3>
              {infoModalItem.adPersonam && <AdPersonamBadge />}
            </div>
            <p className="text-xs leading-relaxed text-[#dcdcdc] mb-6">
              {infoModalItem.description}
            </p>
            {infoModalItem.onApply && (
              <button
                type="button"
                onClick={() => {
                  infoModalItem.onApply?.();
                  setInfoModalItem(null);
                }}
                className="w-full py-3 bg-[#ffc000] hover:bg-[#cc9a00] text-black font-lambo-cnd font-extrabold uppercase tracking-wider text-xs"
              >
                {infoModalItem.isSelected
                  ? 'AUSWAHL AUFHEBEN / BEHALTEN'
                  : 'ZUR KONFIGURATION HINZUFÜGEN'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
