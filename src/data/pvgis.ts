import { ABEOKUTA_DAILY_IRRADIANCE_W_PER_M2, type WeatherKind } from './abeokutaIrradiance';

const PVGIS_BASE =
  import.meta.env.VITE_PVGIS_BASE_URL ?? 'https://re.jrc.ec.europa.eu/api/v5_2';
const LAT = Number(import.meta.env.VITE_ABEOKUTA_LAT ?? 7.15);
const LON = Number(import.meta.env.VITE_ABEOKUTA_LON ?? 3.35);

export interface PvgisHourlyRecord {
  time: string;
  ghi: number;
}

export async function fetchPvgisHourly(
  year: number,
  month: number,
  day: number,
  signal?: AbortSignal,
): Promise<number[]> {
  const startdate = `${year}${String(month).padStart(2, '0')}${String(day).padStart(2, '0')}:0000`;
  const enddate = `${year}${String(month).padStart(2, '0')}${String(day).padStart(2, '0')}:2300`;
  const url = `${PVGIS_BASE}/seriescalc?lat=${LAT}&lon=${LON}&startyear=${year}&endyear=${year}&outputformat=json&components=1&startdate=${startdate}&enddate=${enddate}`;

  try {
    const res = await fetch(url, { signal });
    if (!res.ok) throw new Error(`PVGIS ${res.status}`);
    const data = (await res.json()) as { outputs?: { hourly?: PvgisHourlyRecord[] } };
    const hourly = data.outputs?.hourly;
    if (!hourly || hourly.length === 0) throw new Error('PVGIS empty');
    return hourly.slice(0, 24).map((h) => h.ghi);
  } catch {
    return ABEOKUTA_DAILY_IRRADIANCE_W_PER_M2.sunny;
  }
}

export function syntheticIrradiance(weather: WeatherKind): number[] {
  return ABEOKUTA_DAILY_IRRADIANCE_W_PER_M2[weather];
}
