import {
  CaliperOption,
  ColorFamily,
  InteriorColorSwatch,
  InteriorScheme,
  ModelFamilyId,
  PaintOption,
  SelectableOption,
  VehicleConfiguration,
  VehicleVariant,
  WheelFamily,
  WheelVariant,
} from '../types/configurator';

export const MODEL_FAMILIES: {
  id: ModelFamilyId;
  title: string;
  wordmarkStyle: 'temerario' | 'revuelto' | 'urus';
}[] = [
  { id: 'temerario', title: 'TEMERARIO', wordmarkStyle: 'temerario' },
  { id: 'revuelto', title: 'REVUELTO', wordmarkStyle: 'revuelto' },
  { id: 'urus', title: 'URUS', wordmarkStyle: 'urus' },
];

export const VEHICLE_VARIANTS: VehicleVariant[] = [
  {
    id: 'temerario-spyder',
    familyId: 'temerario',
    name: 'TEMERARIO SPYDER',
    shortTabName: 'Temerario Spyder',
    slogan: 'UNFILTERED PERFORMANCE',
    power: '920 CV',
    maxSpeed: '>340 KM/H',
    accel: '2.8 S',
    defaultPaintId: 'arancio-apodis',
    secondaryPreviewPaintId: 'bianco-monocerus',
    wltpNotice:
      'Das Fahrzeug wird derzeit noch nicht zum Verkauf angeboten und unterfällt daher nicht der Richtlinie 1999/94/EG. Die Angaben zum Energieverbrauch und zu den CO2-Emissionen befinden sich in der Typgenehmigungsphase.',
    bodyType: 'spyder-v8',
    year: '2027',
  },
  {
    id: 'temerario-coupe',
    familyId: 'temerario',
    name: 'TEMERARIO',
    shortTabName: 'Temerario',
    slogan: 'YOU CAN’T HIDE WHO YOU ARE',
    power: '920 CV',
    maxSpeed: '343 KM/H',
    accel: '2.7 S',
    defaultPaintId: 'blu-marinus',
    secondaryPreviewPaintId: 'grigio-lynx',
    wltpNotice:
      '(WLTP) Energieverbrauch (gewichtet kombiniert): 26,8 kWh/100 km plus 11,2 l/100 km; CO₂-Emissionen (gewichtet kombiniert): 272 g/km; CO₂-Klasse (gewichtet kombiniert): G.',
    bodyType: 'coupe-v8',
    year: '2027',
  },
  {
    id: 'revuelto-sv',
    familyId: 'revuelto',
    name: 'REVUELTO SV',
    shortTabName: 'Revuelto SV',
    slogan: 'THE QUANTUM OF DRIVING',
    power: '1055 CV',
    maxSpeed: '>355 KM/H',
    accel: '2.4 S',
    defaultPaintId: 'giallo-auge',
    secondaryPreviewPaintId: 'nero-noctis',
    wltpNotice:
      'Das Fahrzeug wird derzeit noch nicht zum Verkauf angeboten und unterfällt daher nicht der Richtlinie 1999/94/EG. Die Angaben zum Energieverbrauch und zu den CO2-Emissionen befinden sich in der Typgenehmigungsphase.',
    bodyType: 'coupe-v12',
    year: '2027',
  },
  {
    id: 'revuelto',
    familyId: 'revuelto',
    name: 'REVUELTO',
    shortTabName: 'Revuelto',
    slogan: 'FROM NOW ON',
    power: '1015 CV',
    maxSpeed: '>350 KM/H',
    accel: '2.5 S',
    defaultPaintId: 'arancio-apodis',
    secondaryPreviewPaintId: 'bianco-isi',
    wltpNotice:
      '(WLTP) Energieverbrauch (gewichtet kombiniert): 10,1 kWh/100 km plus 11,86 l/100 km; CO₂-Emissionen (gewichtet kombiniert): 276 g/km; CO₂-Klasse (gewichtet kombiniert): G; Kraftstoffverbrauch bei entladener Batterie: 17,8 l/100 km.',
    bodyType: 'coupe-v12',
    year: '2027',
  },
  {
    id: 'urus-se-performante',
    familyId: 'urus',
    name: 'URUS SE PERFORMANTE',
    shortTabName: 'URUS SE Performante',
    slogan: 'URUS AT ITS PEAK',
    power: '830 CV',
    maxSpeed: '316 KM/H',
    accel: '3.2 S',
    defaultPaintId: 'giallo-intie',
    secondaryPreviewPaintId: 'nero-helene',
    wltpNotice:
      '(WLTP) Energieverbrauch (gewichtet kombiniert): 21,5 kWh/100 km (WLTP) plus 5,8 l/100 km (WLTP); CO₂-Emissionen (gewichtet kombiniert): 140 g/km (WLTP); CO₂-Effizienzklasse (gewichtet kombiniert): E; CO₂-Klasse bei entladener Batterie: G; Kraftstoffverbrauch bei entladener Batterie: 12,7 l/100 km (WLTP).',
    bodyType: 'suv',
    year: '2027',
  },
  {
    id: 'urus-se',
    familyId: 'urus',
    name: 'URUS SE',
    shortTabName: 'URUS SE',
    slogan: 'DARE TO LIVE MORE',
    power: '800 CV',
    maxSpeed: '312 KM/H',
    accel: '3.4 S',
    defaultPaintId: 'arancio-borealis',
    secondaryPreviewPaintId: 'bianco-monocerus',
    wltpNotice:
      '(WLTP) Energieverbrauch (gewichtet kombiniert): 20,8 kWh/100 km plus 5,7 l/100 km; CO₂-Emissionen (gewichtet kombiniert): 140 g/km; CO₂-Effizienzklasse: E.',
    bodyType: 'suv',
    year: '2027',
  },
  {
    id: 'urus-se-tettonero',
    familyId: 'urus',
    name: 'URUS SE TETTONERO CAPSULE',
    shortTabName: 'URUS SE Tettonero Capsule',
    slogan: 'BEYOND DARKNESS',
    power: '800 CV',
    maxSpeed: '312 KM/H',
    accel: '3.4 S',
    defaultPaintId: 'verde-selvans',
    secondaryPreviewPaintId: 'grigio-telesto',
    wltpNotice:
      '(WLTP) Energieverbrauch (gewichtet kombiniert): 20,8 kWh/100 km plus 5,7 l/100 km; CO₂-Emissionen (gewichtet kombiniert): 140 g/km; CO₂-Effizienzklasse: E.',
    bodyType: 'suv',
    year: '2027',
  },
];

