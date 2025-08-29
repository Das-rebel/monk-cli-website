/**
 * TypeScript interfaces for benchmark visualization components
 * Defines types for performance metrics, chart configurations, and benchmark data
 */

export interface PerformanceMetric {
  id: string;
  name: string;
  score: number;
  maxScore: number;
  color: string;
  description: string;
  category: 'speed' | 'accuracy' | 'features' | 'cost' | 'reliability';
}

export interface BenchmarkTool {
  id: string;
  name: string;
  version: string;
  description: string;
  logo?: string;
  overallScore: number;
  metrics: PerformanceMetric[];
  pricing: {
    tier: string;
    monthlyPrice: number | null;
    priceDescription: string;
  };
  features: string[];
  strengths: string[];
  weaknesses: string[];
  lastUpdated: string;
}

export interface ComparisonCategory {
  id: string;
  name: string;
  description: string;
  weight: number;
  subcategories: {
    id: string;
    name: string;
    description: string;
    weight: number;
  }[];
}

export interface ChartConfiguration {
  type: 'bar' | 'radar' | 'line' | 'doughnut';
  animated: boolean;
  colors: string[];
  responsive: boolean;
  showLegend: boolean;
  showTooltips: boolean;
  gridLines: boolean;
  aspectRatio?: number;
}

export interface BenchmarkResults {
  testSuite: string;
  version: string;
  dateRun: string;
  environment: {
    platform: string;
    nodeVersion: string;
    memory: string;
    cpu: string;
  };
  tools: BenchmarkTool[];
  categories: ComparisonCategory[];
  methodology: string;
  disclaimers: string[];
}

export interface ProgressBarProps {
  score: number;
  maxScore: number;
  label: string;
  color: string;
  animated?: boolean;
  showTooltip?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
  metadata?: Record<string, unknown>;
}

export interface InteractiveChartProps {
  data: ChartDataPoint[];
  config: ChartConfiguration;
  title?: string;
  subtitle?: string;
  className?: string;
  onDataPointClick?: (dataPoint: ChartDataPoint) => void;
  onDataPointHover?: (dataPoint: ChartDataPoint | null) => void;
}

export interface TooltipData {
  title: string;
  content: string | React.ReactNode;
  position: { x: number; y: number };
  visible: boolean;
}

export interface CategoryBreakdown {
  category: string;
  tools: {
    toolId: string;
    score: number;
    details: string;
  }[];
}

// Chart themes for consistent styling
export interface ChartTheme {
  colors: {
    primary: string[];
    secondary: string[];
    accent: string[];
  };
  fonts: {
    family: string;
    sizes: {
      title: string;
      label: string;
      tooltip: string;
    };
  };
  spacing: {
    padding: number;
    margin: number;
  };
}

// Animation presets for charts
export interface AnimationConfig {
  duration: number;
  delay: number;
  easing: 'linear' | 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out';
  stagger?: number;
}

// Cost efficiency calculation types
export interface CostEfficiencyMetric {
  toolId: string;
  monthlyPrice: number | null;
  performanceScore: number;
  costEfficiencyRatio: number; // performance per dollar
  tier: 'free' | 'paid' | 'enterprise';
}

export interface TreeQuestHighlight {
  feature: string;
  description: string;
  advantage: string;
  icon: string;
  category: 'orchestration' | 'agents' | 'performance' | 'scalability';
}

// Export utility types
export type BenchmarkToolId = 'monk-cli' | 'github-copilot' | 'cursor' | 'continue';
export type MetricCategory = PerformanceMetric['category'];
export type ChartType = ChartConfiguration['type'];
export type AnimationEasing = AnimationConfig['easing'];