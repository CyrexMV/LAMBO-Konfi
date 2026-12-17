import {
  CALIPER_OPTIONS,
  EQUIPMENT_OPTIONS,
  EXTERIOR_CARBON_OPTIONS,
  EXTERIOR_DETAIL_OPTIONS,
  INTERIOR_PRIMARY_COLORS,
  INTERIOR_SCHEMES,
  INTERIOR_SECONDARY_COLORS,
  INTERIOR_STITCHING_COLORS,
  LAMBORGHINI_ENVIRONMENTS,
  PAINT_OPTIONS,
  SEAT_OPTIONS,
  UPPER_VIEW_OPTIONS,
  VEHICLE_VARIANTS,
  WHEEL_VARIANTS,
} from '../data/lamborghiniCatalog';
import {
  LamborghiniAnimationTrigger,
  LamborghiniEnvironmentId,
  VehicleConfiguration,
} from '../types/configurator';

const RENDER_API_URL =
  'https://configuratormedia.lamborghini.com/renderservice/renderapi/v2/urls?adpActive=false';
const MEDIA_BASE_URL =
  'https://configuratormedia.lamborghini.com/renderservice/media';

// 18 true 360-degree exterior turntable cameras (0° .. 340° in 20° steps!)
export const EXTERIOR_360_CAMERAS: string[] = Array.from(
  { length: 18 },
  (_, i) => `cc${String(i + 1).padStart(2, '0')}`
);

// Detail & Hero exterior beauty cameras
export const EXTERIOR_DETAIL_CAMERAS = {
  hero34: 'ccn1',
  side: 'ccn8',
  rims: 'ccl2',
  top: 'ccn4',
  rear: 'ccn3',
  engine: 'ccl4',
} as const;

// 8-angle 360-degree interior panoramic orbit cameras around the cabin!
export const INTERIOR_360_CAMERAS: { key: string; label: string }[] = [
  { key: 'cci1', label: 'Cockpit Seite' },
  { key: 'cci9', label: 'Fahrercockpit' },
  { key: 'ccj2', label: 'Lenkrad & Instrumente' },
  { key: 'ccj5', label: 'Mittelkonsole' },
  { key: 'cci8', label: 'Sportsitze Vorne' },
  { key: 'ccj6', label: 'Sitze Frontal' },
  { key: 'ccj7', label: 'Türverkleidung' },
  { key: 'ccj8', label: 'Dachhimmel & Q-citura' },
];

export interface ResolvedRenderBundle {
  exterior360: string[]; // 18 high-res URLs around the car
  exteriorDetails: Record<keyof typeof EXTERIOR_DETAIL_CAMERAS, string>;
  interior360: { key: string; label: string; url: string }[];
}

const bundleCache = new Map<string, Promise<ResolvedRenderBundle>>();

/**
 * Translates our UI VehicleConfiguration into official Automobili Lamborghini AVP PR codes
 */
