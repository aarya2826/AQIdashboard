import { z } from "zod";

// AQI Station Record from API
export const aqiRecordSchema = z.object({
  id: z.string(),
  country: z.string(),
  state: z.string(),
  city: z.string(),
  station: z.string(),
  last_update: z.string(),
  pollutant_id: z.string(),
  pollutant_min: z.string(),
  pollutant_max: z.string(),
  pollutant_avg: z.string(),
  pollutant_unit: z.string(),
});

export type AQIRecord = z.infer<typeof aqiRecordSchema>;

// API Response structure
export const aqiApiResponseSchema = z.object({
  records: z.array(aqiRecordSchema),
  total: z.number(),
  count: z.number(),
  limit: z.string(),
  offset: z.string(),
});

export type AQIApiResponse = z.infer<typeof aqiApiResponseSchema>;

// Processed city AQI data for display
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

// AQI Categories with thresholds
export type AQICategory = 'good' | 'moderate' | 'unhealthy-sensitive' | 'unhealthy' | 'very-unhealthy' | 'hazardous';

export interface AQICategoryInfo {
  label: string;
  shortLabel: string;
  min: number;
  max: number;
  description: string;
  healthImplications: string;
  cautionaryStatement: string;
  precautions: string[];
}

export const AQI_CATEGORIES: Record<AQICategory, AQICategoryInfo> = {
  'good': {
    label: 'Good',
    shortLabel: 'Good',
    min: 0,
    max: 50,
    description: 'Air quality is satisfactory, and air pollution poses little or no risk.',
    healthImplications: 'Air quality is considered satisfactory, and air pollution poses little or no risk.',
    cautionaryStatement: 'None',
    precautions: [
      'Enjoy outdoor activities freely',
      'Open windows for fresh air ventilation',
      'Great day for outdoor exercise and sports',
      'No special precautions needed'
    ]
  },
  'moderate': {
    label: 'Moderate',
    shortLabel: 'Moderate',
    min: 51,
    max: 100,
    description: 'Air quality is acceptable. However, there may be a risk for some people.',
    healthImplications: 'Air quality is acceptable; however, for some pollutants there may be a moderate health concern for a very small number of people who are unusually sensitive to air pollution.',
    cautionaryStatement: 'Active children and adults, and people with respiratory disease, such as asthma, should limit prolonged outdoor exertion.',
    precautions: [
      'Sensitive individuals should consider limiting prolonged outdoor exertion',
      'Watch for symptoms like coughing or shortness of breath',
      'Keep windows partially closed during peak traffic hours',
      'Stay hydrated during outdoor activities'
    ]
  },
  'unhealthy-sensitive': {
    label: 'Unhealthy for Sensitive Groups',
    shortLabel: 'Sensitive',
    min: 101,
    max: 150,
    description: 'Members of sensitive groups may experience health effects.',
    healthImplications: 'Members of sensitive groups may experience health effects. The general public is not likely to be affected.',
    cautionaryStatement: 'Active children and adults, and people with respiratory disease, such as asthma, should limit prolonged outdoor exertion.',
    precautions: [
      'Children, elderly, and those with respiratory issues should limit outdoor time',
      'Reduce intensity of outdoor workouts',
      'Use air purifiers indoors if available',
      'Carry rescue medications if you have asthma',
      'Avoid outdoor exercise during peak pollution hours (morning rush, evening)'
    ]
  },
  'unhealthy': {
    label: 'Unhealthy',
    shortLabel: 'Unhealthy',
    min: 151,
    max: 200,
    description: 'Everyone may begin to experience health effects.',
    healthImplications: 'Everyone may begin to experience health effects; members of sensitive groups may experience more serious health effects.',
    cautionaryStatement: 'Active children and adults, and people with respiratory disease, such as asthma, should avoid prolonged outdoor exertion; everyone else, especially children, should limit prolonged outdoor exertion.',
    precautions: [
      'Everyone should reduce prolonged outdoor exertion',
      'Wear N95 masks when going outside',
      'Keep all windows and doors closed',
      'Run air purifiers on high settings indoors',
      'Avoid outdoor exercise - use indoor alternatives',
      'Consider rescheduling outdoor events'
    ]
  },
  'very-unhealthy': {
    label: 'Very Unhealthy',
    shortLabel: 'Very Unhealthy',
    min: 201,
    max: 300,
    description: 'Health alert: everyone may experience more serious health effects.',
    healthImplications: 'Health alert: everyone may experience more serious health effects.',
    cautionaryStatement: 'Active children and adults, and people with respiratory disease, such as asthma, should avoid all outdoor exertion; everyone else, especially children, should limit outdoor exertion.',
    precautions: [
      'Avoid all outdoor physical activities',
      'Stay indoors with windows and doors sealed',
      'Use N95 or N99 masks if you must go outside',
      'Run multiple air purifiers indoors',
      'Consider relocating temporarily if possible',
      'Seek medical attention if experiencing difficulty breathing',
      'Keep emergency medications readily available'
    ]
  },
  'hazardous': {
    label: 'Hazardous',
    shortLabel: 'Hazardous',
    min: 301,
    max: 500,
    description: 'Health warning of emergency conditions.',
    healthImplications: 'Health warnings of emergency conditions. The entire population is more likely to be affected.',
    cautionaryStatement: 'Everyone should avoid all outdoor exertion.',
    precautions: [
      'EMERGENCY: Stay indoors at all times',
      'Seal all windows, doors, and ventilation',
      'Use high-quality air purifiers continuously',
      'Wear N99/N100 masks even indoors if air quality is poor',
      'Consider emergency evacuation to areas with better air quality',
      'Seek immediate medical attention for any breathing difficulties',
      'Do not exercise - even indoors without air filtration',
      'Keep all emergency contacts readily available'
    ]
  }
};

// Helper function to get AQI category from value
export function getAQICategory(aqi: number): AQICategory {
  if (aqi <= 50) return 'good';
  if (aqi <= 100) return 'moderate';
  if (aqi <= 150) return 'unhealthy-sensitive';
  if (aqi <= 200) return 'unhealthy';
  if (aqi <= 300) return 'very-unhealthy';
  return 'hazardous';
}

// Filter state
export interface FilterState {
  selectedCity: string | null;
  selectedCategories: AQICategory[];
  searchQuery: string;
}
