import type { TranslationDict } from './en';

export const yo: TranslationDict = {
  app: {
    title: 'SolaCity',
    subtitle: 'Idije IEEE Metaverse 2026 — Apa Keji',
    language: 'Ede',
  },
  workshop: {
    runSimulation: 'Sare iṣaro ọjọ́ meje',
    previewHour: 'Wakati àyẹwò',
    pass: 'Ìbéèrè ìṣẹ́gun',
    readyHeader: 'A ti šetan',
    readyBody:
      'Yan iye àwo oòrùn àti agbára bátìrì, lẹ́yìn náà sare iṣaro. Itọkasi ipo ile pataki yoo yipada.',
  },
  scenarios: {
    level1: {
      title: 'Ipele 1 — Pese ina fun ile-iwe',
      blurb:
        'Ile-iwe alakọbẹrẹ ti Abeokuta New District. Akẹkọọ 450, kíláàsì mẹfa, ilé kọmputa, ẹrọ omi, ina aabo. Ẹrù pupọ ni ọsan, ṣugbọn ina aabo alẹ ko le dawọ.',
      success: 'Ọjọ́ ile-iwe márùn-ún tẹ̀lé tẹ̀lé láisí pípàdánù ẹrọ omi tabi ina aabo.',
    },
    level2: {
      title: 'Ipele 2 — Pa ìṣàkóso òtútù mọ́',
      blurb:
        'Ilé-ìwòsàn Itoku. Ẹrù pataki méjì n ṣiṣẹ́ ní ìgbà gbogbo: firiji abẹrẹ ajẹsara ati ina iṣẹ́ alẹ. Ọjọ́ méjì oju-aye ti ko mọ́lẹ̀ yoo dán ọ wo.',
      success: 'Gbogbo wakati ti firiji yẹ ki o wà lori. Kò sí àfọwọ́sí — abẹrẹ ajẹsara yoo bajẹ́ lẹhin wakati mẹjọ.',
    },
    level3: {
      title: 'Ipele 3 — Pese ina fun gbogbo agbègbè',
      blurb:
        'Ile-iwe + ilé-ìwòsàn + ìdílé 40 lori grid kan. Ọjọ́ mẹta ti ojọ́ aláwọ̀-kùnti̇ rin tẹ̀lé. Ó gbọdọ̀ pa ẹrù pataki mọ́ kí o sì ṣe àkóso ìbéèrè ìdílé.',
      success: 'Ọjọ́ meje tẹ̀lé tẹ̀lé láisí ìkùnà ẹrù pataki kankan.',
    },
  },
  panel: {
    title: 'Àwo oòrùn',
    panelCount: 'Iye àwo',
    wattPeak: 'Watt-peak fun àwo kọọkan',
    orientation: 'Ìdojúkọ',
    tilt: 'Ìtẹ̀lẹ́',
    orientationHint: 'Ìdojúkọ Gúúsù ń mú èrè jùlọ ní Nàìjíríà.',
    tiltHint: 'Bá ìtẹ̀lẹ́ àwo mu pẹ̀lú latitude rẹ (~7° ní Abeokuta) fún ìpadàbọ̀ ti ọdún yíká.',
    orientations: {
      south: 'Gúúsù',
      'east-west-split': 'Ìpín ìlà-oòrùn ati ìwọ̀-oòrùn',
      east: 'Ìlà-oòrùn',
      west: 'Ìwọ̀-oòrùn',
      north: 'Àríwá',
    },
  },
  battery: {
    title: 'Ilé bátìrì',
    capacity: 'Agbára (kWh)',
    chemistry: 'Kemistri',
    maxDoD: 'Ijinle gbigba ti o ga julọ',
    chemistries: { 'lithium-ion': 'Lithium-ion', 'lead-acid': 'Lead-acid' },
    dodHint:
      'DoD ti o ga ń mú agbára púpọ̀ jáde lati ọ̀nà kan náà ṣùgbọ́n yó ń dín ayé bátìrì kù.',
  },
  loads: {
    title: 'Àpẹrẹ ẹrù ojoojúmọ́',
    yLabel: 'kWh fún wakati',
    xLabel: 'Wakati ọjọ́',
  },
  results: {
    cleared: 'A ti ṣẹ́gun ipele',
    incomplete: 'Ipele kò tíì parí',
    daysPowered: '{{count}}/7 ọjọ́ ile-iwe ti a pese ina laisi pipadanu ẹrù pataki.',
    daysFailed:
      '{{count}}/7 ọjọ́ pẹ̀lú agbára. Ẹrù pataki pàdánù lójú kan — àbáwí pẹ̀lú olùkọ́ ni a nilo.',
    avgReliability: 'Ìgbẹ́kẹ̀lé agbedemeji',
    shedEvents: 'Ìṣẹ̀lẹ̀ ìdín ẹrù (ọsẹ̀)',
    capex: 'Owó CAPEX',
    batteryShare: 'Lara owó bátìrì',
    dayHeading: 'Ọjọ́ {{day}} — {{weather}}',
    tableHeaders: {
      day: 'Ọjọ́',
      weather: 'Ojú ọjọ́',
      reliability: 'Ìgbẹ́kẹ̀lé',
      shedEvents: 'Ìdín ẹrù',
      result: 'Èsì',
    },
  },
  tutor: {
    name: 'Olùkọ́ SolaCity',
    launcher: 'Béèrè Olùkọ́ SolaCity',
    reset: 'Tún bẹ̀rẹ̀',
    close: 'Pa',
    placeholder: 'Dáhùn olùkọ́…',
    send: 'Fi ránṣẹ́',
    thinking: 'Ó ń ronú…',
    provider: 'Olùpèsè',
    language: 'Ede olùkọ́',
  },
  badges: {
    title: 'Àṣeyọrí',
    newAchievement: 'Àṣeyọrí tuntun!',
    newAchievements: 'Àwọn àṣeyọrí tuntun!',
    dismiss: 'Yọ kúrò',
    items: {
      'first-light': {
        title: 'Ìmọ́lẹ̀ Àkọ́kọ́',
        blurb: 'Ìpele SolaCity àkọ́kọ́ tí o ṣẹ́gun.',
      },
      'right-sized-battery': {
        title: 'Ìwọ̀n Tó Tọ́',
        blurb: 'Ó ṣẹ́gun láìsí bátìrì ńlá àṣejù (≤ 15 kWh).',
      },
      'storm-survivor': {
        title: 'Olùyè Ìjì',
        blurb: 'Kò pàdánù ẹrù pataki kankan ní ọjọ́ aláwọ̀.',
      },
      'cost-conscious': {
        title: 'Olùṣàkóso Owó',
        blurb: 'Ó ṣẹ́gun ipele kan fún kéré sí ₦2,000,000.',
      },
      'cold-chain-champion': {
        title: 'Aṣáájú Ìṣàkóso Òtútù',
        blurb: 'Ó ṣẹ́gun Ipele 2 pẹ̀lú firiji tí kò pa lójú ọsẹ̀.',
      },
      'flawless-week': {
        title: 'Ọsẹ̀ Aláìlábùkù',
        blurb: 'Ọjọ́ meje, kò sí ìṣẹ̀lẹ̀ ìdín ẹrù.',
      },
    },
  },
  weather: { sunny: 'oòrùn', partlyCloudy: 'ìkúùkù díẹ̀', overcast: 'aláwọ̀-kùnti̇rìn' },
  levelTab: { unlockHint: 'Ṣẹ́gun ipele ìṣáájú láti ṣílẹ̀.' },
  feedback: {
    open: 'Fi ìmọ̀ràn ránṣẹ́',
    title: 'Pín ìmọ̀ràn rẹ',
    close: 'Pa',
    rating: 'Ìdiwọ̀n',
    stars: 'ìràwọ̀',
    kind: 'Ìru',
    kinds: {
      praise: 'Ìyìn',
      bug: 'Àṣìṣe',
      idea: 'Èrò',
      confusion: 'Àìyé',
    },
    placeholder: 'Kí ló ṣiṣẹ́, kí ló bàjẹ́, kí ni ìwọ yóò yí padà?',
    submit: 'Fi ránṣẹ́',
    export: 'Gba JSON jáde',
    thanks: 'O ṣé — a tọ́jú ìmọ̀ràn rẹ ní àdúgbò.',
  },
};
