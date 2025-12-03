import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Activity, Gauge } from "lucide-react";
import { type CityAQIData, type AQICategory } from "@shared/schema";
import { getAQIColorClasses } from "@/lib/aqi-utils";
import { cn } from "@/lib/utils";

interface AQIStatsProps {
  data: CityAQIData[];
}

export function AQIStats({ data }: AQIStatsProps) {
  if (data.length === 0) return null;

  const stats = {
    highest: data.reduce((max, city) => city.aqi > max.aqi ? city : max, data[0]),
    lowest: data.reduce((min, city) => city.aqi < min.aqi ? city : min, data[0]),
    hazardousCount: data.filter(c => c.category === 'hazardous' || c.category === 'very-unhealthy').length,
    goodCount: data.filter(c => c.category === 'good').length,
    averageAQI: Math.round(data.reduce((sum, c) => sum + c.aqi, 0) / data.length),
  };

  const categoryDistribution: Record<AQICategory, number> = {
    'good': 0,
    'moderate': 0,
    'unhealthy-sensitive': 0,
    'unhealthy': 0,
    'very-unhealthy': 0,
    'hazardous': 0,
  };

  data.forEach(city => {
    categoryDistribution[city.category]++;
  });

  const highestColors = getAQIColorClasses(stats.highest.category);
  const lowestColors = getAQIColorClasses(stats.lowest.category);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <Card className="overflow-visible hover-elevate">
        <CardContent className="pt-4 pb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                Highest AQI
              </p>
              <p className={cn(
                "text-2xl font-bold mt-1",
                stats.highest.category === 'good' && "text-aqi-good",
                stats.highest.category === 'moderate' && "text-aqi-moderate",
                stats.highest.category === 'unhealthy-sensitive' && "text-aqi-sensitive",
                stats.highest.category === 'unhealthy' && "text-aqi-unhealthy",
                stats.highest.category === 'very-unhealthy' && "text-aqi-veryUnhealthy",
                stats.highest.category === 'hazardous' && "text-aqi-hazardous"
              )} data-testid="text-highest-aqi">
                {stats.highest.aqi}
              </p>
              <p className="text-xs text-muted-foreground truncate mt-0.5">
                {stats.highest.city}
              </p>
            </div>
            <div className={cn("p-2 rounded-lg", highestColors.bgLight)}>
              <TrendingUp className={cn("h-5 w-5", highestColors.bg.replace('bg-', 'text-'))} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-visible hover-elevate">
        <CardContent className="pt-4 pb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                Lowest AQI
              </p>
              <p className={cn(
                "text-2xl font-bold mt-1",
                stats.lowest.category === 'good' && "text-aqi-good",
                stats.lowest.category === 'moderate' && "text-aqi-moderate",
                stats.lowest.category === 'unhealthy-sensitive' && "text-aqi-sensitive",
                stats.lowest.category === 'unhealthy' && "text-aqi-unhealthy",
                stats.lowest.category === 'very-unhealthy' && "text-aqi-veryUnhealthy",
                stats.lowest.category === 'hazardous' && "text-aqi-hazardous"
              )} data-testid="text-lowest-aqi">
                {stats.lowest.aqi}
              </p>
              <p className="text-xs text-muted-foreground truncate mt-0.5">
                {stats.lowest.city}
              </p>
            </div>
            <div className={cn("p-2 rounded-lg", lowestColors.bgLight)}>
              <TrendingDown className={cn("h-5 w-5", lowestColors.bg.replace('bg-', 'text-'))} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-visible hover-elevate">
        <CardContent className="pt-4 pb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                Good Air
              </p>
              <p className="text-2xl font-bold text-aqi-good mt-1" data-testid="text-good-count">
                {stats.goodCount}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                stations
              </p>
            </div>
            <div className="p-2 rounded-lg bg-aqi-good/10 dark:bg-aqi-good/20">
              <CheckCircle className="h-5 w-5 text-aqi-good" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-visible hover-elevate">
        <CardContent className="pt-4 pb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                Severe
              </p>
              <p className="text-2xl font-bold text-aqi-hazardous mt-1" data-testid="text-severe-count">
                {stats.hazardousCount}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                stations
              </p>
            </div>
            <div className="p-2 rounded-lg bg-aqi-hazardous/10 dark:bg-aqi-hazardous/20">
              <AlertTriangle className="h-5 w-5 text-aqi-hazardous" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function AQIStatsSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {[...Array(4)].map((_, i) => (
        <Card key={i}>
          <CardContent className="pt-4 pb-4">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="h-3 w-20 bg-muted animate-pulse rounded" />
                <div className="h-7 w-14 bg-muted animate-pulse rounded" />
                <div className="h-3 w-16 bg-muted animate-pulse rounded" />
              </div>
              <div className="h-10 w-10 bg-muted animate-pulse rounded-lg" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
