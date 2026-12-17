import {
  CaliperOption,
  ColorFamily,
  InteriorColorSwatch,
  InteriorScheme,
  LamborghiniAnimationTrigger,
  LamborghiniEnvironmentId,
  ModelFamilyId,
  PaintOption,
  SelectableOption,
  VehicleConfiguration,
  VehicleVariant,
  WheelFamily,
  WheelVariant,
} from '../types/configurator';

export const OFFICIAL_LAMBO_CREST_SVG =
  'https://www.lamborghini.com/sites/it-en/files/DAM/lamborghini/logos/2024/03_26/logo_header_01.svg';

export const OFFICIAL_BULL_WHITE_PNG =
  'https://configurator.lamborghini.com/assets/images/Lamborghini_Bull_RGB_White.png';

export const MODEL_FAMILIES: {
  id: ModelFamilyId;
  title: string;
  wordmarkSvgUrl: string;
}[] = [
  {
    id: 'temerario',
    title: 'TEMERARIO',
    wordmarkSvgUrl: 'https://configurator.lamborghini.com/assets/images/32007-20111.svg',
  },
  {
    id: 'revuelto',
    title: 'REVUELTO',
    wordmarkSvgUrl: 'https://configurator.lamborghini.com/assets/images/32006-20111.svg',
  },
  {
    id: 'urus',
    title: 'URUS',
    wordmarkSvgUrl: 'https://configurator.lamborghini.com/assets/images/32005-20111.svg',
  },
];

export const LAMBORGHINI_ENVIRONMENTS: {
  id: LamborghiniEnvironmentId;
  label: string;
  shortLabel: string;
  isNight: boolean;
  thumbUrl: string;
}[] = [
  {
    id: 'envstudionewnight',
    label: 'Studio Nacht',
    shortLabel: 'STUDIO NACHT',
    isNight: true,
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_z2QPU7DQBCFJ05CIopEQJGGDsmiwGS9JnFcbBGUOkKAKEJhje1NbOKfZb3O3z24RQ7FBahoKFkLiWqkmfe9mXnHL2hXEozX--P34Oek-_xpAOwEQOMR2qqSQdEAgIVxmmS44sM3wVeDK9zwXGFUSIvvlIUbMaSEutYhs_4nfehoDpoAfV26onaBXq-SqUCJ2W0oC5GfXY_HDrqBEziujS5HGgQk8tzlnUdHkeeF48mIOpQT51zTHWhimkIrDHMbOofMIWubQKtebbQvjX7PMBZa9sHzTSKLPNOXsDnfPqkqSgp_nqxiZW6TSMXM9igxY153mE0mxMRUxMiWmJbcDDHjEtn05YHO_KlPfUIcE3P9v0qKvGQz3Kc1efPnWIaF0Prtmu9L_l7xPOTMNjOuU0Cl45Clphi9aGrDX0QcOlptAQAA.jpg?viewPort=320,180,fill',
  },
  {
    id: 'envstudionewday',
    label: 'Studio Tag',
    shortLabel: 'STUDIO TAG',
    isNight: false,
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_z2QvVLCQBSFLwGEsYBRCxo7ZzI2kc1mIFBsgUNl4TijY4FF5pJsSCS7WTcb_t7BN-GhfAErG0uXxuoW9zvn3HOP39CuNThv98efwe9Z9-XLAdgpgMYDtE2tl2UDABbOeS5wxYfviq8GN7jh0mBSao_vjIcbNaSEht5BeP-bPnSsDpoAfTu66uQCvV6tC4UaxV2sSyUvbolPJjwlk3A6SYhPR35IAwxpPA2TdDyiwTINSJCMw0ur7kATiwJacSx96BxEQNY-gdYp2mlfO_2e4yws9snlJtelFPYS9si3z6ZO8jKa497d5onJmD-lxM14vsoMs_HExUJlyFIsKu7GKLhGNnt9ovNoFtGIkMBFadubvJQVszbFSelWcaksuV3zfcU_ai5jznxXcNsejX2DrizP6FXTWv0Buk8p8WUBAAA.jpg?viewPort=320,180,fill',
  },
  {
    id: 'envatriumnight',
    label: 'Atrium Nacht',
    shortLabel: 'ATRIUM NACHT',
    isNight: true,
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_z2Qv07DMBDGr2lLK4ZWwNCFDSliINT5U5oOHoo6AwNiKEPk2G4TGjvGcfrvMXiOPhQvwMTCiCskppPuvt93d9_hC9q1Buf1_vA9-DnpPn86AFsF0HiEtql1WjYAYO6c5oIs-fBN8eXgiqy5NISV2uNb45G1GgYoGHt74f1P-tCxHDQB-rZ01dEFer1aF4poIm6pLpU8u44RjUM2GS9Sxhb0zmcIsYhHEQt9xuPobhRPRmk0Ts8t3YEmKQpoUSp96OxFiFY-gtZxtdO-dPo9x5lb2QeX61yXUthL8NTovBbJQ77MjLvJmcmwPwmQm_FjB_soRi4pVEbwghQVdykRXBM8fXkKZsk0CRKEQpdI-7zJS1nhGdkVR_Lmz7GipbL6zYrvKv5ec0k59l3BbQTE2Cx0ZSkcXDSt4S-kmF-0agEAAA.jpg?viewPort=320,180,fill',
  },
  {
    id: 'envatriumday',
    label: 'Atrium Tag',
    shortLabel: 'ATRIUM TAG',
    isNight: false,
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_z2QvVLCQBSFLwGEsYBRCxo7ZzI2kc0GJCm2wGHG1sKxwCJzXRYSyW7WzYa_R_BZeChfwMrG0qWxusX9zrn3nOM3tGsD3uvD8Wfwe9Z9_vIAdhqg8QhtW5u3sgEAc-88l7gSw3ctVoMb3AhlcVGaQOxsgBs9pIROgoMM_jd96DgdNAH6bnT1yQV6vdoUGg3KO25KrS5ucRyJmCdkGSGJJjGPJzQiI8JH9yTBZMlJQuk4nCwunboDTSwKaHGuQugcZETWIYHW6bTXvvb6Pc-bO-xTqE1uSiXdJ2xqTV7LdIZ7f5svbMbChBI_E_kqsywkMfGx0BmyJRaV8DlKYZBNX57oLJ2mNCUk8lG56DYvVcWcTXFS-hUvtSO3a7GvxEctFBcs9KVw0dG6DkzleEavms7qD6upUCtiAQAA.jpg?viewPort=320,180,fill',
  },
  {
    id: 'envchicagonight',
    label: 'Metropole Nacht',
    shortLabel: 'CITY NACHT',
    isNight: true,
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_z2QvVLCQBSFLwGEsYBRCxo7ZzIWRjaJGihSoJSOY-FYQJG5bC7JSrKJm4S_h_EJeChfwMrG0o2F1S3O-c65cw5f0K4UGPP7w_fg56j78mkAbHOAxhzaZaUWWQMAZsaxSDGi4VtO0eAC1yRLDDNl0ba0cJ0PHeZ41j61_pU-dDQHTYC-Pt28ToFer1JJjgrTa66yXJ5cessbIo-7Yw_d25DYyLtDZI5rh3xk20ScFg664-WppjvQxCSBFufShs4-ddnKZtCqq432udHvGcZM2z5IroXKZKo_8R9iwTHKnkQUl8EjpotMRbGQwtyIsIx9e-wwM6Za9W02YiYmeYz-EpOCTI4pKfQnr8_ONJgETsCYa6LUQ5Qik4U_xV1Sk1d_6WbBs1z7NyvaFfRekeTk22ZKeg4s9S6q0JTvnDV14C_Gu1T6dgEAAA.jpg?viewPort=320,180,fill',
  },
];

