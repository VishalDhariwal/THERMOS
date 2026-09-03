export type Classification =
  | "Industrial Fire"
  | "Gas Flare"
  | "Wildfire"
  | "Crop Burning"
  | "Persistent Heat"
  | "Unknown Anomaly";

export type RiskLevel = "Critical" | "High" | "Moderate" | "Low";

export interface ContextEntity {
  label: string;
  distance: string;
  type: "industrial" | "settlement" | "infrastructure" | "environmental" | string;
}

export interface Hotspot {
  id: string;
  latitude: number;
  longitude: number;
  region: string;
  satellite: string;
  brightness: number;
  confidence: number;
  classification: Classification;
  classificationConfidence: number;
  risk: RiskLevel;
  persistent: boolean;
  abnormal: boolean;
  historicalFrequency: number;
  thermalDeviation: number;
  nearbyIndustrialArea: boolean;
  populationExposure: string;
  context: ContextEntity[];
}

export interface HotspotFilters {
  timeRange: "Today" | "24 hrs" | "7 days" | "Custom";
  classifications: Classification[];
  risks: RiskLevel[];
  layers: Record<string, boolean>;
}

export interface AnalysisResult {
  classification: Classification;
  confidence: number;
  behaviour: string;
  risk: RiskLevel;
  explanation: string;
}
