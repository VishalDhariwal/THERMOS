// Editorial Earth Observation — UI never knows whether the source is mock data or FastAPI.
import type { AnalysisResult, Hotspot } from "../types/hotspot";
import { getMockHotspotById, getMockHotspots, mockAnalyzeHotspot, mockCreateGeoFence, mockCreateIncidentReport } from "./mockApi";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000/api";
const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== "false";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, { headers: { "Content-Type": "application/json" }, ...init });
  if (!response.ok) throw new Error(`THERMOS API request failed: ${response.status}`);
  return response.json() as Promise<T>;
}

export async function getHotspots(): Promise<Hotspot[]> {
  return USE_MOCK_API ? getMockHotspots() : request<Hotspot[]>("/hotspots");
}

export async function getHotspotById(id: string): Promise<Hotspot> {
  return USE_MOCK_API ? getMockHotspotById(id) : request<Hotspot>(`/hotspots/${id}`);
}

export async function analyzeHotspot(hotspot: Hotspot): Promise<AnalysisResult> {
  return USE_MOCK_API ? mockAnalyzeHotspot(hotspot) : request<AnalysisResult>("/classify", { method: "POST", body: JSON.stringify(hotspot) });
}

export async function createGeoFence(hotspot: Hotspot, radiusKm: number): Promise<{ radiusKm: number; settlements: number; exposure: string; priority: string }> {
  return USE_MOCK_API ? mockCreateGeoFence(radiusKm) : request<{ radiusKm: number; settlements: number; exposure: string; priority: string }>(`/alerts`, { method: "POST", body: JSON.stringify({ hotspot, radiusKm }) });
}

export async function createIncidentReport(hotspot: Hotspot) {
  return USE_MOCK_API ? mockCreateIncidentReport(hotspot) : request(`/report`, { method: "POST", body: JSON.stringify(hotspot) });
}