export const COLOR_FAMILY_FILTERS: { id: ColorFamily; label: string; hex: string }[] = [
  { id: 'ALL', label: 'ALL', hex: '#ffffff' },
  { id: 'White', label: 'Weiß', hex: '#eaeaea' },
  { id: 'Yellow', label: 'Gelb', hex: '#eeb711' },
  { id: 'Orange', label: 'Orange', hex: '#f36d12' },
  { id: 'Red', label: 'Rot', hex: '#c81c22' },
  { id: 'Violet', label: 'Violett', hex: '#7a339e' },
  { id: 'Blue', label: 'Blau', hex: '#1854b4' },
  { id: 'Green', label: 'Grün', hex: '#5da619' },
  { id: 'Grey', label: 'Grau', hex: '#888b8d' },
  { id: 'Brown', label: 'Braun', hex: '#433227' },
  { id: 'Black', label: 'Schwarz', hex: '#141414' },
];

export const PAINT_OPTIONS: PaintOption[] = [
  // Standard&Optional (SHINY)
  {
    id: 'arancio-borealis',
    name: 'Arancio Borealis',
    hex: '#f5761a',
    highlightHex: '#ffb067',
    shadowHex: '#9e3e00',
    family: 'Orange',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'bianco-monocerus',
    name: 'Bianco Monocerus',
    hex: '#e8eaec',
    highlightHex: '#ffffff',
    shadowHex: '#9fa4ab',
    family: 'White',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'bianco-isi',
    name: 'Bianco Isi',
    hex: '#f2f4f7',
    highlightHex: '#ffffff',
    shadowHex: '#b3b9c2',
    family: 'White',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'blu-astraeus',
    name: 'Blu Astraeus',
    hex: '#102654',
    highlightHex: '#284e9a',
    shadowHex: '#050d20',
    family: 'Blue',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'blu-eleos',
    name: 'Blu Eleos',
    hex: '#1c57b8',
    highlightHex: '#5693f5',
    shadowHex: '#0a265c',
    family: 'Blue',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'giallo-auge',
    name: 'Giallo Auge',
    hex: '#f5b800',
    highlightHex: '#ffe36e',
    shadowHex: '#9e6f00',
    family: 'Yellow',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'giallo-intie',
    name: 'Giallo Inti',
    hex: '#e7c619',
    highlightHex: '#fff375',
    shadowHex: '#8d7500',
    family: 'Yellow',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'grigio-hati',
    name: 'Grigio Hati',
    hex: '#9da3a8',
    highlightHex: '#cdd3d8',
    shadowHex: '#5a6065',
    family: 'Grey',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'grigio-lynx',
    name: 'Grigio Lynx',
    hex: '#575a5e',
    highlightHex: '#8c9096',
    shadowHex: '#25272a',
    family: 'Grey',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'nero-noctis',
    name: 'Nero Noctis',
    hex: '#171718',
    highlightHex: '#43454a',
    shadowHex: '#050505',
    family: 'Black',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'nero-helene',
    name: 'Nero Helene',
    hex: '#202226',
    highlightHex: '#555961',
    shadowHex: '#08090b',
    family: 'Black',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'rosso-mars',
    name: 'Rosso Mars',
    hex: '#d61f26',
    highlightHex: '#ff696e',
    shadowHex: '#75070b',
    family: 'Red',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'rosso-bia',
    name: 'Rosso Bia',
    hex: '#a3121e',
    highlightHex: '#e34956',
    shadowHex: '#4d0309',
    family: 'Red',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'verde-mantis',
    name: 'Verde Mantis',
    hex: '#6dbf1d',
    highlightHex: '#a8f759',
    shadowHex: '#356904',
    family: 'Green',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },

  // Sportiva (SHINY)
  {
    id: 'arancio-apodis',
    name: 'Arancio Apodis',
    hex: '#f25c19',
    highlightHex: '#ff9d66',
    shadowHex: '#8c2800',
    family: 'Orange',
    finish: 'SHINY',
    palette: 'Sportiva',
    adPersonam: true,
  },
  {
    id: 'verde-selvans',
    name: 'Verde Selvans',
    hex: '#76b82a',
    highlightHex: '#b5f268',
    shadowHex: '#3a630a',
    family: 'Green',
    finish: 'SHINY',
    palette: 'Sportiva',
    adPersonam: true,
  },
  {
    id: 'blu-marinus',
    name: 'Blu Marinus',
    hex: '#0d68a8',
    highlightHex: '#4fb0f2',
    shadowHex: '#033052',
    family: 'Blue',
    finish: 'SHINY',
    palette: 'Sportiva',
    adPersonam: true,
  },
  {
    id: 'giallo-belenus',
    name: 'Giallo Belenus',
    hex: '#d9a91a',
    highlightHex: '#ffe073',
    shadowHex: '#7d5d00',
    family: 'Yellow',
    finish: 'SHINY',
    palette: 'Sportiva',
    adPersonam: true,
  },
  {
    id: 'grigio-telesto',
    name: 'Grigio Telesto',
    hex: '#64696e',
    highlightHex: '#969ca3',
    shadowHex: '#2f3236',
    family: 'Grey',
    finish: 'SHINY',
    palette: 'Sportiva',
    adPersonam: true,
  },
  {
    id: 'viola-pasifae',
    name: 'Viola Pasifae',
    hex: '#6d2594',
    highlightHex: '#b466de',
    shadowHex: '#33094a',
    family: 'Violet',
    finish: 'SHINY',
    palette: 'Sportiva',
    adPersonam: true,
  },

  // Contemporanea (SHINY)
  {
    id: 'blu-cepheus',
    name: 'Blu Cepheus',
    hex: '#3ba1db',
    highlightHex: '#8cd6ff',
    shadowHex: '#10547d',
    family: 'Blue',
    finish: 'SHINY',
    palette: 'Contemporanea',
    adPersonam: true,
  },
  {
    id: 'bronzo-zenas',
    name: 'Bronzo Zenas',
    hex: '#6e5641',
    highlightHex: '#a6876d',
    shadowHex: '#36271a',
    family: 'Brown',
    finish: 'SHINY',
    palette: 'Contemporanea',
    adPersonam: true,
  },
  {
    id: 'rosso-efesto',
    name: 'Rosso Efesto',
    hex: '#8f1922',
    highlightHex: '#d44c56',
    shadowHex: '#450509',
    family: 'Red',
    finish: 'SHINY',
    palette: 'Contemporanea',
    adPersonam: true,
  },
  {
    id: 'verde-citrea',
    name: 'Verde Citrea',
    hex: '#8ccf27',
    highlightHex: '#c8ff70',
    shadowHex: '#487306',
    family: 'Green',
    finish: 'SHINY',
    palette: 'Contemporanea',
    adPersonam: true,
  },

  // Eclettica & Ad Personam (SHINY)
  {
    id: 'viola-30',
    name: 'Viola 30th',
    hex: '#8a3ab8',
    highlightHex: '#cb82f5',
    shadowHex: '#461263',
    family: 'Violet',
    finish: 'SHINY',
    palette: 'Eclettica',
    adPersonam: true,
  },
  {
    id: 'verde-scandal',
    name: 'Verde Scandal',
    hex: '#9be019',
    highlightHex: '#d4ff75',
    shadowHex: '#507802',
    family: 'Green',
    finish: 'SHINY',
    palette: 'Ad Personam Palette',
    adPersonam: true,
  },
  {
    id: 'oro-elios',
    name: 'Oro Elios',
    hex: '#b58d3d',
    highlightHex: '#ebd691',
    shadowHex: '#5e4411',
    family: 'Brown',
    finish: 'SHINY',
    palette: 'Classica',
    adPersonam: true,
  },
  {
    id: 'blu-nethuns',
    name: 'Blu Nethuns',
    hex: '#0e4499',
    highlightHex: '#4e8ced',
    shadowHex: '#041c47',
    family: 'Blue',
    finish: 'SHINY',
    palette: 'Ad Personam Palette',
    adPersonam: true,
  },

  // MATT Finishes
  {
    id: 'grigio-titans-matt',
    name: 'Grigio Titans',
    hex: '#5c6063',
    highlightHex: '#7b8085',
    shadowHex: '#35383b',
    family: 'Grey',
    finish: 'MATT',
    palette: 'Sportiva',
    adPersonam: true,
  },
  {
    id: 'nero-nemesis-matt',
    name: 'Nero Nemesis',
    hex: '#1c1d1f',
    highlightHex: '#34363a',
    shadowHex: '#0c0d0e',
    family: 'Black',
    finish: 'MATT',
    palette: 'Tecnica',
    adPersonam: true,
  },
  {
    id: 'bianco-phanes-matt',
    name: 'Bianco Phanes',
    hex: '#dfe2e6',
    highlightHex: '#f5f7fa',
    shadowHex: '#a2a7ad',
    family: 'White',
    finish: 'MATT',
    palette: 'Contemporanea',
    adPersonam: true,
  },
  {
    id: 'arancio-xanto-matt',
    name: 'Arancio Xanto Opaco',
    hex: '#e04f16',
    highlightHex: '#f57d4e',
    shadowHex: '#8a2700',
    family: 'Orange',
    finish: 'MATT',
    palette: 'Sportiva',
    adPersonam: true,
  },
  {
    id: 'verde-turbine-matt',
    name: 'Verde Turbine',
    hex: '#354f2b',
    highlightHex: '#527545',
    shadowHex: '#1b2b15',
    family: 'Green',
    finish: 'MATT',
    palette: 'Tecnica',
    adPersonam: true,
  },
  {
    id: 'blu-aegeus-matt',
    name: 'Blu Aegeus',
    hex: '#1c3b63',
    highlightHex: '#365e91',
    shadowHex: '#0b1c33',
    family: 'Blue',
    finish: 'MATT',
    palette: 'Contemporanea',
    adPersonam: true,
  },
  {
    id: 'viola-mel-matt',
    name: 'Viola Mel Opaco',
    hex: '#57266e',
    highlightHex: '#81469c',
    shadowHex: '#2b0d38',
    family: 'Violet',
    finish: 'MATT',
    palette: 'Eclettica',
    adPersonam: true,
  },
];