export const LAMBORGHINI_ANIMATIONS: {
  id: LamborghiniAnimationTrigger;
  label: string;
  supportedBodies?: VehicleVariant['bodyType'][];
  thumbUrl: string;
}[] = [
  {
    id: 'animdoors',
    label: 'Türen öffnen',
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYxsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eJiKakliZk5xfqZyfl5xbpFqSmpxZnpefyM7FAJdqAWRh6GQI9_73j0zmpVf40wKDyUEric-UIRAzMDA1MDUNqBAQT4-EqLcgoSixJz9ZKL8gvyBDUMiATC7C6uIY6ePsEANZmwNcIAAAA.png',
  },
  {
    id: 'animtrunk',
    label: 'Haube / Kofferraum',
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYxsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eJiKakliZk5xfqZyfl5xbpFqSmpxZnpefyM7FAJdqAWRh6GPqMzm-c0zZOrWeITZqYwz4J9wcMCBmYGBqYGoLQDAwjw8ZUW5RQkFiXm6iUX5RfkCWoYEAmE2V1cQxw9fYIBn3ul5MIAAAA.png',
  },
  {
    id: 'animrearwing',
    label: 'Heckflügel aktiv',
    supportedBodies: ['coupe-v12'],
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYzsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eJiKakliZk5xfqZyfl5xbpFqSmpxZnpefyM7FAJdqAWRh6GzJCVmrcrj0-Sld_l9ESI_V7Ff9MPDMwMDEwNQGkHBhDg4ystyilILErM1Usuyi_IE9QwIBIIs7u4hjh6-gQDAKAMpQnCAAAA.png',
  },
  {
    id: 'animwindows',
    label: 'Fenster senken',
    supportedBodies: ['coupe-v12', 'coupe-v8', 'spyder-v8'],
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYzsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eJiKakliZk5xfqZyfl5xbpFqSmpxZnpefyM7FAJdqAWRh6G0_oKu5KtHgUmpy9oOFn0vTuYR8KVgZmBgakBKO3AAAJ8fKVFOQWJRYm5eslF-QV5ghoGRAJhdhfXEEdPn2AAxWawa8IAAAA.png',
  },
  {
    id: 'animroof',
    label: 'Verdeck schließen',
    supportedBodies: ['spyder-v8'],
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYzsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eJiKakliZk5xfqZyfl5xbpFqSmpxZnpefyM7FAJdqAWRh6GFwXfnu0tcv9SPGP-RWXWT40ZDFExDMwMDEwNQGkHBhDg4ystyilILErM1Usuyi_IE9QwIBIIs7u4hjh6-gQDAEKmW0jCAAAA.png',
  },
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
    defaultPaintId: 'arancio-egon',
    secondaryPreviewPaintId: 'bianco-monocerus',
    wltpNotice:
      'Das Fahrzeug wird derzeit noch nicht zum Verkauf angeboten und unterfällt daher nicht der Richtlinie 1999/94/EG. Die Angaben zum Energieverbrauch und zu den CO2-Emissionen befinden sich in der Typgenehmigungsphase.',
    bodyType: 'spyder-v8',
    year: '2027',
    modelCode: 'ZC70L1',
    modelVersion: 0,
    modelYear: 2027,
    modelExtensions: [],
    wordmarkSvgUrl: 'https://configurator.lamborghini.com/assets/images/32007-20111.svg',
    introHeroImageUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_zWTX2gcVRSH734zc2d2Z2ZnJhEDjaZaQ6zUNLObP5tg9yHS4oP_Ara1WCFOdifJls3uOtlN01gqgoKIUIsoKoIW7FMr1VB9sCIVRYwoVSmVmEZai9ompgihWp90VhAuH_ecH9_lPpxzYk1ojUiw994T6203pLHzIkLM1oRQLgulVplICCGKJEtTwUTYE9dtmyYbUVAIKt3hbL07mKn1ZP1srnuu0P1_vzLuCD22hNZ0X4uRiGLI8zGUDeI_Npt-DO22Zm3UFCEc0bw0PZFON6JyLYiCqa2FqFqreJuzg72Z8YHMWFDszWT6gr7-Yt_44MBgrrc4MDZY6M-G47ls_0DGb4ntZaEE5bIwC0EUn2pjOiwLfa6Q88sZX6jN36KN4aRR9qF-jnoW-RkGGH-QbME-ivMXogXlEOo21CXUX1Gvol1Au458B3kKfYXkKZKLpDRSQ6R2Yu7Aa6UljSij3IX6Fdoq5mnMc9g_4byIksNwcI4hi1i7sH7GuoD1D9YvOJ_gPoB2BesYHW9gd-LdgdhNsp1kD-YPWK9iX0bMI84gzqHsQn6IsQ_jbozDJA-S6sWcxXwdaw3vfjreQp3HmCNpkPoCe4G0jbcFbzvej7RsxH4XsYB6O3IUfRP6U-jPot9A5tHfRr-Evo4xgvEy1knkFdyjuG-ivo-8Becl3F7cLRi_kdpB6j7cD_CyiJPoneizWN9ireA8jvM37mbcedw_8cpo15CLyAXkEqkc9jPY50mP4xzGPYL7O6kRzGXSe3GfQzyI4qOuoK0j2zDuwTiIehq2IR9G7ydRJqWQOAtH4FNYRr6H9z0C1E7UF1AvITPIR1FCnGs413HvxD2Du4TyGMqXKMtoF5E3IQ-gq-it6BvQh9CfwOjBeBJjEeM45lXMNewE6T24T-Ou4w0hbkVUEFXENOrH2N-g-5irWDdjf4cbp-2Ir5EO-lY6nidRQT-E8Qr6KhtN2hdgGPkRxp54XmfCykwpqlamwko9_1C4_5F6o1iqjm4PDnTtLxXrk_nMUNbvmgxLE5P1fMYf9LuCcm0yyNejRthVCKbCKMgP7x7Jbh8dHs2N-n6cV-J1rZeqlel8_Eq5KXZNhfWgGNSDmTCajpN8tlWJpX8BnZRwoP4DAAA?viewPort=1280,720,fill',
    overviewHeroImageUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_zWTW2gcdRTG__nNdeeyM5NIA0ZTrCFW2jSzk1uD3YdIig9qDfRiaYU4u5lNNkxm18kmTWNpERREhFpEQRG0YJ-sVEPtgxWpKGJEiUpRYhqxitompgihWp90g_h0Duc7v4_zcL6za0KZSgWH7z-73nxL1ff9iBAzVSGkBaHUptJCpUEIcQijPBGORp3j1Wi0ecvYVBoWw6Qjmql1hNPVzsAP-jpmix3_z5OSI7Q6JiQhnHrRqxsmIpudSuNqmIYTO4pppZp4Wwt-b1Aqlvyc39WXKxW6e7t2-lFQDErdud5CT6m7WOophH7Q3Vinl4UUxrHYVAzTuJxEk1EcFWvlSlJN631NaLPFPj_O-ULeuAalgJNFGkf-BHkB9WN00P8g04h9GucvRCPSceRdyEvIvyJfR7mCchP1TdTzaCtkzpNZxFAw-jH2Ye7Ga6Ixi4iR7kX-HGUV8yLmZewfcJ5H6kN3cM6gjmDtx_oJ6wrWP1i_4HyI-xDKNawztL6K3YZ3N-IAmRYynZjfYb2M_TNiDnEJcRlpP-oF9HH07egnyRzD6MKcwXwFaw3vQVpfR55DnyWjY3yKPU_WxtuGN4j3PY2bsd9GzCPfhTqMtgXtSbSn0W6h5tHeQLuKto4-hP4i1jnUa7incV9Dfhf1DpwXcLtwt6H_hrEb4wHc9_ACxDm0NrQZrK-wVnAew_kbdyvuHO6feDHKDdRF1HnUJYw-7KewvyVbwjmJewr3d4whzGWyh3GfQTyM5COvoKyjNqPfh34M-SLsQn0ErYeGGEOiYQFOwUewjPoO3jcIkNuQn0O-ippDfRQpwrmBcxP3HtxLuEtIh5A-Q1pGqe_chnoUTUZrQrsdrR_tcfRO9CfQF9HfwryOuYbdQPYg7gncdbx-xJ2IBFFBTCJ_gP0lmo-5irUJ-2vcutqC-ALVRdtB67M0JGjH0V9CW2WzScs8DKC-j36w_ronomS6nFaSiSip5fdER_bWpkbKleE95dGxWvuR8khtLJ_rD_z2sWhjks_5O_32MK6OhflSGE9G7cVwIkrD_MCBoWBweGA4GPb9rvYwqUdyIwCT-cHwaLxBbv_PcSKqhSNhLZyO0sm6ng-apDr6L6eGOM_qAwAA?viewPort=1280,945,fill',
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
    secondaryPreviewPaintId: 'grigio-keres',
    wltpNotice:
      '(WLTP) Energieverbrauch (gewichtet kombiniert): 26,8 kWh/100 km plus 11,2 l/100 km; CO₂-Emissionen (gewichtet kombiniert): 272 g/km; CO₂-Klasse (gewichtet kombiniert): G.',
    bodyType: 'coupe-v8',
    year: '2027',
    modelCode: 'ZC30L1',
    modelVersion: 0,
    modelYear: 2027,
    modelExtensions: [],
    wordmarkSvgUrl: 'https://configurator.lamborghini.com/assets/images/32007-20111.svg',
    introHeroImageUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_zWTX2gcVRSHb775c2d3ZnZmErHQ2MSWEC01yexu82fRfYhGBEEN2tZihTjsTpItm911spvGWCyCiohYCyIiQi3Sp1aqofpgRSKCGCmioJWYRlqL2iZGCrHavqizgnD5uOf8-A7n4d6T60JrRIJ9d5_c2HRdN3ZdQIjZmhDKJaHUKhMtQogiidJUMBH2xfWmbZONKCgElZ5wtt4TzNT6Mn5msGeu0PN_vzLuCBlbQmu6b8RoiWLo52Iom8V_bDb9GNqtzdqoKUI4onlpeiKVakTlWhAFU72FqFqreLcH6TC3009nM3425w-NZ_300ECx2J_NhNmwGA5khnIDxfGd4_2tsb0ilKBcFmYhiOJTbUyHZSHnClm_nPaF2twWzcVJoexHXUD9Cv0zDDCukmjFPobzF6IV5RnUHOoy6i-oV9DOo12jczf6aeQqidMklkhqJHMkd2FauDfw_kaUUbajfom2hnkG8zvsH3FeRhnEcHCOoxexdmP9hHUe6x-sn3E-wX0Y7TLWcTrexO7C24rYQ6KdRB_m91ivY19CzCMWEN-ixDt8iLEf4w6MwyQOkuzFnMN8AWsd7346jqLOY8ySMEh-jr1ISuDtwBvB-4HWTux3EYuoW9HHkNuQTyOfQ15HzyPfRl5EbmCMYryGdQr9Mu4x3LdQ30e_BedV3DTuDoxfSd5L8j7cD_AyiFPILuQs1tdYqziP49zA3Y47j_snXhntKvoS-iL6MslB7Gexz5EaxzmMewT3N5KjmCuk9uE-j3gAJYO6iraBvgnjToyDqGfgLvSHaCkh-0kqdNbgCHyK_h7eUQSoXagvoV5ET6M_ihLi_I7zB-5tuAu4yyiPoXyBsoJ2Af0m9FeQKrINuRmZQz6B0YfxJMYSxgnMK5jr2C2k9uIewr2GN4DYgqggqog51I-xzyJ9zDWsm7G_wY3TdsRZdBfZS8eLtNyDPITxDnINY4S2LbQvwjD6Rxh74_c6E1ZmSlG1MhVW6vkHwwOP1BvFUnVsJHiq-0CpWJ_Mp3MZv3syLE1M1vNpf8jvDsq1ySBfjxphdyGYCqMgP7xnNDMyNjw2OOb7cV6Jv2u9VK1M5-Mp5abYPRXWg2JQD2bCaDpO8pk2JZb-Bec_Qy_-AwAA?viewPort=1280,720,fill',
    overviewHeroImageUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_zWTXWgcdRTF__nN587O7Mwk0oCxCS0hWtokm022m0X3IRoRBGvQtpZWiNPdmeyGye462aQxFoOgIiLWgvggQi3SJ1uqofpgRSKCGCl-gB_ENNIqapsYKcRq-6JOEB8u93IO53Ae7jm9LpSpSHDo7tMbrTdUfe8lhJipCyF9IZTGVHS41iSEOIhRmfDG_N7xuj_Wur08FXlFr9rtzzS6vel6byadyXXPFrv_x6uBLbRYJiQh7Hjp9U0TkUpNRWHdi7yJnmJUq1fdOwaC7EA2nsHdgZ_1S4f7B4JScTDIDWS9oFjK-_liLsgGuaA5Vq8IyQtDsaXoRWGl6k_6oV9sVGrVehTfDaHNFvvTYV9ayJtpUBzsFNI48gLy56gfo4N-jUQz1knsvxDNSE8h55GXkX9BvopyEeU6HftQz6GtkjhHYglDwchj7CVp4tzE_RsRIu1A_gxljeR5kt9g_YD9IlIO3cY-hVrC3If5I-ZFzH8wf8b-EOchlCuYp2h_DasTdxtiP4k2Er0kv8N8FesnxDxiAfE1UpzhPfRx9F3ox0gcxeghOUvyOcx13PtpP4E8jz5DQsf4BGuRlMDdiTuM-z3NHVhnEIvI21BH0bajPYn2DNoN1ALaG2iX0TbQR9BfwTyLegXnJM7ryO-g3ob9Mk4fzk70XzHuxbgP513cDOIsWifaDOaXmKvYj2LfxNmBM4_zJ26Icg11CXURdRkjh_U01rekAuxjOMdxfsMYIblC6hDOs4gHkDLIqygbqK3od6IfRT4Pd6E-SFMFLYsh0VGH4_AR6tu4JxAgdyK_gHwZtQ_1ESQf-3fsP3Bux1nAWUY6iPQp0grKJdRbUF9Ck9Fa0G5Fy6M9ht6L_jj6EvpbJK-SXMdqInUAZw7nOu5uxFZEFVFDzCJ_gHUBLU1yDXML1lc4MduGuIDqoPXQ_jxN96DNob-JtoY-TMtW2hZhCPV99APx68751elKVKtO-NVGYY9_5OHGVKlSG91TGSs3uo5USo1yoS-fSXeV_U2k0JceTHd5Yb3sFQIvnPS7it6EH3mFof0jmeHRodHMaDrd3-VV40puFmCyMOw9EW4qd_3nOOE3vJLX8Kb9aDLmC5kWKZb-CyMkaArqAwAA?viewPort=1280,945,fill',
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
    defaultPaintId: 'azzurro-thetys',
    secondaryPreviewPaintId: 'giallo-auge',
    wltpNotice:
      'Das Fahrzeug wird derzeit noch nicht zum Verkauf angeboten und unterfällt daher nicht der Richtlinie 1999/94/EG. Die Angaben zum Energieverbrauch und zu den CO2-Emissionen befinden sich in der Typgenehmigungsphase.',
    bodyType: 'coupe-v12',
    year: '2027',
    modelCode: 'ZM3JK1',
    modelVersion: 0,
    modelYear: 2027,
    modelExtensions: [],
    wordmarkSvgUrl: 'https://configurator.lamborghini.com/assets/images/32006-20111.svg',
    introHeroImageUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_x2UbYhUVRjHz_7unXPvzNw799xNNFNHSBlMWp2d3W12iSkUe09byIx0Y73O3N2dnJkd50VXszdCIjWjD5lCH8pI_LBlhQUqqfjBECSyMtNV1E3LVQRLWg0SuxMcfpznOc__z8N5OGf4mgjVK4Jl84dvTLolzcXnEWKoLIT-vtDKpf4mIUSOcL7o9ftzg3jS5HqlXm3xh2ot3ury3FQylW5ZV2hpJB1hBMUi1JBkG_g1gDEtgDZV_M8ATfcG0BON2CxrQjiisWnoRCxWrxTKXsUrzslWBssld1ZbRzLZkU2t6Et2tLZ3dbW1tadzuWxbu--157r60p1eZ7p1Rc57oDnwbRaaVyiIaNarBGuwXvULwl5XaEsWvVavv5psrwu90S2h4zgxtJfQD6EfQx4mvg0T4v9iXsC8TrgZewfOOPFN6CfRR9B_Rx8jdIbQ38gdyD0YY4T3ET5FJER8C5H5RF4kauHejXsSdxyxkvibyIeQZ4nuxz6L8w5aGtPB-RQRmCxELsdqw3oOaxTrDNYdrEs4B1AZ4hsJjWHtxDqBvQx3Bu4sxGJCpwg_j_090YtYW7F_Q-xBHEb8hLYY-Q1mAWsR1has7WiTMWdjvkt4PdE3sK5hn8P5E7Ub90n0vcRvY_ZjDmFeIhwmcgT7KPYd3Dm4jxB_G_c0zdMJnyDyNPYRJlZxexHfYczAeBnjJjKC8RFGcG9PYXVjfY71M7HlyMsY51Afo7ajf4mcivMeKomajXoLtRfzDyKPEnkM60OsH1HrURtRW1Ffo77FTSF2IXZjzMQYwvoBawz7NE4Pzj-o-1AfoL5CjeMWCF1HnkIeRY5gTCPSib0N-xdifThbUJtQVxAHiY4QW4bagFiIdj_6FUJ_ISdhjGI-jPkKsgfjIuZt9P3IbowOItB0gOkS-QXuTgSIx9Fnoi9Fv4Cci3wQuQS5C60HzccJxncDtRZ1CDWCmIpYhbYU7Syhc8gJyA3ImxgTMKZgFDHnYO4jepnoNazj2E3EXkC9jrqB24H7DG4eMQ2RRpQQr6IfREaR92BsRg2j9WIkiV7FmogdyM_jbEdMQRxDyyGbMW9hTMaYjfUExmuYnxAPMleJj2MuwOyj-QDiJMxDBhPpITqKPh39M_RRpAye5Ga_tDpfGSwV_VIts8hf82ytnssP9i7w1ibW5HO1gUxrVyqZGPDz_QO1TGuyM5nwCuUBL1Or1P1E1iv6FS8zb0l3akHvvN50bzIZnJeCr6SWHyxVM4FLoSFMVLOD5aByzUp_bdVfVfdLWT_Tmij6NS_n1bzVfqUa1GdSd2mB1X8TMbL5sAQAAA?viewPort=1280,720,fill',
    overviewHeroImageUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_32UXYhUVQDHz_zunXvvzNzZe2c111r1Zi6D4Y7ee3d3ZoechxXDhxbbTE1M2u7M3t2ddb6cmXV1E3zpAwqyoKKih-yDiAxFTCLDJHrIILAHDVuJLNJ0kyyzFAK7ayVE0tM5nN_5_86Bw_nvuSDC43XBgyv2XGq7omhrv0GIbTUhwiERbo7X89WQEGIj0WLZG_GXjdX8kbZF3la_0vSGqvWUv62Z8rbWlrm2m0lNllM3iCHUICckIYxg0GozFtHSMl4v1by6V15aqFdrlcRi38t4vflsoeC4Q56d8fK9GSdfcNL5bne4K1NI-3Z6yM1n3dYgfU1IXqkk5hS8eqlY8Rt-yS80i9VKrR7Mm0KdLHeNbXZsIc9cRrR3FCvB3XqcVNlr-vWiV0rZ2d4e23a6sn_DfLr7_2DPzeCt1-Gwa6dqxVqxMvKf3EhX9t8513a6nX9gt30z6bwbsNEsNguj171pt9exnXSGcD9GC21vII0hf4x8DOUTrO1oLtpFIq3Ed2P8jtWBaEV6G3k58gnkKeQzyOcInyJ8GeU1lAOo54kcwJpLNEw0S3QtMZ1EnMRxWiOIEtJi5M8IT2OFiR3CWojxFO37kDJoBsabKP0oQ-hd6OvQv0U_hX4N_XuMw5hrCJ9lTowFLxPvILGQRBKxngUvEXmA2JfoLxD_jtZNiCOI40jrUA6ijaH3oz-NdRdWDm0XkR1YfcTGiT2OfgHjZxL3IO9Ha6KdIRIj-izxo7S0k1hCYiWJr2i1iPYTfwvxKfJC1DtQH0F9FPUKt0yg5FBfxcqi_oJ2H_pelB-IzMbcjfkiyjyMZzAdzE7M99HOEr2b6CrM9zAPk3AR7yL2onagbkM_hn4eYxPGVcw7Mfdj_kaiRPgiykmUoyhTRDPEXyF-gpZhjF2YPyI-IjpAbAprEeZjiAEkF6uT8CWUNqzlxE6i7UDZiPYH8iGUewn5qD1EJUJfE7oKz6Hsw1qBALkD-Unk0yidKOuRNiH5GNMYv2IewZxC2ogcInwaaz7KbJTA_BPqLNTbUB9GW4a2BS048R1i54hdIB6iZQPmTsxLJNJYwavNx1qCqCAmkT9EfQLpIVSb2DT6HOJfYM5HtCM-RxEoJtpl1KWE1hBaS2gSdSfa66jTaKuwbocCHISrhOYSStF-FPpQPkDbEPzq5_3K1mK9WikHxZFb7U_c3xwfKlYHVxdHRpvJieJQczTnZF07OerPrOQcu9dOeqXaqJcb9koNP1nwyn7dy_WtH3BXDvYNuoO23ZX0KkFdzXRDI7fS216aSXb-ZWwUqrVg_8Rmf3vD3zLuVwp-zkmW_aC0vGbQXvVGkMq5s6RA-CcNXRnFHAUAAA?viewPort=1280,945,fill',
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
    secondaryPreviewPaintId: 'bianco-monocerus',
    wltpNotice:
      '(WLTP) Energieverbrauch (gewichtet kombiniert): 10,1 kWh/100 km plus 11,86 l/100 km; CO₂-Emissionen (gewichtet kombiniert): 276 g/km; CO₂-Klasse (gewichtet kombiniert): G; Kraftstoffverbrauch bei entladener Batterie: 17,8 l/100 km.',
    bodyType: 'coupe-v12',
    year: '2027',
    modelCode: 'ZM30K1',
    modelVersion: 0,
    modelYear: 2027,
    modelExtensions: [],
    wordmarkSvgUrl: 'https://configurator.lamborghini.com/assets/images/32006-20111.svg',
    introHeroImageUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_z2UXWwUVRiGzz4ze2Z2Z7YzU9GaFLJBcbUppbvbv210L4pFE1Mt0aKEgnXanf7A_rnd7Z-NjYl6oQS9Ui9F5cKIwZBqjBgkRhJrNMoFmFpqrEYQahO0gvUKZ70wOXlzvvN9z3vOzXuOr4lgpSTo33l8vW5D6n0_IcRUUQh1l1CK-ZGAECJDaCznjnjNfl13pzvh5ctuplBq8qbKTe5EsTkZT3Y0zeSa_u9YQvMxEazCh30JzPqi3e2Lcrv4T6uHVQmmqrVeVISwRHVT5URNTaWULbolN7djqFQo5p17UqmMO9iaHGr1Mq2p4UTbcFt7KpWKDyY62gaHM4nOTNwdbusYbqn16RtCcbNZYQy5JX8VKuNeVmgzuZb4oURcqNXHEtyMVUPdOygHUT9H_Rr5BdFp9CT6NUK1RI5i_U30LkQtyrOonagXUJdQL6FeIXiR4HXkW8h5tKuE5gktEg4S3km4D8PEUXDOUysQWZQG1K8IriK7MU5hnMN6mWgDSge6hXUM2YPMYLZg7sH8GfMi5k3MX7FOYz9K8DLmMcyzRPpxtuLEEH2E6gk1Y3yP-RqRXxDziDOI8yh7kB-hH8TswTxC9F6iafRXCM0S3oFRwXgRcw3rD5yHUE-il9EvETIIv05kgcgGTiNON84P1EYJ9xB5H_El6la0O9CeQXsebYNbJ5H3ob2JtoL2J3ov5gnkb4Q2YR_FfgO5BetV7AR2I_bH6JcJ7yL8IPaH2Kdxkgjf9gTaNrQpzO8wr2Ltx_oHuwH7JPYNnCzBa8hF5AJyiXCKyHNELlAzjHUE-3fEZ4R3YyxT04_9AuJhlCTR7QTXkXXoKYxF9FnkAUIS9RTsQ_YSOIDWTmCOsELgWwI_ElhGfoDzLgLUbagvoa4gG5FPoOxH8bBWsf7CPoO9hLIPZZngCtF65CZkHnkTrQ6tHu0p9Gb0Irp_73sYVzDWiASo2Ys9h72O047Ti9iCeACRR8ygfop2GOVJtDjGKuZtRM5hb0bUI75BCqSDfh1tO4H7CfQRmEGbQ38bbRW9Gz1D4Cz1C9CF_AR9bzVsXn5irFTI5_wgph_xJh8rVzJjhYFudzo2OZYpj6YTncl4bNQbGxktpxPxVDzmZoujbrpcqnixITfnldx01-O7k90DXQMdA_G438_70S-PFfLjad8lWwVj40OFoj85ecibHveernj5IS-diOU8P_tu2f8ESuP-fDp5i-Jb_QsG-gJ-YAQAAA?viewPort=1280,720,fill',
    overviewHeroImageUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_z2TW2wUdRTG__ub2f_M7s52ZirSh0I2KG5s2tK9lO02ug_FqolBSrQoacE67A7tlr25u71KbEzUBzXoi5dHQXkwYjCkGiMGiZHEmnjhAUwtNVYjCLUJWsH6hNOY-PSdnHO-75yX34kV4R-rCgZ3nFhtWpN6_08IMVkRQo0Lf32seqDsE0IMEMwXnWG3Y7TiDjfd6Yy7pbqTK1fb3cl6uzNe6UjEEl3t08X2_yem0DyfUIQwPdEr6ymioWGsWqg4Vae4LVstV0r23bEupzOXS3nS3Znr2p5zUsl4POUm09ls2oknu-Pb0-nkgVRno-e-KRSnUBAbs061kC-5NbfgZuv5cqlS9eq60KaLydiheEyo68_g34TZQNM7KKOon6N-g_yCyBR6Av06gUbCRzH_JnIXohHlGdRu1IuoC6iXUa_iv4T_BvIYchbtGoFZAvME_QR3EOwnZGAr2BdoFIgCSgvqV_iXkb2EThM6j_kSkRaULnQT8zhyJzKHkcTYg_EzxiWMWxi_Yp7BegT_FYzjGOcID2JvwY4i-gk0E-gg9D3G64R_QcwiziIuoOxBfoQ-irET4wiRe4hk0F8hcJjgNkJjhF7AWMH8A_sh1FPodfTLBEIE3yA8R3gNuxW7F_sHGiMEdxJ-H_El6ha0O9CeRnsObY3bJ5D3or2FtoT2J3ofxknkbwQ2YB3FehO5GfNVrDhWK9bH6FcI3k_wQawPsc5gJxBe7Em0rWiTGN9hXMPch_kPVgvWKayb2AX815HzyDnkAsE04WcJX6ThIOYRrN8RnxHcTWiRhkGs5xEPoySItOFfRTahpwnNox9G7icgUU_DALIP3360FL4Zggq-b_H9iG8R-QH2uwhQt6K-iLqEbEU-jrIPxcVcxvwL6yzWAsoAyiL-JSLNyA3IEvIWWhNaM9qT6B3oFXTv7nuErhJaIeyjYS_WDNYqdgq7D7EZ8QCihJhG_RTtZZQn0GKEljE2Ej6PtQnRjPgaKZA2-g20Nnz34evHN402g_422jJ6L3oO3zma56AH-Qn6Xo-C19zSeL5aLhU90DK73IlH62O5fHloV354pB6dyOfqI5l4dyIWHXHXO5l4LB2LOoXKiJM56BRqbjTrFN2qk-l5bHeid6hnKDEUiyWjTsnDe52lWqbXmSqsO9v-S6xlyxVvf-KQO1VznxpzS1k3E48WXQ9yp-7RXq15rkziNsUL_BczH47-TAQAAA?viewPort=1280,945,fill',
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
    defaultPaintId: 'giallo-inti',
    secondaryPreviewPaintId: 'nero-helene',
    wltpNotice:
      '(WLTP) Energieverbrauch (gewichtet kombiniert): 21,5 kWh/100 km (WLTP) plus 5,8 l/100 km (WLTP); CO₂-Emissionen (gewichtet kombiniert): 140 g/km (WLTP); CO₂-Effizienzklasse (gewichtet kombiniert): E; CO₂-Klasse bei entladener Batterie: G; Kraftstoffverbrauch bei entladener Batterie: 12,7 l/100 km (WLTP).',
    bodyType: 'suv',
    year: '2027',
    modelCode: 'ZL20MA',
    modelVersion: 0,
    modelYear: 2027,
    modelExtensions: [],
    wordmarkSvgUrl: 'https://configurator.lamborghini.com/assets/images/32005-20111.svg',
    introHeroImageUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_x2Ub4hUVRjGz_zunXPvzNyZe-4qin_2bpQMKaxeZ1rXJQZStqwoW9CM1FgvM3d3p2Zmx9kZXTejKCpSs-iDKfTBNoICwwoNzLLaiJD8kJWZfxZ11XKTJUsy-2R3gsOP857zPA8v53DOvikRbdQE65bvuz7zpjRXn0eI4aoQ-htCq1b6I0KIArFi2e8PFoX1zFmNWmOoPRiut_ubqosyXqazfaTU3ly0hRGKRbRpyTfxSwijNYQ2V_zPEJHbQ-jpZm1WNSFs0Zw0fSKVatRKVb_mlxfma4PVinNntiNY4i_17-rqC_KZrny2kOnIZjyvq7CkK_Czfr7Dy_YV-jozLWHuNKH5pZJI5P1aOAYbQ0FJGCOljFf2PaE3-6Qthp1CexJ9DP0Ycgz3MCaYWcwLmNeItZAcxb6Bux39JPoZ9F_RJ4meJfo3chR5AGOS2KfEThGP4u4kvpz4EyQsnNk4J3FuIUq4LyC7keMkDpMcx34VrRPzNux3EaO4h5AbsLJYj2JNYJ3FuoV1GfsIagXuNqKTuN9gnSC5DqcVZz5iNdFTxB7DHSNxCWsXyYuIA4gxxI9oq5GfYJawVmLtxNqDNgtzAeZrxLaS2I01RfIc9p-o_TgPoh_CfQmzH7OOeZlYjPg4yaOk5uAsxLkX9xWc07S0ETtB_CGSHzCjhtOL-BbjDoynMf5BxjH2YoTn9jBWDzNasH4itQF5BeMc6m3UXvSPkHOxX0d5qAWol1GHMH8jfh_xFVhvYf2A2orahtqFOoj6HCeDeB-xH2MexjDW91iTJE9jr8f-FzUf9SbqY9QNnBLRa8hTyKPIMxitxJeSfJ7kz6T6sHeitqP-QHyB-xXTh1EvInpwv0b_nehfyJkYE7QlMZ9BrsW4hHsR_TCyh0iA0UEcIkeInIHdyA9xjyNA3I8-D30b-gXkIuTdyDXI99DWowXYU9jXUVtQX6LGEXMRG9HWokeIhvrpyK3MvgdjOsYcjDLmQszvSFwhMYV1nGSE1OOo51DXcTpwHsEpIloRKxAVxAj6Z8gEcjbGDtQ-tF4Mj8RVrBkkQ_t57D2IOYhjaAVkC-ZNjFkYC7AeIJIjMoLxLOY7GFcxu3GPIE7CMmR4KatITKC34R5En0DK8D3uCCqbirXBSjmo1HMrg82r6o1CcbC329-S3lws1Adyi7syXnogKPYP1HOLvaVe2i9VB_xcvdYI0nm_HNT83LI1PZnu3mW9nb2eF-5Xwn-kXhysDOXClFLTmB7KD1ZD5eangi1DwcZGUMkHucXpclD3C37d3xTUhkJ9LjNNC6P-A7wFZlitBAAA?viewPort=1280,720,fill',
    overviewHeroImageUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_yWUW2wUdRTG__vb2f_M7s7u_Kc2JdymJpJGCIXpltISs4mQesFobQQxAqYMu9N2cXa77AVKxagxaoQI-iCXxAfEmGiCQQ2YAIpaQwiRB1GRcAtQQEHSiBIRn3Aan87Jl-_7cr6TnLNnXMTqFcGKRXtuTbojjaUXEWK4LIT2iojV6pXVQxEhxHIShaI34M9dU_YHJk2uV-rVVn-41uqtK8_NuJnO1pGgdQK0hB6yRVQIKyxGeUIr0ul6JSh7Fa84J1cZKpfs--e1d7V3dLb1d63O9Xuu687v8nML8n6bNz-f8edl8gs6V3d0dLlegxCRRhH1gkA05bxKUCj5VT_wc7XCUKlcCfua0EeCjFv0XKFNzEFzHCtNdA3aKNpx5CjOIQww2jEuYdwk3kBqN9ZtnM1op9DOov2Kdp3YOWJ_I3cj96FfJ36Q-GkSMZwtJBaReI6kiT0F-xT2XUSA8yqyG3me5CFS57HeItqJcS_Wh4jdOAeQqzDbMZ_GHMM8h3kX8yrWYdRTOJuIXcc5gnmS1Ars6dgzEUuJnSb-DM4oySuY20hdRuxDjCJ-IroM-QVGgNmDuQVzJ9HJGLMwthLfSHIH5jipC1h_ovZiP4Z2AOd1jAGMGsZV4nES75A6Rnoq9hzsh3DexD5DQzPxkyQeJ_UJTRXsPsRR9PvQX0D_B5lA34Ue7u0JzF6aGjB_Jr0KeQ39Aup91C60z5DTsN5GuahZqDdQBzB-I_EwicWY72H-iNqI2oTahtqP-go7g_gYsRd9Bvow5g-Y10idwVqJ9S9qJmo76nPUbeyA2E3kaeQx5Fn06SS6cI6S-oV0P9ZW1GbUH4ivcb6lcRj1GqIX5zu034n9hZyEPkZzCuNF5HL0KziX0Q4he4n46PNJQOQwkbOwA_kpzgkEiEfRZqBtQruEnIt8ABku_yOiK4n6WONYt1AbUN-gziOmIdYSXY4WIRbyG5EbmfIgeiP6VPQixhyM70leIzmOeYJUhPSzqJdRt7A7sJ_ELiCmIx5BlBAjaF8ik8gp6GG6PUT70F2SNzCbSIXyi1g7EVMRx4nmkQ0Yd9Ano8_GXEwkS2QE_SWMD9BvYHTjhOmOIE7BQuRBjCUkx9CacfajjSFleJ3v-qV1hcpQqeiXatkef_2SWj1fGOrrKQwM1lrWF_K1wWzbgozbMuhPINk2t8tt8YLyoJft94Kq35Lzin7Fyy5c1pvp7lvYl-lz3fYWrxS-i4krrWa7vQ3BhHL2_47V3FA55K9_3t9Q9dfW_VLOz7a1FP2al_dq3jq_Ug1V2cw90dDwPyFJBkOcBAAA?viewPort=1280,945,fill',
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
    defaultPaintId: 'arancio-egon',
    secondaryPreviewPaintId: 'bianco-monocerus',
    wltpNotice:
      '(WLTP) Energieverbrauch (gewichtet kombiniert): 20,8 kWh/100 km plus 5,7 l/100 km; CO₂-Emissionen (gewichtet kombiniert): 140 g/km; CO₂-Effizienzklasse: E.',
    bodyType: 'suv',
    year: '2027',
    modelCode: 'ZL30MA',
    modelVersion: 1,
    modelYear: 2027,
    modelExtensions: [],
    wordmarkSvgUrl: 'https://configurator.lamborghini.com/assets/images/32005-20111.svg',
    introHeroImageUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_x2Ua2wUVRTHb38ze-_s7szOnUqsFSiJkA2SFHa3ltaYjYEUX5FHImKUkjLdnbYru9tlu0tbxFeMGhHRL6IkflCMhA8ganwEiIB-0JAQ4wuRRwNUECqSoETETzprcvLLPfee_z8n9-Te3VdEpF4VrF68-1rLDWmtPIsQYxUhzC3CqJQHm4QQeaKFkj8YLAjzltZ6tT7SHozV2v0NlQWZVKarfWOxvbHpChUWi0hDkmvg5xBqZghjhvifIZpuC2EmG7lVMYRwRWPR0IlEol4tVvyqX5qfqw5Xyt7cfFf_wo50qsPv7s5l8unO7ly6P3NHviM_kO8a6B9IpdO5fMfC_nRz6OsJwy8WRTznV8MYro8ERaE2FjtSJT8tzEafRPpxExiPYx7GPIr8EhXDAiuDdQ7rKtFmnB2412l7GfM45inMXzGniJwm8hdyB_Jj1BTR_URPEIvQtpXYYmJriC_BuwXvON51xDrankP2ICeIH8CZwH0FowvLxX0PEZosRa7F7sB-GHsS-zT2v9gXcA-is7RtJjKFvRP7GM5qvNl4cxEriZwg-gjON8TPY2_D-QXxGeILxA8YK5GfYhWxl2Fvxd6O0Yo1D-tVopuIP4t9BecM7h_ovXgPYO6j7QWsQawxrAtEo8S-wjlCwsGbj7eEtpfwTtI8i-gxYg_i7EFfxFuL-Bo1G_UE6m9kDPU2Kry35dgrsN_H_pHEWuQl1Bn0O-jtmB8iZ-C-hk6h56FfRO_DukjsHmL3Yr-F_T16E3ozehv6E_TneBnELsRe1BzUGPa32FM4J3F7cf9B345-A_0R-jpekchV5AnkEeQp1Exi3Thv4vxEYgB3KzqM3xGHiE-QWI1-HrEUox3zNyJ_IltQk1h3Yz2J7EWdJwrmAeQKmtagOolB00F4HfkB3k4EiPsw52BuxjyHXIC8C7kKuQujFyPADSd4DT2OPow-hZiBWI_xGMYEkTPIachxlImahpqOKmHNx9pP_BLxK9jf4TSReBT9DPoaXifecrwCYiaiC1FGPIV5CBlH3oragt6NETaZIn4Z-2acUH4WdztiOuIoRh7ZjHUD1Yqah30_6mmsd2ESdRmrB2sAcRwWIcNx9BKfxJyFuQdzEinDl7glKG8oVIfLpaBcyy4LRh-q1fOF4b4efzw5WsjXhrLpOzOp5FBQGByqZdOp7lTSL1aG_GytWg-SOb8UVP3solUrMj19i_q6-lKp8Lwc_iC1wnB5JBu6FBvC5EhuuBJWjq4LxkeC9fWgnAuy6WQpqPl5v-ZvCKojYX02c5MRWv0HeC-XbKcEAAA?viewPort=1280,720,fill',
    overviewHeroImageUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_yWUbYhUZRTHn_ndO89zZ-beuc_dZM3U7YOypLg6M-s6LjGEskVGvlBmpCvrdfbu7ujM7DgvuppR0IukpH1ITehDGYkfLCssUElFqBAkejPRdVE3LV8QLEntQ9Td-nQOh___zzn_wzkHbolooypYMf_AnfH3pbX0EkIMVYQwt4hovVFdPRgRQiwnXij5_cGsNZWgf_yERrVRawuG6m3--sqsTCqTbdtUbBsrukKFaGEI4YbBqoxxRTLZqBYrftUvzcxXBytl75HOVGZu3-rU7PycwM93ZDtTc7J92XY_k23Pzm7v6PTT6Y58um9Ob5MQkWZh-MWiaM771WKhHNSCYpCvFwbLlWqY14XaVGxPlfy0MMf6ILoaN4mxBvME5mnkSZSNBVYG6zLWbWJNOHtx79KyDfMs5jDmb5jXiV4g-hdyL_IQ6jqxI8TOEY_Ssp34fOIrSdh4D-KdxbuLWEvLq8gu5AiJozgjuG9hZLFc3I8QochC5CrsduznsEexL2D_i30V9xj6GVq2Er2OvQ_7DM4KvCl40xBLiZ4j9jzOdySuYO_C-RVxCHES8RPGMuSXWEXsRdjbsfdgTMCajrWD2GYS72LfwrmI-wf6IN5TmIdpeQOrH2sI6yqxGPHdOKdw7uPNxHuccljfxztP0MLEzxJ_G-YbmGl4P4lvUFNSLqHvIOOp9VOjbYuwl2J9g_0xyFfIa6iL6A_QezM-Qk3DfRqfQ09Fb0Iexfif-BPEF2O9h_4jejN6K3oX-Av0VXgaxH3EQNRU1hP099jWc87jduH-jp6F3oz9H38UrEr2NPIc8hRxGTSY-F-c1nF9I9uHuQG9D30AcJzFMcgX6dcRCjBmYN4j-iRyPGsV6DOslZDfqCtY_mEeRS4isRHUQh8gxIiOwE_kp3j4EiCcxp2Iux7yMnIV8FBmavx-jGyPADZd4B70RfQI9jJiEWIexHGOE6EXkOGQZeQ81DjURVcKaiXWExDUSt7B_wImQfAH9CvoOXgfeYrwCYjIiiygjNmEeRyaQD6HC6Q5ghH2mSNzEbsYJ6Zdw9yAmIk5j9CKbsO6jJqBmYC8g8g7qZawPYRR1E6sLq4_I11AmohBnYR7yCFY3iVHMhzE_xhxFyvBGdwbl9YXqYLkUlOu5RcGGZ-uN3sJgz6JC_0C9dUOhtz6QS3dmUq0DwVgll07NTbX6xcqAn-vzi7WgNe-Xgqqfm7dsSaarZ15PpieVam_1y-HTGLvVWq7L31gcY874X7GWH6yE-A1rg421YF0jKOeDXLq1FNT9Xr_urw-qtZCVyzxghIL_AaIZ4-OiBAAA?viewPort=1280,945,fill',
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
    defaultPaintId: 'viola-pasifae',
    secondaryPreviewPaintId: 'verde-selvans',
    wltpNotice:
      '(WLTP) Energieverbrauch (gewichtet kombiniert): 20,8 kWh/100 km plus 5,7 l/100 km; CO₂-Emissionen (gewichtet kombiniert): 140 g/km; CO₂-Effizienzklasse: E.',
    bodyType: 'suv',
    year: '2027',
    modelCode: 'ZL30MA',
    modelVersion: 1,
    modelYear: 2027,
    modelExtensions: ['MAGS04U'],
    wordmarkSvgUrl: 'https://configurator.lamborghini.com/assets/images/32005-20111.svg',
    introHeroImageUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_yWUb4hUZRTG3_3dO--9M3Pv3Pdusmbq7AdlSdnVmdmWXYkpFIus3ITMaHdjvTt7Z3d0ZnaaP7qaUVASaSp9yFzoQxmJH7assEAlFSFDkMjQRFdRN61VESxpNUjsLn06h4fzPByeh3NGb4lQrSzoXjJ6Z_o9aa68jBDDJSH0bSJUrZX7huqEEF1EcgVvwF-4puQPTJ9RK9cqLf5wtcVbV1qYSqTaWzbmW6ZARxjBtNCEcIJilqa4IharlfMlr-wVFmTKQ6Wi-2hHsrVvUVtrJpto70h2tPVn2lr7_FSmP5v1F2WziWSyw_f62vqy9ULUNQjNy-dFQ8Yr53NFv-Ln_Uw1N1QslYO-KuyN-dZEwUt6A5XEYzWhT21D6BRODG0N-lH0k8hjxHdhQvxfzCuYtwnXY-_GmSS-Ff0s-hj67-jXCV0g9DdyN3I_xnXCBwmfIxIivp3IEiKvErVwH8Y9izuJWEv8beQTyItED2FfxNmG1o7p4HyOCESWI1djtWK9hDWOdQHrAdY1nMOoNPEthK5j7cE6g92NOwd3HmIloXOEX8b-iehVrJ3YvyH2I44hTqOtQn6HmcfqxNqONYI2A3M-5g7Cm4juwrqFfQnnT9Q-3GfRDxC_jzmAOYx5jXCYyHHsE9gPcBfgPkX8Pdzz1DcSPkPkeezjNFRwexE_YszBeB3jLjKC8QlG4NtzWCuwvsQ6TWw1cgLjEupT1Aj618hZOB-gEqj5qHdRBzD_IPI0kWVYH2P9gtqE2oLaifoW9T1uCrEXsQ9jLsYw1s9YE9jncXpw_kHNQ32E-gY1iZsndBt5DnkCOYYxm0gH9jvYvxLL4uxAbUXdQBwhOkasG7UZsRytGf0Gob-Q0zHGMZ_EfAPZg3EV8z76IeQKjDYiUHeYRkmjhvwKdw8CxDPoc9G70K8gFyIfRwbO70XrQfNxggTvoDagjqLGELMQJbQutIuELiGnITcj72JMw5iJUcBcgHmQ6ATRW1insOuIvYJ6C3UHtw33BdwcYjaiHVFEbEQ_gowiH8F4HzWK1ouRIHoTqwE7oF_GGUHMRJxE60fWY97DmIHRjLUM403Mz4gHyE3ik5hLMbPU_QBF6gzqDyPOwmJkkE4P0XH0RvQv0MeRMrjUD_3iulx5qFjwi9V0p7_-xWqtPzfU25kbGKw2rc_1VwfTyUWpRNOgP4Wkk4mORJOXLw166ayXr_hNGa_gl7304lUrUkt7F_emehOJ1iavGLyOqYutpJd6G_JTzOb_FSuZoVIwv36tv6Hiv1bzixk_nWwq-FWv36t66_xyJWClUw9pgeB_39LiJ6gEAAA?viewPort=1280,720,fill',
    overviewHeroImageUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_yWUb4hUZRTG3_3dO--9M3Pv3Pdusmbq7AdlSdnVmdmWXYkpFIus3ITMaHdjvTt7Z3d0ZnaaP7qaUVASaSp9yFzoQxmJH7assEAlFSFDkMjQRFdRN61VESxpNUjsLn06h4fzPByeh3NGb4lQrSzoXjJ6Z_o9aa68jBDDJSH0bSJUrZX7huqEEF1EcgVvwF-4puQPTJ9RK9cqLf5wtcVbV1qYSqTaWzbmW6ZARxjBtNCEcIJilqa4IharlfMlr-wVFmTKQ6Wi-2hHsrVvUVtrJpto70h2tPVn2lr7_FSmP5v1F2WziWSyw_f62vqy9ULUNQjNy-dFQ8Yr53NFv-Ln_Uw1N1QslYO-KuyN-dZEwUt6A5XEYzWhT21D6BRODG0N-lH0k8hjxHdhQvxfzCuYtwnXY-_GmSS-Ff0s-hj67-jXCV0g9DdyN3I_xnXCBwmfIxIivp3IEiKvErVwH8Y9izuJWEv8beQTyItED2FfxNmG1o7p4HyOCESWI1djtWK9hDWOdQHrAdY1nMOoNPEthK5j7cE6g92NOwd3HmIloXOEX8b-iehVrJ3YvyH2I44hTqOtQn6HmcfqxNqONYI2A3M-5g7Cm4juwrqFfQnnT9Q-3GfRDxC_jzmAOYx5jXCYyHHsE9gPcBfgPkX8Pdzz1DcSPkPkeezjNFRwexE_YszBeB3jLjKC8QlG4NtzWCuwvsQ6TWw1cgLjEupT1Aj618hZOB-gEqj5qHdRBzD_IPI0kWVYH2P9gtqE2oLaifoW9T1uCrEXsQ9jLsYw1s9YE9jncXpw_kHNQ32E-gY1iZsndBt5DnkCOYYxm0gH9jvYvxLL4uxAbUXdQBwhOkasG7UZsRytGf0Gob-Q0zHGMZ_EfAPZg3EV8z76IeQKjDYiUHeYRkmjhvwKdw8CxDPoc9G70K8gFyIfRwbO70XrQfNxggTvoDagjqLGELMQJbQutIuELiGnITcj72JMw5iJUcBcgHmQ6ATRW1insOuIvYJ6C3UHtw33BdwcYjaiHVFEbEQ_gowiH8F4HzWK1ouRIHoTqwE7oF_GGUHMRJxE60fWY97DmIHRjLUM403Mz4gHyE3ik5hLMbPU_QBF6gzqDyPOwmJkkE4P0XH0RvQv0MeRMrjUD_3iulx5qFjwi9V0p7_-xWqtPzfU25kbGKw2rc_1VwfTyUWpRNOgP4Wkk4mORJOXLw166ayXr_hNGa_gl7304lUrUkt7F_emehOJ1iavGLyOqYutpJd6G_JTzOb_FSuZoVIwv36tv6Hiv1bzixk_nWwq-FWv36t66_xyJWClUw9pgeB_39LiJ6gEAAA?viewPort=1280,945,fill',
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
  // Standard&Optional (SHINY) — Real Lamborghini PR Codes
  {
    id: 'arancio-borealis',
    name: 'Arancio Borealis',
    prCode: 'f14 c5c5',
    hex: '#e07832',
    highlightHex: '#ffb067',
    shadowHex: '#9e3e00',
    family: 'Orange',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'bianco-monocerus',
    name: 'Bianco Monocerus',
    prCode: 'f14 t9t9',
    hex: '#e5e7e7',
    highlightHex: '#ffffff',
    shadowHex: '#9fa4ab',
    family: 'White',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'bianco-icarus',
    name: 'Bianco Icarus',
    prCode: 'f14 2y2y',
    hex: '#d1d4d6',
    highlightHex: '#ffffff',
    shadowHex: '#9aa0a8',
    family: 'White',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'blu-astraeus',
    name: 'Blu Astraeus',
    prCode: 'f14 2d2d',
    hex: '#08254d',
    highlightHex: '#284e9a',
    shadowHex: '#050d20',
    family: 'Blue',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'blu-eleos',
    name: 'Blu Eleos',
    prCode: 'f14 k6k6',
    hex: '#2c6abc',
    highlightHex: '#5693f5',
    shadowHex: '#0a265c',
    family: 'Blue',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'giallo-auge',
    name: 'Giallo Auge',
    prCode: 'f14 l1l1',
    hex: '#f9b80c',
    highlightHex: '#ffe36e',
    shadowHex: '#9e6f00',
    family: 'Yellow',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'giallo-inti',
    name: 'Giallo Inti',
    prCode: 'f14 2i2i',
    hex: '#fec00d',
    highlightHex: '#fff375',
    shadowHex: '#8d7500',
    family: 'Yellow',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'grigio-nimbus',
    name: 'Grigio Nimbus',
    prCode: 'f14 l5l5',
    hex: '#adafb1',
    highlightHex: '#d5d9de',
    shadowHex: '#5a6065',
    family: 'Grey',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'grigio-keres',
    name: 'Grigio Keres',
    prCode: 'f14 n0n0',
    hex: '#504e4d',
    highlightHex: '#8c9096',
    shadowHex: '#25272a',
    family: 'Grey',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'marrone-alcestis',
    name: 'Marrone Alcestis',
    prCode: 'f14 0y0y',
    hex: '#38281b',
    highlightHex: '#694e38',
    shadowHex: '#17100a',
    family: 'Brown',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'nero-noctis',
    name: 'Nero Noctis',
    prCode: 'f14 a2a2',
    hex: '#151515',
    highlightHex: '#43454a',
    shadowHex: '#050505',
    family: 'Black',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'nero-helene',
    name: 'Nero Helene',
    prCode: 'f14 0e0e',
    hex: '#0e1014',
    highlightHex: '#4f545e',
    shadowHex: '#040508',
    family: 'Black',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'rosso-mars',
    name: 'Rosso Mars',
    prCode: 'f14 n9n9',
    hex: '#af000d',
    highlightHex: '#ff5c63',
    shadowHex: '#5e0007',
    family: 'Red',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'rosso-anteros',
    name: 'Rosso Anteros',
    prCode: 'f14 y1y1',
    hex: '#8e0017',
    highlightHex: '#e34956',
    shadowHex: '#4d0309',
    family: 'Red',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },
  {
    id: 'verde-mantis',
    name: 'Verde Mantis',
    prCode: 'f14 a3a3',
    hex: '#73b425',
    highlightHex: '#a8f759',
    shadowHex: '#356904',
    family: 'Green',
    finish: 'SHINY',
    palette: 'Standard&Optional',
  },

  // Sportiva (SHINY)
  {
    id: 'arancio-xanto',
    name: 'Arancio Xanto',
    prCode: 'f14 q0m8',
    hex: '#f34412',
    highlightHex: '#ff8e66',
    shadowHex: '#8c2200',
    family: 'Orange',
    finish: 'SHINY',
    palette: 'Sportiva',
    adPersonam: true,
  },
  {
    id: 'verde-selvans',
    name: 'Verde Selvans',
    prCode: 'f14 q0n2',
    hex: '#88b31b',
    highlightHex: '#c0f257',
    shadowHex: '#3e5706',
    family: 'Green',
    finish: 'SHINY',
    palette: 'Sportiva',
    adPersonam: true,
  },
  {
    id: 'blu-nethuns',
    name: 'Blu Nethuns',
    prCode: 'f14 q0d7',
    hex: '#004ea5',
    highlightHex: '#4e8ced',
    shadowHex: '#041c47',
    family: 'Blue',
    finish: 'SHINY',
    palette: 'Sportiva',
    adPersonam: true,
  },
  {
    id: 'giallo-belenus',
    name: 'Giallo Belenus',
    prCode: 'f14 q0n4',
    hex: '#d3b813',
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
    prCode: 'f14 6z6z',
    hex: '#42474a',
    highlightHex: '#7e868c',
    shadowHex: '#1f2224',
    family: 'Grey',
    finish: 'SHINY',
    palette: 'Sportiva',
    adPersonam: true,
  },
  {
    id: 'viola-pasifae',
    name: 'Viola Pasifae',
    prCode: 'f14 q0m3',
    hex: '#7816bc',
    highlightHex: '#bb66f2',
    shadowHex: '#360759',
    family: 'Violet',
    finish: 'SHINY',
    palette: 'Sportiva',
    adPersonam: true,
  },

  // Contemporanea (SHINY)
  {
    id: 'blu-okeanos',
    name: 'Blu Okeanos',
    prCode: 'f14 7105',
    hex: '#1c6399',
    highlightHex: '#5cb3f5',
    shadowHex: '#092e4d',
    family: 'Blue',
    finish: 'SHINY',
    palette: 'Contemporanea',
    adPersonam: true,
  },
  {
    id: 'bronzo-zante',
    name: 'Bronzo Zante',
    prCode: 'f14 7039',
    hex: '#7a5c43',
    highlightHex: '#b38d6d',
    shadowHex: '#3b2a1c',
    family: 'Brown',
    finish: 'SHINY',
    palette: 'Contemporanea',
    adPersonam: true,
  },
  {
    id: 'rosso-efesto',
    name: 'Rosso Efesto',
    prCode: 'f14 q0a5',
    hex: '#8f1922',
    highlightHex: '#d44c56',
    shadowHex: '#450509',
    family: 'Red',
    finish: 'SHINY',
    palette: 'Contemporanea',
    adPersonam: true,
  },
  {
    id: 'verde-gea-lucido',
    name: 'Verde Gea Lucido',
    prCode: 'f14 7043',
    hex: '#5f6b48',
    highlightHex: '#93a375',
    shadowHex: '#2c3320',
    family: 'Green',
    finish: 'SHINY',
    palette: 'Contemporanea',
    adPersonam: true,
  },

  // Eclettica, Classica & Ad Personam Palette (SHINY)
  {
    id: 'arancio-apodis',
    name: 'Arancio Apodis',
    prCode: 'f14 7108',
    hex: '#fe5900',
    highlightHex: '#ff9d5c',
    shadowHex: '#8c2b00',
    family: 'Orange',
    finish: 'SHINY',
    palette: 'Ad Personam Palette',
    adPersonam: true,
  },
  {
    id: 'arancio-egon',
    name: 'Arancio Egon',
    prCode: 'f14 7141',
    hex: '#f13f05',
    highlightHex: '#ff8357',
    shadowHex: '#851e00',
    family: 'Orange',
    finish: 'SHINY',
    palette: 'Ad Personam Palette',
    adPersonam: true,
  },
  {
    id: 'azzurro-thetys',
    name: 'Azzurro Thetys',
    prCode: 'f14 q0c7',
    hex: '#adbec7',
    highlightHex: '#e1eff7',
    shadowHex: '#5e707a',
    family: 'Blue',
    finish: 'SHINY',
    palette: 'Ad Personam Palette',
    adPersonam: true,
  },
  {
    id: 'blu-marinus',
    name: 'Blu Cepheus',
    prCode: 'f14 q0c9',
    hex: '#2e9be0',
    highlightHex: '#8cd6ff',
    shadowHex: '#0d4e78',
    family: 'Blue',
    finish: 'SHINY',
    palette: 'Eclettica',
    adPersonam: true,
  },
  {
    id: 'viola-30',
    name: 'Viola 30°',
    prCode: 'f14 q0l6',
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
    prCode: 'f14 q0d2',
    hex: '#9be019',
    highlightHex: '#d4ff75',
    shadowHex: '#507802',
    family: 'Green',
    finish: 'SHINY',
    palette: 'Classica',
    adPersonam: true,
  },
  {
    id: 'oro-elios',
    name: 'Oro Elios',
    prCode: 'f14 q0d1',
    hex: '#b58d3d',
    highlightHex: '#ebd691',
    shadowHex: '#5e4411',
    family: 'Brown',
    finish: 'SHINY',
    palette: 'Classica',
    adPersonam: true,
  },
  {
    id: 'rosso-bia',
    name: 'Rosso Bia',
    prCode: 'f14 q0e1',
    hex: '#b5121b',
    highlightHex: '#f5565e',
    shadowHex: '#590409',
    family: 'Red',
    finish: 'SHINY',
    palette: 'Ad Personam Palette',
    adPersonam: true,
  },

  // MATT Finishes — Real Lamborghini PR Codes
  {
    id: 'grigio-titans-matt',
    name: 'Grigio Titans',
    prCode: 'f14 q0d4',
    hex: '#5c6063',
    highlightHex: '#7b8085',
    shadowHex: '#35383b',
    family: 'Grey',
    finish: 'MATT',
    palette: 'Ad Personam Palette',
    adPersonam: true,
  },
  {
    id: 'grigio-telesto-matt',
    name: 'Grigio Telesto Matt',
    prCode: 'f14 7117',
    hex: '#474c4f',
    highlightHex: '#697075',
    shadowHex: '#25282a',
    family: 'Grey',
    finish: 'MATT',
    palette: 'Sportiva',
    adPersonam: true,
  },
  {
    id: 'nero-nemesis-matt',
    name: 'Nero Nemesis',
    prCode: 'f14 q0b9',
    hex: '#1c1d1f',
    highlightHex: '#34363a',
    shadowHex: '#0c0d0e',
    family: 'Black',
    finish: 'MATT',
    palette: 'Tecnica',
    adPersonam: true,
  },
  {
    id: 'bianco-canopus-matt',
    name: 'Bianco Canopus',
    prCode: 'f14 q0c1',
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
    name: 'Arancio Xanto Matt',
    prCode: 'f14 7033',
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
    prCode: 'f14 q0g9',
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
    prCode: 'f14 q0m5',
    hex: '#1c3b63',
    highlightHex: '#365e91',
    shadowHex: '#0b1c33',
    family: 'Blue',
    finish: 'MATT',
    palette: 'Sportiva',
    adPersonam: true,
  },
  {
    id: 'bronzo-zenas-matt',
    name: 'Bronzo Zenas',
    prCode: 'f14 7016',
    hex: '#69533f',
    highlightHex: '#8f745b',
    shadowHex: '#36291e',
    family: 'Brown',
    finish: 'MATT',
    palette: 'Contemporanea',
    adPersonam: true,
  },
  {
    id: 'viola-nebula-matt',
    name: 'Viola Nebula',
    prCode: 'f14 7031',
    hex: '#57266e',
    highlightHex: '#81469c',
    shadowHex: '#2b0d38',
    family: 'Violet',
    finish: 'MATT',
    palette: 'Sportiva',
    adPersonam: true,
  },
];

