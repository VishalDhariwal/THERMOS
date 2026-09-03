// Editorial Earth Observation — the homepage is a pinned presentation of one signal becoming intelligence.
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, CircleHelp, Crosshair, Database, Factory, Flame, History, Layers3, MapPinned, Satellite, ScanLine, ShieldAlert, ShieldCheck, Sparkles, Users, Wind, X } from "lucide-react";
import React, { cloneElement, Fragment, isValidElement, useEffect, useMemo, useState } from "react";
import { useLocation } from "wouter";
import { Navbar } from "../components/Navbar";
import { ThermosLogo } from "../components/ThermosLogo";
import { ThermosMap } from "../components/ThermosMap";
import { mockHotspots } from "../data/mockHotspots";

const sceneCount = 9;
const easeCurve = [0.16, 1, 0.3, 1] as const;
const exitEase = [0.7, 0, 0.84, 0] as const;

const sceneVariants: Variants = {
  initial: { opacity: 0, scale: 1.012 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: easeCurve } },
  exit: { opacity: 0, scale: 0.992, transition: { duration: 0.28, ease: exitEase } }
};

const headingVariants: Variants = {
  initial: { opacity: 0, y: 32, filter: "blur(5px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.65,
      ease: easeCurve,
      delay: 0.12,
    },
  },
  exit: {
    opacity: 0,
    y: -18,
    filter: "blur(3px)",
    transition: {
      duration: 0.22,
    },
  },
};

const subtitleVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeCurve,
      delay: 0.24,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.2,
    },
  },
};

const eyebrowVariants: Variants = {
  initial: { opacity: 0, y: 12, letterSpacing: "0.22em" },
  animate: {
    opacity: 1,
    y: 0,
    letterSpacing: "0.14em",
    transition: {
      duration: 0.5,
      ease: easeCurve,
      delay: 0.05,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.18,
    },
  },
};

const textLineVariants: Variants = {
  initial: { opacity: 0, y: 22, filter: "blur(4px)" },
  animate: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.62,
      ease: easeCurve,
      delay,
    },
  }),
  exit: {
    opacity: 0,
    y: -12,
    filter: "blur(2px)",
    transition: { duration: 0.2 },
  },
};

import { MagneticText as ZoomText } from "../components/MagneticProximity";


const staggerItemVariants: Variants = {
  initial: { opacity: 0, y: 16, filter: "blur(3px)", scale: 0.96 },
  animate: (index: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    scale: 1,
    transition: {
      duration: 0.52,
      ease: easeCurve,
      delay: 0.26 + index * 0.06,
    },
  }),
  exit: { opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.18 } },
};

const cornerBadgeVariants: Variants = {
  initial: { opacity: 0, scale: 0.88 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, delay: 0.4, ease: easeCurve },
  },
  exit: { opacity: 0, scale: 0.92, transition: { duration: 0.18 } },
};

const heroStatsVariants: Variants = {
  initial: { opacity: 0, y: 18, scale: 0.95 },
  animate: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: easeCurve,
      delay: 0.38 + custom * 0.09,
    },
  }),
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <motion.div
      className={`story-eyebrow ${dark ? "story-eyebrow--dark" : ""}`}
      variants={eyebrowVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ cursor: "default" }}
    >
      <span className="eyebrow-rule" />
      <span className="story-eyebrow__text">
        <ZoomText size="body">{children}</ZoomText>
      </span>
    </motion.div>
  );
}

function SceneShell({ index, children, className = "" }: { index: number; children: React.ReactNode; className?: string }) {
  return <motion.section key={index} className={`story-scene ${className}`} variants={sceneVariants} initial="initial" animate="animate" exit="exit">{children}</motion.section>;
}