export const WHEEL_FAMILIES: WheelFamily[] = [
  {
    id: 'altanero',
    name: 'Altanero geschmiedet 21"/22"',
    size: '21"/22"',
    spokeStyle: 'y-spoke',
    adPersonam: true,
  },
  {
    id: 'triguero',
    name: 'Triguero geschmiedet 21"/22"',
    size: '21"/22"',
    spokeStyle: 'multi-spoke',
    adPersonam: true,
  },
  {
    id: 'venancio',
    name: 'Venancio gegossen 20"/21"',
    size: '20"/21"',
    spokeStyle: 'aero-star',
    adPersonam: false,
  },
];

export const WHEEL_VARIANTS: WheelVariant[] = [
  {
    id: 'altanero-black-gloss',
    familyId: 'altanero',
    name: 'Felgen Altanero, Schwarz glänzend (21"/22" geschmiedet)',
    finishColor: '#17181a',
    accentColor: '#36383d',
    adPersonam: true,
  },
  {
    id: 'altanero-bronze-diamond',
    familyId: 'altanero',
    name: 'Felgen Altanero diamantgedreht, Bronze (21"/22" geschmiedet)',
    finishColor: '#8c7252',
    accentColor: '#dfd1bd',
    adPersonam: true,
  },
  {
    id: 'altanero-titan-matt',
    familyId: 'altanero',
    name: 'Felgen Altanero diamantgedreht, Titan matt (21"/22" geschmiedet)',
    finishColor: '#5c6066',
    accentColor: '#cfd5dc',
    adPersonam: true,
  },
  {
    id: 'triguero-black-matt',
    familyId: 'triguero',
    name: 'Felgen Triguero, Mattschwarz (21"/22" geschmiedet)',
    finishColor: '#1f2024',
    accentColor: '#45484f',
    adPersonam: true,
  },
  {
    id: 'triguero-gold',
    familyId: 'triguero',
    name: 'Felgen Triguero, Oro Lucido (21"/22" geschmiedet)',
    finishColor: '#b59449',
    accentColor: '#e8d08e',
    adPersonam: true,
  },
  {
    id: 'venancio-silver',
    familyId: 'venancio',
    name: 'Felgen Venancio, Silber glänzend (20"/21")',
    finishColor: '#aeb4bd',
    accentColor: '#e4e8ee',
    adPersonam: false,
  },
  {
    id: 'venancio-titan',
    familyId: 'venancio',
    name: 'Felgen Venancio, Titan matt (20"/21")',
    finishColor: '#54585e',
    accentColor: '#8b9099',
    adPersonam: false,
  },
];

