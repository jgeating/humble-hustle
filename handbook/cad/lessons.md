---
owner: cad-architect
status: working
last_reviewed: 2026-12-18
sources: [owner feedback 2026-11-27 to 2026-12-16, project decisions 2026-11-29 and 2026-12-15]
---

# CAD: lessons

Newest first. One line each: date, what happened, the fix, source link.

- 2026-12-25 **Outside made by cutting a block with four profiles kept its creases through several rounds of fillets** → rebuild the outside from two pure shapes and one wide blend, then fit it to the part ([surfacing](methods/surfacing-a-machined-part.md)).
- 2026-12-18 **Five bracket candidates were all rejected: each was cut along the bore, not the bolt direction** → fix the tool directions before drawing any candidate; 2-op along the bolt axis is the default.
- 2026-12-18 **A clash-clean part had 20 DFM findings** (0.02 mm walls round a clamp bolt, a key slot 48 mm below the face, sharp corners 54 mm down a pocket) → a blind DFM pass on every new part; a slot deep in a bore becomes a window from the outside.
- 2026-12-18 **Wall floors, not wishes, set the outside diameter**: 1.5 mm round an M5 counterbore and thread grew the round by 7 mm → size the clamp bolt and its walls before promising an envelope.
- 2026-12-18 **One bolt a side on a split clamp held the torque on paper but let the cap rock** → keys take the torque; check tilt as well as twist.
- 2026-12-18 **The owner disliked bolt ears as "warts"** → put every rib and rail on one outline (a round tangent to the foot) so the outside reads as one shape; bolts live inside it.
- 2026-12-18 **Seats wrapped round a motor body are ball-milled when the tool axis crosses them** → offer flat 45° V-pads as the alternative with a to-scale sketch; the owner chose to keep the ball-milled half-cylinder.
- 2026-12-16 **Side sessions spawned under a role session confused who owned what** → one lead session per CAD stream; message existing role sessions, never start nested ones.
- 2026-12-16 **The owner wants the CAD method chosen on evidence** → method trade: the same complex part built three ways (build123d, FeatureScript, native/browser), timed and compared, before standardising.
- 2026-12-15 **A skeleton put the actuator offsets into the joint frames** → joint frames sit at the plain kinematic spot (axes coincident at their intersections, no offsets); actuator input and output frames are separate and carry the offsets ([joint vs actuator frames](methods/joint-vs-actuator-frames.md)).
- 2026-12-15 **Browser CAD trial went one feature per check-in on a settled design; too slow** → when the design is settled, finish a whole unit (e.g. a complete skeleton document) per check-in with one screenshot; still stop before a plan change or any API spend.
- 2026-12-15 **Agent left a pile of browser tabs open in the owner's browser** → one reused tab per CAD document; close finished tabs; leave only the review tab.
- 2026-12-15 **Tabs, folders and mate connectors came out in creation order (L2 before L0, MC 2 before MC 1)** → order everything by kinematic chain or build order and number names so sorting matches, before showing.
- 2026-12-15 **Default planes and skeleton sketches cluttered every view** → hide planes and sketches (derived too) by default; one toggle shows the wireframe aids.
- 2026-11-29 **A taper seat for a removable knob gave axial location but no torsional rigidity** → seat removable parts that must carry torque on a kinematic coupling (three balls in radial vees, magnet- or spring-held).
- 2026-11-28 **A major interface renovation needed one session in charge** → for a renovation the CAD session sets the interface (bore, seats, envelope) and directs the component sessions at milestones; each still owns its internals.
- 2026-11-27 **CAD session asked the owner to pick motor internals another session was developing** → never set or derive another stream's geometry; negotiate with that session using measured facts and a concrete proposal; the owner hears the outcome.
- 2026-11-27 **Deep pocket with sharp inside corners at a screw cut-out** → raise manufacturability needs early: inside corners get a cutter radius, and the mating part gives way for it.
