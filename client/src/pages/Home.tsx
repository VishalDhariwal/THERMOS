// Editorial Earth Observation — the homepage is a pinned presentation of one signal becoming intelligence.
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, BrainCircuit, CircleHelp, Crosshair, Database, Factory, Flame, History, MapPinned, Satellite, ScanLine, ShieldAlert, Sparkles, Users, Wind, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useLocation } from "wouter";
import { Navbar } from "../components/Navbar";
import { ThermosLogo } from "../components/ThermosLogo";
import { ThermosMap } from "../components/ThermosMap";
import { mockHotspots } from "../data/mockHotspots";

const sceneCount = 10;
const sceneVariants = { initial: { opacity: 0, y: 14, scale: 1.012 }, animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55 } }, exit: { opacity: 0, y: -10, scale: 0.992, transition: { duration: 0.28 } } };

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <div className={`story-eyebrow ${dark ? "story-eyebrow--dark" : ""}`}><span className="eyebrow-rule" />{children}</div>;
}

function SceneShell({ index, children, className = "" }: { index: number; children: React.ReactNode; className?: string }) {
  return <motion.section key={index} className={`story-scene ${className}`} variants={sceneVariants} initial="initial" animate="animate" exit="exit">{children}</motion.section>;
}

function SceneProblem() {
  const chips = ["Industrial Fire", "Gas Flare", "Crop Burning", "Wildfire", "Mining Activity", "Persistent Industrial Heat"];
  return <SceneShell index={1} className="scene-problem"><div className="scene-problem__texture" /><div className="scene-content scene-content--center"><Eyebrow>SMART INDIA HACKATHON 2026</Eyebrow><div className="scene-code">SIH26162</div><h1>WE CAN DETECT THE HEAT.<br /><em>BUT DO WE KNOW WHAT IT IS?</em></h1><p className="scene-lede">Satellite systems such as FIRMS detect thermal anomalies across the planet, but a hotspot alone does not explain its source.</p><div className="signal-chips">{chips.map((chip, index) => <span key={chip} className={index === 0 ? "is-hot" : ""}>{chip}</span>)}</div><p className="scene-statement"><strong>Detection is only the beginning.</strong><br />Interpretation is the real challenge.</p></div><div className="scene-index">02 <span>/ 10</span></div></SceneShell>;
}

function SceneUnknown() {
  const questions = ["What caused it?", "Is it normal?", "Is it dangerous?", "Has it happened before?"];
  return <SceneShell index={2} className="scene-unknown"><div className="scene-content scene-content--wide"><Eyebrow>THE GAP BETWEEN SIGNAL AND SITUATION</Eyebrow><div className="signal-flow"><div className="flow-node"><span className="flow-icon"><Satellite size={38} strokeWidth={1.2} /></span><span>SATELLITE</span></div><div className="flow-line"><i /><i /><i /></div><div className="flow-node flow-node--hot"><span className="flow-icon"><span className="hotspot-core" /></span><span>THERMAL SIGNAL</span></div><div className="flow-line"><i /><i /><i /></div><div className="flow-node flow-node--unknown"><span className="flow-icon"><CircleHelp size={44} strokeWidth={1.1} /></span><span>UNKNOWN</span></div></div><div className="unknown-footer"><div><h2>A coordinate is<br /><em>not intelligence.</em></h2><p>Without context, even a precise detection is only a question.</p></div><div className="question-list">{questions.map((question, index) => <div key={question}><span>0{index + 1}</span>{question}</div>)}</div></div></div><div className="scene-index">03 <span>/ 10</span></div></SceneShell>;
}

