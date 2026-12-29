---
owner: cad-architect
status: working
last_reviewed: 2026-12-25
sources: [owner feedback 2026-12-19, 2026-12-20 and 2026-12-24, one bracket surfaced in Onshape through the browser 2026-12-25]
---

# Surfacing the outside of a machined part

**Use it when:** a bracket works and can be milled, but its outside is a patchwork of flats, cones and small rounds that meet in creases.
**Result you get:** a few pure shapes and one large blend, with holes, seats and pockets untouched, and every surface still reachable from two sides.

## Steps

1. **Read the outside as two or three pure shapes.** A clamp round and a round foot, say. Creases come from cutting a block with many profiles; they go away when the outside is *made of* shapes, not left over from cuts.
2. **Measure before drawing.** Table the outer surface and the wall behind it on a grid (height by depth), and the distance to every neighbour. It shows where the new shape may add, where it must stay in, and which numbers make it meet the old faces.
3. **Pick a shape that already passes through the walls you have.** An oval instead of a circle matched the old flank within 1 mm at every height, so strength and room barely changed.
4. **Join the shapes with one blend, curvature-continuous, set by width.** A constant width gives a small radius where the shapes meet square and a large one where they meet flat. A constant radius ran off the foot at the front.
5. **Give the part that outside, keep its inside.** Trim what stands proud of the shape, then add a skin under it that overlaps the old wall and stays clear of seats and screw wells. Fill deep corners solid.
6. **Meet the faces you keep on a tangent.** Solve the shape's size so height, position and slope agree at that line.
7. Look from below, from the front and from behind; then reflection stripes; then volume.

## Check it worked

- Stripes run across the seams without a jump. A sharp turn at a seam means the blend is short: widen it.
- Volume matches what the trims and fills add up to, and one solid is left.
- Nothing faces sideways in both setups, and concave blends are no smaller than the ball cutter.
- Clearances and strength are run again: a cleaner outside is a new part.

## Known limits

- **A four-sided surface needs four real corners.** Where the front rim ran tangent into the foot, the corner had no angle and the boundary surface failed. Shapes plus a blend have no such corner.
- An exact "new minus old" fill makes bodies that touch along a line, which is not a valid solid. Overlap instead.
- A skin of fixed thickness can leave a hidden slot where the gap is deeper than the skin. Look at the end faces.
- The variable-radius blend refused one long edge that wraps round the part; set by width, the same edge worked.
- Done once, on one part. Update this page after the next.
