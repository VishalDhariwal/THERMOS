// Editorial Earth Observation — operational product view: map first, evidence in place, every action mockable now and replaceable later.
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Bell, Check, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Clock3, Download, FileText, Filter, Flame, Gauge, Globe2, Layers3, MapPinned, Menu, Play, Search, Settings2, Share2, ShieldCheck, SlidersHorizontal, Sparkles, Target, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useLocation } from "wouter";
import { ThermosLogo } from "../components/ThermosLogo";
import { ThermosMap } from "../components/ThermosMap";
import { analyzeHotspot, createGeoFence, createIncidentReport, getHotspots } from "../services/api";
import type { AnalysisResult, Classification, Hotspot, HotspotFilters, RiskLevel } from "../types/hotspot";

const classifications: Classification[] = ["Industrial Fire", "Gas Flare", "Wildfire", "Crop Burning", "Persistent Heat", "Unknown Anomaly"];
const risks: RiskLevel[] = ["Critical", "High", "Moderate", "Low"];
const layerGroups = {
  "CONTEXT LAYERS": ["Industrial Areas", "Settlements", "Road Network", "Vegetation", "Land Cover", "Protected Areas", "Infrastructure"],
  "INTELLIGENCE LAYERS": ["Historical Hotspots", "Persistent Sources", "Abnormal Behaviour", "Population Exposure", "Geo-Fence Alerts"],
};
const thermalHistory = Array.from({ length: 30 }, (_, index) => ({ day: index + 1, value: 38 + Math.round(Math.sin(index * 0.7) * 7 + (index === 25 ? 34 : index === 26 ? 20 : 0) + (index % 5) * 3) }));

function ModalShell({ title, eyebrow, children, onClose }: { title: string; eyebrow?: string; children: React.ReactNode; onClose: () => void }) {
  useEffect(() => { const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose(); window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [onClose]);
  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <motion.div className="modal-shell" initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.24 }} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button type="button" className="modal-close" aria-label="Close dialog" onClick={onClose}><X size={18} /></button>
        {eyebrow && <div className="modal-eyebrow">{eyebrow}</div>}
        <h2 id="modal-title">{title}</h2>
        {children}
      </motion.div>
    </motion.div>
  );
}

