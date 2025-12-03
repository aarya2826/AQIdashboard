import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { RefreshCw, Activity, MapPin, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardHeaderProps {
  totalCities: number;
  averageAQI: number;
  lastRefresh: Date | null;
  isLoading: boolean;
  onRefresh: () => void;
}

export function DashboardHeader({
  totalCities,
  averageAQI,
  lastRefresh,
  isLoading,
  onRefresh,
}: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Activity className="h-7 w-7 text-primary" />
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                AQI Dashboard
              </h1>
            </div>
            <Badge 
              variant="outline" 
              className="hidden sm:flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-dot" />
              Live
            </Badge>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span className="font-medium text-foreground">{totalCities}</span>
                <span className="hidden sm:inline">stations</span>
              </div>
              
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Activity className="h-4 w-4" />
                <span className="font-medium text-foreground">
                  {averageAQI > 0 ? Math.round(averageAQI) : '--'}
                </span>
                <span className="hidden sm:inline">avg AQI</span>
              </div>
            </div>
            
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                onClick={onRefresh}
                disabled={isLoading}
                className="gap-2"
                data-testid="button-refresh"
              >
                <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
                <span className="hidden sm:inline">Refresh</span>
              </Button>
              
              <ThemeToggle />
            </div>
          </div>
        </div>
        
        {lastRefresh && (
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
            <Clock className="h-3 w-3" />
            <span>
              Last updated: {lastRefresh.toLocaleTimeString('en-IN', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
              })}
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