function SceneProblem() {
  const chips = ["Industrial Fire", "Gas Flare", "Crop Burning", "Wildfire", "Mining Activity", "Persistent Industrial Heat"];
  return (
    <SceneShell index={1} className="scene-problem">
      <div className="scene-problem__texture" />
      <div className="scene-content scene-content--center">
        <Eyebrow>SMART INDIA HACKATHON 2026</Eyebrow>
        <motion.div
          className="scene-code"
          variants={eyebrowVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          whileHover={{ scale: 1.06, transition: { duration: 0.2, ease: easeCurve } }}
          style={{ cursor: "default" }}
        >
          SIH26162
        </motion.div>
        <motion.h1
          variants={headingVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <motion.span
            custom={0.12}
            variants={textLineVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ display: "block", cursor: "default" }}
          >
            <ZoomText>WE CAN DETECT THE HEAT.</ZoomText>
          </motion.span>
          <motion.span
            custom={0.22}
            variants={textLineVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ display: "block", cursor: "default" }}
          >
            <ZoomText><em>BUT DO WE KNOW WHAT IT IS?</em></ZoomText>
          </motion.span>
        </motion.h1>
        <motion.p
          className="scene-lede"
          variants={subtitleVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{ cursor: "default" }}
        >
          <ZoomText size="body">
            Satellite systems such as FIRMS detect thermal anomalies across the planet, but a hotspot alone does not explain its source.
          </ZoomText>
        </motion.p>
        <div className="signal-chips">
          {chips.map((chip, index) => (
            <motion.span
              key={chip}
              custom={index}
              variants={staggerItemVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              whileHover={{ scale: 1.08, y: -2, transition: { duration: 0.2 } }}
              className={`signal-chip ${index === 0 ? "is-hot" : ""}`}
            >
              <ZoomText size="body">{chip}</ZoomText>
            </motion.span>
          ))}
        </div>
        <motion.div
          className="scene-statement"
          variants={subtitleVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{ cursor: "default" }}
        >
          <motion.strong
            custom={0.36}
            variants={textLineVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ display: "block", cursor: "default" }}
          >
            <ZoomText size="body">Detection is only the beginning.</ZoomText>
          </motion.strong>
          <motion.span
            custom={0.46}
            variants={textLineVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ display: "block", cursor: "default" }}
          >
            <ZoomText size="body">Interpretation is the real challenge.</ZoomText>
          </motion.span>
        </motion.div>
      </div>
    </SceneShell>
  );
}