export const WHEEL_FAMILIES: WheelFamily[] = [
  {
    id: 'altanero',
    name: 'Altanero / Velador / Galanthus Geschmiedet',
    size: '21"/22" (23" SUV)',
    spokeStyle: 'y-spoke',
    adPersonam: true,
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYxsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eKiKakliZk5xfolGaW5SXkgpm6ZET8jO1ScHaiDkYfhHtvbFaE_5vE2vmBXzfj8ZslH7wdrGZiBUgUQDAR8fKVFOQWJRYm5eslF-QV5ghoGRAJhdhfXEEdPn2AASWKI0sEAAAA.png',
  },
  {
    id: 'triguero',
    name: 'Triguero / Taigete Geschmiedet',
    size: '20"/21" (23" SUV)',
    spokeStyle: 'multi-spoke',
    adPersonam: true,
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYxsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eKiKakliZk5xfolGaW5SXkgpm6ZET8jO1ScHaiDkYehOPnIBF0m6ce2bh1Vr57ZPOwyXFPEwAyUKoBgIODjKy3KKUgsSszVSy7KL8gT1DAgEgizu7iGOHr6BAMA-w1WHcEAAAA.png',
  },
  {
    id: 'venancio',
    name: 'Venancio / Algareno / Nath Leichtmetall',
    size: '20"/21" (22" SUV)',
    spokeStyle: 'aero-star',
    adPersonam: false,
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYxsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eKiKakliZk5xfolGaW5SXkgpm6ZET8jO1ScHaiDkYeh9-ojw7MPLzJGrPv59fH9ypaF-7ezMTADpQogGAj4-EqLcgoSixJz9ZKL8gvyBDUMiATC7C6uIY6ePsEASqz3PcEAAAA.png',
  },
];