export const TYRE_OPTIONS: SelectableOption[] = [
  {
    id: 'bridgestone-sport-21-22',
    name: 'Reifen Bridgestone Potenza Sport 21"/22"',
    description: 'Hochleistungs-Sommerreifen, speziell abgestimmt auf maximale Traktion und Querdynamik.',
  },
  {
    id: 'bridgestone-sport-20-21-rft',
    name: 'Reifen Bridgestone Sport 20"/21" RFT',
    description: 'Run-Flat-Technologie für erweiterte Mobilität bei Druckverlust.',
  },
  {
    id: 'bridgestone-race-21-22',
    name: 'Reifen Bridgestone Potenza Race 21"/22" Semi-Slick',
    description: 'Rennstreckenorientierte Gummimischung mit Straßenzulassung.',
  },
];

export const WHEEL_DETAIL_OPTIONS: SelectableOption[] = [
  {
    id: 'titanium-bolts',
    name: 'Titan-Radschrauben',
    description: 'Ultraleichte Radschrauben aus gefrästem Titan zur Reduktion der ungefederten Massen.',
    adPersonam: true,
  },
  {
    id: 'carbon-hubcaps',
    name: 'Radnabenabdeckung in Carbon mit Lamborghini-Wappen',
    description: 'Sichtcarbon-Nabenkappen mit dreidimensionalem Automobili Lamborghini Schild.',
    adPersonam: true,
  },
];

export const CALIPER_OPTIONS: CaliperOption[] = [
  {
    id: 'ccb-nero-matt',
    name: 'CCB-Bremssättel, Schwarz matt',
    hex: '#252629',
    description: 'Carbon-Keramik-Bremsanlage (CCB Plus) mit mattschwarz eloxierten Monoblock-Sätteln.',
  },
  {
    id: 'ccb-nero-lucido',
    name: 'Nero Lucido Bremssättel',
    hex: '#111214',
    adPersonam: true,
    description: 'Hochglänzend schwarz lackierte Carbon-Keramik-Bremssättel mit weißem Lamborghini-Schriftzug.',
  },
  {
    id: 'ccb-arancio',
    name: 'Arancio Bremssättel',
    hex: '#f25c19',
    adPersonam: true,
    description: 'Carbon-Keramik-Bremssättel in leuchtendem Lamborghini Arancio mit schwarzem Schriftzug.',
  },
  {
    id: 'ccb-verde-chiaro',
    name: 'Verde Chiaro Bremssättel',
    hex: '#84cc16',
    adPersonam: true,
    description: 'Kontraststarke Bremssättel in Verde Chiaro für Carbon-Keramik-Hochleistungsbremsen.',
  },
  {
    id: 'ccb-giallo',
    name: 'Giallo Bremssättel',
    hex: '#f5b800',
    adPersonam: true,
    description: 'Klassische Lamborghini-Bremssättel in Giallo Hochglanz.',
  },
  {
    id: 'ccb-rosso',
    name: 'Rosso Bremssättel',
    hex: '#d61f26',
    adPersonam: true,
    description: 'Motorsport-inspirierte Bremssättel in intensivem Rosso.',
  },
  {
    id: 'ccb-blu',
    name: 'Blu Bremssättel',
    hex: '#1854b4',
    adPersonam: true,
    description: 'Tiefblaue Hochglanz-Lackierung für die 10-Kolben-Vorderachs-Bremssättel.',
  },
  {
    id: 'ccb-bronzo',
    name: 'Bronzo Bremssättel',
    hex: '#8a6f4e',
    adPersonam: true,
    description: 'Edle Metallic-Lackierung in Bronzo aus dem Ad Personam Programm.',
  },
  {
    id: 'ccb-bianco',
    name: 'Bianco Bremssättel',
    hex: '#e8eaed',
    adPersonam: true,
    description: 'Exklusive weiße Hochglanz-Bremssättel mit schwarzem Lamborghini-Logo.',
  },
  {
    id: 'ccb-viola',
    name: 'Viola Bremssättel',
    hex: '#73299e',
    adPersonam: true,
    description: 'Ad Personam Speziallackierung in Viola Metallic.',
  },
];

