---
owner: cad-architect
status: working
last_reviewed: 2026-12-29
sources: [owner feedback 2026-11-27 to 2026-12-16, project decisions 2026-11-29 and 2026-12-15]
---

# CAD: lessons

Newest first. One line each: date, what happened, the fix, source link.

- 2026-12-29 **A bought motor's 3-D file and its drawing disagreed at the faces we clamp.** Our model of it was 0.20 mm short at a rear seat, so the motor hung in air; the maker's file drew a plate full size that the drawing makes 0.1 to 0.3 mm smaller, so about 10 of 56 cm² of "contact" was not there (from the CAD and the drawing, not measured) → compare every mating face with the drawing, and count contact area face by face.
- 2026-12-29 **A plug broke the finger-gap rule only at full wrist travel** (23.4 mm against 25), in a pose the check never visited → measure safety gaps at the ends of travel of every joint, with cables and plugs drawn.
- 2026-12-28 **A lip that locates a clamp cannot be made to drawing tolerance.** Touching, it cut sideways turning at normal load to a third; 0.015 mm clear it gave 9 %, and 0.02 mm tight the joint opened at half the load (simulated, one clamp, coarse mesh) → cut it in steps against the real part, or do without it.
- 2026-12-27 **Stiffeners and lightening holes landed on rivet lines** → draw the fastener lines first, place holes and stiffeners from them, then clash-check with every fastener in.
- 2026-12-27 **A closed box was finished before anyone asked how to reach what is inside** → draw the access opening with the box.
- 2026-12-27 **No bearing directly on a carbon tube, and no tube straight into another** (owner: the fits are too sloppy) → turned inserts with a long overlap; he accepts the weight.
- 2026-12-27 **Thin 67-series bearings before 68-series** where the size exists (owner) → if a 68 stays, say in one line why.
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