function SceneSolution() {
  const steps = [{ title: "DETECT", copy: "Satellite thermal anomaly", icon: <ScanLine /> }, { title: "CONTEXTUALIZE", copy: "Land use + industry + surroundings", icon: <MapPinned /> }, { title: "CLASSIFY", copy: "AI-assisted source interpretation", icon: <BrainCircuit /> }, { title: "MONITOR", copy: "Alerts + evidence + history", icon: <History /> }];
  return <SceneShell index={3} className="scene-solution"><div className="scene-content scene-content--center"><Eyebrow>THE SOLUTION</Eyebrow><div className="solution-word">THERMOS</div><h1>From raw thermal hotspots<br /><em>to explainable geospatial intelligence.</em></h1><div className="workflow">{steps.map((step, index) => <div key={step.title} className={`workflow-step ${index === 0 ? "workflow-step--hot" : ""}`}><div className="workflow-icon">{step.icon}</div><div><strong>{step.title}</strong><p>{step.copy}</p></div>{index < steps.length - 1 && <ArrowRight className="workflow-arrow" size={18} />}</div>)}</div></div><div className="scene-index">04 <span>/ 10</span></div></SceneShell>;
}

function ScenePipeline() {
  const sources = ["NASA FIRMS", "Satellite Imagery", "OpenStreetMap", "Land-Cover Data", "Industrial Context", "Historical Behaviour"];
  return <SceneShell index={4} className="scene-pipeline"><div className="scene-content scene-content--wide"><Eyebrow>HOW THERMOS THINKS</Eyebrow><div className="pipeline-layout"><div className="pipeline-sources">{sources.map((source, index) => <div key={source} className="pipeline-source" style={{ "--delay": `${index * 80}ms` } as React.CSSProperties}><span>{String(index + 1).padStart(2, "0")}</span>{source}<ArrowRight size={14} /></div>)}</div><div className="pipeline-engine"><div className="engine-grid" /><span className="engine-dot" /><div><small>CONTEXTUAL INFERENCE</small><strong>THERMOS<br />INTELLIGENCE ENGINE</strong></div></div><div className="pipeline-output">{["Likely Source", "Confidence", "Risk Level", "Historical Pattern"].map((output, index) => <div key={output}><span>{String(index + 1).padStart(2, "0")}</span><strong>{output}</strong><ArrowRight size={14} /></div>)}</div></div><div className="pipeline-note"><span>Context changes the signal.</span><span>Mock pipeline · FastAPI-ready</span></div></div><div className="scene-index">05 <span>/ 10</span></div></SceneShell>;
}

function SceneThinking() {
  return <SceneShell index={5} className="scene-thinking"><div className="scene-content scene-content--center"><div className="thought-bubble"><span className="thought-bubble__tail" /><p>“So you might be thinking...<br /><em>what are we actually doing differently?</em>”</p></div><div className="thinking-character"><span className="character-head" /><span className="character-body" /><span className="character-arm character-arm--left" /><span className="character-arm character-arm--right" /><span className="character-leg character-leg--left" /><span className="character-leg character-leg--right" /><span className="character-question">?</span></div><div className="scene-pause">A short pause before the evidence.</div></div><div className="scene-index">06 <span>/ 10</span></div></SceneShell>;
}

