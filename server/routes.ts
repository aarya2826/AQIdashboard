import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { processAQIRecords } from "./aqi-service";

const AQI_API_URL = "https://api.data.gov.in/resource/3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69";
const API_KEY = "579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b";

interface CacheEntry {
  data: any;
  timestamp: number;
}

const cache: Map<string, CacheEntry> = new Map();
const CACHE_TTL = 5 * 60 * 1000;

async function fetchWithCache(url: string): Promise<any> {
  const cacheKey = url;
  const cached = cache.get(cacheKey);
  
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    console.log('Returning cached AQI data');
    return cached.data;
  }
  
  console.log('Fetching fresh AQI data from API');
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }
  
  const data = await response.json();
  
  cache.set(cacheKey, {
    data,
    timestamp: Date.now()
  });
  
  return data;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/aqi", async (req, res) => {
    try {
      // Increase limit to capture more city/station records from the API
      const url = `${AQI_API_URL}?api-key=${API_KEY}&format=json&limit=10000`;
      
      const apiResponse = await fetchWithCache(url);
      
      if (!apiResponse || !apiResponse.records) {
        return res.status(500).json({ 
          error: "Invalid API response format" 
        });
      }
      
      const processedData = processAQIRecords(apiResponse.records);
      
      res.json(processedData);
    } catch (error) {
      console.error("Error fetching AQI data:", error);
      res.status(500).json({ 
        error: "Failed to fetch AQI data",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  app.get("/api/aqi/raw", async (req, res) => {
    try {
      const url = `${AQI_API_URL}?api-key=${API_KEY}&format=json&limit=10000`;
      
      const apiResponse = await fetchWithCache(url);
      
      res.json(apiResponse);
    } catch (error) {
      console.error("Error fetching raw AQI data:", error);
      res.status(500).json({ 
        error: "Failed to fetch AQI data",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "ok", 
      timestamp: new Date().toISOString(),
      cacheSize: cache.size
    });
  });

  return httpServer;
}
