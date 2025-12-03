import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, Legend, PieChart, Pie } from "recharts";
import { BarChart3, PieChartIcon } from "lucide-react";
import { type CityAQIData, type AQICategory, AQI_CATEGORIES } from "@shared/schema";
import { cn } from "@/lib/utils";

interface AQIChartProps {
  data: CityAQIData[];
  className?: string;
}

const CATEGORY_COLORS: Record<AQICategory, string> = {
  'good': '#22c55e',
  'moderate': '#eab308',
  'unhealthy-sensitive': '#f97316',
  'unhealthy': '#ef4444',
  'very-unhealthy': '#a855f7',
  'hazardous': '#be123c',
};

export function AQIBarChart({ data, className }: AQIChartProps) {
  const chartData = useMemo(() => {
    return data.slice(0, 10).map(city => ({
      name: city.city.length > 12 ? city.city.slice(0, 12) + '...' : city.city,
      fullName: city.city,
      aqi: city.aqi,
      category: city.category,
    }));
  }, [data]);

  if (data.length === 0) return null;

  return (
    <Card className={cn("overflow-visible", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          Top 10 Cities by AQI
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64" data-testid="chart-bar-aqi">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 20 }}>
              <XAxis type="number" domain={[0, 'dataMax']} tick={{ fontSize: 11 }} />
              <YAxis 
                dataKey="name" 
                type="category" 
                width={80}
                tick={{ fontSize: 11 }}
              />
              <Tooltip 
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-popover border border-border rounded-lg shadow-lg p-3">
                        <p className="font-medium text-sm">{data.fullName}</p>
                        <p className="text-2xl font-bold mt-1" style={{ color: CATEGORY_COLORS[data.category as AQICategory] }}>
                          {data.aqi}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {AQI_CATEGORIES[data.category as AQICategory].label}
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="aqi" radius={[0, 4, 4, 0]}>
                {chartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={CATEGORY_COLORS[entry.category]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

export function AQIDistributionChart({ data, className }: AQIChartProps) {
  const distributionData = useMemo(() => {
    const distribution: Record<AQICategory, number> = {
      'good': 0,
      'moderate': 0,
      'unhealthy-sensitive': 0,
      'unhealthy': 0,
      'very-unhealthy': 0,
      'hazardous': 0,
    };

    data.forEach(city => {
      distribution[city.category]++;
    });

    return Object.entries(distribution)
      .filter(([_, count]) => count > 0)
      .map(([category, count]) => ({
        name: AQI_CATEGORIES[category as AQICategory].shortLabel,
        value: count,
        category: category as AQICategory,
        color: CATEGORY_COLORS[category as AQICategory],
      }));
  }, [data]);

  if (data.length === 0) return null;

  return (
    <Card className={cn("overflow-visible", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <PieChartIcon className="h-5 w-5 text-primary" />
          AQI Distribution
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64" data-testid="chart-pie-distribution">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={distributionData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
              >
                {distributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-popover border border-border rounded-lg shadow-lg p-3">
                        <div className="flex items-center gap-2">
                          <span 
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: data.color }}
                          />
                          <span className="font-medium text-sm">{data.name}</span>
                        </div>
                        <p className="text-xl font-bold mt-1">{data.value}</p>
                        <p className="text-xs text-muted-foreground">stations</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Legend 
                verticalAlign="bottom"
                height={36}
                iconType="circle"
                iconSize={8}
                formatter={(value) => (
                  <span className="text-xs text-muted-foreground">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

export function AQIChartSkeleton() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="h-6 w-40 bg-muted animate-pulse rounded" />
      </CardHeader>
      <CardContent>
        <div className="h-64 bg-muted animate-pulse rounded" />
      </CardContent>
    </Card>
  );
}