export function buildPrCodesFromConfig(config: VehicleConfiguration): {
  modelCode: string;
  modelVersion: number;
  modelYear: number;
  modelExtensions: string[];
  exteriorColor: string;
  optionalEquipments: string[];
} {
  const variant =
    VEHICLE_VARIANTS.find((v) => v.id === config.variantId) || VEHICLE_VARIANTS[3];
  const paint =
    PAINT_OPTIONS.find((p) => p.id === config.paintId) || PAINT_OPTIONS[0];
  const wheelVar =
    WHEEL_VARIANTS.find((w) => w.id === config.wheelVariantId) || WHEEL_VARIANTS[0];
  const caliper =
    CALIPER_OPTIONS.find((c) => c.id === config.caliperId) || CALIPER_OPTIONS[0];
  const upperView = UPPER_VIEW_OPTIONS.find((u) => u.id === config.upperViewId);
  const intScheme =
    INTERIOR_SCHEMES.find((s) => s.id === config.interiorSchemeId) || INTERIOR_SCHEMES[0];
  const intPrimary =
    INTERIOR_PRIMARY_COLORS.find((c) => c.id === config.interiorPrimaryColorId) ||
    INTERIOR_PRIMARY_COLORS[0];
  const intSecondary =
    INTERIOR_SECONDARY_COLORS.find((c) => c.id === config.interiorSecondaryColorId) ||
    INTERIOR_SECONDARY_COLORS[0];
  const intStitch =
    INTERIOR_STITCHING_COLORS.find((c) => c.id === config.interiorStitchingId) ||
    INTERIOR_STITCHING_COLORS[0];
  const seat = SEAT_OPTIONS.find((s) => s.id === config.seatTypeId);

  const opts = new Set<string>();

  // 1. Wheel PR code mapped per model family (Revuelto / Temerario / Urus)
  const wheelPr =
    wheelVar.prCodeByModelFamily?.[variant.familyId] || wheelVar.prCode;
  if (wheelPr) opts.add(wheelPr.toLowerCase());

  // 2. Brake Caliper PR code
  if (caliper.prCode) opts.add(caliper.prCode.toLowerCase());

  // 3. Upper View / Bi-colore roof
  if (upperView?.prCode) opts.add(upperView.prCode.toLowerCase());

  // 4. Exterior details
  for (const detId of config.exteriorDetailIds) {
    const det = EXTERIOR_DETAIL_OPTIONS.find((d) => d.id === detId);
    if (det?.prCode) opts.add(det.prCode.toLowerCase());
  }

  // 5. Exterior Carbon Packages (Shiny vs Matt)
  for (const carbId of config.exteriorCarbonIds) {
    const cb = EXTERIOR_CARBON_OPTIONS.find((c) => c.id === carbId);
    if (!cb) continue;
    if (config.exteriorCarbonFinish === 'matt' && cb.prCodeMatt) {
      opts.add(cb.prCodeMatt.toLowerCase());
    } else {
      const famPr = cb.prCodeByModelFamily?.[variant.familyId] || cb.prCode;
      if (famPr) opts.add(famPr.toLowerCase());
    }
  }

  // 6. Interior Color Split, Primary, Secondary & Stitching PR codes
  if (intScheme.prCode) opts.add(intScheme.prCode.toLowerCase());
  if (intPrimary.prCode) opts.add(intPrimary.prCode.toLowerCase());

  const isUnicolor =
    intScheme.id === 'unicolor-corsa' || intScheme.id === 'unicolor-contrast-stitch';
  if (!isUnicolor && intSecondary.prCode) {
    opts.add(intSecondary.prCode.toLowerCase());
  }
  if (intStitch.prCode) opts.add(intStitch.prCode.toLowerCase());
  if (seat?.prCode) opts.add(seat.prCode.toLowerCase());

  // 7. Equipment PR codes (e.g. Passenger Display)
  for (const eqId of config.equipmentIds) {
    const eq = EQUIPMENT_OPTIONS.find((e) => e.id === eqId);
    if (eq?.prCode) opts.add(eq.prCode.toLowerCase());
  }

  return {
    modelCode: variant.modelCode,
    modelVersion: variant.modelVersion,
    modelYear: variant.modelYear,
    modelExtensions: variant.modelExtensions,
    exteriorColor: paint.prCode.toLowerCase(),
    optionalEquipments: Array.from(opts),
  };
}

function formatMediaUrl(fastPath: string, width = 1280, height = 945): string {
  const clean = fastPath.endsWith('.jpg') ? fastPath : `${fastPath}.jpg`;
  return `${MEDIA_BASE_URL}${clean}?viewPort=${width},${height},fill`;
}

/**
 * Fetches all 18 360° exterior turntable frames + 6 detail cameras + 8 interior 360° cabin cameras
 * in ONE fast batched request from Lamborghini's official Render Service!
 */