export const UPPER_VIEW_OPTIONS: SelectableOption[] = [
  {
    id: 'engine-grid-black',
    name: 'Motorgitter, Schwarz matt',
    description: 'Serienmäßige Motorraum-Einfassung in hitzebeständigem Mattschwarz.',
  },
  {
    id: 'engine-shield-carbon',
    name: 'Motorschild V12 / Hybrid aus Carbon',
    description: 'Sichtcarbon-Abdeckung im Motorraum mit V12/HPEV Plakette.',
    adPersonam: true,
  },
  {
    id: 'upper-black-matt',
    name: 'Obere mattschwarze Lackierung (Dach, A-Säulen, Lackierung auf Cofango)',
    description: 'Zweifarbiges Bi-Colore-Exterieur mit mattschwarzem Dach und Kontrast-Akzenten.',
    adPersonam: true,
  },
  {
    id: 'upper-black-gloss',
    name: 'Obere glänzende schwarze Lackierung (Dach, A-Säulen, Lackierung auf Cofango)',
    description: 'Kontrastdach und A-Säulen in Nero Lucido Hochglanz.',
    adPersonam: true,
  },
];

export const STYLE_PACKAGE_OPTIONS: SelectableOption[] = [
  {
    id: 'style-gloss-black',
    name: 'Style-Paket – Schwarz Hochglanz',
    description: 'Frontsplitter, Seitenschweller, Heckdiffusor und Lufteinlässe in Nero Lucido.',
  },
  {
    id: 'style-body-color',
    name: 'Style-Paket – Karosseriefarbe',
    description: 'Ausgewählte Aerodynamik- und Karosserieakzente in Wagenfarbe lackiert.',
    adPersonam: true,
  },
  {
    id: 'style-matt-black',
    name: 'Style-Paket – Mattschwarz',
    description: 'Puristischer Motorsport-Auftritt mit mattschwarzen Luftführungen.',
  },
];

export const EXTERIOR_DETAIL_OPTIONS: SelectableOption[] = [
  {
    id: 'exhaust-matt-black',
    name: 'Endrohre in Mattschwarz',
    description: 'Hexagonale Doppel-Auspuffblenden mit mattschwarzer Keramikbeschichtung.',
  },
  {
    id: 'rear-logo-black',
    name: 'Hinteres Lamborghini-Logo in Chrom Schwarz',
    description: 'Lamborghini-Schriftzug am Heck in abgedunkeltem Chrom-Finish.',
  },
  {
    id: 'mirror-black-gloss',
    name: 'Außenspiegelgehäuse in Schwarz glänzend',
    description: 'Aerodynamisch geformte Spiegelkappen in Hochglanz-Schwarz.',
  },
];

export const EXTERIOR_CARBON_OPTIONS: SelectableOption[] = [
  {
    id: 'carbon-sills',
    name: 'Einstiegsleisten in Carbon mit hinterleuchtetem Modell-Logo',
    description: 'Autoklav-gefertigte Kohlefaser-Einstiegsleisten mit LED-Illumination.',
    adPersonam: true,
  },
  {
    id: 'carbon-upper-pack',
    name: 'Oberes Carbonfaser-Exterieurpaket',
    description: 'Spiegelkappen, seitliche Lufteinlässe und Motorhauben-Luftauslässe in Sichtcarbon.',
    adPersonam: true,
  },
  {
    id: 'carbon-lower-pack',
    name: 'Unteres Carbonfaser-Exterieurpaket',
    description: 'Frontsplitter, Seitenschweller-Finnen und kompletter Heckdiffusor in Sichtcarbon.',
    adPersonam: true,
  },
  {
    id: 'carbon-roof',
    name: 'Dach und A-Säulen aus Sichtcarbon',
    description: 'Strukturelles Monocoque-Sichtcarbon-Dach zur Absenkung des Fahrzeugschwerpunkts.',
    adPersonam: true,
  },
  {
    id: 'carbon-rear-wing',
    name: 'Aktiver Heckflügel aus Carbonfaser',
    description: 'Dreifach verstellbares aktives Aero-Element in reinem Sichtcarbon.',
    adPersonam: true,
  },
];

export const LIVERY_OPTIONS: SelectableOption[] = [
  {
    id: 'livery-none',
    name: 'Ohne Farbschema',
    description: 'Klassische einfarbige Karosserie ohne Kontraststreifen am Diffusor.',
  },
  {
    id: 'livery-arancio',
    name: 'Lackierung mit Streifen am Heckdiffusor und Frontsplitter – Arancio',
    description: 'Handlackierte Kontrastlinie entlang der Aerodynamikkanten in Arancio.',
    colorHex: '#f25c19',
    adPersonam: true,
  },
  {
    id: 'livery-giallo',
    name: 'Lackierung mit Streifen am Heckdiffusor und Frontsplitter – Giallo',
    description: 'Handlackierte Kontrastlinie entlang der Aerodynamikkanten in Giallo.',
    colorHex: '#f5b800',
    adPersonam: true,
  },
  {
    id: 'livery-verde',
    name: 'Lackierung mit Streifen am Heckdiffusor und Frontsplitter – Verde Chiaro',
    description: 'Handlackierte Kontrastlinie entlang der Aerodynamikkanten in Verde Chiaro.',
    colorHex: '#84cc16',
    adPersonam: true,
  },
  {
    id: 'livery-rosso',
    name: 'Lackierung mit Streifen am Heckdiffusor und Frontsplitter – Rosso',
    description: 'Handlackierte Kontrastlinie entlang der Aerodynamikkanten in Rosso.',
    colorHex: '#d61f26',
    adPersonam: true,
  },
  {
    id: 'livery-bianco',
    name: 'Lackierung mit Streifen am Heckdiffusor und Frontsplitter – Bianco',
    description: 'Handlackierte Kontrastlinie entlang der Aerodynamikkanten in Bianco.',
    colorHex: '#f0f2f5',
    adPersonam: true,
  },
];

