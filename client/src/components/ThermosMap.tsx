// Editorial Earth Observation — a keyless map canvas that preserves the MapLibre-ready visual language.
import { useMemo, useState } from "react";
import { Crosshair, Layers3, Maximize2, Minus, Plus, RotateCcw, Search, Satellite, SunMedium } from "lucide-react";
import type { Hotspot } from "../types/hotspot";

interface ThermosMapProps {
  hotspots: Hotspot[];
  selectedId?: string;
  onSelect: (hotspot: Hotspot) => void;
  dashboard?: boolean;
  focusedRegion?: string;
  onFocusChange?: (region: string) => void;
}

const pointStyle = (hotspot: Hotspot) => {
  if (hotspot.risk === "Critical") return "map-point--critical";
  if (hotspot.risk === "High") return "map-point--high";
  if (hotspot.persistent) return "map-point--persistent";
  if (hotspot.classification === "Unknown Anomaly") return "map-point--unknown";
  return "map-point--moderate";
};

function mapPosition(lat: number, lon: number) {
  const left = Math.max(2, Math.min(97, ((lon + 180) / 360) * 100));
  const top = Math.max(8, Math.min(89, ((90 - lat) / 180) * 100));
  return { left: `${left}%`, top: `${top}%` };
}

export function ThermosMap({ hotspots, selectedId, onSelect, dashboard = false, focusedRegion, onFocusChange }: ThermosMapProps) {
  const [mapMode, setMapMode] = useState<"Satellite" | "Terrain" | "Dark">("Satellite");
  const [zoom, setZoom] = useState(dashboard ? 1.04 : 1);
  const [showLayers, setShowLayers] = useState(false);
  const visibleHotspots = useMemo(() => dashboard ? hotspots : hotspots.filter((_, index) => index % 3 === 0), [dashboard, hotspots]);

  const handleReset = () => {
    setZoom(dashboard ? 1.04 : 1);
    onFocusChange?.("");
  };

  return (
    <div className={`thermos-map ${dashboard ? "thermos-map--dashboard" : ""} thermos-map--${mapMode.toLowerCase()}`}>
      <div className="thermos-map__image" style={{ transform: `scale(${zoom})`, backgroundImage: "url('/manus-storage/thermos-global-map_d1e718d5.jpg')" }} />
      <div className="thermos-map__wash" />
      <div className="thermos-map__graticule" aria-hidden="true" />
      <div className="thermos-map__land-overlay" aria-hidden="true">
        <span className="map-land map-land--north-america" />
        <span className="map-land map-land--south-america" />
        <span className="map-land map-land--europe" />
        <span className="map-land map-land--asia" />
        <span className="map-land map-land--australia" />
        <span className="map-land map-land--africa" />
      </div>
      <div className="thermos-map__signals" aria-label={`${visibleHotspots.length} thermal signals`}>
        {visibleHotspots.map((hotspot, index) => {
          const position = mapPosition(hotspot.latitude, hotspot.longitude);
          return (
            <button
              key={hotspot.id}
              type="button"
              className={`map-point ${pointStyle(hotspot)} ${selectedId === hotspot.id ? "map-point--selected" : ""}`}
              style={{ ...position, animationDelay: `${(index % 7) * 180}ms` }}
              onClick={() => onSelect(hotspot)}
              aria-label={`Open ${hotspot.classification} signal ${hotspot.id} near ${hotspot.region}`}
              title={`${hotspot.classification} · ${hotspot.region}`}
            >
              <span />
            </button>
          );
        })}
      </div>
      {focusedRegion && <div className="map-focus-tag"><Crosshair size={13} /> FOCUS · {focusedRegion.toUpperCase()}</div>}
      <div className="map-scale"><span>0</span><i /><span>2,000 km</span></div>
      <div className="map-coordinates">LON {focusedRegion ? "77.2090 E" : "WORLD"}<br />LAT {focusedRegion ? "28.6139 N" : "00.0000"}</div>
      <div className="map-control-rail" aria-label="Map controls">
        <button type="button" onClick={() => setZoom((value) => Math.min(1.22, value + 0.05))} aria-label="Zoom in"><Plus size={16} /></button>
        <button type="button" onClick={() => setZoom((value) => Math.max(0.94, value - 0.05))} aria-label="Zoom out"><Minus size={16} /></button>
        <button type="button" onClick={handleReset} aria-label="Reset globe"><RotateCcw size={15} /></button>
        <button type="button" onClick={() => setMapMode((value) => value === "Satellite" ? "Terrain" : value === "Terrain" ? "Dark" : "Satellite")} aria-label="Toggle basemap"><Satellite size={15} /></button>
        <button type="button" onClick={() => setShowLayers((value) => !value)} aria-label="Toggle map layers"><Layers3 size={15} /></button>
        <button type="button" onClick={() => document.documentElement.requestFullscreen?.()} aria-label="Fullscreen map"><Maximize2 size={15} /></button>
      </div>
      {showLayers && (
        <div className="map-layer-menu">
          <div className="eyebrow">BASEMAP</div>
          {(["Satellite", "Terrain", "Dark"] as const).map((mode) => <button key={mode} type="button" className={mapMode === mode ? "is-active" : ""} onClick={() => { setMapMode(mode); setShowLayers(false); }}><span className={`layer-dot layer-dot--${mode.toLowerCase()}`} />{mode}</button>)}
        </div>
      )}
      {dashboard && <div className="map-status-chip"><span className="status-dot" /> LIVE · {hotspots.length} SIGNALS <span className="map-status-chip__divider" /> <SunMedium size={13} /> {mapMode.toUpperCase()}</div>}
      {!dashboard && <div className="map-canvas-label"><span className="status-dot" /> NASA FIRMS / MOCK FEED</div>}
    </div>
  );
}