function StatsStrip({ hotspots }: { hotspots: Hotspot[] }) {
  const stats = [
    { label: "Signals", value: hotspots.length.toLocaleString() },
    { label: "Critical", value: hotspots.filter((h) => h.risk === "Critical").length.toString().padStart(2, "0") },
    { label: "Persistent sources", value: hotspots.filter((h) => h.persistent).length.toString().padStart(3, "0") },
    { label: "Industrial classified", value: hotspots.filter((h) => h.nearbyIndustrialArea).length.toString().padStart(3, "0") }
  ];
  return (
    <div className="stats-strip">
      {stats.map((stat) => (
        <div key={stat.label}>
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}

function FilterPanel({ filters, setFilters, collapsed, setCollapsed }: { filters: HotspotFilters; setFilters: React.Dispatch<React.SetStateAction<HotspotFilters>>; collapsed: boolean; setCollapsed: (value: boolean) => void }) {
  const toggleClassification = (classification: Classification) => setFilters((current) => ({ ...current, classifications: current.classifications.includes(classification) ? current.classifications.filter((item) => item !== classification) : [...current.classifications, classification] }));
  const toggleRisk = (risk: RiskLevel) => setFilters((current) => ({ ...current, risks: current.risks.includes(risk) ? current.risks.filter((item) => item !== risk) : [...current.risks, risk] }));
  const toggleLayer = (layer: string) => setFilters((current) => ({ ...current, layers: { ...current.layers, [layer]: !current.layers[layer] } }));
  return (
    <aside className={`filter-panel ${collapsed ? "filter-panel--collapsed" : ""}`}>
      <div className="filter-panel__top">
        <div className="filter-panel__title">
          <SlidersHorizontal size={15} />
          <span>FILTERS</span>
        </div>
        <button type="button" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? "Expand filters" : "Collapse filters"}>
          {collapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
        </button>
      </div>
      {!collapsed && (
        <div className="filter-panel__body">
          <FilterGroup title="FIRES / HOTSPOTS">
            <div className="filter-segment">
              {(["Today", "24 hrs", "7 days", "Custom"] as const).map((range) => (
                <button key={range} type="button" className={filters.timeRange === range ? "is-active" : ""} onClick={() => setFilters((current) => ({ ...current, timeRange: range }))}>
                  {range}
                </button>
              ))}
            </div>
            <div className="satellite-list">
              {["VIIRS S-NPP", "VIIRS NOAA-20", "VIIRS NOAA-21", "MODIS Terra", "MODIS Aqua"].map((name, index) => (
                <label key={name}>
                  <input type="checkbox" defaultChecked={index < 3} />
                  <span>{name}</span>
                </label>
              ))}
            </div>
          </FilterGroup>
          <FilterGroup title="CLASSIFICATION">
            <div className="filter-list">
              {classifications.map((classification) => (
                <button key={classification} type="button" className={filters.classifications.includes(classification) ? "is-active" : ""} onClick={() => toggleClassification(classification)}>
                  <i className={`legend-dot legend-dot--${classification.toLowerCase().replaceAll(" ", "-")}`} />
                  <span>{classification}</span>
                  <Check size={13} />
                </button>
              ))}
            </div>
          </FilterGroup>
          <FilterGroup title="RISK">
            <div className="risk-grid">
              {risks.map((risk) => (
                <button type="button" key={risk} className={filters.risks.includes(risk) ? `risk risk--${risk.toLowerCase()} is-active` : `risk risk--${risk.toLowerCase()}`} onClick={() => toggleRisk(risk)}>
                  <i />
                  {risk}
                </button>
              ))}
            </div>
          </FilterGroup>
          {Object.entries(layerGroups).map(([group, layers]) => (
            <FilterGroup key={group} title={group}>
              <div className="toggle-list">
                {layers.map((layer) => (
                  <label key={layer}>
                    <span>{layer}</span>
                    <input type="checkbox" checked={filters.layers[layer]} onChange={() => toggleLayer(layer)} />
                    <i className={filters.layers[layer] ? "is-on" : ""}><b /></i>
                  </label>
                ))}
              </div>
            </FilterGroup>
          ))}
        </div>
      )}
    </aside>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="filter-group">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function MapLegend({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <div className={`map-legend ${open ? "is-open" : ""}`}>
      <button type="button" className="map-legend__head" onClick={onToggle}>
        <span>MAP LEGEND</span>
        <ChevronDown size={14} className={open ? "rotate" : ""} />
      </button>
      {open && (
        <div className="map-legend__body">
          <div><i className="legend-dot legend-dot--critical" /> Critical anomaly</div>
          <div><i className="legend-dot legend-dot--elevated" /> Elevated</div>
          <div><i className="legend-ring" /> Persistent source</div>
          <div><i className="legend-dot legend-dot--unknown" /> Unclassified</div>
        </div>
      )}
    </div>
  );
}

function AlertCenter({ onSelect, onClose }: { onSelect: (hotspot: Hotspot) => void; onClose: () => void }) {
  const alerts = [
    { title: "Critical industrial anomaly detected near Jamnagar", time: "2 min ago", index: 0 },
    { title: "Persistent flare activity identified", time: "18 min ago", index: 5 },
    { title: "New abnormal hotspot detected", time: "42 min ago", index: 12 }
  ];
  return (
    <motion.div className="alert-center" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
      <div className="alert-center__head">
        <span>SANKET ALERTS</span>
        <button type="button" onClick={onClose} aria-label="Close alerts"><X size={15} /></button>
      </div>
      {alerts.map((alert) => (
        <button type="button" key={alert.title} className="alert-item" onClick={() => { onSelect({ ...({} as Hotspot), id: `alert-${alert.index}` }); onClose(); }}>
          <span className="alert-item__dot" />
          <span>
            <strong>{alert.title}</strong>
            <small>{alert.time}</small>
          </span>
          <ChevronRight size={15} />
        </button>
      ))}
    </motion.div>
  );
}

function IntelligenceDrawer({ hotspot, onClose, onAnalyze, onReport, onGeoFence, analyzing }: { hotspot: Hotspot; onClose: () => void; onAnalyze: () => void; onReport: () => void; onGeoFence: () => void; analyzing: boolean }) {
  const [chartView, setChartView] = useState<"Before" | "Current" | "Difference">("Current");
  return (
    <motion.aside className="intelligence-drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.3 }}>
      <div className="drawer-head">
        <div>
          <div className="drawer-eyebrow">THERMAL EVENT</div>
          <h2>{hotspot.id}</h2>
        </div>
        <button type="button" onClick={onClose} aria-label="Close intelligence drawer"><X size={19} /></button>
      </div>
      <div className="drawer-status">
        <span className="status-badge status-badge--red"><i /> {hotspot.abnormal ? "ABNORMAL" : "PERSISTENT"}</span>
        <span>{hotspot.region}</span>
      </div>
      <div className="drawer-content">
        <div className="drawer-grid">
          {[["LATITUDE", hotspot.latitude.toFixed(4)], ["LONGITUDE", hotspot.longitude.toFixed(4)], ["DETECTED AT", "31 AUG · 03:42 UTC"], ["SATELLITE", hotspot.satellite], ["BRIGHTNESS", `${hotspot.brightness} K`], ["CONFIDENCE", `${hotspot.confidence}%`]].map(([label, value]) => (
            <div key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
        <div className="source-block">
          <div className="drawer-eyebrow">LIKELY SOURCE</div>
          <div className="source-block__main">
            <div className="source-flame"><Flame size={20} /></div>
            <div>
              <strong>{hotspot.classification}</strong>
              <span>AI-assisted classification</span>
            </div>
          </div>
          <div className="confidence-row">
            <span>AI CONFIDENCE</span>
            <strong>{`${hotspot.classificationConfidence}%`}</strong>
          </div>
          <div className="confidence-meter"><span style={{ width: `${hotspot.classificationConfidence}%` }} /></div>
          <div className="risk-row">
            <span>RISK LEVEL</span>
            <strong className={`risk-text risk-text--${hotspot.risk.toLowerCase()}`}>{hotspot.risk.toUpperCase()}</strong>
          </div>
        </div>
        <section className="explain-section">
          <div className="drawer-eyebrow">WHY SANKET THINKS THIS</div>
          <div className="explain-grid">
            {[["Industrial zone detected", "320 m"], ["Nearest refinery", "740 m"], ["Vegetation density", "Low"], ["Historical recurrence", `${hotspot.historicalFrequency}%`], ["Current deviation", `+${hotspot.thermalDeviation}%`]].map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
          <div className="interpretation">
            <span>INTERPRETATION</span>
            <p>A high-temperature anomaly inside an industrial zone with little historical recurrence suggests an abnormal industrial thermal event rather than a persistent source.</p>
          </div>
        </section>
        <section className="chart-section">
          <div className="chart-head">
            <div>
              <div className="drawer-eyebrow">THERMAL ACTIVITY</div>
              <strong>30 DAYS</strong>
            </div>
            <span>NOW <i className="chart-now-dot" /></span>
          </div>
          <div className="mini-chart">
            <ResponsiveContainer width="100%" height={104}>
              <LineChart data={thermalHistory}>
                <XAxis dataKey="day" hide />
                <YAxis hide domain={[20, 110]} />
                <Tooltip cursor={false} content={() => null} />
                <Line type="monotone" dataKey="value" stroke="#A32621" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-footer">
            <span>Normally persistent: <strong>{hotspot.persistent ? "YES" : "NO"}</strong></span>
            <span>+{hotspot.thermalDeviation}% deviation</span>
          </div>
        </section>
        <section className="evidence-section">
          <div className="drawer-eyebrow">SATELLITE EVIDENCE</div>
          <div className="evidence-preview">
            <img src="/manus-storage/thermos-industrial-context_cec5c56a.jpg" alt="Satellite-derived industrial context preview" />
            <span className="evidence-crosshair"><i /></span>
            <div className="evidence-label">{`${chartView.toUpperCase()} · 2026.08.31`}</div>
          </div>
          <div className="evidence-tabs">
            {(["Before", "Current", "Difference"] as const).map((view) => (
              <button type="button" key={view} className={chartView === view ? "is-active" : ""} onClick={() => setChartView(view)}>
                {view}
              </button>
            ))}
          </div>
        </section>
        <section className="context-section">
          <div className="drawer-eyebrow">NEARBY CONTEXT</div>
          {hotspot.context.map((entity) => (
            <div className="context-row" key={entity.label}>
              <span className={`context-icon context-icon--${entity.type}`}><Target size={14} /></span>
              <span>{entity.label}</span>
              <strong>{entity.distance}</strong>
            </div>
          ))}
        </section>
        <div className="drawer-actions">
          <button type="button" className="button button--green button--full" onClick={onAnalyze}>
            {analyzing ? <><span className="button-spinner" /> Analyzing signal…</> : <><Sparkles size={16} /> Analyze with SANKET</>}
          </button>
          <button type="button" className="button button--outline button--full" onClick={onReport}>
            <FileText size={16} /> Create Geo-Verified Report
          </button>
          <div className="drawer-actions__secondary">
            <button type="button" onClick={onGeoFence}><Target size={15} /> Geo-Fence</button>
            <button type="button"><Share2 size={15} /> Share Incident</button>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}

function AnalysisModal({ result, loading, onClose }: { result?: AnalysisResult; loading: boolean; onClose: () => void }) {
  return (
    <ModalShell title="SANKET ANALYSIS" eyebrow="EXPLAINABLE CLASSIFICATION · MOCK RESPONSE" onClose={onClose}>
      <div className="analysis-pipeline">
        {["Thermal Signal", "Spatial Context", "Historical Pattern", "Classification"].map((item, index) => (
          <div key={item} className="analysis-pipeline__item">
            <span className={loading && index === 3 ? "is-loading" : "is-done"}>{loading && index === 3 ? "…" : "✓"}</span>
            {item}
          </div>
        ))}
      </div>
      {loading ? (
        <div className="analysis-loading">
          <div className="loading-orbit" />
          <strong>Reading geospatial context</strong>
          <span>Comparing historical activity</span>
        </div>
      ) : result && (
        <div className="analysis-result">
          <div className="analysis-result__hero">
            <span>LIKELY SOURCE</span>
            <strong>{result.classification}</strong>
            <div className="analysis-result__confidence">
              <small>CONFIDENCE</small>
              <b>{`${result.confidence}%`}</b>
            </div>
          </div>
          <div className="analysis-result__stats">
            <div>
              <span>BEHAVIOUR</span>
              <strong>{result.behaviour}</strong>
            </div>
            <div>
              <span>RISK</span>
              <strong className={`risk-text risk-text--${result.risk.toLowerCase()}`}>{result.risk}</strong>
            </div>
          </div>
          <p className="analysis-explanation">{result.explanation}</p>
          <div className="analysis-note">
            <ShieldCheck size={14} /> Prototype inference using mock model response
          </div>
        </div>
      )}
    </ModalShell>
  );
}

function GeoFenceModal({ hotspot, onClose }: { hotspot: Hotspot; onClose: () => void }) {
  const [radius, setRadius] = useState(8);
  const [result, setResult] = useState<{ settlements: number; exposure: string; priority: string }>();
  const submit = async () => setResult(await createGeoFence(hotspot, radius));
  return (
    <ModalShell title="CREATE GEO-FENCE" eyebrow="RESPONSE BOUNDARY · DEMO MODE" onClose={onClose}>
      <p className="modal-lede">Define a response radius around <strong>{hotspot.id}</strong> and estimate potential population exposure.</p>
      <label className="range-label"><span>RADIUS</span><strong>{`${radius} km`}</strong></label>
      <input className="radius-range" type="range" min="1" max="25" value={radius} onChange={(event) => setRadius(Number(event.target.value))} />
      <div className="range-scale"><span>1 km</span><span>25 km</span></div>
      <div className="geofence-preview">
        <div className="geofence-circle" style={{ width: `${70 + radius * 4}px`, height: `${70 + radius * 4}px` }}><span /><i /></div>
        <div><span>FOCUS</span><strong>{hotspot.region}</strong></div>
      </div>
      {result ? (
        <div className="geofence-result">
          <div><span>EST. SETTLEMENTS</span><strong>{String(result.settlements)}</strong></div>
          <div><span>EXPOSURE</span><strong>{result.exposure}</strong></div>
          <div><span>ALERT PRIORITY</span><strong>{result.priority}</strong></div>
          <button type="button" className="button button--green button--full" onClick={onClose}><Check size={16} /> Create Demo Alert</button>
        </div>
      ) : (
        <button type="button" className="button button--green button--full" onClick={submit}><Target size={16} /> Estimate response area</button>
      )}
    </ModalShell>
  );
}

function ReportModal({ hotspot, onClose }: { hotspot: Hotspot; onClose: () => void }) {
  const [ready, setReady] = useState(false);
  useEffect(() => { createIncidentReport(hotspot).then(() => setReady(true)); }, [hotspot]);
  return (
    <ModalShell title="GEO-VERIFIED THERMAL INCIDENT REPORT" eyebrow="SANKET / EVIDENCE PREVIEW" onClose={onClose}>
      <div className="report-sheet">
        <div className="report-sheet__header"><ThermosLogo compact /><span>REPORT PREVIEW</span></div>
        <div className="report-sheet__id">{hotspot.id} <span>· {hotspot.region}</span></div>
        <div className="report-sheet__grid">
          {[["COORDINATES", `${hotspot.latitude.toFixed(4)} N · ${hotspot.longitude.toFixed(4)} E`], ["TIMESTAMP", "31 AUG 2026 · 03:42 UTC"], ["SATELLITE SOURCE", hotspot.satellite], ["CLASSIFICATION", hotspot.classification], ["CONFIDENCE", `${hotspot.classificationConfidence}%`], ["RISK LEVEL", hotspot.risk], ["HISTORICAL BEHAVIOUR", hotspot.persistent ? "Persistent source" : "Abnormal event"], ["POPULATION EXPOSURE", hotspot.populationExposure]].map(([label, value]) => (
            <div key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
        <div className="report-summary">
          <span>ANALYSIS SUMMARY</span>
          <p>High-temperature signal located within a mapped industrial context. Thermal intensity is above the local baseline and warrants a geo-verified response review.</p>
        </div>
        <div className="report-sheet__footer">Generated by SANKET Intelligence Platform</div>
      </div>
      <button type="button" className="button button--outline button--full" disabled={!ready}>
        <Download size={16} /> {ready ? "Report Export — Backend Ready" : "Preparing report preview…"}
      </button>
    </ModalShell>
  );
}

export default function Intelligence() {
  const [, navigate] = useLocation();
  const [hotspots, setHotspots] = useState<Hotspot[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Hotspot>();
  const [panelCollapsed, setPanelCollapsed] = useState(false);
  const [legendOpen, setLegendOpen] = useState(true);
  const [alertOpen, setAlertOpen] = useState(false);
  const [focusedRegion, setFocusedRegion] = useState("");
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<HotspotFilters>({ timeRange: "24 hrs", classifications: classifications, risks, layers: Object.fromEntries([...layerGroups["CONTEXT LAYERS"], ...layerGroups["INTELLIGENCE LAYERS"]].map((name) => [name, name.includes("Industrial") || name.includes("Historical") || name.includes("Abnormal")])) });
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult>();
  const [geoFenceOpen, setGeoFenceOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [timeline, setTimeline] = useState(68);
  const [timelinePlaying, setTimelinePlaying] = useState(false);
  const [mobileFilters, setMobileFilters] = useState(false);

  useEffect(() => { getHotspots().then((data) => { setHotspots(data); setLoading(false); }).catch(() => setLoading(false)); }, []);
  useEffect(() => { if (!timelinePlaying) return; const timer = window.setInterval(() => setTimeline((value) => value >= 100 ? 0 : value + 2), 120); return () => window.clearInterval(timer); }, [timelinePlaying]);
  const filtered = useMemo(() => hotspots.filter((hotspot) => filters.classifications.includes(hotspot.classification) && filters.risks.includes(hotspot.risk)), [hotspots, filters]);
  const searchResults = useMemo(() => { const query = search.toLowerCase(); if (!query) return []; return ["Delhi", "Mumbai", "Jamnagar", "Refinery", "28.6139, 77.2090"].filter((item) => item.toLowerCase().includes(query)); }, [search]);
  const handleSelect = (hotspot: Hotspot) => { setSelected(hotspot); setFocusedRegion(hotspot.region); };
  const handleAnalyze = async () => { if (!selected) return; setAnalysisOpen(true); setAnalysisLoading(true); setAnalysisResult(undefined); const result = await analyzeHotspot(selected); setAnalysisResult(result); setAnalysisLoading(false); };
  const chooseSearch = (result: string) => { setSearch(""); setFocusedRegion(result === "28.6139, 77.2090" ? "Delhi" : result); const candidate = hotspots.find((hotspot) => hotspot.region === "India"); if (candidate) setSelected(candidate); };
  const closeModal = () => { setAnalysisOpen(false); setGeoFenceOpen(false); setReportOpen(false); };

  return (
    <div className="intelligence-page">
      <div className="dashboard-shell">
        <header className="dashboard-bar">
          <ThermosLogo />
          <div className="dashboard-search">
            <Search size={16} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search location, coordinates or incident..." aria-label="Search location, coordinates or incident" />
            {search && <button type="button" onClick={() => setSearch("")} aria-label="Clear search"><X size={14} /></button>}
            {searchResults.length > 0 && (
              <div className="search-results">
                {searchResults.map((result) => (
                  <button key={result} type="button" onClick={() => chooseSearch(result)}>
                    <MapPinned size={14} />
                    {result}
                    <span>↗</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="dashboard-bar__right">
            <span className="dashboard-date">31 AUG 2026</span>
            <span className="satellite-status"><i /> SATELLITE LINK</span>
            <button type="button" className="icon-button" onClick={() => setAlertOpen((value) => !value)} aria-label="Open notifications"><Bell size={17} /><b>3</b></button>
            <button type="button" className="icon-button" aria-label="Open settings"><Settings2 size={17} /></button>
            <span className="demo-avatar">D</span>
          </div>
          <button type="button" className="mobile-filter-button" onClick={() => setMobileFilters((value) => !value)}>
            <Filter size={15} /> Filters
          </button>
        </header>
        <AnimatePresence>
          {alertOpen && (
            <AlertCenter
              onClose={() => setAlertOpen(false)}
              onSelect={(hotspot) => {
                const candidate = hotspots[hotspot.id === "alert-5" ? 5 : hotspot.id === "alert-12" ? 12 : 0];
                if (candidate) handleSelect(candidate);
              }}
            />
          )}
        </AnimatePresence>
        <div className="dashboard-workspace">
          <div className={`mobile-filter-wrap ${mobileFilters ? "is-open" : ""}`}>
            <FilterPanel filters={filters} setFilters={setFilters} collapsed={false} setCollapsed={() => setMobileFilters(false)} />
          </div>
          <FilterPanel filters={filters} setFilters={setFilters} collapsed={panelCollapsed} setCollapsed={setPanelCollapsed} />
          <main className="dashboard-map-area">
            <ThermosMap hotspots={filtered} selectedId={selected?.id} onSelect={handleSelect} dashboard focusedRegion={focusedRegion} onFocusChange={setFocusedRegion} />
            <StatsStrip hotspots={filtered} />
            <div className="map-title">
              <div>
                <span className="eyebrow-rule" /> SANKET INTELLIGENCE / WORLD VIEW
              </div>
              <strong>{String(filtered.length)} <span>VISIBLE SIGNALS</span></strong>
            </div>
            <MapLegend open={legendOpen} onToggle={() => setLegendOpen((value) => !value)} />
            <div className="timeline">
              <button type="button" onClick={() => setTimelinePlaying((value) => !value)} aria-label={timelinePlaying ? "Pause timeline" : "Play timeline"}>
                {timelinePlaying ? "Ⅱ" : <Play size={13} fill="currentColor" />}
              </button>
              <span>00:00</span>
              <div className="timeline-track">
                <div className="timeline-progress" style={{ width: `${timeline}%` }} />
                <input type="range" min="0" max="100" value={timeline} onChange={(event) => setTimeline(Number(event.target.value))} aria-label="Timeline scrubber" />
              </div>
              <span>NOW</span>
              <span className="timeline-live"><i /> LIVE</span>
            </div>
            <div className="map-help">
              <CircleHelp size={14} /> click a signal to inspect evidence
            </div>
          </main>
        </div>
      </div>
      <AnimatePresence>
        {selected && (
          <IntelligenceDrawer
            hotspot={selected}
            onClose={() => setSelected(undefined)}
            onAnalyze={handleAnalyze}
            onReport={() => setReportOpen(true)}
            onGeoFence={() => setGeoFenceOpen(true)}
            analyzing={analysisLoading}
          />
        )}
      </AnimatePresence>
      <div className="dashboard-corner">
        <span>SANKET / SIH26162</span>
        <button type="button" onClick={() => navigate("/")}>
          <ChevronLeft size={14} /> Story mode
        </button>
      </div>
      <AnimatePresence>
        {analysisOpen && selected && <AnalysisModal result={analysisResult} loading={analysisLoading} onClose={closeModal} />}
        {geoFenceOpen && selected && <GeoFenceModal hotspot={selected} onClose={closeModal} />}
        {reportOpen && selected && <ReportModal hotspot={selected} onClose={closeModal} />}
      </AnimatePresence>
      {loading && (
        <div className="dashboard-loading">
          <ThermosLogo compact />
          <span>LOADING THERMAL SIGNALS</span>
          <div className="loading-line" />
        </div>
      )}
    </div>
  );
}
