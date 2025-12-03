import { 
  type AQICategory, 
  type CityAQIData, 
  type AQIRecord,
  getAQICategory,
  AQI_CATEGORIES 
} from "@shared/schema";

export function getAQIColorClasses(category: AQICategory): {
  bg: string;
  text: string;
  border: string;
  bgLight: string;
} {
  const colorMap: Record<AQICategory, { bg: string; text: string; border: string; bgLight: string }> = {
    'good': {
      bg: 'bg-aqi-good',
      text: 'text-aqi-good-foreground',
      border: 'border-aqi-good',
      bgLight: 'bg-aqi-good/10 dark:bg-aqi-good/20'
    },
    'moderate': {
      bg: 'bg-aqi-moderate',
      text: 'text-aqi-moderate-foreground',
      border: 'border-aqi-moderate',
      bgLight: 'bg-aqi-moderate/10 dark:bg-aqi-moderate/20'
    },
    'unhealthy-sensitive': {
      bg: 'bg-aqi-sensitive',
      text: 'text-aqi-sensitive-foreground',
      border: 'border-aqi-sensitive',
      bgLight: 'bg-aqi-sensitive/10 dark:bg-aqi-sensitive/20'
    },
    'unhealthy': {
      bg: 'bg-aqi-unhealthy',
      text: 'text-aqi-unhealthy-foreground',
      border: 'border-aqi-unhealthy',
      bgLight: 'bg-aqi-unhealthy/10 dark:bg-aqi-unhealthy/20'
    },
    'very-unhealthy': {
      bg: 'bg-aqi-veryUnhealthy',
      text: 'text-aqi-veryUnhealthy-foreground',
      border: 'border-aqi-veryUnhealthy',
      bgLight: 'bg-aqi-veryUnhealthy/10 dark:bg-aqi-veryUnhealthy/20'
    },
    'hazardous': {
      bg: 'bg-aqi-hazardous',
      text: 'text-aqi-hazardous-foreground',
      border: 'border-aqi-hazardous',
      bgLight: 'bg-aqi-hazardous/10 dark:bg-aqi-hazardous/20'
    }
  };

  return colorMap[category];
}

export function processAQIRecords(records: AQIRecord[]): CityAQIData[] {
  const cityMap = new Map<string, CityAQIData>();

  records.forEach((record) => {
    const key = `${record.city}-${record.station}`;
    const aqi = parseFloat(record.pollutant_avg) || 0;
    
    if (!cityMap.has(key) || aqi > (cityMap.get(key)?.aqi || 0)) {
      cityMap.set(key, {
        id: record.id || key,
        city: record.city,
        state: record.state,
        station: record.station,
        aqi: Math.round(aqi),
        pollutant: record.pollutant_id,
        lastUpdate: record.last_update,
        category: getAQICategory(aqi)
      });
    }
  });

  return Array.from(cityMap.values()).sort((a, b) => b.aqi - a.aqi);
}

export function getCategoryInfo(category: AQICategory) {
  return AQI_CATEGORIES[category];
}

export function formatLastUpdate(dateString: string): string {
  if (!dateString) return 'N/A';
  
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return dateString;
    }
    
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return dateString;
  }
}

export function getAQIGradient(aqi: number): string {
  if (aqi <= 50) return 'from-green-500 to-green-600';
  if (aqi <= 100) return 'from-yellow-400 to-yellow-500';
  if (aqi <= 150) return 'from-orange-400 to-orange-500';
  if (aqi <= 200) return 'from-red-500 to-red-600';
  if (aqi <= 300) return 'from-purple-500 to-purple-600';
  return 'from-rose-700 to-rose-800';
}