export async function fetchLamborghiniRenderBundle(
  config: VehicleConfiguration,
  environmentId: LamborghiniEnvironmentId = 'envstudionewnight',
  activeAnimations: LamborghiniAnimationTrigger[] = [],
  resolution: { width: number; height: number } = { width: 1280, height: 945 }
): Promise<ResolvedRenderBundle> {
  const pr = buildPrCodesFromConfig(config);
  const envMeta =
    LAMBORGHINI_ENVIRONMENTS.find((e) => e.id === environmentId) ||
    LAMBORGHINI_ENVIRONMENTS[0];

  const baseTriggers = envMeta.isNight
    ? ['animdaylight', 'animnight']
    : ['animdaylight'];
  const triggers = Array.from(new Set([...baseTriggers, ...activeAnimations]));

  const cacheKey = JSON.stringify({
    pr,
    environmentId,
    triggers,
    w: resolution.width,
    h: resolution.height,
  });

  const existing = bundleCache.get(cacheKey);
  if (existing) return existing;

  const allCameraNames = [
    ...EXTERIOR_360_CAMERAS,
    ...Object.values(EXTERIOR_DETAIL_CAMERAS),
    ...INTERIOR_360_CAMERAS.map((c) => c.key),
  ];

  // Deduplicate camera names
  const uniqueCameras = Array.from(new Set(allCameraNames));

  const payload = {
    client: 'DzpwDuX3',
    brand: 'all',
    live: true,
    indexed: false,
    configs: uniqueCameras.map((name) => ({
      name,
      environment: environmentId,
      triggers,
      backColor: null,
    })),
    modelRequests: [
      {
        modelCode: pr.modelCode,
        modelVersion: pr.modelVersion,
        modelYear: pr.modelYear,
        modelExtensions: pr.modelExtensions,
        modelRevision: null,
        exteriorColor: pr.exteriorColor,
        interiorColor: 'f56 99',
        standardEquipments: [],
        optionalEquipments: pr.optionalEquipments,
        aozEquipments: [],
        detailsProducts: [],
        allProductsForPrFamily: null,
        mimeType: 'image/jpeg',
      },
    ],
  };

  const promise = (async (): Promise<ResolvedRenderBundle> => {
    const response = await fetch(RENDER_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Render service HTTP ${response.status}`);
    }

    const data = await response.json();
    const urlResults: Array<{
      config: { name: string };
      url: string | null;
      urls: string[] | null;
    }> = data?.modelResults?.[0]?.urlResult || [];

    const byCam = new Map<string, string>();
    for (const item of urlResults) {
      const rawPath = item.url || item.urls?.[0];
      if (rawPath && item.config?.name) {
        byCam.set(
          item.config.name,
          formatMediaUrl(rawPath, resolution.width, resolution.height)
        );
      }
    }

    const variant =
      VEHICLE_VARIANTS.find((v) => v.id === config.variantId) || VEHICLE_VARIANTS[3];
    const fallbackHero = variant.overviewHeroImageUrl;

    const exterior360 = EXTERIOR_360_CAMERAS.map(
      (cam) => byCam.get(cam) || byCam.get('ccn1') || fallbackHero
    );

    const exteriorDetails = {
      hero34: byCam.get(EXTERIOR_DETAIL_CAMERAS.hero34) || exterior360[0],
      side: byCam.get(EXTERIOR_DETAIL_CAMERAS.side) || exterior360[4],
      rims: byCam.get(EXTERIOR_DETAIL_CAMERAS.rims) || exterior360[2],
      top: byCam.get(EXTERIOR_DETAIL_CAMERAS.top) || exterior360[0],
      rear: byCam.get(EXTERIOR_DETAIL_CAMERAS.rear) || exterior360[9],
      engine: byCam.get(EXTERIOR_DETAIL_CAMERAS.engine) || exterior360[10],
    };

    const interior360 = INTERIOR_360_CAMERAS.map((c) => ({
      key: c.key,
      label: c.label,
      url: byCam.get(c.key) || '',
    })).filter((c) => Boolean(c.url));

    return {
      exterior360,
      exteriorDetails,
      interior360,
    };
  })();

  promise.catch(() => {
    bundleCache.delete(cacheKey);
  });

  bundleCache.set(cacheKey, promise);
  return promise;
}