function SceneFeatures() {
  const [active, setActive] = useState(0);
  const features = [
    { number: "01", title: "THERMAL SOURCE CLASSIFICATION", copy: "Classify a thermal anomaly into likely sources, from industrial fire to gas flare, wildfire, crop burning, or unknown anomaly.", metric: "Likely source", value: "Industrial Fire", icon: <Flame /> },
    { number: "02", title: "GEOSPATIAL CONTEXT ENGINE", copy: "Combine nearby factories, refineries, roads, settlements, vegetation, and land cover to explain why a hotspot may exist.", metric: "Nearest refinery", value: "740 m", icon: <Factory /> },
    { number: "03", title: "PERSISTENT SOURCE INTELLIGENCE", copy: "Compare current thermal activity with historical observations to separate recurring operations from new events.", metric: "30-day recurrence", value: "72% of observations", icon: <History /> },
    { number: "04", title: "GEO-VERIFIED INCIDENT REPORT", copy: "Generate structured evidence with coordinates, context, satellite source, hotspot history, and classification result.", metric: "Evidence status", value: "Report ready", icon: <ShieldAlert /> },
  ];
  const current = features[active];
  return <SceneShell index={6} className="scene-features" ><div className="scene-content scene-content--wide"><div className="feature-heading"><Eyebrow>WHAT MAKES THERMOS DIFFERENT</Eyebrow><h1>WE DON'T JUST SHOW HOTSPOTS.<br /><em>WE EXPLAIN THEM.</em></h1><p>Turning satellite detections into actionable thermal intelligence.</p></div><div className="feature-layout"><div className="feature-visual"><div className="feature-visual__top"><span>THERMOS / EXPLAINABILITY LAYER</span><span>LIVE DEMO</span></div><div className="feature-radar"><div className="radar-ring radar-ring--one" /><div className="radar-ring radar-ring--two" /><div className="radar-cross" /><div className="radar-point" /><div className="radar-label radar-label--one">SIGNAL 00482</div><div className="radar-label radar-label--two">{current.metric.toUpperCase()}</div></div><div className="feature-visual__result"><div>{current.icon}<span>{current.metric}</span></div><strong>{current.value}</strong></div></div><div className="feature-selectors">{features.map((feature, index) => <button key={feature.number} type="button" className={index === active ? "is-active" : ""} onClick={() => setActive(index)}><span>{feature.number}</span><strong>{feature.title}</strong><ArrowRight size={16} /></button>)}<p className="feature-copy">{current.copy}</p></div></div></div><div className="scene-index">07 <span>/ 10</span></div></SceneShell>;
}

function SceneComparison() {
  return <SceneShell index={7} className="scene-comparison"><div className="scene-content scene-content--wide"><Eyebrow>THE DIFFERENCE IS THE CONTEXT</Eyebrow><div className="comparison-grid"><div className="comparison-side comparison-side--basic"><span className="comparison-kicker">A THERMAL MONITORING SYSTEM TELLS YOU:</span><div className="comparison-map comparison-map--basic"><span className="comparison-dot" /></div><h2>Thermal anomaly<br /><em>detected.</em></h2><div className="comparison-coordinate">28.6139 N · 77.2090 E</div></div><div className="comparison-divider"><span>VS</span></div><div className="comparison-side comparison-side--thermos"><span className="comparison-kicker">THERMOS TELLS YOU:</span><div className="thermos-result"><div className="result-icon"><Flame size={19} /></div><div><strong>Likely Industrial Fire</strong><span>92% confidence</span></div></div><div className="result-list"><div><span>Behaviour</span><strong>Abnormal detected</strong></div><div><span>Context</span><strong>Industrial zone · 420 m</strong></div><div><span>Exposure</span><strong>Population · Moderate</strong></div><div><span>Action</span><strong className="text-red">Alert recommended</strong></div></div></div></div></div><div className="scene-index">08 <span>/ 10</span></div></SceneShell>;
}

function SceneLaunch({ onLaunch }: { onLaunch: () => void }) {
  return <SceneShell index={8} className="scene-launch"><div className="scene-content scene-content--center"><div className="launch-word">NOW I THINK YOU'VE<br /><em>HEARD ENOUGH.</em></div><div className="launch-rule" /><p>Let's test the intelligence.</p><button type="button" className="button button--dark" onClick={onLaunch}>Launch THERMOS <ArrowRight size={17} /></button></div><div className="scene-index">09 <span>/ 10</span></div></SceneShell>;
}

function DashboardPreview({ onLaunch }: { onLaunch: () => void }) {
  return <SceneShell index={9} className="scene-preview"><div className="scene-preview__map"><ThermosMap hotspots={mockHotspots} selectedId={mockHotspots[0].id} onSelect={() => {}} /></div><div className="scene-preview__panel"><div className="preview-header"><ThermosLogo inverted /><span className="status-badge"><i /> LIVE PROTOTYPE</span></div><Eyebrow dark>THERMOS INTELLIGENCE PLATFORM</Eyebrow><h1>Now let's<br /><em>understand them.</em></h1><p>Explore the same signals with classification, geospatial context, historical evidence, and geo-fenced action.</p><button type="button" className="button button--light" onClick={onLaunch}>Open live map <ArrowRight size={17} /></button><div className="preview-meta"><span><strong>86</strong> critical</span><span><strong>324</strong> persistent</span></div></div><div className="scene-index scene-index--light">10 <span>/ 10</span></div></SceneShell>;
}

