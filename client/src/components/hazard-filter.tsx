import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import { type AQICategory, AQI_CATEGORIES } from "@shared/schema";
import { getAQIColorClasses } from "@/lib/aqi-utils";
import { cn } from "@/lib/utils";

interface HazardFilterProps {
  selectedCategories: AQICategory[];
  onCategoryToggle: (category: AQICategory) => void;
  onClearFilters: () => void;
}

const CATEGORY_ORDER: AQICategory[] = [
  'good',
  'moderate', 
  'unhealthy-sensitive',
  'unhealthy',
  'very-unhealthy',
  'hazardous'
];

export function HazardFilter({
  selectedCategories,
  onCategoryToggle,
  onClearFilters,
}: HazardFilterProps) {
  const hasFilters = selectedCategories.length > 0;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-muted-foreground">
          Filter by AQI Level
        </label>
        {hasFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="h-7 text-xs"
            data-testid="button-clear-filters"
          >
            <X className="h-3 w-3 mr-1" />
            Clear
          </Button>
        )}
      </div>
      
      <div className="flex flex-wrap gap-2">
        {CATEGORY_ORDER.map((category) => {
          const info = AQI_CATEGORIES[category];
          const colors = getAQIColorClasses(category);
          const isSelected = selectedCategories.includes(category);
          
          return (
            <Badge
              key={category}
              variant="outline"
              className={cn(
                "cursor-pointer transition-all duration-200 hover-elevate",
                isSelected && cn(colors.bg, colors.text, "border-transparent")
              )}
              onClick={() => onCategoryToggle(category)}
              data-testid={`filter-category-${category}`}
            >
              <span className={cn(
                "w-2 h-2 rounded-full mr-1.5",
                isSelected ? "bg-current" : colors.bg
              )} />
              {info.shortLabel}
            </Badge>
          );
        })}
      </div>
      
      <div className="flex flex-col gap-1.5 pt-2 border-t">
        {CATEGORY_ORDER.map((category) => {
          const info = AQI_CATEGORIES[category];
          const colors = getAQIColorClasses(category);
          
          return (
            <div 
              key={category}
              className="flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-2">
                <span className={cn("w-3 h-3 rounded-sm", colors.bg)} />
                <span className="text-muted-foreground">{info.shortLabel}</span>
              </div>
              <span className="text-muted-foreground font-mono">
                {info.min}-{info.max === 500 ? '500+' : info.max}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