export const WHEEL_VARIANTS: WheelVariant[] = [
  {
    id: 'altanero-black-gloss',
    familyId: 'altanero',
    name: 'Geschmiedete Felgen in Schwarz Hochglanz',
    prCode: 'gp14p14',
    prCodeByModelFamily: {
      revuelto: 'gp14p14',
      temerario: 'mrad66y',
      urus: 'mradc1n',
    },
    finishColor: '#17181a',
    accentColor: '#36383d',
    adPersonam: true,
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYxsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eKiKakliZk5xfolGaW5SXkgpm6ZET8jO1ScHaiDkYehOPnIBF0m6ce2bh1Vr57ZPOwyXFPEwAyUKoBgIODjKy3KKUgsSszVSy7KL8gT1DAgEgizu7iGOHr6BAMA-w1WHcEAAAA.png',
  },
  {
    id: 'altanero-diamond-black',
    familyId: 'altanero',
    name: 'Geschmiedete Felgen Diamantgedreht Schwarz Glänzend',
    prCode: 'gp15p15',
    prCodeByModelFamily: {
      revuelto: 'gp15p15',
      temerario: 'mrad66w',
      urus: 'mradc6d',
    },
    finishColor: '#25282e',
    accentColor: '#e2e6ec',
    adPersonam: true,
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYxsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eKiKakliZk5xfolGaW5SXkgpm6ZET8jO1ScHaiDkYeh9-ojw7MPLzJGrPv59fH9ypaF-7ezMTADpQogGAj4-EqLcgoSixJz9ZKL8gvyBDUMiATC7C6uIY6ePsEASqz3PcEAAAA.png',
  },
  {
    id: 'altanero-bronze-diamond',
    familyId: 'altanero',
    name: 'Geschmiedete Felgen Diamantgedreht Bronze',
    prCode: 'gp16p16',
    prCodeByModelFamily: {
      revuelto: 'gp16p16',
      temerario: 'mrad66x',
      urus: 'mradf69',
    },
    finishColor: '#8c7252',
    accentColor: '#dfd1bd',
    adPersonam: true,
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYxsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eKiKakliZk5xfolGaW5SXkgpm6ZET8jO1ScHaiDkYfhHtvbFaE_5vE2vmBXzfj8ZslH7wdrGZiBUgUQDAR8fKVFOQWJRYm5eslF-QV5ghoGRAJhdhfXEEdPn2AASWKI0sEAAAA.png',
  },
  {
    id: 'altanero-titan-matt',
    familyId: 'altanero',
    name: 'Geschmiedete Felgen Diamantgedreht Titan Matt',
    prCode: 'gp02p02',
    prCodeByModelFamily: {
      revuelto: 'gp02p02',
      temerario: 'mrad66z',
      urus: 'mradc8y',
    },
    finishColor: '#5c6066',
    accentColor: '#cfd5dc',
    adPersonam: true,
  },
  {
    id: 'triguero-black-matt',
    familyId: 'triguero',
    name: 'Felgen Triguero / Taigete, Mattschwarz Geschmiedet',
    prCode: 'gp10p10',
    prCodeByModelFamily: {
      revuelto: 'gp10p10',
      temerario: 'mrad61t',
      urus: 'gp2jp2j',
    },
    finishColor: '#1f2024',
    accentColor: '#45484f',
    adPersonam: true,
  },
  {
    id: 'triguero-bronze',
    familyId: 'triguero',
    name: 'Felgen Triguero / Taigete, Bronzo Geschmiedet',
    prCode: 'gp11p11',
    prCodeByModelFamily: {
      revuelto: 'gp11p11',
      temerario: 'mrad66x',
      urus: 'mrad65n',
    },
    finishColor: '#9c7c49',
    accentColor: '#e8d08e',
    adPersonam: true,
  },
  {
    id: 'venancio-silver',
    familyId: 'venancio',
    name: 'Felgen Venancio / Algareno / Nath, Silber Glänzend',
    prCode: 'mrad60c',
    prCodeByModelFamily: {
      revuelto: 'mrad60c',
      temerario: 'mrad61q',
      urus: 'mrad47u',
    },
    finishColor: '#aeb4bd',
    accentColor: '#e4e8ee',
    adPersonam: false,
  },
  {
    id: 'venancio-titan',
    familyId: 'venancio',
    name: 'Felgen Venancio / Algareno / Nath, Titan Matt',
    prCode: 'mrad60e',
    prCodeByModelFamily: {
      revuelto: 'mrad60e',
      temerario: 'mrad61r',
      urus: 'mrad47v',
    },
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
    name: 'Reifen Bridgestone Potenza Race Semi-Slick',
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
    prCode: 'mbav1la',
    hex: '#252629',
    description: 'Carbon-Keramik-Bremsanlage (CCB Plus) mit mattschwarz eloxierten Monoblock-Sätteln.',
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYxsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eKiKakliZk5xfolGaW5SXkgpm6ZET8jO1ScHaiDkYfBPijisGX7xbUMVWKWYaVG7QtUg4oZmIFSBRAMBHx8pUU5BYlFibl6yUX5BXmCGgZEAmF2F9cQR0-fYAAtu4fTwQAAAA.png',
  },
  {
    id: 'ccb-nero-lucido',
    name: 'Nero Lucido Bremssättel',
    prCode: 'gpcnpcn',
    hex: '#111214',
    adPersonam: true,
    description: 'Hochglänzend schwarz lackierte Carbon-Keramik-Bremssättel mit weißem Lamborghini-Schriftzug.',
  },
  {
    id: 'ccb-arancio',
    name: 'Arancio Bremssättel',
    prCode: 'gpcapca',
    hex: '#f25c19',
    adPersonam: true,
    description: 'Carbon-Keramik-Bremssättel in leuchtendem Lamborghini Arancio mit schwarzem Schriftzug.',
  },
  {
    id: 'ccb-verde-chiaro',
    name: 'Verde Chiaro Bremssättel',
    prCode: 'gpcgpcg',
    hex: '#84cc16',
    adPersonam: true,
    description: 'Kontraststarke Bremssättel in Verde Chiaro für Carbon-Keramik-Hochleistungsbremsen.',
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYxsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eKiKakliZk5xfolGaW5SXkgpm6ZET8jO1ScHaiDkYdh4Q6j91vZ9SVueG3asEz831Qh-SmJDMxAqQIIBgI-vtKinILEosRcveSi_II8QQ0DIoEwu4triKOnTzAA5iDSicEAAAA.png',
  },
  {
    id: 'ccb-giallo',
    name: 'Giallo Bremssättel',
    prCode: 'gpcypcy',
    hex: '#f5b800',
    adPersonam: true,
    description: 'Klassische Lamborghini-Bremssättel in Giallo Hochglanz.',
  },
  {
    id: 'ccb-rosso',
    name: 'Rosso Bremssättel',
    prCode: 'gpcrpcr',
    hex: '#d61f26',
    adPersonam: true,
    description: 'Motorsport-inspirierte Bremssättel in intensivem Rosso.',
  },
  {
    id: 'ccb-blu',
    name: 'Blu Bremssättel',
    prCode: 'gpcbpcb',
    hex: '#1854b4',
    adPersonam: true,
    description: 'Tiefblaue Hochglanz-Lackierung für die 10-Kolben-Vorderachs-Bremssättel.',
  },
  {
    id: 'ccb-bronzo',
    name: 'Bronzo Bremssättel',
    prCode: 'gpbopbo',
    hex: '#8a6f4e',
    adPersonam: true,
    description: 'Edle Metallic-Lackierung in Bronzo aus dem Ad Personam Programm.',
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYxsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eKiKakliZk5xfolGaW5SXkgpm6ZET8jO1ScHaiDkYdhhT1XkNadI7O_2c5knPbc0tyL7UsCAzNQqgCCgYCPr7QopyCxKDFXL7kovyBPUMOASCDM7uIa4ujpEwwAtaOzcMEAAAA.png',
  },
  {
    id: 'ccb-bianco',
    name: 'Bianco Bremssättel',
    prCode: 'gpcwpcw',
    hex: '#e8eaed',
    adPersonam: true,
    description: 'Exklusive weiße Hochglanz-Bremssättel mit schwarzem Lamborghini-Logo.',
  },
  {
    id: 'ccb-viola',
    name: 'Viola Bremssättel',
    prCode: 'gpvppvp',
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
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYxsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eKiKakliZk5xfolGaW5SXkgpm6ZET8jO1ScHaiDkYch5XeB6NeanzLsP0rub39d9jfb6kgNAzNQqgCCgYCPr7QopyCxKDFXL7kovyBPUMOASCDM7uIa4ujpEwwAUmzQR8EAAAA.png',
  },
  {
    id: 'engine-shield-carbon',
    name: 'Motorschild V12 / Hybrid aus Carbon',
    description: 'Sichtcarbon-Abdeckung im Motorraum mit V12/HPEV Plakette.',
    adPersonam: true,
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYxsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eKiKakliZk5xfolGaW5SXkgpm6ZET8jO1ScHaiDkYfhlIuQe0XCvz2rGD7t1Pgbz5b-dI0TAzNQqgCCgYCPr7QopyCxKDFXL7kovyBPUMOASCDM7uIa4ujpEwwALuMhcsEAAAA.png',
  },
  {
    id: 'upper-black-matt',
    name: 'Obere mattschwarze Lackierung (Dach, A-Säulen, Lackierung auf Cofango)',
    prCode: 'mdei3ff',
    description: 'Zweifarbiges Bi-Colore-Exterieur mit mattschwarzem Dach und Kontrast-Akzenten.',
    adPersonam: true,
    thumbUrl:
      'https://configuratormedia.lamborghini.com/renderservice/media/fast/v3_1vzloG1tIiBKdppzWfxH2wcIQ-YGBgqChgYGJYxsJaUFiXlMwLZUUxcmbmJ6an6WQWp6eKiKakliZk5xfolGaW5SXkgpm6ZET8jO1ScHaiDkYfh75KXfcH7Plb3HTixzPz4q5QJJ9iSGJiBUgUQDAR8fKVFOQWJRYm5eslF-QV5ghoGRAJhdhfXEEdPn2AAqf55wMEAAAA.png',
  },
  {
    id: 'upper-black-gloss',
    name: 'Obere glänzende schwarze Lackierung (Dach, A-Säulen, Lackierung auf Cofango)',
    prCode: 'mdei3fu',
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
    prCode: 'mbbo6fq',
    description: 'Aerodynamisch geformte Spiegelkappen in Hochglanz-Schwarz.',
  },
];