function WorldMapHero({ onScroll }: { onScroll: () => void }) {
  return <SceneShell index={0} className="scene-hero"><ThermosMap hotspots={mockHotspots} selectedId="" onSelect={() => {}} /><div className="hero-vignette" /><div className="hero-brand-panel"><div className="hero-brand-panel__top"><ThermosLogo inverted /><span className="hero-live"><i /> LIVE</span></div><p>THERMAL INTELLIGENCE SYSTEM</p><span className="hero-coordinates">GLOBAL FIELD VIEW · 2026.08.31</span></div><div className="hero-copy"><Eyebrow dark>GLOBAL THERMAL ACTIVITY</Eyebrow><h1>See the heat.<br /><em>Understand the source.</em></h1><p>Satellite-derived thermal anomalies · Prototype view</p><div className="hero-stats"><span><strong>1,284</strong> active signals</span><span><strong>86</strong> critical</span><span><strong>42</strong> industrial clusters</span></div></div><button type="button" className="scroll-cue" onClick={onScroll}><span>Scroll to investigate</span><ArrowDown size={17} /></button><div className="hero-note">NASA FIRMS / MOCK DATA<br />POINTS ARE REPRESENTATIVE</div><div className="scene-index scene-index--light">01 <span>/ 10</span></div></SceneShell>;
}

export default function Home() {
  const [, navigate] = useLocation();
  const [scene, setScene] = useState(0);
  const scrollToScene = (next: number) => {
    setScene(next);
    window.scrollTo({ top: next * window.innerHeight, behavior: "smooth" });
  };

  useEffect(() => {
    const onScroll = () => {
      const current = Math.max(0, Math.min(sceneCount - 1, Math.round(window.scrollY / Math.max(window.innerHeight, 1))));
      setScene(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const searchParams = new URLSearchParams(window.location.search);
    const sceneParam = searchParams.get("scene") || searchParams.get("slide");
    if (sceneParam !== null) {
      const target = parseInt(sceneParam, 10);
      if (!isNaN(target) && target >= 0 && target < sceneCount) {
        setTimeout(() => {
          scrollToScene(target);
        }, 120);
      }
    }

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const lightNav = scene > 0 && scene < 9;
  const goToDashboard = () => navigate("/intelligence");
  const sceneView = useMemo(() => {
    if (scene === 0) return <WorldMapHero onScroll={() => scrollToScene(1)} />;
    if (scene === 1) return <SceneProblem />;
    if (scene === 2) return <SceneUnknown />;
    if (scene === 3) return <SceneSolution />;
    if (scene === 4) return <ScenePipeline />;
    if (scene === 5) return <SceneThinking />;
    if (scene === 6) return <SceneFeatures />;
    if (scene === 7) return <SceneComparison />;
    if (scene === 8) return <SceneLaunch onLaunch={goToDashboard} />;
    return <DashboardPreview onLaunch={goToDashboard} />;
  }, [scene]);

  return (
    <div className="story-page">
      <Navbar
        light={lightNav}
        currentScene={scene}
        onSelectScene={scrollToScene}
        onLaunch={goToDashboard}
      />
      <div className="story-stage">
        <AnimatePresence mode="wait">{sceneView}</AnimatePresence>
      </div>
      <div className="story-scroll-space" aria-hidden="true">
        {Array.from({ length: sceneCount }, (_, index) => (
          <div key={index} />
        ))}
      </div>
      <div className="story-rail" aria-label="Story progress">
        {Array.from({ length: sceneCount }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to scene ${index + 1}`}
            className={scene === index ? "is-active" : ""}
            onClick={() => scrollToScene(index)}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
          </button>
        ))}
      </div>
      <div className="story-copyright">THERMOS / SIH26162 / 2026</div>
    </div>
  );
}