export const INTERIOR_SCHEMES: InteriorScheme[] = [
  {
    id: 'contrast-color',
    name: 'Ausstattung CONTRAST COLOR',
    subtitle: 'Zweifarbiges Interieur mit dynamischen Kontrastakzenten auf Sitzen, Armaturentafel und Mittelkonsole',
  },
  {
    id: 'sportiva-adp',
    name: 'Ausstattung SPORTIVA - Ad Personam',
    subtitle: 'Corsa-Tex Mikrofaser & Feinnappa-Leder mit hexagonaler Y-Perforation',
    adPersonam: true,
  },
  {
    id: 'classica-adp',
    name: 'Ausstattung CLASSICA - Ad Personam',
    subtitle: 'Vollleder-Ausstattung aus feinstem Semi-Anilin-Leder in handwerklicher Vollendung',
    adPersonam: true,
  },
  {
    id: 'unicolor-corsa',
    name: 'Einfarbiges Leder und Corsa Tex',
    subtitle: 'Puristisches Monochrom-Cockpit in Leder und ultraleichtem Corsa-Tex',
  },
  {
    id: 'unicolor-contrast-stitch',
    name: 'Einfarbiges Leder und Corsa Tex mit Kontrastnaht',
    subtitle: 'Dunkles Basis-Cockpit mit präzise gesetzten Ziernähten in Kontrastfarbe',
  },
];

export const INTERIOR_PRIMARY_COLORS: InteriorColorSwatch[] = [
  { id: 'nero-ade', name: 'Nero Ade', hex: '#1c1d20' },
  { id: 'grigio-octans', name: 'Grigio Octans', hex: '#4f5359' },
  { id: 'blu-delphinus', name: 'Blu Delphinus', hex: '#23324d' },
  { id: 'rosso-burgundy', name: 'Rosso Burgundy', hex: '#4d1822' },
];

export const INTERIOR_SECONDARY_COLORS: InteriorColorSwatch[] = [
  { id: 'arancio-apodis-int', name: 'Arancio Apodis', hex: '#f25c19' },
  { id: 'giallo-taurus', name: 'Giallo Taurus', hex: '#f5b800' },
  { id: 'verde-fauns', name: 'Verde Fauns', hex: '#76b82a' },
  { id: 'rosso-alala', name: 'Rosso Alala', hex: '#d12128' },
  { id: 'blu-cepheus-int', name: 'Blu Cepheus', hex: '#2e8bc9' },
  { id: 'bianco-leda', name: 'Bianco Leda', hex: '#e6e8eb' },
  { id: 'avorio-lilium', name: 'Avorio Lilium', hex: '#dfd5c3' },
  { id: 'viola-acastus', name: 'Viola Acastus', hex: '#77329e' },
  { id: 'nero-ade-sec', name: 'Nero Ade (Ton-in-Ton)', hex: '#25272b' },
];

export const INTERIOR_STITCHING_COLORS: InteriorColorSwatch[] = [
  { id: 'stitch-inverse', name: 'Invers (Abgestimmt auf Zweitfarbe)', hex: '#f25c19' },
  { id: 'stitch-tone', name: 'Ton-in-Ton', hex: '#383a40' },
  { id: 'stitch-giallo', name: 'Giallo Taurus', hex: '#f5b800' },
  { id: 'stitch-verde', name: 'Verde Fauns', hex: '#76b82a' },
  { id: 'stitch-rosso', name: 'Rosso Alala', hex: '#d12128' },
  { id: 'stitch-blu', name: 'Blu Amon', hex: '#2670c9' },
  { id: 'stitch-bianco', name: 'Bianco Leda', hex: '#e8eaed' },
];

export const SEAT_OPTIONS: SelectableOption[] = [
  {
    id: 'seats-comfort-electric',
    name: 'Vollständig elektrisch einstellbare und beheizte Komfortsitze',
    description: '18-Wege elektrische Einstellung, Sitzheizung, Lordosenstütze und Memory-Funktion.',
  },
  {
    id: 'seats-sport-corsa',
    name: 'Sportsitz (Carbon-Schale mit Corsa-Tex-Paket)',
    description: 'Ultraleichte Kohlefaser-Rennschalensitze für maximalen Seitenhalt bei hohen Querbeschleunigungen.',
    adPersonam: true,
  },
  {
    id: 'seats-sport-leather',
    name: 'Sportsitz in Feinnappa-Leder',
    description: 'Ergonomische Sportschalensitze mit geprägtem Lamborghini-Wappen.',
  },
];

export const SEATBELT_COLORS: InteriorColorSwatch[] = [
  { id: 'belt-nero', name: 'Nero Ade', hex: '#1d1e21' },
  { id: 'belt-arancio', name: 'Arancio Leonis', hex: '#f25c19' },
  { id: 'belt-giallo', name: 'Giallo Taurus', hex: '#f5b800' },
  { id: 'belt-verde', name: 'Verde Fauns', hex: '#76b82a' },
  { id: 'belt-rosso', name: 'Rosso Alala', hex: '#d12128' },
  { id: 'belt-blu', name: 'Blu Cepheus', hex: '#2e8bc9' },
  { id: 'belt-avorio', name: 'Avorio Lilium', hex: '#dfd5c3' },
];

export const UPHOLSTERY_EXTRA_OPTIONS: SelectableOption[] = [
  {
    id: 'q-citura-roof-doors',
    name: 'Q-citura an Dachhimmel und Türverkleidung',
    description: 'Ikonische hexagonale Lamborghini Q-citura Steppung an Dach und Innentüren.',
    adPersonam: true,
  },
  {
    id: 'embroidered-crest',
    name: 'In die Kopfstützen gesticktes Lamborghini-Schild',
    description: 'Hochpräzise Stickerei des Stier-Wappens in Kontrastgarn auf beiden Kopfstützen.',
  },
  {
    id: 'corsa-tex-pack',
    name: 'Erweitertes Corsa-Tex-Paket',
    description: 'Armaturentafel-Oberseite, A-Säulen und Mitteltunnel in blendfreiem Corsa-Tex.',
  },
];

