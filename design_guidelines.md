# AQI Dashboard Design Guidelines

## Design Approach

**Selected Approach:** Design System - Material Design adaptation for data-heavy dashboard applications
**Justification:** Utility-focused application prioritizing data clarity, real-time updates, and efficient monitoring. Material Design provides excellent patterns for data visualization, cards, and information hierarchy.

**Core Principles:**
- Data-first hierarchy: AQI metrics as primary visual focus
- Instant comprehension: Users should grasp air quality at a glance
- Efficient scanning: Information organized for quick consumption
- Trust through clarity: Transparent data presentation with timestamps

---

## Typography System

**Font Family:** Inter (via Google Fonts) for excellent readability at all sizes

**Hierarchy:**
- Dashboard Title: text-3xl font-bold (main heading)
- Section Headers: text-xl font-semibold (filters, precautions)
- AQI Values: text-5xl font-bold (primary data point)
- AQI Category Labels: text-sm font-medium uppercase tracking-wide
- City Names: text-lg font-semibold
- Body Text/Precautions: text-base leading-relaxed
- Timestamps/Meta: text-sm text-opacity-70

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8 for consistent rhythm
- Component padding: p-6
- Card spacing: space-y-4 or gap-6
- Section margins: mb-8
- Tight groupings: space-y-2

**Grid Structure:**
- Container: max-w-7xl mx-auto px-4
- AQI Cards Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Sidebar + Main: lg:grid-cols-[280px_1fr] gap-8

---

## Component Library

### Header Section
- Dashboard title with live indicator dot (pulsing animation)
- Last updated timestamp (auto-refreshes)
- Quick stats summary (cities monitored, average AQI)

### Filter Panel (Left Sidebar on Desktop, Top on Mobile)
- Searchable city dropdown with autocomplete
- "All Cities" default option
- Quick filter chips for hazard levels (Good/Moderate/Unhealthy/Very Unhealthy/Hazardous)
- Clear filters button

### AQI Data Cards
Each card contains:
- City name (prominent)
- Large AQI numerical value (hero element of card)
- Category badge with background treatment
- Timestamp of reading
- Mini trend indicator (arrow up/down/stable)
- Card uses rounded-lg with subtle shadow elevation

**Card States:**
- Default: shadow-md
- Hover: shadow-lg with slight lift (transform -translate-y-1)

### Precautions Panel
- Collapsible accordion sections by AQI level
- Icons for activities (outdoor exercise, mask wearing, etc.)
- Bullet-point recommendations
- Sticky positioning on desktop (stays visible while scrolling)

### Data Visualization
- Horizontal bar chart showing AQI comparison across visible cities
- Timeline graph showing 24-hour trend (if data available)
- Legend clearly explaining AQI ranges

### Loading States
- Skeleton screens for cards during data fetch
- Shimmer effect on loading placeholders
- Spinner for filter operations

### Empty States
- No cities selected: Friendly prompt to choose location
- No data available: Clear message with retry option

---

## AQI Level Visual Treatment

**Category Indicators (using semantic meaning, no color specified):**
- Good (0-50): Lightest treatment, minimal urgency
- Moderate (51-100): Slight emphasis
- Unhealthy for Sensitive Groups (101-150): Medium emphasis
- Unhealthy (151-200): Strong emphasis
- Very Unhealthy (201-300): Very strong emphasis  
- Hazardous (301+): Maximum emphasis with bold borders

**Visual Hierarchy:** Higher AQI = Stronger visual weight through typography size, border thickness, and card elevation

---

## Responsive Behavior

**Mobile (< 768px):**
- Single column card layout
- Filters collapse to dropdown menu
- Precautions accordion below cards
- Simplified data visualization

**Tablet (768px - 1024px):**
- Two-column card grid
- Filters in horizontal row at top
- Side-by-side data viz where appropriate

**Desktop (1024px+):**
- Three-column card grid
- Left sidebar for filters (sticky)
- Right panel for precautions (sticky)
- Full data visualization capabilities

---

## Interaction Patterns

- **Real-time Updates:** Subtle fade-in animation when data refreshes (avoid jarring changes)
- **Filter Application:** Smooth card transitions (fade + slide)
- **Card Interactions:** Expand on click for detailed historical data
- **Scroll Behavior:** Infinite scroll for large city lists
- **Auto-refresh:** Every 30 minutes with countdown indicator

---

## Accessibility

- ARIA labels for all interactive elements
- Keyboard navigation for filters and cards
- Focus indicators with ring-2 ring-offset-2
- Screen reader announcements for data updates
- Sufficient text contrast ratios (WCAG AA minimum)
- Alternative text explanations for visual-only indicators

---

## Performance Considerations

- Virtualized lists for 100+ cities
- Debounced search input (300ms)
- Cached API responses with timestamp validation
- Lazy load data visualizations below fold
- Optimized re-renders using React.memo for cards