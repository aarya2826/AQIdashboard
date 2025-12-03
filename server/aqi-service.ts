export interface AQIRecord {
  id: string;
  country: string;
  state: string;
  city: string;
  station: string;
  last_update: string;
  pollutant_id: string;
  pollutant_min: string;
  pollutant_max: string;
  pollutant_avg: string;
  pollutant_unit: string;
}

export interface CityAQIData {
  id: string;
  city: string;
  state: string;
  station: string;
  aqi: number;
  pollutant: string;
  lastUpdate: string;
  category: AQICategory;
}

export type AQICategory = 'good' | 'moderate' | 'unhealthy-sensitive' | 'unhealthy' | 'very-unhealthy' | 'hazardous';

export function getAQICategory(aqi: number): AQICategory {
  if (aqi <= 50) return 'good';
  if (aqi <= 100) return 'moderate';
  if (aqi <= 150) return 'unhealthy-sensitive';
  if (aqi <= 200) return 'unhealthy';
  if (aqi <= 300) return 'very-unhealthy';
  return 'hazardous';
}

export function processAQIRecords(records: AQIRecord[]): CityAQIData[] {
  if (!Array.isArray(records)) {
    console.warn('Invalid records format, expected array');
    return [];
  }

  const cityMap = new Map<string, CityAQIData>();

  records.forEach((record, index) => {
    try {
      if (!record.city || !record.station) {
        return;
      }

      const key = `${record.city}-${record.station}`;
      const avgValue = parseFloat(record.pollutant_avg);
      const aqi = isNaN(avgValue) ? 0 : Math.round(avgValue);
      
      if (!cityMap.has(key) || aqi > (cityMap.get(key)?.aqi || 0)) {
        cityMap.set(key, {
          id: record.id || `${key}-${index}`,
          city: record.city.trim(),
          state: record.state?.trim() || 'Unknown',
          station: record.station.trim(),
          aqi,
          pollutant: record.pollutant_id || 'PM2.5',
          lastUpdate: record.last_update || new Date().toISOString(),
          category: getAQICategory(aqi)
        });
      }
    } catch (error) {
      console.warn('Error processing record:', error);
    }
  });

  return Array.from(cityMap.values()).sort((a, b) => b.aqi - a.aqi);
}
