import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { 
  AlertTriangle, 
  Shield, 
  Wind, 
  Heart, 
  Activity,
  Home,
  Bike
} from "lucide-react";
import { type AQICategory, AQI_CATEGORIES } from "@shared/schema";
import { getAQIColorClasses } from "@/lib/aqi-utils";
import { cn } from "@/lib/utils";

interface PrecautionsPanelProps {
  activeCategory: AQICategory | null;
  className?: string;
}

const CATEGORY_ICONS: Record<AQICategory, typeof AlertTriangle> = {
  'good': Shield,
  'moderate': Wind,
  'unhealthy-sensitive': Heart,
  'unhealthy': Activity,
  'very-unhealthy': AlertTriangle,
  'hazardous': AlertTriangle,
};

const PRECAUTION_ORDER: AQICategory[] = [
  'hazardous',
  'very-unhealthy',
  'unhealthy',
  'unhealthy-sensitive',
  'moderate',
  'good'
];

export function PrecautionsPanel({ activeCategory, className }: PrecautionsPanelProps) {
  const defaultValue = activeCategory || 'good';
  
  return (
    <Card className={cn("overflow-visible", className)}>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          Health Precautions
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <Accordion 
          type="single" 
          collapsible 
          defaultValue={defaultValue}
          className="space-y-2"
        >
          {PRECAUTION_ORDER.map((category) => {
            const info = AQI_CATEGORIES[category];
            const colors = getAQIColorClasses(category);
            const Icon = CATEGORY_ICONS[category];
            const isActive = category === activeCategory;
            
            return (
              <AccordionItem 
                key={category} 
                value={category}
                className={cn(
                  "border rounded-lg px-3 transition-all",
                  isActive && cn(colors.bgLight, colors.border)
                )}
                data-testid={`accordion-precaution-${category}`}
              >
                <AccordionTrigger className="hover:no-underline py-3">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "p-1.5 rounded-md",
                      colors.bg
                    )}>
                      <Icon className={cn("h-4 w-4", colors.text)} />
                    </div>
                    <div className="text-left">
                      <div className="font-medium text-sm">{info.label}</div>
                      <div className="text-xs text-muted-foreground">
                        AQI {info.min}-{info.max === 500 ? '500+' : info.max}
                      </div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-4">
                  <div className="space-y-3 pt-2">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {info.healthImplications}
                    </p>
                    
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium flex items-center gap-2">
                        <Home className="h-4 w-4 text-muted-foreground" />
                        Recommended Actions
                      </h4>
                      <ul className="space-y-1.5">
                        {info.precautions.map((precaution, idx) => (
                          <li 
                            key={idx} 
                            className="text-sm text-muted-foreground flex items-start gap-2"
                          >
                            <span className={cn(
                              "w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0",
                              colors.bg
                            )} />
                            {precaution}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {category !== 'good' && category !== 'moderate' && (
                      <div className="flex items-center gap-2 pt-2">
                        <Badge variant="outline" className="text-xs">
                          <Bike className="h-3 w-3 mr-1" />
                          Limit outdoor activity
                        </Badge>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </CardContent>
    </Card>
  );
}
