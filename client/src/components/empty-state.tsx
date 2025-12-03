import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wind, RefreshCw, Search, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  type: 'no-data' | 'no-results' | 'error';
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function EmptyState({ type, message, onRetry, className }: EmptyStateProps) {
  const icons = {
    'no-data': Wind,
    'no-results': Search,
    'error': Filter,
  };

  const defaultMessages = {
    'no-data': 'No AQI data available at the moment',
    'no-results': 'No cities match your current filters',
    'error': 'Unable to fetch AQI data',
  };

  const Icon = icons[type];

  return (
    <Card className={cn("overflow-visible", className)}>
      <CardContent className="flex flex-col items-center justify-center py-16 px-8 text-center">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <Icon className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium mb-2" data-testid="text-empty-title">
          {type === 'no-data' && 'No Data Available'}
          {type === 'no-results' && 'No Results Found'}
          {type === 'error' && 'Something Went Wrong'}
        </h3>
        <p className="text-sm text-muted-foreground max-w-sm mb-6" data-testid="text-empty-message">
          {message || defaultMessages[type]}
        </p>
        {onRetry && (
          <Button onClick={onRetry} variant="outline" className="gap-2" data-testid="button-retry">
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