export const FLOOR_MAT_OPTIONS: SelectableOption[] = [
  {
    id: 'mats-leather-piping',
    name: 'Fußmatten mit Ledereinfassung und Doppelnaht',
    description: 'Hochflorige Velours-Fußmatten mit farblich abgestimmtem Lederkeder und Doppelnaht.',
  },
  {
    id: 'mats-nubuck',
    name: 'Fußmatten mit Nubuk-Einfassung und Doppelnaht',
    description: 'Exklusive Einfassung in samtigem Nubukleder mit eingesticktem Modellschriftzug.',
    adPersonam: true,
  },
  {
    id: 'mats-carbon',
    name: 'Fußmatten mit Carbonfaser-Einsätzen',
    description: 'Motorsport-Fußmatten mit Fersenauflage aus echter Kohlefaser.',
    adPersonam: true,
  },
];

export const STEERING_WHEEL_OPTIONS: SelectableOption[] = [
  {
    id: 'wheel-corsa-tex',
    name: 'Lenkrad vollständig aus Corsa Tex mit 12-Uhr-Markierung',
    description: 'Maximaler Grip durch griffige Corsa-Tex Mikrofaser inkl. Fahrmodus-Rotoren.',
  },
  {
    id: 'wheel-full-leather',
    name: 'Lenkrad aus perforiertem Vollleder (Beheizbar)',
    description: 'Feinnappa-Sportlenkrad mit perforierten Griffzonen und Lenkradheizung.',
  },
];

export const INTERIOR_CARBON_OPTIONS: SelectableOption[] = [
  {
    id: 'int-carbon-steering',
    name: 'Lenkrad-Carbonfaserpaket',
    description: 'Lenkradkranz-Ober- und Unterseite sowie Schaltwippen aus hochglänzendem Sichtcarbon.',
    adPersonam: true,
  },
  {
    id: 'int-carbon-doors',
    name: 'Türverkleidung und Zuziehgriffe aus Carbon',
    description: 'Leichtbau-Türpaneele in strukturellem Sichtcarbon.',
    adPersonam: true,
  },
  {
    id: 'int-carbon-pack',
    name: 'Innendetails Carbonfaser-Paket (Kombiinstrument, Lüftungsdüsen, Mittelkonsole)',
    description: 'Komplette Einfassung des digitalen Cockpits, des Beifahrerdisplays und der Mittelkonsole in Carbon.',
    adPersonam: true,
  },
];

export const EQUIPMENT_OPTIONS: SelectableOption[] = [
  {
    id: 'eq-highway-assist',
    name: 'Autobahnassistenz-Komplettpaket',
    category: 'Advanced Driving Assistant System',
    description: 'Adaptiver Tempomat (ACC), aktiver Spurhalteassistent und Totwinkelüberwachung.',
  },
  {
    id: 'eq-park-assist',
    name: 'Parkassistenzpaket mit Remote Park Assist & 360°-Kamera',
    category: 'Advanced Driving Assistant System',
    description: '3D-Top-View-Kamerasystem und ferngesteuertes Einparken per Lamborghini Unica App.',
  },
  {
    id: 'eq-surround-assist',
    name: 'Umfeld-Assistenzpaket mit Nachtsichtassistent',
    category: 'Advanced Driving Assistant System',
    description: 'Wärmebild-Erkennung und Querverkehrswarner vorn und hinten.',
  },
  {
    id: 'eq-sonus-faber',
    name: 'Sonus faber High-End Surround-Soundsystem',
    category: 'Infotainment & Connectivity',
    description: 'Maßgeschneidertes 750-Watt-Audiosystem mit 7 Lautsprechern und Phasen-Kalibrierung.',
  },
  {
    id: 'eq-passenger-display',
    name: 'Beifahrer-Touchdisplay (9,1 Zoll)',
    category: 'Infotainment & Connectivity',
    description: 'Eigenes Telemetrie-, Navigations- und Medien-Display auf der Beifahrerseite.',
  },
  {
    id: 'eq-smartphone-interface',
    name: 'Smartphone Interface & Connected Services (Apple CarPlay / Android Auto)',
    category: 'Infotainment & Connectivity',
    description: 'Kabellose Smartphone-Integration und induktive Ladeschale.',
  },
  {
    id: 'eq-telemetry',
    name: 'Lamborghini Telemetrie- & Dashcam-Paket (LCVTS)',
    category: 'Infotainment & Connectivity',
    description: 'Rundenzeiten-Aufzeichnung, G-Kraft-Analyse und integrierte Onboard-Kameras.',
  },
  {
    id: 'eq-front-lift',
    name: 'Vorderachs-Liftsystem',
    category: 'Convenience',
    description: 'Hydraulische Anhebung der Fahrzeugfront um bis zu 45 mm auf Knopfdruck oder GPS-basiert.',
  },
  {
    id: 'eq-headlight-pack',
    name: 'Matrix-LED-Scheinwerferpaket mit Kurvenlicht',
    category: 'Convenience',
    description: 'Blendfreies Fernlicht mit Y-Lichtsignatur und dynamischer Lichtverteilung.',
  },
  {
    id: 'eq-homelink',
    name: 'Garagentoröffner (HomeLink)',
    category: 'Convenience',
    description: 'Programmierbare Funkfernbedienung für bis zu drei Tore im Dachmodul.',
  },
  {
    id: 'eq-fire-extinguisher',
    name: 'Feuerlöscher im Beifahrerfußraum',
    category: 'Convenience',
    description: 'Kompakter Motorsport-Feuerlöscher mit Schnellverschluss-Halterung.',
  },
  {
    id: 'eq-tyre-repair',
    name: 'Reifenpannenset mit elektrischem Kompressor',
    category: 'Tyres',
    description: 'Dichtmittel und kompakter 12V-Hochleistungskompressor im vorderen Gepäckraum.',
  },
];

