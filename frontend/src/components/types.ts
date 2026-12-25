export type Severity = "none" | "medium" | "high" | "critical";

export interface DiseaseDetails {
  crop: string;
  disease: string;
  short_name: string;
  severity: Severity;
  severity_label: string;
  severity_level: number;
  pathogen: string;
  summary: string;
  symptoms: string[];
  actions: string[];
  prevention: string[];
}

export interface ScoreItem {
  label: string;
  short_name?: string;
  crop?: string;
  probability: number;
  severity: Severity;
}

export interface PredictionResult {
  prediction: string;
  confidence: number;
  low_confidence: boolean;
  scores: ScoreItem[];
  all_scores?: ScoreItem[];
  details: DiseaseDetails;
  meta: {
    filename: string;
    original_size: { width: number; height: number };
    model_input_size: number;
    inference_ms: number;
    architecture: string;
    val_accuracy: number | null;
  };
}

export interface HealthResponse {
  status: "ok" | "model_missing" | "model_error";
  model_loaded: boolean;
  model_exists: boolean;
  load_error: string | null;
  model_name: string;
  architecture: string;
  framework: string;
  dataset: string;
  dataset_mode: string;
  img_size: number;
  num_classes: number;
  classes: string[];
  parameters: number | null;
  val_accuracy: number | null;
  macro_precision: number | null;
  macro_recall: number | null;
  macro_f1: number | null;
  total_images: number | null;
  trained_at: string | null;
}

export interface HistoryEntry {
  id: string;
  timestamp: string;
  filename: string;
  prediction: string;
  short_name: string;
  crop: string;
  confidence: number;
  severity: Severity;
  inference_ms: number;
  thumbnail?: string;
}

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://127.0.0.1:8001";

export const SEVERITY_STYLES: Record<
  Severity,
  { badge: string; bar: string; ring: string; text: string; dot: string }
> = {
  none: {
    badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
    bar: "bg-emerald-600",
    ring: "#059669",
    text: "text-emerald-700",
    dot: "bg-emerald-500",
  },
  medium: {
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    bar: "bg-amber-500",
    ring: "#d97706",
    text: "text-amber-700",
    dot: "bg-amber-500",
  },
  high: {
    badge: "bg-orange-50 text-orange-800 border-orange-200",
    bar: "bg-orange-500",
    ring: "#ea580c",
    text: "text-orange-700",
    dot: "bg-orange-500",
  },
  critical: {
    badge: "bg-rose-50 text-rose-800 border-rose-200",
    bar: "bg-rose-600",
    ring: "#e11d48",
    text: "text-rose-700",
    dot: "bg-rose-600",
  },
};
