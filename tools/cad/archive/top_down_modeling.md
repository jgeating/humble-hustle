# Top-Down 3D Modeling Architecture in Onshape

Onshape's cloud-native architecture offers fundamentally superior top-down workflows compared to legacy desktop CAD. Understanding **when to use multi-part Part Studios**, **how to structure Master Models**, and **how to manage In-Context Assemblies** is critical for parametric robustness.

---

## 1. The Multi-Part Part Studio Paradigm

In legacy CAD (SolidWorks, Inventor), each file is strictly one part. In Onshape, a **Part Studio is a multi-body parametric workspace** where you model multiple related parts simultaneously.

### Rules of Thumb: Part Studio vs Assembly

| Use a Multi-Part Part Studio When: | Transition to an Assembly When: |
| :--- | :--- |
| Parts share geometry or mating interfaces (e.g. Enclosure Base & Lid, Mold Cavity & Core). | Parts have kinematic motion or degrees of freedom relative to each other. |
| You want hole patterns and clearances to update automatically across parts. | You are inserting standard COTS hardware (screws, bearings, standoffs). |
| You are defining skeleton wireframes or master layouts. | You are generating production BOMs with distinct part counts and sub-assemblies. |

---

## 2. Skeleton & Master Model Workflows

For complex products with multiple engineers working concurrently, use the **Skeleton / Master Model** pattern:

```mermaid
flowchart TD
    Skeleton["01_Master_Skeleton (Part Studio)<br/>• Envelopes & Packaging Dimensions<br/>• Master Skeletal Sketches & Datums<br/>• Variable Studio (Global Parameters)"]
    Derived1["Enclosure_Part_Studio<br/>(Derives Skeleton)"]
    Derived2["Internal_Chassis_Studio<br/>(Derives Skeleton)"]
    Derived3["PCB_Mounting_Studio<br/>(Derives Skeleton)"]
    FinalAssembly["Top_Level_Assembly<br/>(Fasteners, Mates & BOM)"]

    Skeleton -->|Derive Geometry| Derived1
    Skeleton -->|Derive Geometry| Derived2
    Skeleton -->|Derive Geometry| Derived3
    Derived1 --> FinalAssembly
    Derived2 --> FinalAssembly
    Derived3 --> FinalAssembly
```

### Best Practices for Derived Skeletons:
1. **Derive Only Reference Geometry**: Derive sketches, mate connectors, and surfaces—never heavy solid geometry unless doing boolean cuts.
2. **Version Lock References**: In multi-user environments, derive from a tagged **Version** of the Skeleton document. This prevents unwanted geometry changes while you are actively editing downstream parts.
3. **Variable Studios**: Define global dimensions (width, height, wall thickness) in a dedicated **Variable Studio** tab and insert it into both the skeleton and individual Part Studios.

---

## 3. In-Context Assembly Modeling

In-Context modeling allows you to edit a Part Studio while visually ghosting the surrounding assembly.

### The Golden Rules of Contexts:
1. **Never Create Circular References**:
   - Good: Part A defines the context $\rightarrow$ Part B is edited in that context to fit Part A.
   - Bad: Part A is edited in context of Part B, while Part B is edited in context of Part A.
2. **Minimize Context References**:
   - Prefer capturing key alignment points using **Mate Connectors** rather than projecting dozens of complex 3D silhouette edges.
3. **Context Update Discipline**:
   - Onshape contexts do not auto-update dynamically (which prevents surprise model breakage). Right-click the context and select **Update context** only when upstream changes are stable.