export const EXTERIOR_CARBON_OPTIONS: SelectableOption[] = [
  {
    id: 'carbon-sills',
    name: 'Einstiegsleisten in Carbon mit hinterleuchtetem Modell-Logo',
    prCode: 'meil7m4',
    prCodeMatt: 'meil7m3',
    description: 'Autoklav-gefertigte Kohlefaser-Einstiegsleisten mit LED-Illumination.',
    adPersonam: true,
  },
  {
    id: 'carbon-upper-pack',
    name: 'Oberes Carbonfaser-Exterieurpaket',
    prCode: 'gw20w20',
    prCodeMatt: 'gw40w40',
    prCodeByModelFamily: {
      revuelto: 'gw20w20',
      temerario: 'mbbo6fn',
      urus: 'gpfspfs',
    },
    description: 'Spiegelkappen, seitliche Lufteinlässe und Motorhauben-Luftauslässe in Sichtcarbon.',
    adPersonam: true,
  },
  {
    id: 'carbon-lower-pack',
    name: 'Unteres Carbonfaser-Exterieurpaket',
    prCode: 'gw11w11',
    prCodeMatt: 'gw30w30',
    prCodeByModelFamily: {
      revuelto: 'gw11w11',
      temerario: 'mfsp5l3',
      urus: 'gplspls',
    },
    description: 'Frontsplitter, Seitenschweller-Finnen und kompletter Heckdiffusor in Sichtcarbon.',
    adPersonam: true,
  },
  {
    id: 'carbon-roof',
    name: 'Dach und A-Säulen aus Sichtcarbon',
    prCode: 'mdei3fu',
    prCodeMatt: 'mdei3ff',
    prCodeByModelFamily: {
      revuelto: 'mdei3fu',
      temerario: 'mdei3fu',
      urus: 'gpsrpsr',
    },
    description: 'Strukturelles Monocoque-Sichtcarbon-Dach zur Absenkung des Fahrzeugschwerpunkts.',
    adPersonam: true,
  },
  {
    id: 'carbon-rear-wing',
    name: 'Aktiver Heckflügel aus Carbonfaser',
    prCode: 'mhes5j3',
    prCodeMatt: 'mhes5j2',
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
    name: 'Lackierung mit Streifen am Heckdiffusor – Arancio',
    description: 'Handlackierte Kontrastlinie entlang der Aerodynamikkanten in Arancio.',
    colorHex: '#f25c19',
    adPersonam: true,
  },
  {
    id: 'livery-giallo',
    name: 'Lackierung mit Streifen am Heckdiffusor – Giallo',
    description: 'Handlackierte Kontrastlinie entlang der Aerodynamikkanten in Giallo.',
    colorHex: '#f5b800',
    adPersonam: true,
  },
  {
    id: 'livery-verde',
    name: 'Lackierung mit Streifen am Heckdiffusor – Verde Chiaro',
    description: 'Handlackierte Kontrastlinie entlang der Aerodynamikkanten in Verde Chiaro.',
    colorHex: '#84cc16',
    adPersonam: true,
  },
  {
    id: 'livery-rosso',
    name: 'Lackierung mit Streifen am Heckdiffusor – Rosso',
    description: 'Handlackierte Kontrastlinie entlang der Aerodynamikkanten in Rosso.',
    colorHex: '#d61f26',
    adPersonam: true,
  },
  {
    id: 'livery-bianco',
    name: 'Lackierung mit Streifen am Heckdiffusor – Bianco',
    description: 'Handlackierte Kontrastlinie entlang der Aerodynamikkanten in Bianco.',
    colorHex: '#f0f2f5',
    adPersonam: true,
  },
];

