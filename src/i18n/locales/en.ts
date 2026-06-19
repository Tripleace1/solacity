export const en = {
  app: {
    title: 'SolaCity',
    subtitle: 'IEEE Metaverse Grand Challenge 2026 — Theme 2',
    language: 'Language',
  },
  workshop: {
    runSimulation: 'Run 7-day simulation',
    previewHour: 'Preview hour',
    pass: 'Pass',
    readyHeader: 'Ready when you are',
    readyBody:
      "Pick a panel array and battery bank, then run the simulation. The focus building's status indicator will update.",
  },
  scenarios: {
    level1: {
      title: 'Level 1 — Power the school',
      blurb:
        'Abeokuta New District Primary School. 450 students, 6 classroom blocks, computer lab, water pump, security lights. Daytime-heavy load, but the night-time security lights are critical.',
      success: 'Five consecutive school days without losing the water pump or security lighting.',
    },
    level2: {
      title: 'Level 2 — Keep the cold chain alive',
      blurb:
        'Itoku Community Clinic. Two critical loads run around the clock: vaccine refrigeration (must never lose power) and night-shift clinical lighting. A two-day overcast spell will test you.',
      success:
        'Every single hour of the week with refrigeration online. No exceptions — vaccines spoil after 8 hours warm.',
    },
    level3: {
      title: 'Level 3 — Power the whole neighborhood',
      blurb:
        'School + clinic + 40 households on one microgrid. Three consecutive overcast days in the middle of the week. You must keep critical loads online while balancing residential demand.',
      success: 'Seven straight days with no critical-load failures despite the cloudy streak.',
    },
  },
  panel: {
    title: 'Solar panels',
    panelCount: 'Number of panels',
    wattPeak: 'Watt-peak per panel',
    orientation: 'Orientation',
    tilt: 'Tilt angle',
    orientationHint: 'South-facing earns the highest yield in Nigeria.',
    tiltHint: 'Match panel tilt to your latitude (~7° in Abeokuta) for year-round optimum.',
    orientations: {
      south: 'South',
      'east-west-split': 'East-west split',
      east: 'East',
      west: 'West',
      north: 'North',
    },
  },
  battery: {
    title: 'Battery bank',
    capacity: 'Capacity (kWh)',
    chemistry: 'Chemistry',
    maxDoD: 'Max depth-of-discharge',
    chemistries: { 'lithium-ion': 'Lithium-ion', 'lead-acid': 'Lead-acid' },
    dodHint:
      'Higher DoD squeezes more usable energy out of the same nameplate but shortens cycle life.',
  },
  loads: {
    title: 'Daily load profile',
    yLabel: 'kWh per hour',
    xLabel: 'Hour of day',
  },
  results: {
    cleared: 'Level cleared',
    incomplete: 'Level incomplete',
    daysPowered: '{{count}}/7 school days powered without losing critical loads.',
    daysFailed:
      '{{count}}/7 days powered. Critical loads lost on at least one day — debrief required.',
    avgReliability: 'Avg reliability',
    shedEvents: 'Shed events (week)',
    capex: 'System CAPEX',
    batteryShare: 'Of which battery',
    dayHeading: 'Day {{day}} — {{weather}}',
    tableHeaders: {
      day: 'Day',
      weather: 'Weather',
      reliability: 'Reliability',
      shedEvents: 'Shed events',
      result: 'Result',
    },
  },
  tutor: {
    name: 'SolaCity Mentor',
    launcher: 'Ask SolaCity Mentor',
    reset: 'Reset',
    close: 'Close',
    placeholder: 'Reply to the mentor…',
    send: 'Send',
    thinking: 'Thinking…',
    provider: 'Provider',
    language: 'Tutor language',
  },
  badges: {
    title: 'Achievements',
    newAchievement: 'New achievement!',
    newAchievements: 'New achievements!',
    dismiss: 'Dismiss',
    items: {
      'first-light': {
        title: 'First Light',
        blurb: 'Cleared your first SolaCity level.',
      },
      'right-sized-battery': {
        title: 'Right-Sized',
        blurb: 'Passed without overbuilding the battery (≤ 15 kWh).',
      },
      'storm-survivor': {
        title: 'Storm Survivor',
        blurb: 'No critical load lost on either of the overcast days.',
      },
      'cost-conscious': {
        title: 'Cost Conscious',
        blurb: 'Cleared a level for under ₦2,000,000.',
      },
      'cold-chain-champion': {
        title: 'Cold Chain Champion',
        blurb: 'Cleared Level 2 with refrigeration online every hour of the week.',
      },
      'flawless-week': {
        title: 'Flawless Week',
        blurb: 'Seven days, zero load-shed events.',
      },
    },
  },
  weather: { sunny: 'sunny', partlyCloudy: 'partly cloudy', overcast: 'overcast' },
  levelTab: { unlockHint: 'Clear the previous level to unlock.' },
  feedback: {
    open: 'Send feedback',
    title: 'Share feedback',
    close: 'Close',
    rating: 'Rating',
    stars: 'stars',
    kind: 'Type',
    kinds: {
      praise: 'Praise',
      bug: 'Bug',
      idea: 'Idea',
      confusion: 'Confusion',
    },
    placeholder: 'What worked, what broke, what would you change?',
    submit: 'Submit',
    export: 'Export JSON',
    thanks: 'Thanks — your feedback was saved locally.',
  },
};

export type TranslationDict = typeof en;
