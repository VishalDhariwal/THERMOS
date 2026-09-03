# THERMOS — Thermal Earth-Observation Remote Monitoring & Operational System

<div align="center">

[![Smart India Hackathon 2026](https://img.shields.io/badge/SIH-2026%20Problem%20SIH26162-173F32?style=for-the-badge&logo=satellite&logoColor=white)](https://sih.gov.in/)
[![React 19](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-A32621?style=for-the-badge)](LICENSE)

**"Context changes the signal. Detection is only the beginning; interpretation is intelligence."**

</div>

---

## 🛰️ Executive Overview

Satellite earth-observation systems such as **NASA FIRMS** (Fire Information for Resource Management System) detect thousands of thermal anomalies daily across the globe. However, a single raw latitude/longitude coordinate with a temperature reading cannot answer vital operational questions:

- **What actually caused the heat?** (Is it an industrial flare, an uncontained factory blaze, crop stubble burning, or an encroaching wildfire?)
- **Is this behavior normal or anomalous?** (Has this point emitted thermal signatures consistently for months, or is it an unexpected spike?)
- **Who and what is at risk?** (Are there nearby residential settlements, storage tanks, or critical infrastructure?)

**THERMOS** solves this problem by fusing multi-satellite remote sensing feeds with multi-layer geospatial context (OpenStreetMap, industrial zoning, land-cover databases, road networks) and historical temporal baselines. The result is **explainable, geo-verified thermal intelligence** built for disaster response teams, environmental analysts, and industrial safety operators.

---

## ✨ Key Features & Operational Capabilities

### 1. 🔍 Explainable AI Source Classification
Automatically classifies detected thermal anomalies into distinct, actionable categories:
- **Industrial Fire:** High thermal deviation in manufacturing/storage zones.
- **Gas Flare:** Consistent high-temperature point in refinery or petrochemical corridors.
- **Wildfire:** Large-scale heat fronts detected in dense forest canopy.
- **Crop Burning:** Seasonal, clustered agricultural residue burning.
- **Persistent Heat:** Predictable, recurring heat signatures (e.g., smelting furnaces, open-pit mines).
- **Unknown Anomaly:** Unverified or unclassified thermal signatures flagged for manual inspection.

### 2. 🗺️ Multi-Sensor Satellite Feeds
Ingests and standardizes data from leading earth-observation satellite instruments:
- **VIIRS S-NPP & NOAA-20 / NOAA-21** (High spatial resolution at 375m)
- **MODIS Terra & Aqua** (Long-term thermal anomaly tracking at 1km)

### 3. 🏭 Geospatial Context Fusion
Calculates instant proximity metrics to surrounding topological features:
- Nearest refinery, petrochemical facility, or steel plant
- Proximity to residential settlements and population centers
- Distance to major transport corridors and logistics lifelines
- Surrounding vegetation density and land-cover classification

### 4. 📈 30-Day Temporal Deviation & Historical Baselines
- Tracks 30-day thermal intensity curves (in Kelvin).
- Distinguishes **persistent operational heat** (e.g., normal industrial flares) from **abnormal sudden surges** (e.g., accidental fires).

### 5. 🎯 Dynamic Geo-Fencing & Population Exposure Estimator
- Configure response radii (**1 km to 25 km**) around any detected hotspot.
- Automatically calculates estimated settlements at risk and assigns alert response priorities.

### 6. 📋 Geo-Verified Incident Reports
- Generates standardized incident briefs containing coordinates, satellite source, AI confidence score, risk level, contextual entities, and verification summaries.

### 7. ⏱️ 24-Hour Timeline Scrubber & Live Playback
- Interactive timeline playback allowing operators to inspect the temporal progression of thermal detections throughout the observation window.

### 8. 🎨 Editorial Earth Observation Interface
- **Story Mode (Homepage):** A pinned 10-scene interactive narrative designed with Swiss cartographic typography, satellite graticules, and instrument-inspired UI.
- **Operational Console (`/intelligence`):** Full-screen geospatial dashboard with interactive signal inspection, collapsible multi-layer filters, and quick-action drawers.

---

## 🏛️ System Architecture

```mermaid
flowchart TB
    subgraph SENSORS ["1. Satellite Data Sources"]
        VIIRS["VIIRS (S-NPP, NOAA-20/21)"]
        MODIS["MODIS (Terra, Aqua)"]
        FIRMS["NASA FIRMS Ingestion"]
    end

    subgraph GIS ["2. Contextual Data Ingestion"]
        OSM["OpenStreetMap (Settlements, Roads)"]
        IND["Industrial & Energy Infrastructure"]
        LC["Land Cover & Vegetation Density"]
    end

    subgraph ENGINE ["3. THERMOS Intelligence Engine"]
        SPATIAL["Spatial Correlation & Proximity"]
        HIST["30-Day Thermal Baseline & Recurrence"]
        AI["Explainable AI Classification Model"]
    end

    subgraph INTERFACE ["4. Presentation Layer"]
        MAP["Interactive World Map & Hotspot Canvas"]
        DRAWER["Telemetry & Evidence Drawer"]
        GEOFENCE["Geo-Fence & Exposure Calculator"]
        REPORT["Geo-Verified Incident Report"]
    end

    VIIRS --> FIRMS
    MODIS --> FIRMS
    FIRMS --> ENGINE
    OSM --> SPATIAL
    IND --> SPATIAL
    LC --> SPATIAL
    SPATIAL --> AI
    HIST --> AI
    AI --> MAP
    AI --> DRAWER
    AI --> GEOFENCE
    AI --> REPORT
```

---

## 📁 Repository Structure

```
thermos/
├── client/                     # Frontend Application (React 19 + TypeScript + Vite)
│   ├── index.html              # HTML shell
│   ├── public/                 # Static assets and debug utilities
│   └── src/
│       ├── components/         # Shared UI components
│       │   ├── ui/             # Radix UI primitives (dialogs, tabs, sliders, etc.)
│       │   ├── Navbar.tsx      # Application header & navigation
│       │   ├── ThermosLogo.tsx # Custom brand mark & typography
│       │   └── ThermosMap.tsx  # Interactive keyless thermal canvas map
│       ├── contexts/           # React contexts (e.g., ThemeContext)
│       ├── data/               # Geospatial mock datasets
│       │   └── mockHotspots.ts # Curated global & regional thermal detections
│       ├── hooks/              # Custom React hooks (useMobile, usePersistFn, etc.)
│       ├── lib/                # Utility helpers (clsx, tailwind-merge)
│       ├── pages/              # Application Views / Routes
│       │   ├── Home.tsx         # 10-scene interactive earth-observation story
│       │   ├── Intelligence.tsx # Operational intelligence dashboard & telemetry
│       │   ├── About.tsx        # Technical briefing & remote-sensing references
│       │   └── NotFound.tsx     # 404 handler
│       ├── services/           # Data & API abstraction layer
│       │   ├── api.ts          # Unified API service with FastAPI toggle
│       │   └── mockApi.ts      # Client-side simulation of backend endpoints
│       ├── types/              # Domain TypeScript definitions
│       │   └── hotspot.ts      # Hotspot, RiskLevel, Classification interfaces
│       ├── index.css           # Core design system & theme variables
│       └── main.tsx            # React application entry point
├── server/                     # Node.js / Express.js Production Server
│   └── index.ts                # Production static file server & route fallback
├── ideas.md                    # Visual philosophy & design direction document
├── package.json                # Project scripts and dependencies
├── tsconfig.json               # TypeScript compiler configuration
└── vite.config.ts              # Vite configuration with aliases & debug collector
```

---

## 🚀 Getting Started & How to Run

### Prerequisites

Ensure you have the following installed on your machine:
- **Node.js**: Version `18.x`, `20.x`, or `22.x+` (Node 24 supported)
- **Package Manager**: `npm` (bundled with Node.js) or `pnpm`

Check your Node.js and npm versions:
```bash
node -v
npm -v
```

---

### Step 1: Clone or Navigate to the Repository

```bash
cd /path/to/thermos
```

---

### Step 2: Install Dependencies

Using `npm`:
```bash
npm install
```

*(Optional: If using `pnpm`)*:
```bash
pnpm install
```

---

### Step 3: Run the Development Server

Start Vite in local development mode:
```bash
npm run dev
```

Once started, open your browser and navigate to:
```
http://localhost:3000
```
*(If port 3000 is occupied, Vite will automatically select the next available port, e.g., 3001).*

---

### Step 4: Available Pages & Navigation

- **Story Mode / Landing:** `http://localhost:3000/` — Scroll through the 10-scene interactive introduction demonstrating how raw thermal signals become verified intelligence.
- **Operational Intelligence Map:** `http://localhost:3000/intelligence` — Access the operational dashboard with the live thermal map, filters, timeline scrubber, telemetry drawers, geo-fence builder, and report generator.
- **About & Technical Notes:** `http://localhost:3000/about` — View the technical and remote-sensing reference documentation.

---

### Step 5: Building for Production

To create a production-ready bundle and compile the Express server:
```bash
npm run build
```

To run the production server:
```bash
npm start
```
The production Express server will serve the optimized application at `http://localhost:3000`.

---

### Step 6: Code Quality & Type Checking

To run the TypeScript compiler check across the entire project without emitting output:
```bash
npm run check
```

To auto-format code with Prettier:
```bash
npm run format
```

---

## ⚙️ Environment Variables & Configuration

The application includes sensible defaults out of the box. You can customize runtime behaviors using an `.env` file in the project root:

| Variable | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `PORT` | `number` | `3000` | Port for the Express production server. |
| `VITE_API_BASE_URL` | `string` | `http://localhost:8000/api` | Base URL of the backend FastAPI / Python intelligence service. |
| `VITE_USE_MOCK_API` | `string` | `true` | When set to `true`, uses the client-side mock simulation. Set to `false` to communicate with a live FastAPI backend. |

---

## 🔌 Connecting to a Live FastAPI Backend

The frontend service layer ([`client/src/services/api.ts`](client/src/services/api.ts)) is architected with clean abstractions. To connect THERMOS to a live Python / FastAPI backend:

1. Set `VITE_USE_MOCK_API=false` in your `.env` file.
2. Set `VITE_API_BASE_URL=http://localhost:8000/api`.
3. Ensure your FastAPI server implements the following REST endpoints:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/hotspots` | Returns active thermal anomaly detections. |
| `GET` | `/hotspots/{id}` | Returns detailed telemetry for a specific hotspot. |
| `POST` | `/classify` | Receives hotspot coordinates & features; returns AI classification result. |
| `POST` | `/alerts` | Receives hotspot & radius; returns geo-fence exposure estimates. |
| `POST` | `/report` | Generates a structured geo-verified incident report. |

---

## 🎨 Design Philosophy: "Editorial Earth Observation"

THERMOS departs from generic AI dashboards by adopting an **Editorial Earth Observation** visual direction:
- **Map-Led Visual Anchor:** The global map serves as the primary visual stage.
- **Palette Hierarchy:**
  - **Forest Green (`#173F32`):** Stable, verified intelligence, land, and analytical context.
  - **Thermal Red (`#A32621`):** Reserved exclusively for anomalies, critical risk, and high-consequence hotspots.
  - **Off-White Paper (`#F7F8F5`):** Clean reading field reflecting printed scientific and operational briefs.
- **Restrained Micro-Animations:** Fast opacity and scale transitions with purposeful single-cycle signal pulses.

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).
Built for **Smart India Hackathon 2026 (SIH26162)**.