export const INTERIOR_SCHEMES: InteriorScheme[] = [
  {
    id: 'contrast-color',
    name: 'Ausstattung CONTRAST COLOR',
    prCode: 'gw0ew0e',
    subtitle: 'Zweifarbiges Interieur mit dynamischen Kontrastakzenten auf Sitzen, Armaturentafel und Mittelkonsole',
  },
  {
    id: 'sportiva-adp',
    name: 'Ausstattung SPORTIVA - Ad Personam',
    prCode: 'gw0fw0f',
    subtitle: 'Corsa-Tex Mikrofaser & Feinnappa-Leder mit hexagonaler Y-Perforation',
    adPersonam: true,
  },
  {
    id: 'classica-adp',
    name: 'Ausstattung CLASSICA - Ad Personam',
    prCode: 'gw0bw0b',
    subtitle: 'Vollleder-Ausstattung aus feinstem Semi-Anilin-Leder in handwerklicher Vollendung',
    adPersonam: true,
  },
  {
    id: 'unicolor-corsa',
    name: 'Einfarbiges Leder und Corsa Tex',
    prCode: 'gw0aw0a',
    subtitle: 'Puristisches Monochrom-Cockpit in Leder und ultraleichtem Corsa-Tex',
  },
  {
    id: 'unicolor-contrast-stitch',
    name: 'Einfarbiges Leder und Corsa Tex mit Kontrastnaht',
    prCode: 'gw1aw1a',
    subtitle: 'Dunkles Basis-Cockpit mit präzise gesetzten Ziernähten in Kontrastfarbe',
  },
];

