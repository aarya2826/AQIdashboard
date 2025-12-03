import { useState, useMemo } from "react";
import { Check, ChevronsUpDown, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { type CityAQIData } from "@shared/schema";

interface CityFilterProps {
  cities: CityAQIData[];
  selectedCity: string | null;
  onCityChange: (city: string | null) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function CityFilter({
  cities,
  selectedCity,
  onCityChange,
  searchQuery,
  onSearchChange,
}: CityFilterProps) {
  const [open, setOpen] = useState(false);

  const uniqueCities = useMemo(() => {
    const cityMap = new Map<string, CityAQIData>();
    cities.forEach((city) => {
      if (!cityMap.has(city.city)) {
        cityMap.set(city.city, city);
      }
    });
    return Array.from(cityMap.values()).sort((a, b) => 
      a.city.localeCompare(b.city)
    );
  }, [cities]);

  const selectedCityData = uniqueCities.find((c) => c.city === selectedCity);

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search cities or stations..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9 pr-9"
          data-testid="input-search"
        />
        {searchQuery && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
            onClick={() => onSearchChange("")}
            data-testid="button-clear-search"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      <div>
        <label className="text-sm font-medium text-muted-foreground mb-2 block">
          Filter by City
        </label>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="w-full justify-between"
              data-testid="button-city-filter"
            >
              {selectedCity ? selectedCityData?.city : "All Cities"}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[280px] p-0" align="start">
            <Command>
              <CommandInput placeholder="Search city..." data-testid="input-city-search" />
              <CommandList>
                <CommandEmpty>No city found.</CommandEmpty>
                <CommandGroup>
                  <ScrollArea className="h-64">
                    <CommandItem
                      value="all"
                      onSelect={() => {
                        onCityChange(null);
                        setOpen(false);
                      }}
                      data-testid="option-city-all"
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          !selectedCity ? "opacity-100" : "opacity-0"
                        )}
                      />
                      All Cities
                    </CommandItem>
                    {uniqueCities.map((city) => (
                      <CommandItem
                        key={city.city}
                        value={city.city}
                        onSelect={() => {
                          onCityChange(city.city);
                          setOpen(false);
                        }}
                        data-testid={`option-city-${city.city.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            selectedCity === city.city ? "opacity-100" : "opacity-0"
                          )}
                        />
                        <span className="truncate">{city.city}</span>
                        <span className="ml-auto text-xs text-muted-foreground">
                          {city.state}
                        </span>
                      </CommandItem>
                    ))}
                  </ScrollArea>
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
