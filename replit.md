# AQI Dashboard - Real-Time Air Quality Monitoring

## Overview
A real-time Air Quality Index (AQI) dashboard that displays live air quality data from monitoring stations across India. The application fetches data from the government's data.gov.in API and presents it with color-coded visualizations, city filters, and health precautions.

## Features
- **Real-time AQI Data**: Fetches live pollution data from 500+ monitoring stations
- **City Filtering**: Searchable dropdown to filter by specific cities
- **Hazard Level Filters**: Quick filter chips for different AQI categories (Good, Moderate, Unhealthy, etc.)
- **Color-Coded Cards**: Visual representation of air quality levels
- **Health Precautions**: Dynamic recommendations based on current AQI levels
- **Data Visualizations**: Bar charts and pie charts showing AQI distribution
- **Dark/Light Theme**: Toggle between themes for comfortable viewing
- **Auto-Refresh**: Data refreshes every 30 minutes automatically

## AQI Categories
| Category | AQI Range | Color |
|----------|-----------|-------|
| Good | 0-50 | Green |
| Moderate | 51-100 | Yellow |
| Unhealthy for Sensitive Groups | 101-150 | Orange |
| Unhealthy | 151-200 | Red |
| Very Unhealthy | 201-300 | Purple |
| Hazardous | 301+ | Maroon |

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Express.js, Node.js
- **Data Visualization**: Recharts
- **State Management**: TanStack Query
- **Routing**: Wouter

## API Endpoints
- `GET /api/aqi` - Returns processed AQI data for all stations
- `GET /api/aqi/raw` - Returns raw API response from data.gov.in
- `GET /api/health` - Health check endpoint

## Data Source
Data is sourced from the Central Pollution Control Board via data.gov.in:
- API: https://api.data.gov.in/resource/3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69
- Updates: Real-time with 5-minute caching

## Project Structure
```
client/
├── src/
│   ├── components/       # UI components
│   │   ├── aqi-card.tsx
│   │   ├── aqi-chart.tsx
│   │   ├── aqi-stats.tsx
│   │   ├── city-filter.tsx
│   │   ├── dashboard-header.tsx
│   │   ├── hazard-filter.tsx
│   │   ├── precautions-panel.tsx
│   │   ├── empty-state.tsx
│   │   ├── theme-provider.tsx
│   │   └── theme-toggle.tsx
│   ├── pages/
│   │   └── dashboard.tsx
│   ├── lib/
│   │   ├── aqi-utils.ts
│   │   ├── queryClient.ts
│   │   └── utils.ts
│   └── App.tsx
server/
├── aqi-service.ts        # AQI data processing
├── routes.ts             # API routes
└── index.ts
shared/
└── schema.ts             # Type definitions
```

## Running the Application
The application starts with `npm run dev` which runs both the Express backend and Vite frontend on port 5000.