export const INTERIOR_PRIMARY_COLORS: InteriorColorSwatch[] = [
  { id: 'nero-ade', name: 'Nero Ade', prCode: 'jmhdna', hex: '#1c1d20' },
  { id: 'grigio-octans', name: 'Grigio Octans', prCode: 'jmhdge', hex: '#4f5359' },
  { id: 'blu-delphinus', name: 'Blu Delphinus', prCode: 'jmhdgx', hex: '#23324d' },
  { id: 'rosso-burgundy', name: 'Rosso Burgundy', prCode: 'jmhdjx', hex: '#4d1822' },
];

export const INTERIOR_SECONDARY_COLORS: InteriorColorSwatch[] = [
  { id: 'arancio-apodis-int', name: 'Arancio Apodis', prCode: 'jshdqt', hex: '#f25c19' },
  { id: 'giallo-taurus', name: 'Giallo Taurus', prCode: 'jshdgt', hex: '#f5b800' },
  { id: 'verde-fauns', name: 'Verde Fauns', prCode: 'jshdvf', hex: '#76b82a' },
  { id: 'rosso-alala', name: 'Rosso Alala', prCode: 'jshdrm', hex: '#d12128' },
  { id: 'blu-cepheus-int', name: 'Blu Cepheus', prCode: 'jshdcj', hex: '#2e8bc9' },
  { id: 'bianco-leda', name: 'Bianco Leda', prCode: 'jshdby', hex: '#e6e8eb' },
  { id: 'sabbia-nefertem', name: 'Sabbia Nefertem', prCode: 'jshdsn', hex: '#dfd5c3' },
  { id: 'viola-acutus', name: 'Viola Acutus', prCode: 'jshdhc', hex: '#77329e' },
  { id: 'nero-ade-sec', name: 'Nero Ade (Ton-in-Ton)', prCode: 'jshdna', hex: '#25272b' },
];

