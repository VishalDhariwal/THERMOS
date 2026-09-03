import type { AnalysisResult, Hotspot } from "../types/hotspot";
import { mockHotspots } from "../data/mockHotspots";

export async function getMockHotspots(): Promise<Hotspot[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...mockHotspots]), 250);
  });
}

export async function getMockHotspotById(id: string): Promise<Hotspot> {
  return new Promise((resolve, reject) => {
    const found = mockHotspots.find((h) => h.id === id);
    if (found) resolve(found);
    else reject(new Error(`Hotspot ${id} not found`));
  });
}

export async function mockAnalyzeHotspot(hotspot: Hotspot): Promise<AnalysisResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        classification: hotspot.classification,
        confidence: hotspot.classificationConfidence || 92,
        behaviour: hotspot.abnormal ? "Abnormal detected" : "Persistent baseline",
        risk: hotspot.risk,
        explanation: `Multi-sensor spatial inference matches signatures for ${hotspot.classification}. Proximity to ${hotspot.context[0]?.label || "regional infrastructure"} and thermal deviation (+${hotspot.thermalDeviation}%) distinguish this signal from normal background emissions.`,
      });
    }, 600);
  });
}

export async function mockCreateGeoFence(radiusKm: number): Promise<{ radiusKm: number; settlements: number; exposure: string; priority: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const settlements = Math.max(1, Math.round(radiusKm * 1.6));
      const exposure = radiusKm > 15 ? "High" : radiusKm > 8 ? "Moderate" : "Low";
      const priority = radiusKm > 10 ? "Priority 1 - Urgent" : "Priority 2 - Standard";
      resolve({ radiusKm, settlements, exposure, priority });
    }, 400);
  });
}

export async function mockCreateIncidentReport(hotspot: Hotspot): Promise<{ status: string; reportId: string; generatedAt: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        status: "ready",
        reportId: `REP-${hotspot.id}-${Date.now().toString().slice(-4)}`,
        generatedAt: new Date().toISOString(),
      });
    }, 450);
  });
}
