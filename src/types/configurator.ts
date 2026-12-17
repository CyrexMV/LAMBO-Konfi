export type ModelFamilyId = 'temerario' | 'revuelto' | 'urus';

export type ColorFamily =
  | 'ALL'
  | 'White'
  | 'Yellow'
  | 'Orange'
  | 'Red'
  | 'Violet'
  | 'Blue'
  | 'Green'
  | 'Grey'
  | 'Brown'
  | 'Black';

export type PaintFinish = 'SHINY' | 'MATT';

export interface PaintOption {
  id: string;
  name: string;
  hex: string;
  highlightHex: string;
  shadowHex: string;
  family: Exclude<ColorFamily, 'ALL'>;
  finish: PaintFinish;
  palette:
    | 'Standard&Optional'
    | 'Sportiva'
    | 'Contemporanea'
    | 'Eclettica'
    | 'Classica'
    | 'Tecnica'
    | 'Ad Personam Palette';
  adPersonam?: boolean;
}

export interface WheelFamily {
  id: string;
  name: string;
  size: string;
  spokeStyle: 'y-spoke' | 'multi-spoke' | 'aero-star';
  adPersonam?: boolean;
}

export interface WheelVariant {
  id: string;
  familyId: string;
  name: string;
  finishColor: string;
  accentColor: string;
  adPersonam?: boolean;
}

export interface CaliperOption {
  id: string;
  name: string;
  hex: string;
  adPersonam?: boolean;
  description: string;
}

export interface SelectableOption {
  id: string;
  name: string;
  category?: string;
  description: string;
  adPersonam?: boolean;
  visualEffect?: string;
  colorHex?: string;
}

export interface InteriorScheme {
  id: string;
  name: string;
  subtitle: string;
  adPersonam?: boolean;
}

export interface InteriorColorSwatch {
  id: string;
  name: string;
  hex: string;
}

export interface VehicleVariant {
  id: string;
  familyId: ModelFamilyId;
  name: string;
  shortTabName: string;
  slogan: string;
  power: string;
  maxSpeed: string;
  accel: string;
  defaultPaintId: string;
  secondaryPreviewPaintId: string;
  wltpNotice: string;
  bodyType: 'coupe-v12' | 'coupe-v8' | 'spyder-v8' | 'suv';
  year: string;
}

export interface VehicleConfiguration {
  variantId: string;
  paintId: string;
  wheelVariantId: string;
  tyreId: string;
  wheelDetailsIds: string[];
  caliperId: string;
  upperViewId: string;
  stylePackageId: string;
  exteriorDetailIds: string[];
  exteriorCarbonFinish: 'shiny' | 'matt';
  exteriorCarbonIds: string[];
  liveryId: string;
  interiorSchemeId: string;
  interiorPrimaryColorId: string;
  interiorSecondaryColorId: string;
  interiorStitchingId: string;
  seatTypeId: string;
  seatbeltColorId: string;
  upholsteryExtraIds: string[];
  floorMatId: string;
  steeringWheelId: string;
  interiorCarbonIds: string[];
  equipmentIds: string[];
  accessoriesIds: string[];
}

export type StageCameraMode =
  | 'exterior-34'
  | 'exterior-side'
  | 'wheel-closeup'
  | 'exterior-top'
  | 'exterior-rear'
  | 'interior-cabin'
  | 'interior-seats';