export const INTERIOR_STITCHING_COLORS: InteriorColorSwatch[] = [
  { id: 'stitch-inverse', name: 'Invers (Abgestimmt auf Zweitfarbe)', prCode: 'jfcuin', hex: '#f25c19' },
  { id: 'stitch-tone', name: 'Ton-in-Ton', prCode: 'jfcuno', hex: '#383a40' },
  { id: 'stitch-giallo', name: 'Giallo Taurus', prCode: 'jfcugt', hex: '#f5b800' },
  { id: 'stitch-verde', name: 'Verde Fauns', prCode: 'jfcuvf', hex: '#76b82a' },
  { id: 'stitch-rosso', name: 'Rosso Alala', prCode: 'jfcurm', hex: '#d12128' },
  { id: 'stitch-blu', name: 'Blu Cepheus', prCode: 'jfcucj', hex: '#2670c9' },
  { id: 'stitch-bianco', name: 'Bianco Leda', prCode: 'jfcuby', hex: '#e8eaed' },
];

export const SEAT_OPTIONS: SelectableOption[] = [
  {
    id: 'seats-comfort-electric',
    name: 'Vollständig elektrisch einstellbare und beheizte Komfortsitze',
    prCode: 'gwv1wv1',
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
  { id: 'belt-nero', name: 'Nero Ade', prCode: '', hex: '#1d1e21' },
  { id: 'belt-arancio', name: 'Arancio Leonis', prCode: '', hex: '#f25c19' },
  { id: 'belt-giallo', name: 'Giallo Taurus', prCode: '', hex: '#f5b800' },
  { id: 'belt-verde', name: 'Verde Fauns', prCode: '', hex: '#76b82a' },
  { id: 'belt-rosso', name: 'Rosso Alala', prCode: '', hex: '#d12128' },
  { id: 'belt-blu', name: 'Blu Cepheus', prCode: '', hex: '#2e8bc9' },
  { id: 'belt-avorio', name: 'Avorio Lilium', prCode: '', hex: '#dfd5c3' },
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
    prCode: 'gpdjpdj',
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
    description: '4er-Set schwarz eloxierter Aluminium-Ventilkappen mit farbigem Stier-Wappen.',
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
    val = Math.floor(val / alphabet.length) ^ (i * 31 + ((hash >>> (i * 4)) & 0xff));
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
  if (normalized === 'ALZCTT') {
    const preset = createDefaultConfig('revuelto');
    preset.paintId = 'verde-selvans';
    preset.caliperId = 'ccb-nero-lucido';
    return preset;
  }
  if (normalized === 'SV1055') {
    const preset = createDefaultConfig('revuelto-sv');
    preset.paintId = 'viola-pasifae';
    preset.wheelVariantId = 'triguero-bronze';
    preset.caliperId = 'ccb-giallo';
    preset.exteriorCarbonIds = ['carbon-sills', 'carbon-upper-pack', 'carbon-lower-pack', 'carbon-rear-wing'];
    return preset;
  }
  return null;
}
