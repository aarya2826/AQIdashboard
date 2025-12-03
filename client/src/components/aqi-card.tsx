import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Wind } from "lucide-react";
import { type CityAQIData, AQI_CATEGORIES } from "@shared/schema";
import { getAQIColorClasses, formatLastUpdate } from "@/lib/aqi-utils";
import { cn } from "@/lib/utils";

interface AQICardProps {
  data: CityAQIData;
  index?: number;
}

export function AQICard({ data, index = 0 }: AQICardProps) {
  const colors = getAQIColorClasses(data.category);
  const categoryInfo = AQI_CATEGORIES[data.category];

  return (
    <Card 
      className={cn(
        "overflow-visible animate-fade-in hover-elevate transition-all duration-300 border-l-4",
        colors.border
      )}
      style={{ animationDelay: `${index * 50}ms` }}
      data-testid={`card-aqi-${data.id}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold truncate" data-testid={`text-city-${data.id}`}>
              {data.city}
            </h3>
            <div className="flex items-center gap-1.5 text-muted-foreground text-sm mt-1">
              <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
              <span className="truncate">{data.state}</span>
            </div>
          </div>
          <Badge 
            className={cn(colors.bg, colors.text, "font-medium")}
            data-testid={`badge-category-${data.id}`}
          >
            {categoryInfo.shortLabel}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div 
              className={cn("text-5xl font-bold tracking-tight", 
                data.category === 'good' && "text-aqi-good",
                data.category === 'moderate' && "text-aqi-moderate",
                data.category === 'unhealthy-sensitive' && "text-aqi-sensitive",
                data.category === 'unhealthy' && "text-aqi-unhealthy",
                data.category === 'very-unhealthy' && "text-aqi-veryUnhealthy",
                data.category === 'hazardous' && "text-aqi-hazardous"
              )}
              data-testid={`text-aqi-value-${data.id}`}
            >
              {data.aqi}
            </div>
            <div className="text-sm text-muted-foreground mt-1">AQI</div>
          </div>
          <div className="text-right space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground justify-end">
              <Wind className="h-3.5 w-3.5" />
              <span>{data.pollutant}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground justify-end">
              <Clock className="h-3.5 w-3.5" />
              <span>{formatLastUpdate(data.lastUpdate)}</span>
            </div>
          </div>
        </div>
        
        <div className={cn("mt-4 p-3 rounded-md text-sm", colors.bgLight)}>
          <p className="text-foreground/80 leading-relaxed line-clamp-2">
            {categoryInfo.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export function AQICardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <div className="h-6 w-32 bg-muted animate-pulse rounded" />
            <div className="h-4 w-24 bg-muted animate-pulse rounded mt-2" />
          </div>
          <div className="h-6 w-20 bg-muted animate-pulse rounded-full" />
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="h-14 w-20 bg-muted animate-pulse rounded" />
            <div className="h-4 w-8 bg-muted animate-pulse rounded mt-1" />
          </div>
          <div className="space-y-1.5">
            <div className="h-4 w-16 bg-muted animate-pulse rounded" />
            <div className="h-4 w-20 bg-muted animate-pulse rounded" />
          </div>
        </div>
        <div className="mt-4 h-16 bg-muted animate-pulse rounded-md" />
      </CardContent>
    </Card>
  );
}
