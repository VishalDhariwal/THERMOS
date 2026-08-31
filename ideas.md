# THERMOS Design Direction

## Three possible approaches

### Theme Name: Editorial Earth Observation
Very light, map-led storytelling with forest green, thermal red, thin rules, and documentary satellite texture. It frames the product as a credible operational intelligence system rather than a consumer AI brand.

**Probability:** 0.07

### Theme Name: Field Operations Console
A darker control-room direction with graphite surfaces, compact telemetry, and high-contrast red signal states. It emphasizes live operations and incident response.

**Probability:** 0.03

### Theme Name: Cartographic Atlas
A warm archival direction using cream paper, contour lines, muted green, and red annotation marks. It presents thermal intelligence as a measured cartographic practice.

**Probability:** 0.09

## Chosen approach: Editorial Earth Observation

### Design Movement
Contemporary information design rooted in NASA/FIRMS remote-sensing interfaces, editorial Swiss typography, and restrained environmental field documentation.

### Core Principles
1. Make the map the visual anchor; everything else explains or acts on the signal.
2. Use whitespace and thin rules to create credibility, not decorative interface chrome.
3. Reserve thermal red for anomalies, risk, and decisive actions; reserve forest green for context and verified intelligence.
4. Let interactions feel like instruments: precise, quiet, responsive, and reversible.

### Color Philosophy
The off-white field (`#F7F8F5`) creates the feeling of a printed operations brief and gives the dark map a strong entrance. Forest green (`#173F32`) is the stable intelligence color: land, context, and verified information. Thermal red (`#A32621`) appears only where heat becomes consequential, while orange signals an elevated but less certain condition. Charcoal and muted grey carry the neutral reading layer.

### Layout Paradigm
A pinned full-viewport stage replaces conventional stacked marketing sections. Scenes change in place while a slim scroll rail communicates progress. Product views use a map canvas with sparse floating instrumentation rather than a centered card grid.

### Signature Elements
- A small thermal-map pin mark with a single red core used as the THERMOS brand symbol.
- Hairline coordinate rules, micro labels, and scene indices borrowed from field instruments.
- A restrained signal pulse: a red/orange point expands once, then settles into a quiet marker.

### Interaction Philosophy
Every interaction should clarify a signal or expose its context. Clicks open evidence in place, controls keep their state visible, and mock processing steps are short enough to feel like a credible prototype rather than theater.

### Animation
Use opacity and transform transitions under 300ms for controls. Story scenes crossfade with a slight 12px vertical drift and a controlled map scale/blur shift. Markers pulse only when they need attention. Respect reduced motion by disabling scene drift and marker pulses while preserving state changes.

### Typography System
Use Manrope for headlines and UI labels, with a strong 700/800 display hierarchy and compact 11–12px uppercase metadata. Use system sans fallbacks for body copy where readability benefits. Headlines are editorial and sentence-based, not futuristic or all-gradient.

### Brand Essence
**THERMOS turns global thermal detections into explainable, geo-verified intelligence for analysts, responders, and environmental teams.** Personality: measured, observant, exact.

### Brand Voice
Headlines are brief, analytical, and confident. CTAs name the action rather than making a promise.

- “Context changes the signal.”
- “Analyze with THERMOS.”

### Wordmark & Logo
A custom geometric map-pin mark with a recessed concentric hotspot core sits before a wide-tracked THERMOS wordmark. The mark is never treated as a tiny decorative favicon; it is a visible instrument identifier in the header and the dashboard.

### Signature Brand Color
**Thermal Red `#A32621`** — a controlled, ownable red that means heat only when heat matters.

## Style Decisions

- The landing experience stays mostly off-white with the map as the dark visual anchor.
- Dashboard overlays remain pale and operational; dark imagery belongs to the map field, not every panel.
- Use generated satellite/remote-sensing textures only in visually prominent areas; avoid stock imagery and repeated assets.
- Prefer asymmetrical composition and vertical feature navigation over uniform card grids.
- The mock map uses CSS/SVG layers and remains functional without a private tile key, leaving the service layer replaceable for future MapLibre integration.

### Accepted visual-review amendments

- Every non-dashboard page must include at least one visible cartographic or remote-sensing motif: coordinate rules, signal annotations, map texture, or indexed evidence marks.
- Thermal Red `#A32621` is used only for heat, anomaly, risk, evidence annotation, or primary action; it is never a general accent color.
- THERMOS copy reads like an intelligence brief: short, analytical, and evidence-led rather than benefit-led SaaS copy.