function SceneUnknown() {
  const [activeNode, setActiveNode] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, active: false });
  const questions = [
    { num: "01", q: "What caused it?" },
    { num: "02", q: "Is it normal?" },
    { num: "03", q: "Is it dangerous?" },
    { num: "04", q: "Has it happened before?" },
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setMousePos((prev) => ({ ...prev, active: false }));
  };

  return (
    <SceneShell index={2} className="scene-unknown">
      <div className="scene-content scene-content--center">
        <Eyebrow>THE GAP BETWEEN SIGNAL AND SITUATION</Eyebrow>

        <motion.h1
          variants={headingVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="scene-unknown-title"
        >
          <motion.span
            custom={0.12}
            variants={textLineVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ display: "block", cursor: "default" }}
          >
            <ZoomText>A coordinate is</ZoomText>
          </motion.span>
          <motion.span
            custom={0.22}
            variants={textLineVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ display: "block", cursor: "default" }}
          >
            <ZoomText><em>not intelligence.</em></ZoomText>
          </motion.span>
        </motion.h1>

        <div
          className="signal-flow"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {mousePos.active && (
            <div
              className="signal-flow-cursor-glow"
              style={{
                left: `${mousePos.x}px`,
                top: `${mousePos.y}px`,
              }}
            />
          )}

          <motion.div
            custom={0}
            variants={staggerItemVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className={`flow-node flow-node--satellite ${activeNode === 0 ? "is-active" : ""}`}
            onMouseEnter={() => setActiveNode(0)}
            onMouseLeave={() => setActiveNode(null)}
            whileHover={{ scale: 1.07, y: -3, transition: { duration: 0.2 } }}
          >
            <div className="flow-icon-wrap">
              <div className="flow-node-glow flow-node-glow--satellite" />
              <span className="flow-icon">
                <Satellite size={38} strokeWidth={1.2} />
              </span>
              <span className="flow-radar-pulse" />
            </div>
            <motion.span custom={0.15} variants={textLineVariants}>
              <ZoomText size="body">SATELLITE</ZoomText>
            </motion.span>
            <small className="flow-node-tag">TELEMETRY · 01</small>
          </motion.div>

          <div className="flow-line flow-line--one">
            <div className="flow-line-track" />
            <div className="flow-line-pulse flow-line-pulse--emerald" />
            <div className="flow-line-pulse flow-line-pulse--emerald flow-line-pulse--delay" />
          </div>

          <motion.div
            custom={1}
            variants={staggerItemVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className={`flow-node flow-node--hot ${activeNode === 1 ? "is-active" : ""}`}
            onMouseEnter={() => setActiveNode(1)}
            onMouseLeave={() => setActiveNode(null)}
            whileHover={{ scale: 1.09, y: -3, transition: { duration: 0.2 } }}
          >
            <div className="flow-icon-wrap">
              <div className="flow-node-glow flow-node-glow--hot" />
              <div className="thermal-ripple-ring thermal-ripple-ring--1" />
              <div className="thermal-ripple-ring thermal-ripple-ring--2" />
              <span className="flow-icon">
                <span className="hotspot-core" />
              </span>
            </div>
            <motion.span custom={0.25} variants={textLineVariants}>
              <ZoomText size="body">THERMAL SIGNAL</ZoomText>
            </motion.span>
            <small className="flow-node-tag">INFRARED ANOMALY</small>
          </motion.div>

          <div className="flow-line flow-line--two">
            <div className="flow-line-track" />
            <div className="flow-line-pulse flow-line-pulse--red" />
            <div className="flow-line-pulse flow-line-pulse--red flow-line-pulse--delay" />
          </div>

          <motion.div
            custom={2}
            variants={staggerItemVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className={`flow-node flow-node--unknown ${activeNode === 2 ? "is-active" : ""}`}
            onMouseEnter={() => setActiveNode(2)}
            onMouseLeave={() => setActiveNode(null)}
            whileHover={{ scale: 1.07, y: -3, transition: { duration: 0.2 } }}
          >
            <div className="flow-icon-wrap">
              <div className="flow-node-glow flow-node-glow--unknown" />
              <span className="flow-icon">
                <CircleHelp size={44} strokeWidth={1.1} />
              </span>
              <span className="unknown-radar-pulse" />
            </div>
            <motion.span custom={0.35} variants={textLineVariants}>
              <ZoomText size="body">UNKNOWN</ZoomText>
            </motion.span>
            <small className="flow-node-tag">THE GAP IN CONTEXT</small>
          </motion.div>
        </div>

        <div className="unknown-query-strip">
          {questions.map((item, index) => (
            <motion.div
              key={item.num}
              custom={index}
              variants={staggerItemVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              whileHover={{ scale: 1.04, y: -2 }}
              className="unknown-query-pill"
            >
              <span className="unknown-query-pill__num">{item.num}</span>
              <span className="unknown-query-pill__text">
                <ZoomText size="body">{item.q}</ZoomText>
              </span>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="scene-unknown-lede"
          variants={subtitleVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{ cursor: "default" }}
        >
          <ZoomText size="body">
            Without geospatial context, even a millimeter-precise satellite detection remains only a question.
          </ZoomText>
        </motion.p>
      </div>
    </SceneShell>
  );
}

function SceneSolution() {
  const steps = [
    { title: "DETECT", copy: "Satellite thermal anomaly", icon: <ScanLine /> },
    { title: "CONTEXTUALIZE", copy: "Land use + industry + surroundings", icon: <MapPinned /> },
    { title: "CLASSIFY", copy: "AI-assisted source interpretation", icon: <BrainCircuit /> },
    { title: "MONITOR", copy: "Alerts + evidence + history", icon: <History /> }
  ];
  return (
    <SceneShell index={3} className="scene-solution">
      <div className="scene-content scene-content--center">
        <Eyebrow>THE SOLUTION</Eyebrow>
        <motion.div
          className="solution-word"
          variants={headingVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          whileHover={{ scale: 1.035, transition: { duration: 0.25, ease: easeCurve } }}
          style={{ cursor: "default" }}
        >
          <ZoomText>SANKET</ZoomText>
        </motion.div>
        <motion.h1
          variants={headingVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <motion.span
            custom={0.12}
            variants={textLineVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ display: "block", cursor: "default" }}
          >
            <ZoomText>From raw thermal hotspots</ZoomText>
          </motion.span>
          <motion.span
            custom={0.22}
            variants={textLineVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ display: "block", cursor: "default" }}
          >
            <ZoomText><em>to explainable geospatial intelligence.</em></ZoomText>
          </motion.span>
        </motion.h1>
        <div className="workflow">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              custom={index}
              variants={staggerItemVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              whileHover={{ scale: 1.04, y: -2 }}
              className={`workflow-step ${index === 0 ? "workflow-step--hot" : ""}`}
            >
              <div className="workflow-icon">{step.icon}</div>
              <div>
                <strong><ZoomText size="body">{step.title}</ZoomText></strong>
                <p><ZoomText size="body">{step.copy}</ZoomText></p>
              </div>
              {index < steps.length - 1 && <ArrowRight className="workflow-arrow" size={18} />}
            </motion.div>
          ))}
        </div>
      </div>
    </SceneShell>
  );
}

function ScenePipeline() {
  const sources = [
    { num: "01", name: "NASA FIRMS Telemetry" },
    { num: "02", name: "Satellite Optical & SAR" },
    { num: "03", name: "OpenStreetMap Infrastructure" },
    { num: "04", name: "Copernicus Surface Fuel" },
    { num: "05", name: "Industrial Flare Baselines" },
    { num: "06", name: "Historical Recurrence" },
  ];

  const outputs = [
    { num: "01", name: "Likely Source Classification" },
    { num: "02", name: "Bayesian Confidence Score" },
    { num: "03", name: "Population & Asset Risk" },
    { num: "04", name: "Historical Thermal Deviation" },
  ];

  return (
    <SceneShell index={4} className="scene-pipeline">
      <div className="scene-content scene-content--center">
        <Eyebrow>HOW SANKET THINKS</Eyebrow>

        <motion.h1
          variants={headingVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <motion.span
            custom={0.12}
            variants={textLineVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ display: "block", cursor: "default" }}
          >
            <ZoomText>Six layers of context.</ZoomText>
          </motion.span>
          <motion.span
            custom={0.22}
            variants={textLineVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ display: "block", cursor: "default" }}
          >
            <ZoomText><em>One explainable inference.</em></ZoomText>
          </motion.span>
        </motion.h1>

        <div className="pipeline-flow">
          <div className="pipeline-flow__col">
            <div className="pipeline-flow__col-header">
              <ZoomText>INGESTION SOURCES</ZoomText>
            </div>
            {sources.map((source, index) => (
              <motion.div
                key={source.num}
                custom={index}
                variants={staggerItemVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                whileHover={{ scale: 1.03, x: 2 }}
                className="pipeline-pill"
              >
                <span className="pipeline-pill__num">{source.num}</span>
                <span className="pipeline-pill__name">
                  <ZoomText size="body">{source.name}</ZoomText>
                </span>
              </motion.div>
            ))}
          </div>

          <div className="pipeline-flow__conduit">
            <div className="pipeline-conduit-line" />
            <div className="pipeline-conduit-pulse pipeline-conduit-pulse--emerald" />
          </div>

          <motion.div
            variants={staggerItemVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="pipeline-flow__engine"
          >
            <div className="engine-grid" />
            <div className="engine-radar-ring" />
            <div className="engine-core-icon">
              <Sparkles size={22} />
            </div>
            <strong className="engine-title">
              <ZoomText>SANKET ENGINE</ZoomText>
            </strong>
            <span className="engine-sub">
              <ZoomText>CONTEXTUAL SYNTHESIS</ZoomText>
            </span>
            <div className="engine-status-tag">
              <span className="engine-status-dot" />
              <span><ZoomText>REAL-TIME · 42ms</ZoomText></span>
            </div>
          </motion.div>

          <div className="pipeline-flow__conduit">
            <div className="pipeline-conduit-line" />
            <div className="pipeline-conduit-pulse pipeline-conduit-pulse--red" />
          </div>

          <div className="pipeline-flow__col">
            <div className="pipeline-flow__col-header">
              <ZoomText>EXPLAINED OUTPUTS</ZoomText>
            </div>
            {outputs.map((output, index) => (
              <motion.div
                key={output.num}
                custom={index}
                variants={staggerItemVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                whileHover={{ scale: 1.03, x: -2 }}
                className="pipeline-pill pipeline-pill--output"
              >
                <span className="pipeline-pill__num pipeline-pill__num--out">{output.num}</span>
                <span className="pipeline-pill__name">
                  <ZoomText size="body">{output.name}</ZoomText>
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.p
          className="pipeline-centered-lede"
          variants={subtitleVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{ cursor: "default" }}
        >
          <ZoomText size="body">
            Context changes the signal — turning isolated satellite heat into verified, actionable intelligence.
          </ZoomText>
        </motion.p>
      </div>
    </SceneShell>
  );
}

function SceneThinking() {
  return (
    <SceneShell index={5} className="scene-thinking">
      <div className="scene-content scene-content--center">
        <div className="thought-bubble">
          <span className="thought-bubble__tail" />
          <motion.p
            variants={headingVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <motion.span
              custom={0.12}
              variants={textLineVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              style={{ display: "block", cursor: "default" }}
            >
              <ZoomText>“So you might be thinking...</ZoomText>
            </motion.span>
            <motion.span
              custom={0.24}
              variants={textLineVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              style={{ display: "block", cursor: "default" }}
            >
              <ZoomText><em>what are we actually doing differently?</em>”</ZoomText>
            </motion.span>
          </motion.p>
        </div>
        <motion.div
          className="thinking-character"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.6, delay: 0.3, ease: easeCurve }}
        >
          <span className="character-head" />
          <span className="character-body" />
          <span className="character-arm character-arm--left" />
          <span className="character-arm character-arm--right" />
          <span className="character-leg character-leg--left" />
          <span className="character-leg character-leg--right" />
          <span className="character-question">?</span>
        </motion.div>
        <motion.div
          className="scene-pause"
          variants={subtitleVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{ cursor: "default" }}
        >
          <ZoomText size="body">A short pause before the evidence.</ZoomText>
        </motion.div>
      </div>
    </SceneShell>
  );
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
  return (
    <SceneShell index={6} className="scene-features">
      <div className="scene-content scene-content--wide">
        <div className="feature-heading">
          <Eyebrow>WHAT MAKES SANKET DIFFERENT</Eyebrow>
          <motion.h1
            variants={headingVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <motion.span
              custom={0.12}
              variants={textLineVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              style={{ display: "block", cursor: "default" }}
            >
              <ZoomText>WE DON'T JUST SHOW HOTSPOTS.</ZoomText>
            </motion.span>
            <motion.span
              custom={0.22}
              variants={textLineVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              style={{ display: "block", cursor: "default" }}
            >
              <ZoomText><em>WE EXPLAIN THEM.</em></ZoomText>
            </motion.span>
          </motion.h1>
          <motion.p
            variants={subtitleVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ cursor: "default" }}
          >
            <ZoomText size="body">
              Turning satellite detections into actionable thermal intelligence.
            </ZoomText>
          </motion.p>
        </div>
        <div className="feature-layout">
          <motion.div
            className="feature-visual"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6, delay: 0.25, ease: easeCurve }}
          >
            <div className="feature-visual__top">
              <motion.span variants={eyebrowVariants} initial="initial" animate="animate" exit="exit">
                <ZoomText>SANKET / EXPLAINABILITY LAYER</ZoomText>
              </motion.span>
              <motion.span variants={eyebrowVariants} initial="initial" animate="animate" exit="exit">
                <ZoomText>LIVE DEMO</ZoomText>
              </motion.span>
            </div>
            <div className="feature-radar">
              <div className="radar-ring radar-ring--one" />
              <div className="radar-ring radar-ring--two" />
              <div className="radar-cross" />
              <div className="radar-point" />
              <div className="radar-label radar-label--one">
                <ZoomText>SIGNAL 00482</ZoomText>
              </div>
              <div className="radar-label radar-label--two">
                <ZoomText>{current.metric.toUpperCase()}</ZoomText>
              </div>
            </div>
            <motion.div
              key={current.metric}
              className="feature-visual__result"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: easeCurve }}
            >
              <div>
                {current.icon}
                <span><ZoomText>{current.metric}</ZoomText></span>
              </div>
              <strong><ZoomText>{current.value}</ZoomText></strong>
            </motion.div>
          </motion.div>
          <div className="feature-selectors">
            {features.map((feature, index) => (
              <motion.button
                key={feature.number}
                custom={index}
                variants={staggerItemVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                type="button"
                className={index === active ? "is-active" : ""}
                onClick={() => setActive(index)}
                whileHover={{ scale: 1.02, x: 4, transition: { duration: 0.18 } }}
                whileTap={{ scale: 0.98 }}
              >
                <span><ZoomText>{feature.number}</ZoomText></span>
                <strong><ZoomText>{feature.title}</ZoomText></strong>
                <ArrowRight size={16} />
              </motion.button>
            ))}
            <motion.p
              key={active}
              className="feature-copy"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: easeCurve }}
            >
              <ZoomText size="body">{current.copy}</ZoomText>
            </motion.p>
          </div>
        </div>
      </div>
    </SceneShell>
  );
}

function SceneComparison() {
  return (
    <SceneShell index={7} className="scene-comparison">
      <div className="scene-content scene-content--center">
        <Eyebrow>THE DIFFERENCE IS THE CONTEXT</Eyebrow>

        <motion.h1
          variants={headingVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="scene-comparison-title"
        >
          <motion.span
            custom={0.12}
            variants={textLineVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ display: "block", cursor: "default" }}
          >
            <ZoomText>From isolated thermal anomaly</ZoomText>
          </motion.span>
          <motion.span
            custom={0.22}
            variants={textLineVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ display: "block", cursor: "default" }}
          >
            <ZoomText><em>to verified operational decision.</em></ZoomText>
          </motion.span>
        </motion.h1>

        <div className="comparison-deck">
          {/* Left: Conventional System */}
          <motion.div
            className="comparison-card comparison-card--conventional"
            variants={staggerItemVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            whileHover={{ scale: 1.015, transition: { duration: 0.2 } }}
          >
            <div className="comparison-card__header">
              <span className="comparison-card__tag">
                <ZoomText>CONVENTIONAL MONITORING</ZoomText>
              </span>
              <span className="comparison-card__coord">
                <ZoomText>28.6139° N · 77.2090° E</ZoomText>
              </span>
            </div>

            <div className="comparison-card__hero">
              <div className="comparison-card__dot comparison-card__dot--raw" />
              <div>
                <strong className="comparison-card__headline">
                  <ZoomText size="body">Thermal anomaly detected</ZoomText>
                </strong>
                <span className="comparison-card__sub">
                  <ZoomText>RAW INFRARED PIXEL</ZoomText>
                </span>
              </div>
            </div>

            <div className="comparison-rows">
              <div className="comparison-row">
                <span className="comparison-row__label"><ZoomText>Source</ZoomText></span>
                <span className="comparison-row__val comparison-row__val--dim"><ZoomText>Unknown</ZoomText></span>
              </div>
              <div className="comparison-row">
                <span className="comparison-row__label"><ZoomText>Context</ZoomText></span>
                <span className="comparison-row__val comparison-row__val--dim"><ZoomText>Not analyzed</ZoomText></span>
              </div>
              <div className="comparison-row">
                <span className="comparison-row__label"><ZoomText>Exposure</ZoomText></span>
                <span className="comparison-row__val comparison-row__val--dim"><ZoomText>Unassessed</ZoomText></span>
              </div>
              <div className="comparison-row">
                <span className="comparison-row__label"><ZoomText>Next Step</ZoomText></span>
                <span className="comparison-row__val comparison-row__val--dim"><ZoomText>Manual investigation required</ZoomText></span>
              </div>
            </div>
          </motion.div>

          {/* Center VS Badge */}
          <div className="comparison-vs-wrap">
            <span className="comparison-vs-badge"><ZoomText>VS</ZoomText></span>
          </div>

          {/* Right: SANKET System */}
          <motion.div
            className="comparison-card comparison-card--sanket"
            variants={staggerItemVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            whileHover={{ scale: 1.015, transition: { duration: 0.2 } }}
          >
            <div className="comparison-card__header">
              <span className="comparison-card__tag comparison-card__tag--sanket">
                <span className="sanket-tag-dot" />
                <ZoomText>SANKET INTELLIGENCE</ZoomText>
              </span>
              <span className="comparison-card__badge-green">
                <ZoomText>92% CONFIDENCE</ZoomText>
              </span>
            </div>

            <div className="comparison-card__hero">
              <div className="comparison-card__icon-wrap">
                <Flame size={18} />
              </div>
              <div>
                <strong className="comparison-card__headline comparison-card__headline--sanket">
                  <ZoomText size="body">Likely Industrial Fire</ZoomText>
                </strong>
                <span className="comparison-card__sub comparison-card__sub--sanket">
                  <ZoomText>EXPLAINABLE GEO-VERIFIED INCIDENT</ZoomText>
                </span>
              </div>
            </div>

            <div className="comparison-rows">
              <div className="comparison-row">
                <span className="comparison-row__label"><ZoomText>Behaviour</ZoomText></span>
                <span className="comparison-row__val"><ZoomText>Abnormal thermal spike (+4.2σ)</ZoomText></span>
              </div>
              <div className="comparison-row">
                <span className="comparison-row__label"><ZoomText>Context</ZoomText></span>
                <span className="comparison-row__val"><ZoomText>Industrial zone · Refinery 420m</ZoomText></span>
              </div>
              <div className="comparison-row">
                <span className="comparison-row__label"><ZoomText>Exposure</ZoomText></span>
                <span className="comparison-row__val"><ZoomText>Moderate population perimeter</ZoomText></span>
              </div>
              <div className="comparison-row">
                <span className="comparison-row__label"><ZoomText>Action</ZoomText></span>
                <span className="comparison-row__val comparison-row__val--alert"><ZoomText>Alert recommended</ZoomText></span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.p
          className="scene-comparison-lede"
          variants={subtitleVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{ cursor: "default" }}
        >
          <ZoomText size="body">
            A single coordinate leaves teams guessing. SANKET layers spatial, industrial, and historical telemetry so responders act instantly.
          </ZoomText>
        </motion.p>
      </div>
    </SceneShell>
  );
}

function SceneAbout({ onLaunch }: { onLaunch: () => void }) {
  const pillars = [
    { icon: <Satellite size={18} />, title: "Satellite-derived signals", copy: "NASA FIRMS-inspired mock observations keep the experience grounded in remote sensing." },
    { icon: <Database size={18} />, title: "FastAPI-ready service layer", copy: "Mock responses mirror replaceable endpoints for hotspots, classification, reports, and alerts." },
    { icon: <ShieldCheck size={18} />, title: "Evidence over theater", copy: "Every dashboard interaction is designed to surface context, confidence, and response value." },
    { icon: <Crosshair size={18} />, title: "Geo-verified by design", copy: "Coordinates, recurrence, nearby context, and risk stay visible in one operational reading." },
  ];

  return (
    <SceneShell index={8} className="scene-about">
      <div className="scene-content scene-content--wide">
        <motion.div
          className="about-kicker"
          variants={eyebrowVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <span className="eyebrow-rule" /> <ZoomText>SIH26162 · SMART INDIA HACKATHON 2026</ZoomText>
        </motion.div>
        <div className="about-grid">
          <div>
            <motion.h1
              variants={headingVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <motion.span
                custom={0.12}
                variants={textLineVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                style={{ display: "block", cursor: "default" }}
              >
                <ZoomText>From detection</ZoomText>
              </motion.span>
              <motion.span
                custom={0.22}
                variants={textLineVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                style={{ display: "block", cursor: "default" }}
              >
                <ZoomText><em>to interpretation.</em></ZoomText>
              </motion.span>
            </motion.h1>
            <motion.p
              className="about-lede"
              variants={subtitleVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              style={{ cursor: "default" }}
            >
              <ZoomText size="body">
                SANKET is a frontend prototype for explainable thermal intelligence: a system that combines satellite hotspot data, geospatial context, and historical behaviour to help teams understand what a signal means.
              </ZoomText>
            </motion.p>
            <motion.button
              type="button"
              onClick={onLaunch}
              className="button button--green"
              variants={staggerItemVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Open intelligence map <ArrowUpRight size={17} />
            </motion.button>
            <motion.div
              className="about-footnote"
              variants={subtitleVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <span><ZoomText>FIELD NOTE 01</ZoomText></span>
              <strong><ZoomText size="body">Context changes the signal.</ZoomText></strong>
            </motion.div>
          </div>
          <div className="about-side">
            <motion.div
              className="about-observation"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6, delay: 0.25, ease: easeCurve }}
            >
              <div className="about-observation__top">
                <span><span className="status-dot" /> <ZoomText>REMOTE-SENSING REFERENCE</ZoomText></span>
                <span><ZoomText>28.6139 N / 77.2090 E</ZoomText></span>
              </div>
              <div className="about-observation__map">
                <img
                  src="/manus-storage/thermos-earth-texture_d0260fcd.jpg"
                  alt="Muted satellite texture with coordinate annotations"
                />
                <div className="observation-grid" />
                <span className="observation-crosshair"><i /></span>
                <span className="observation-point observation-point--one" />
                <span className="observation-point observation-point--two" />
                <span className="observation-tag observation-tag--one"><ZoomText>SIGNAL 00482</ZoomText></span>
                <span className="observation-tag observation-tag--two"><ZoomText>INDUSTRIAL CONTEXT</ZoomText></span>
              </div>
              <div className="about-observation__bottom">
                <span><Layers3 size={13} /> <ZoomText>EVIDENCE LAYER</ZoomText></span>
                <span><ZoomText>INDEX / 01</ZoomText></span>
              </div>
            </motion.div>
            <div className="about-notes">
              {pillars.map((note, idx) => (
                <motion.div
                  key={note.title}
                  custom={idx}
                  variants={staggerItemVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  whileHover={{ scale: 1.03, y: -2, transition: { duration: 0.2 } }}
                >
                  {note.icon}
                  <span className="about-note__title"><ZoomText>{note.title}</ZoomText></span>
                  <p><ZoomText size="body">{note.copy}</ZoomText></p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SceneShell>
  );
}

function WorldMapHero({ onScroll }: { onScroll: () => void }) {
  const stats = [
    { value: "1,284", label: "active signals", isAlert: false },
    { value: "86", label: "critical", isAlert: true },
    { value: "42", label: "industrial clusters", isAlert: false },
  ];

  return (
    <SceneShell index={0} className="scene-hero">
      <ThermosMap hotspots={mockHotspots} selectedId="" onSelect={() => {}} />
      <motion.div
        className="hero-vignette"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.9 }}
      />
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.55, delay: 0.08, ease: easeCurve }}
        className="hero-telemetry-badge hero-telemetry-badge--top-right"
      >
        <span className="telemetry-radar-dot">
          <span className="telemetry-radar-ring" />
        </span>
        <span><ZoomText>LIVE THERMAL TELEMETRY</ZoomText></span>
      </motion.div>

      <div className="hero-copy">
        <Eyebrow dark>THERMAL ACTIVITY</Eyebrow>

        <motion.h1
          variants={headingVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <motion.span
            initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.65, ease: easeCurve, delay: 0.12 }}
            style={{ display: "block", cursor: "default" }}
          >
            <ZoomText>See the heat.</ZoomText>
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.65, ease: easeCurve, delay: 0.22 }}
            style={{ display: "block", cursor: "default" }}
          >
            <ZoomText><em>Understand the source.</em></ZoomText>
          </motion.span>
        </motion.h1>

        <motion.p
          variants={subtitleVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{ cursor: "default" }}
        >
          <ZoomText size="body">Satellite-derived thermal anomalies</ZoomText>
        </motion.p>

        <div className="hero-stats">
          {stats.map((stat, idx) => (
            <motion.span
              key={stat.label}
              custom={idx}
              variants={heroStatsVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              whileHover={{ scale: 1.05, y: -2, transition: { duration: 0.2 } }}
              style={{ cursor: "default" }}
            >
              <strong className={stat.isAlert ? "text-red" : ""}>
                <ZoomText>{stat.value}</ZoomText>
              </strong>{" "}
              <ZoomText>{stat.label}</ZoomText>
            </motion.span>
          ))}
        </div>
      </div>

      <motion.button
        type="button"
        className="scroll-cue"
        onClick={onScroll}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.6, delay: 0.65, ease: easeCurve }}
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <span><ZoomText>Scroll to investigate</ZoomText></span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown size={17} />
        </motion.div>
      </motion.button>

      <motion.div
        className="hero-note"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 0.65, x: 0 }}
        exit={{ opacity: 0, x: 15 }}
        transition={{ duration: 0.6, delay: 0.72, ease: easeCurve }}
      >
        <ZoomText>NASA FIRMS / MOCK DATA</ZoomText><br /><ZoomText>POINTS ARE REPRESENTATIVE</ZoomText>
      </motion.div>
    </SceneShell>
  );
}

export default function Home() {
  const [, navigate] = useLocation();
  const [scene, setScene] = useState(0);
  const scrollToScene = (next: number) => {
    setScene(next);
    window.scrollTo({ top: next * window.innerHeight, behavior: "smooth" });
    const url = next === 0 ? "/" : `/?scene=${next}`;
    window.history.replaceState(null, "", url);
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

  const lightNav = scene > 0 && scene < 8;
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
    return <SceneAbout onLaunch={goToDashboard} />;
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
            <span className="story-rail__tick zoom-tick" />
            <span className="story-rail__num"><ZoomText>{String(index + 1).padStart(2, "0")}</ZoomText></span>
          </button>
        ))}
      </div>
    </div>
  );
}
