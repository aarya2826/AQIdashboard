import { useState, useMemo, useCallback, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardHeader } from "@/components/dashboard-header";
import { AQICard, AQICardSkeleton } from "@/components/aqi-card";
import { AQIStats, AQIStatsSkeleton } from "@/components/aqi-stats";
import { AQIBarChart, AQIDistributionChart, AQIChartSkeleton } from "@/components/aqi-chart";
import { CityFilter } from "@/components/city-filter";
import { HazardFilter } from "@/components/hazard-filter";
import { PrecautionsPanel } from "@/components/precautions-panel";
import { EmptyState } from "@/components/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Filter, X } from "lucide-react";
import { type CityAQIData, type AQICategory } from "@shared/schema";
import { processAQIRecords } from "@/lib/aqi-utils";
import { queryClient } from "@/lib/queryClient";

export default function Dashboard() {
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<AQICategory[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const { data: aqiData, isLoading, isError, refetch } = useQuery<CityAQIData[]>({
    queryKey: ['/api/aqi'],
    refetchInterval: 30 * 60 * 1000,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (aqiData) {
      setLastRefresh(new Date());
    }
  }, [aqiData]);

  const handleRefresh = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ['/api/aqi'] });
    refetch();
  }, [refetch]);

  const handleCategoryToggle = useCallback((category: AQICategory) => {
    setSelectedCategories(prev => 
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  }, []);

  const handleClearFilters = useCallback(() => {
    setSelectedCity(null);
    setSelectedCategories([]);
    setSearchQuery("");
  }, []);

  const filteredData = useMemo(() => {
    if (!aqiData) return [];

    return aqiData.filter(city => {
      if (selectedCity && city.city !== selectedCity) {
        return false;
      }

      if (selectedCategories.length > 0 && !selectedCategories.includes(city.category)) {
        return false;
      }

      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          city.city.toLowerCase().includes(query) ||
          city.state.toLowerCase().includes(query) ||
          city.station.toLowerCase().includes(query)
        );
      }

      return true;
    });
  }, [aqiData, selectedCity, selectedCategories, searchQuery]);

  const averageAQI = useMemo(() => {
    if (!filteredData.length) return 0;
    return filteredData.reduce((sum, city) => sum + city.aqi, 0) / filteredData.length;
  }, [filteredData]);

  const mostCommonCategory = useMemo(() => {
    if (!filteredData.length) return null;
    
    const counts: Record<AQICategory, number> = {
      'good': 0,
      'moderate': 0,
      'unhealthy-sensitive': 0,
      'unhealthy': 0,
      'very-unhealthy': 0,
      'hazardous': 0,
    };
    
    filteredData.forEach(city => counts[city.category]++);
    
    return Object.entries(counts).reduce((a, b) => 
      b[1] > a[1] ? b : a
    )[0] as AQICategory;
  }, [filteredData]);

  const hasActiveFilters = selectedCity || selectedCategories.length > 0 || searchQuery;

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        totalCities={filteredData.length}
        averageAQI={averageAQI}
        lastRefresh={lastRefresh}
        isLoading={isLoading}
        onRefresh={handleRefresh}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="lg:hidden mb-4">
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="w-full justify-between"
            data-testid="button-toggle-filters"
          >
            <span className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filters
              {hasActiveFilters && (
                <span className="bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full">
                  Active
                </span>
              )}
            </span>
          </Button>
          
          {showFilters && (
            <Card className="mt-4 animate-fade-in">
              <CardContent className="p-4 space-y-6">
                <CityFilter
                  cities={aqiData || []}
                  selectedCity={selectedCity}
                  onCityChange={setSelectedCity}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                />
                <Separator />
                <HazardFilter
                  selectedCategories={selectedCategories}
                  onCategoryToggle={handleCategoryToggle}
                  onClearFilters={handleClearFilters}
                />
              </CardContent>
            </Card>
          )}
        </div>

        <div className="grid lg:grid-cols-[280px_1fr_320px] gap-6">
          <aside className="hidden lg:block space-y-6">
            <Card className="sticky top-24 overflow-visible">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Filter className="h-5 w-5 text-primary" />
                    Filters
                  </span>
                  {hasActiveFilters && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleClearFilters}
                      className="h-7 text-xs"
                      data-testid="button-clear-all-filters"
                    >
                      <X className="h-3 w-3 mr-1" />
                      Clear All
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <CityFilter
                  cities={aqiData || []}
                  selectedCity={selectedCity}
                  onCityChange={setSelectedCity}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                />
                <Separator />
                <HazardFilter
                  selectedCategories={selectedCategories}
                  onCategoryToggle={handleCategoryToggle}
                  onClearFilters={() => setSelectedCategories([])}
                />
              </CardContent>
            </Card>
          </aside>

          <section className="min-w-0">
            {isLoading ? (
              <>
                <AQIStatsSkeleton />
                <div className="grid sm:grid-cols-2 gap-4">
                  {[...Array(6)].map((_, i) => (
                    <AQICardSkeleton key={i} />
                  ))}
                </div>
              </>
            ) : isError ? (
              <EmptyState 
                type="error" 
                onRetry={handleRefresh}
                message="Unable to fetch AQI data. Please check your connection and try again."
              />
            ) : filteredData.length === 0 ? (
              <EmptyState 
                type={hasActiveFilters ? "no-results" : "no-data"}
                onRetry={hasActiveFilters ? handleClearFilters : handleRefresh}
                message={
                  hasActiveFilters 
                    ? "Try adjusting your filters to see more results" 
                    : "No AQI data is currently available"
                }
              />
            ) : (
              <>
                <AQIStats data={filteredData} />
                
                <div className="grid sm:grid-cols-2 gap-4 lg:gap-6 mb-6">
                  <AQIBarChart data={filteredData} />
                  <AQIDistributionChart data={filteredData} />
                </div>

                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-semibold" data-testid="text-stations-title">
                    Monitoring Stations
                  </h2>
                  <span className="text-sm text-muted-foreground">
                    {filteredData.length} result{filteredData.length !== 1 ? 's' : ''}
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {filteredData.map((city, index) => (
                    <AQICard 
                      key={city.id} 
                      data={city} 
                      index={index}
                    />
                  ))}
                </div>
              </>
            )}
          </section>

          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <PrecautionsPanel activeCategory={mostCommonCategory} />
            </div>
          </aside>
        </div>

        <div className="lg:hidden mt-8">
          <PrecautionsPanel activeCategory={mostCommonCategory} />
        </div>
      </main>

      <footer className="border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>
              Data Source: <a href="https://data.gov.in" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">data.gov.in</a>
            </p>
            <p>
              Last Refresh: {lastRefresh ? lastRefresh.toLocaleString('en-IN') : 'N/A'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
