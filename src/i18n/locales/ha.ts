import type { TranslationDict } from './en';

export const ha: TranslationDict = {
  app: {
    title: 'SolaCity',
    subtitle: 'Gasar IEEE Metaverse 2026 — Jigo na Biyu',
    language: 'Harshe',
  },
  workshop: {
    runSimulation: 'Gudanar da kwaikwayo na kwana 7',
    previewHour: 'Awa na bita',
    pass: 'Sharadin nasara',
    readyHeader: 'Mun shirya idan ka shirya',
    readyBody:
      'Zaɓi adadin faifan rana da batirin ajiya, sannan ka gudanar da kwaikwayo. Mai nuna matsayin gini mai mahimmanci zai sabunta.',
  },
  scenarios: {
    level1: {
      title: 'Mataki na 1 — Bayar da wuta ga makaranta',
      blurb:
        'Makarantar firamare ta Abeokuta New District. Ɗalibai 450, gidaje 6 na aji, ɗakin kwamfuta, famfon ruwa, fitilun tsaro. Nauyi mai yawa da rana, amma fitilun tsaro na dare suna da mahimmanci.',
      success: 'Kwanaki biyar a jere na makaranta ba tare da rasa famfon ruwa ko fitilun tsaro ba.',
    },
    level2: {
      title: 'Mataki na 2 — Kiyaye sarkar sanyi',
      blurb:
        'Asibitin al’umma na Itoku. Nauyoyi biyu masu mahimmanci suna gudana koyaushe: firiji na alurar riga-kafi (kada ya taɓa rasa wuta) da fitilun aikin dare. Kwana biyu na hadari za su gwada ka.',
      success: 'Kowane awa na mako tare da firiji a kunne. Babu togiya — allurar riga-kafi tana lalacewa bayan awanni 8 ba tare da sanyi ba.',
    },
    level3: {
      title: 'Mataki na 3 — Bayar da wuta ga unguwar gabaɗaya',
      blurb:
        'Makaranta + asibiti + gidaje 40 a kan microgrid ɗaya. Kwanaki uku a jere na yanayi mai hadari a tsakiyar mako. Dole ne ka kiyaye nauyoyi masu mahimmanci a kunne yayin daidaita buƙatun gidaje.',
      success: 'Kwanaki bakwai a jere ba tare da gazawar nauyi mai mahimmanci ba.',
    },
  },
  panel: {
    title: 'Faifan rana',
    panelCount: 'Adadin faifai',
    wattPeak: 'Watt-peak kowane faifai',
    orientation: 'Fuska',
    tilt: 'Karkata',
    orientationHint: 'Fuskar Kudu tana samun amfani mafi yawa a Najeriya.',
    tiltHint: 'Daidaita karkatar faifai da latitudin ku (~7° a Abeokuta) don mafi kyawun shekara.',
    orientations: {
      south: 'Kudu',
      'east-west-split': 'Rabin Gabas da Yamma',
      east: 'Gabas',
      west: 'Yamma',
      north: 'Arewa',
    },
  },
  battery: {
    title: 'Bankin batir',
    capacity: 'Ƙarfin ajiya (kWh)',
    chemistry: 'Sinadarai',
    maxDoD: 'Mafi zurfin sallamawa',
    chemistries: { 'lithium-ion': 'Lithium-ion', 'lead-acid': 'Lead-acid' },
    dodHint:
      'Babban DoD yana fitar da ƙarin makamashi mai amfani daga sunan ɗaya amma yana rage tsawon rayuwar batir.',
  },
  loads: {
    title: 'Sigar nauyin yau da kullum',
    yLabel: 'kWh kowane awa',
    xLabel: 'Awa na rana',
  },
  results: {
    cleared: 'An kammala mataki',
    incomplete: 'Mataki bai kammala ba',
    daysPowered: 'Kwanaki {{count}}/7 na makaranta da aka samar da wuta ba tare da rasa nauyoyi masu mahimmanci ba.',
    daysFailed:
      'Kwanaki {{count}}/7 da aka samar da wuta. An rasa nauyoyi masu mahimmanci a aƙalla rana ɗaya — bita ya zama dole.',
    avgReliability: 'Matsakaicin amincin',
    shedEvents: 'Abubuwan sallama nauyi (mako)',
    capex: 'CAPEX na tsarin',
    batteryShare: 'Wanda batir ya kashe',
    dayHeading: 'Rana {{day}} — {{weather}}',
    tableHeaders: {
      day: 'Rana',
      weather: 'Yanayi',
      reliability: 'Amintacce',
      shedEvents: 'Sallamawa',
      result: 'Sakamako',
    },
  },
  tutor: {
    name: 'Malamin SolaCity',
    launcher: 'Tambayi Malamin SolaCity',
    reset: 'Sake farawa',
    close: 'Rufe',
    placeholder: 'Amsa wa malamin…',
    send: 'Aika',
    thinking: 'Ina tunani…',
    provider: 'Mai bayarwa',
    language: 'Harshen malami',
  },
  badges: {
    title: 'Nasarori',
    newAchievement: 'Sabuwar nasara!',
    newAchievements: 'Sababbin nasarori!',
    dismiss: 'Kau da kai',
    items: {
      'first-light': {
        title: 'Hasken Farko',
        blurb: 'Ka kammala matakinka na farko a SolaCity.',
      },
      'right-sized-battery': {
        title: 'Girman Da Ya Dace',
        blurb: 'Ka samu nasara ba tare da batir mai yawa fiye da kima ba (≤ 15 kWh).',
      },
      'storm-survivor': {
        title: 'Mai Tsira da Hadari',
        blurb: 'Babu rasa nauyi mai mahimmanci a ranakun hadari.',
      },
      'cost-conscious': {
        title: 'Mai Tunani Kan Farashi',
        blurb: 'Ka kammala mataki kasa da ₦2,000,000.',
      },
      'cold-chain-champion': {
        title: 'Zakaran Sarkar Sanyi',
        blurb: 'Ka kammala Mataki na 2 da firiji a kunne kowane awa na mako.',
      },
      'flawless-week': {
        title: 'Mako Mara Aibu',
        blurb: 'Kwanaki bakwai, babu sallama nauyi.',
      },
    },
  },
  weather: { sunny: 'rana', partlyCloudy: 'ɗan girgije', overcast: 'hadari' },
  levelTab: { unlockHint: 'Kammala matakin baya domin buɗewa.' },
  feedback: {
    open: 'Aika ra’ayi',
    title: 'Raba ra’ayi',
    close: 'Rufe',
    rating: 'Maki',
    stars: 'taurari',
    kind: 'Iri',
    kinds: {
      praise: 'Yabo',
      bug: 'Kuskure',
      idea: 'Shawara',
      confusion: 'Rikicewa',
    },
    placeholder: 'Me ya yi aiki, me ya ɓaci, me za ka canza?',
    submit: 'Aika',
    export: 'Fitar da JSON',
    thanks: 'Na gode — an adana ra’ayinka a wannan na’ura.',
  },
};