export const ACCESSORIES_OPTIONS: SelectableOption[] = [
  {
    id: 'acc-valve-caps',
    name: 'Ventilkappen mit Lamborghini-Logo',
    category: 'Exterior',
    description: ' 4er-Set schwarz eloxierter Aluminium-Ventilkappen mit farbigem Stier-Wappen.',
  },
  {
    id: 'acc-engine-cover-gloss',
    name: 'Motorabdeckung aus Kohlefaser glänzend',
    category: 'Exterior',
    description: 'Accessori Originali Sichtcarbon-Komponente für den Motorraum.',
  },
  {
    id: 'acc-car-cover',
    name: 'Maßgeschneiderte Indoor-Fahrzeugabdeckung mit Farbschema',
    category: 'Care & safety',
    description: 'Atmungsaktives Stretch-Gewebe in Schwarz mit goldenen Kanten und Wappen.',
  },
  {
    id: 'acc-emergency-kit',
    name: 'Notfallset in Lamborghini-Tasche',
    category: 'Care & safety',
    description: 'Verbandskasten, Warndreieck und Warnwesten im exklusiven Leder-Etui.',
  },
  {
    id: 'acc-seat-cover',
    name: 'Werkstatt- & Schutz-Sitzabdeckung',
    category: 'Care & safety',
    description: 'Passgenauer Schutzbezug mit gesticktem Automobili Lamborghini Emblem.',
  },
  {
    id: 'acc-wallbox',
    name: 'Wandkonsole für HV-Ladegerät (Lamborghini Wallbox)',
    category: 'Charging Equipment',
    description: 'Design-Ladestation im Lamborghini-Hexagon-Stil für das Plug-in-Hybridsystem.',
  },
  {
    id: 'acc-battery-maintainer',
    name: 'Lamborghini Ladungserhaltungsgerät',
    category: 'Charging Equipment',
    description: 'Intelligentes Erhaltungsladegerät zum Schutz der 12V- und Hochvolt-Systeme.',
  },
];

export const GERMAN_DEALERS = [
  'Lamborghini Düsseldorf',
  'Lamborghini Frankfurt',
  'Lamborghini Hamburg',
  'Lamborghini München',
  'Lamborghini Berlin',
  'Lamborghini Stuttgart',
  'Lamborghini Nürnberg',
  'Lamborghini Köln',
  'Lamborghini Leipzig',
  'Lamborghini Singen',
];

export const LANGUAGES = [
  { code: 'de', label: 'German', native: 'Deutsch', flag: '🇩🇪' },
  { code: 'en', label: 'English', native: 'English', flag: '🇬🇧' },
  { code: 'it', label: 'Italian', native: 'Italiano', flag: '🇮🇹' },
  { code: 'fr', label: 'French', native: 'Français', flag: '🇫🇷' },
  { code: 'es', label: 'Spanish', native: 'Español', flag: '🇪🇸' },
  { code: 'zh', label: 'Chinese', native: '中文', flag: '🇨🇳' },
  { code: 'ja', label: 'Japanese', native: '日本語', flag: '🇯🇵' },
  { code: 'ko', label: 'Korean', native: '한국어', flag: '🇰🇷' },
];

export function createDefaultConfig(variantId: string): VehicleConfiguration {
  const variant = VEHICLE_VARIANTS.find((v) => v.id === variantId) || VEHICLE_VARIANTS[3];
  return {
    variantId: variant.id,
    paintId: variant.defaultPaintId,
    wheelVariantId: 'altanero-black-gloss',
    tyreId: 'bridgestone-sport-21-22',
    wheelDetailsIds: ['carbon-hubcaps'],
    caliperId: 'ccb-arancio',
    upperViewId: 'engine-grid-black',
    stylePackageId: 'style-gloss-black',
    exteriorDetailIds: ['exhaust-matt-black'],
    exteriorCarbonFinish: 'shiny',
    exteriorCarbonIds: ['carbon-sills'],
    liveryId: 'livery-none',
    interiorSchemeId: 'contrast-color',
    interiorPrimaryColorId: 'nero-ade',
    interiorSecondaryColorId: 'arancio-apodis-int',
    interiorStitchingId: 'stitch-inverse',
    seatTypeId: 'seats-sport-corsa',
    seatbeltColorId: 'belt-nero',
    upholsteryExtraIds: ['embroidered-crest', 'q-citura-roof-doors'],
    floorMatId: 'mats-leather-piping',
    steeringWheelId: 'wheel-corsa-tex',
    interiorCarbonIds: ['int-carbon-steering'],
    equipmentIds: ['eq-front-lift', 'eq-smartphone-interface', 'eq-passenger-display'],
    accessoriesIds: ['acc-valve-caps'],
  };
}

/**
 * Generates a deterministic 6-letter Lamborghini L-Code (like "ALZCTT") from the current configuration,
 * and stores/loads saved configs in localStorage so entering an L-Code actually restores it!
 */
export function generateLCode(config: VehicleConfiguration): string {
  const raw = JSON.stringify(config);
  let hash = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    hash ^= raw.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  let val = Math.abs(hash);
  for (let i = 0; i < 6; i++) {
    code += alphabet[val % alphabet.length];
    val = Math.floor(val / alphabet.length) ^ (i * 31 + (hash >>> (i * 4)) & 0xff);
    val = Math.abs(val);
  }
  try {
    localStorage.setItem(`lambo_lcode_${code}`, raw);
  } catch {
    // ignore quota errors
  }
  return code;
}

export function loadConfigByLCode(code: string): VehicleConfiguration | null {
  const normalized = code.trim().toUpperCase();
  try {
    const saved = localStorage.getItem(`lambo_lcode_${normalized}`);
    if (saved) {
      return JSON.parse(saved) as VehicleConfiguration;
    }
  } catch {
    return null;
  }
  // Built-in preset codes for instant demo testing
  if (normalized === 'ALZCTT') {
    const preset = createDefaultConfig('revuelto');
    preset.paintId = 'verde-selvans';
    preset.caliperId = 'ccb-nero-lucido';
    return preset;
  }
  if (normalized === 'SV1055') {
    const preset = createDefaultConfig('revuelto-sv');
    preset.paintId = 'viola-pasifae';
    preset.wheelVariantId = 'triguero-gold';
    preset.caliperId = 'ccb-giallo';
    preset.exteriorCarbonIds = ['carbon-sills', 'carbon-upper-pack', 'carbon-lower-pack', 'carbon-rear-wing'];
    return preset;
  }
  return null;
}
