# Comprehensive Onshape Mastery Curriculum

This curriculum outlines a progressive track from foundational cloud CAD principles to writing custom geometry kernels with FeatureScript and building enterprise automation pipelines with the REST API.

---

## Level 1: Foundations & The Cloud CAD Mindset
- **Cloud Document Architecture**: Understanding Documents, Workspaces, Versions, Branches, and History (micro-versions). Why you never press "Save".
- **Sketching Mastery**: Fully defined sketches, parametric constraints, intent-driven dimensions, construction geometry, and sketch performance.
- **Foundational 3D Features**: Extrude, Revolve, Sweep, Loft, Fillet, Chamfer, Shell, Draft, Rib.
- **The Multi-Part Part Studio**: Modeling multiple related solid bodies in a single workspace.

---

## Level 2: Advanced Part Modeling & Surface Engineering
- **Direct Editing & Boolean Workflows**: Split, Boolean Union/Subtract, Move Face, Replace Face, Delete Face (healing).
- **Sheet Metal Design**: Synchronized folded/flat views, bend/rip management, corner reliefs, flat pattern DXF export.
- **Class-A Surfacing**: Spline curve evaluation, Curvature Combs, Boundary Surface, Fill, G0/G1/G2 continuity, Zebra stripe inspection.
- **Variable Studios & Configurations**: Global document variables, table-driven configurations, list configurations, suppression logic.

---

## Level 3: Assemblies, Top-Down Design & Mechanisms
- **Mate Connectors**: The mathematical foundation of Onshape mates (eliminating legacy face-mate stacks).
- **Kinematic Joints**: Fastened, Revolute, Slider, Cylindrical, Planar, Ball, Parallel, Tangent, Pin-slot mates.
- **Master Model & Skeleton Modeling**: Deriving reference sketches, envelopes, and mate connectors across Part Studios.
- **In-Context Assemblies**: Ghosted assembly editing, updating contexts, and preventing circular references.
- **Standard Content & BOM Management**: Inserting COTS fasteners, customizing the Bill of Materials table, item callouts.

---

## Level 4: Production Documentation & Release Management
- **Drawing Creation**: ANSI vs ISO projection standards, section views, detail views, auxiliary views, broken-out sections.
- **GD&T & Tolerancing**: Datums, feature control frames, surface finish symbols, thread annotations.
- **Design for Manufacturing (DFM/DFA)**: Machining radii, injection mold draft angles, sheet metal minimum bends, fastener standardization.
- **Enterprise Release Management**: Release candidates, revision lifecycles, approval workflows, and audit trails.

---

## Level 5: FeatureScript Custom Feature Development
- **Language Fundamentals**: FeatureScript syntax, types, maps, arrays, queries, and standard library imports.
- **Preconditions & UI**: Custom dialog creation, query filters (`EntityType.FACE`, `GeometryType.PLANE`), enum dropdowns, conditional parameters.
- **Geometry Operations**: `opExtrude`, `opBoolean`, `opTransform`, `newSketchOnPlane`.
- **Evaluations & Debugging**: `evDistance`, `evPlane`, `evVolume`, `println`, `debug()` visual overlays, throwing `regenError`.
- **Manipulators**: Interactive 3D on-screen drag handles (triads, arrows, angular dials).

---

## Level 6: REST API, Webhooks & Enterprise Automation
- **API Authentication**: HMAC-SHA256 signature signing with API Keys; OAuth2 applications.
- **Document & Geometry Extraction**: Inspecting feature trees, reading metadata, downloading STEP/STL files automatically.
- **Webhooks & CI/CD for CAD**: Triggering automated checks (e.g. running DFM scripts or ERP sync on release candidate approval).
- **Model Context Protocol (MCP)**: Connecting AI agents to query and generate Onshape CAD models dynamically.
