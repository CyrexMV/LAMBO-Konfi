import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, Share2, X } from 'lucide-react';
import {
  ACCESSORIES_OPTIONS,
  CALIPER_OPTIONS,
  EQUIPMENT_OPTIONS,
  EXTERIOR_CARBON_OPTIONS,
  FLOOR_MAT_OPTIONS,
  generateLCode,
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
  UPPER_VIEW_OPTIONS,
  VEHICLE_VARIANTS,
  WHEEL_FAMILIES,
  WHEEL_VARIANTS,
} from '../data/lamborghiniCatalog';
import { VehicleConfiguration } from '../types/configurator';
import { PrimaryArea } from './ConfiguratorScreen';
import { FacetedHexSwatch, WheelThumbnailSvg } from './LamborghiniBrand';
import { VehicleStage } from './VehicleStage';

interface SummaryScreenProps {
  config: VehicleConfiguration;
  onClose: () => void;
  onEditSection: (area: PrimaryArea, path: string[]) => void;
  onOpenInquiry: () => void;
}

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  config,
  onClose,
  onEditSection,
  onOpenInquiry,
}) => {
  const [filterTab, setFilterTab] = useState<PrimaryArea>('exterior');
  const [sheetExpanded, setSheetExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const variant = VEHICLE_VARIANTS.find((v) => v.id === config.variantId) || VEHICLE_VARIANTS[3];
  const paint = PAINT_OPTIONS.find((p) => p.id === config.paintId) || PAINT_OPTIONS[0];
  const wheelVar = WHEEL_VARIANTS.find((w) => w.id === config.wheelVariantId) || WHEEL_VARIANTS[0];
  const wheelFam = WHEEL_FAMILIES.find((f) => f.id === wheelVar.familyId) || WHEEL_FAMILIES[0];
  const tyre = TYRE_OPTIONS.find((t) => t.id === config.tyreId) || TYRE_OPTIONS[0];
  const caliper = CALIPER_OPTIONS.find((c) => c.id === config.caliperId) || CALIPER_OPTIONS[0];
  const upperView = UPPER_VIEW_OPTIONS.find((u) => u.id === config.upperViewId);
  const stylePkg = STYLE_PACKAGE_OPTIONS.find((s) => s.id === config.stylePackageId);
  const livery = LIVERY_OPTIONS.find((l) => l.id === config.liveryId);

  const intScheme = INTERIOR_SCHEMES.find((s) => s.id === config.interiorSchemeId);
  const intPrimary = INTERIOR_PRIMARY_COLORS.find((c) => c.id === config.interiorPrimaryColorId);
  const intSecondary = INTERIOR_SECONDARY_COLORS.find((c) => c.id === config.interiorSecondaryColorId);
  const intStitch = INTERIOR_STITCHING_COLORS.find((c) => c.id === config.interiorStitchingId);
  const seat = SEAT_OPTIONS.find((s) => s.id === config.seatTypeId);
  const belt = SEATBELT_COLORS.find((b) => b.id === config.seatbeltColorId);
  const mats = FLOOR_MAT_OPTIONS.find((m) => m.id === config.floorMatId);
  const steering = STEERING_WHEEL_OPTIONS.find((s) => s.id === config.steeringWheelId);

  const lCode = generateLCode(config);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(lCode);
    setCopied(true);
    triggerToast(`Konfigurationscode ${lCode} in die Zwischenablage kopiert.`);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderSpecRow = (opts: {
    groupLabel: string;
    subTitle: string;
    value: string;
    thumb?: React.ReactNode;
    onEdit: () => void;
  }) => (
    <div className="py-4 border-b border-[#2a2a2a]">
      <div className="text-[10px] font-extrabold uppercase tracking-wider text-white mb-2.5">
        {opts.groupLabel}
      </div>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          {opts.thumb && <div className="shrink-0">{opts.thumb}</div>}
          <div className="min-w-0">
            <div className="text-xs text-[#ababab]">{opts.subTitle}</div>
            <div className="text-sm font-semibold text-white truncate">{opts.value}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={opts.onEdit}
          className="text-[11px] font-bold uppercase tracking-wider text-white underline hover:text-[#ffc000] shrink-0"
        >
          BEARBEITEN
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#141414] text-white flex flex-col">
      {/* Top 360° Interactive Showroom Vehicle Preview + Top-Right Square Close Button */}
      <div className="relative w-full h-[360px] sm:h-[460px] bg-[#0a0a0c]">
        <button
          type="button"
          onClick={onClose}
          title="Zurück zur vorherigen Seite"
          aria-label="Zurück zur vorherigen Seite"
          className="fixed top-4 left-4 z-40 w-11 h-11 bg-[#f5f5f5] hover:bg-[#ffc000] border border-[#dcdcdc] text-black flex items-center justify-center shadow-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <VehicleStage
          config={config}
          cameraMode={filterTab === 'interior' ? 'interior-360' : 'exterior-360'}
          showHud={true}
        />
      </div>

      {/* Summary Body */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-5 sm:px-8 pt-8 pb-36">
        <div className="text-xs font-semibold text-[#dcdcdc]">Ihr Lamborghini</div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mt-0.5 mb-6">
          {variant.shortTabName}
        </h1>

        {/* Filter Pills: EXTERIEUR | INTERIEUR | OPTIONEN */}
        <div className="flex items-center gap-2 mb-6">
          {(
            [
              { id: 'exterior', label: 'EXTERIEUR' },
              { id: 'interior', label: 'INTERIEUR' },
              { id: 'equipment', label: 'OPTIONEN' },
            ] as { id: PrimaryArea; label: string }[]
          ).map((pill) => {
            const active = filterTab === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => setFilterTab(pill.id)}
                className={`px-4 py-2 text-xs font-lambo-cnd font-extrabold uppercase tracking-wider border transition-colors ${
                  active
                    ? 'bg-white text-black border-white'
                    : 'bg-transparent text-[#dcdcdc] border-[#313131] hover:border-[#969696]'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {/* Grouped Specification List */}
        {filterTab === 'exterior' && (
          <div>
            {renderSpecRow({
              groupLabel: 'AUSSENFARBEN',
              subTitle: `${paint.palette} - ${paint.finish === 'SHINY' ? 'Shiny' : 'Matt'}`,
              value: paint.name,
              thumb: (
                <FacetedHexSwatch
                  hex={paint.hex}
                  highlightHex={paint.highlightHex}
                  shadowHex={paint.shadowHex}
                  finish={paint.finish}
                />
              ),
              onEdit: () => onEditSection('exterior', ['colors']),
            })}
            {renderSpecRow({
              groupLabel: 'FELGEN',
              subTitle: wheelFam.name,
              value: wheelVar.name,
              thumb: (
                <WheelThumbnailSvg
                  spokeStyle={wheelFam.spokeStyle}
                  finishColor={wheelVar.finishColor}
                  accentColor={wheelVar.accentColor}
                  caliperHex={caliper.hex}
                  thumbUrl={wheelVar.thumbUrl || wheelFam.thumbUrl}
                  className="w-12 h-12"
                />
              ),
              onEdit: () => onEditSection('exterior', ['wheels', 'wheels-list']),
            })}
            {renderSpecRow({
              groupLabel: 'REIFEN',
              subTitle: 'Reifen',
              value: tyre.name,
              onEdit: () => onEditSection('exterior', ['wheels', 'tyres']),
            })}
            {renderSpecRow({
              groupLabel: 'BREMSE UND BREMSSÄTTEL',
              subTitle: 'Carbon-Keramik-Bremsanlage',
              value: caliper.name,
              thumb: (
                <div
                  className="w-4 h-11 rounded-sm border border-white/25"
                  style={{ backgroundColor: caliper.hex }}
                />
              ),
              onEdit: () => onEditSection('exterior', ['wheels', 'calipers']),
            })}
            {upperView &&
              renderSpecRow({
                groupLabel: 'ANSICHT VON OBEN',
                subTitle: 'Exterieur oben',
                value: upperView.name,
                onEdit: () => onEditSection('exterior', ['upperview']),
              })}
            {stylePkg &&
              renderSpecRow({
                groupLabel: 'STYLE-PAKETE',
                subTitle: 'Details',
                value: stylePkg.name,
                onEdit: () => onEditSection('exterior', ['details', 'style-packages']),
              })}
            {renderSpecRow({
              groupLabel: 'CARBON EXTERIEUR',
              subTitle: `Finish: ${config.exteriorCarbonFinish.toUpperCase()}`,
              value:
                config.exteriorCarbonIds.length > 0
                  ? config.exteriorCarbonIds
                      .map((id) => EXTERIOR_CARBON_OPTIONS.find((c) => c.id === id)?.name)
                      .filter(Boolean)
                      .join(' • ')
                  : 'Keine Carbon-Optionen ausgewählt',
              onEdit: () => onEditSection('exterior', ['carbon']),
            })}
            {livery &&
              renderSpecRow({
                groupLabel: 'LACKIERUNGEN UND AUFKLEBER',
                subTitle: 'Farbschema',
                value: livery.name,
                onEdit: () => onEditSection('exterior', ['liveries']),
              })}
          </div>
        )}

        {filterTab === 'interior' && (
          <div>
            {intScheme &&
              renderSpecRow({
                groupLabel: 'FARBE UND AUSSTATTUNG',
                subTitle: 'Interieur-Linie',
                value: intScheme.name,
                onEdit: () => onEditSection('interior', ['interiorscheme']),
              })}
            {intPrimary &&
              renderSpecRow({
                groupLabel: 'FARBKOMBINATION & NÄHTE',
                subTitle: `Hauptfarbe: ${intPrimary.name} | Nähte: ${intStitch?.name || ''}`,
                value: `Kontrastfarbe: ${intSecondary?.name || intPrimary.name}`,
                thumb: <FacetedHexSwatch hex={intSecondary?.hex || intPrimary.hex} finish="MATT" />,
                onEdit: () =>
                  onEditSection('interior', ['interiorscheme', 'scheme-detail']),
              })}
            {seat &&
              renderSpecRow({
                groupLabel: 'SITZE UND GURTE',
                subTitle: `Sicherheitsgurte: ${belt?.name || 'Nero Ade'}`,
                value: seat.name,
                onEdit: () => onEditSection('interior', ['seatsbelts']),
              })}
            {mats &&
              renderSpecRow({
                groupLabel: 'FUSSMATTEN',
                subTitle: 'Innenraum-Details',
                value: mats.name,
                onEdit: () => onEditSection('interior', ['floormats']),
              })}
            {steering &&
              renderSpecRow({
                groupLabel: 'LENKRAD',
                subTitle: 'Steuerung',
                value: steering.name,
                onEdit: () => onEditSection('interior', ['steering']),
              })}
            {renderSpecRow({
              groupLabel: 'CARBON INTERIEUR',
              subTitle: 'Kohlefaser-Pakete',
              value:
                config.interiorCarbonIds.length > 0
                  ? config.interiorCarbonIds
                      .map((id) => INTERIOR_CARBON_OPTIONS.find((c) => c.id === id)?.name)
                      .filter(Boolean)
                      .join(' • ')
                  : 'Serienausführung',
              onEdit: () => onEditSection('interior', ['interior-carbon']),
            })}
          </div>
        )}

        {filterTab === 'equipment' && (
          <div>
            {renderSpecRow({
              groupLabel: 'AUSSTATTUNG',
              subTitle: `${config.equipmentIds.length} Pakete ausgewählt`,
              value:
                config.equipmentIds.length > 0
                  ? config.equipmentIds
                      .map((id) => EQUIPMENT_OPTIONS.find((e) => e.id === id)?.name)
                      .filter(Boolean)
                      .join(' • ')
                  : 'Serienausstattung',
              onEdit: () => onEditSection('equipment', ['ausstattung']),
            })}
            {renderSpecRow({
              groupLabel: 'ACCESSORI ORIGINALI',
              subTitle: `${config.accessoriesIds.length} Zubehörteile ausgewählt`,
              value:
                config.accessoriesIds.length > 0
                  ? config.accessoriesIds
                      .map((id) => ACCESSORIES_OPTIONS.find((a) => a.id === id)?.name)
                      .filter(Boolean)
                      .join(' • ')
                  : 'Kein Zubehör ausgewählt',
              onEdit: () => onEditSection('equipment', ['accessori']),
            })}
          </div>
        )}

        {/* CO2 Efficiency & EU Legal Guarantee Notice */}
        <div className="mt-10 pt-6 border-t border-[#2a2a2a] grid sm:grid-cols-2 gap-6 text-xs text-[#ababab]">
          <div className="bg-[#1b1b1b] p-4 border border-[#2a2a2a]">
            <div className="font-bold text-white uppercase tracking-wider mb-1">
              CO₂-Effizienzklasse &amp; WLTP
            </div>
            <p className="leading-relaxed text-[11px]">{variant.wltpNotice}</p>
          </div>
          <div className="bg-[#1b1b1b] p-4 border border-[#2a2a2a]">
            <div className="font-bold text-white uppercase tracking-wider mb-1">
              Gesetzliche Garantiehinweise (EU GARAN LABEL)
            </div>
            <p className="leading-relaxed text-[11px]">
              3 Jahre Herstellergarantie ohne Kilometerbegrenzung sowie bis zu 8 Jahre Garantie
              auf die Hochvoltbatterie gemäß den Bedingungen von Automobili Lamborghini S.p.A.
            </p>
          </div>
        </div>
      </main>

      {/* Sticky Light-Grey Bottom Sheet: "Ihr Konfigurationscode lautet: ALZCTT" */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-[#f0f0f0] text-black border-t border-[#cccccc] shadow-[0_-6px_24px_rgba(0,0,0,0.45)]">
        <div className="max-w-4xl mx-auto px-5 py-3.5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-[#555555]">Ihr Konfigurationscode lautet:</div>
              <div className="flex items-center gap-2.5 mt-0.5">
                <span className="font-lambo-cnd font-black text-2xl tracking-wider text-black">
                  {lCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  title="Code kopieren"
                  className="w-7 h-7 border border-[#888888] hover:border-black bg-white flex items-center justify-center transition-colors"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-green-700" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {!sheetExpanded && (
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="hidden sm:inline-flex px-6 py-2.5 bg-[#ffc000] hover:bg-[#cc9a00] text-black font-lambo-cnd font-extrabold uppercase tracking-wider text-xs"
                >
                  ANFRAGE STELLEN
                </button>
              )}
              <button
                type="button"
                onClick={() => setSheetExpanded((e) => !e)}
                aria-label="Aktionen ein-/ausklappen"
                className="w-9 h-9 hover:bg-black/10 flex items-center justify-center transition-colors"
              >
                {sheetExpanded ? (
                  <ChevronDown className="w-5 h-5" />
                ) : (
                  <ChevronUp className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Expanded 4 Action Buttons (BROSCHÜRE | TEILEN | ANFRAGE STELLEN | IN UNICA SPEICHERN) */}
          {sheetExpanded && (
            <div className="mt-4 pt-3 border-t border-[#d4d4d4] space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="py-3 border border-black hover:bg-black hover:text-white font-lambo-cnd font-extrabold uppercase tracking-wider text-xs transition-colors"
                >
                  BROSCHÜRE (DRUCKEN / PDF)
                </button>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="py-3 border border-black hover:bg-black hover:text-white font-lambo-cnd font-extrabold uppercase tracking-wider text-xs inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  TEILEN
                </button>
              </div>
              <button
                type="button"
                onClick={onOpenInquiry}
                className="w-full py-3.5 bg-[#ffc000] hover:bg-[#cc9a00] text-black font-lambo-cnd font-extrabold uppercase tracking-wider text-sm transition-colors"
              >
                ANFRAGE STELLEN
              </button>
              <button
                type="button"
                onClick={() =>
                  triggerToast(
                    `Konfiguration ${lCode} wurde für Lamborghini UNICA vorgemerkt & lokal gespeichert.`
                  )
                }
                className="w-full py-3 bg-white border border-black hover:bg-black hover:text-white font-lambo-cnd font-extrabold uppercase tracking-wider text-xs transition-colors"
              >
                IN UNICA SPEICHERN
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-black border border-[#ffc000] text-white px-5 py-3 text-xs font-semibold shadow-2xl">
          {toastMsg}
        </div>
      )}
    </div>
  );
};
