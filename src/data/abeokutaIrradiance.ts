export const ABEOKUTA_DAILY_IRRADIANCE_W_PER_M2: Readonly<Record<string, number[]>> = {
  sunny: [
    0, 0, 0, 0, 0, 0, 50, 180, 380, 590, 760, 880, 920, 880, 760, 590, 380, 180, 50, 0, 0, 0, 0, 0,
  ],
  partlyCloudy: [
    0, 0, 0, 0, 0, 0, 30, 130, 270, 420, 540, 620, 660, 620, 540, 420, 270, 130, 30, 0, 0, 0, 0, 0,
  ],
  overcast: [
    0, 0, 0, 0, 0, 0, 15, 60, 130, 200, 260, 300, 320, 300, 260, 200, 130, 60, 15, 0, 0, 0, 0, 0,
  ],
};

export type WeatherKind = keyof typeof ABEOKUTA_DAILY_IRRADIANCE_W_PER_M2;
