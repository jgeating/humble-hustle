FeatureScript 3083;
import(path : "onshape/std/common.fs", version : "3083.0");

// ============================================================================
// Crossed roller bearing: one row of cylindrical rollers in a square (V-V)
// raceway, each roller turned 90 degrees to its neighbours, between a solid
// inner ring and a solid outer ring. Sized from bore, outside diameter and
// width, like IKO CRBS or THK RA thin-section bearings.
//
// Every internal dimension is a fixed fraction of the inputs (PROPORTIONS), so
// any positive inputs build. The roller diameter can be given instead of the
// automatic value. The result is one composite part, centred on the origin
// with its axis along Z; move it with Transform or a mate connector.
// ============================================================================

const BORE_BOUNDS = { (millimeter) : [0.5, 70, 5000] } as LengthBoundSpec;     // [min, default, max]
const OD_BOUNDS = { (millimeter) : [1, 86, 10000] } as LengthBoundSpec;
const WIDTH_BOUNDS = { (millimeter) : [0.2, 8, 5000] } as LengthBoundSpec;
const ROLLER_BOUNDS = { (millimeter) : [0, 0, 1000] } as LengthBoundSpec;     // 0 = automatic

annotation { "Feature Type Name" : "Crossed roller bearing",
             "Feature Type Description" : "Crossed roller bearing from bore, outside diameter and width" }
export const crossedRollerBearing = defineFeature(function(context is Context, id is Id, definition is map)
    precondition
    {
        annotation { "Name" : "Bore (ID)" }
        isLength(definition.bore, BORE_BOUNDS);
        annotation { "Name" : "Outside diameter (OD)" }
        isLength(definition.outsideDiameter, OD_BOUNDS);
        annotation { "Name" : "Width" }
        isLength(definition.width, WIDTH_BOUNDS);
        annotation { "Name" : "Roller diameter (0 = automatic)" }
        isLength(definition.rollerDiameter, ROLLER_BOUNDS);
    }
    {
        const name = buildCrossedRollerBearing(context, id, definition.bore, definition.outsideDiameter,
            definition.width, definition.rollerDiameter);
        reportFeatureInfo(context, id, name);
    });

// ---------- PROPORTIONS ----------
const ROLLER_SIZE = 0.45;       // automatic roller diameter, as a fraction of the smaller of ring section and width
const ROLLER_LENGTH = 0.94;     // roller length over roller diameter (just under 1, as in real crossed rollers)
const GROOVE_FIT = 1.03;        // side of the square raceway over roller diameter (over 1 so rollers never touch the rings)
const RING_GAP = 0.15;          // half the gap between the rings at the pitch circle, in roller diameters
const CHAMFER = 0.06;           // corner chamfer, as a fraction like ROLLER_SIZE
const ROLLER_FILL = 0.88;       // roller diameter over roller spacing along the pitch circle (under 1: room for spacers)
const MAX_ROLLERS = 240;        // cap, to keep regeneration quick
const MIN_SECTION = 0.1 * millimeter;

const STEEL = color(0.75, 0.76, 0.78);
const ROLLER_STEEL = color(0.55, 0.57, 0.60);

const AXIS = line(vector(0, 0, 0) * meter, vector(0, 0, 1));
// Profiles are drawn on this plane: sketch x is radius, sketch y is height along the axis.
const PROFILE_PLANE = plane(vector(0, 0, 0) * meter, vector(0, -1, 0), vector(1, 0, 0));

// Builds the bearing and returns its part name, e.g. "Crossed roller bearing 70 x 86 x 8".
function buildCrossedRollerBearing(context is Context, id is Id, bore is ValueWithUnits, od is ValueWithUnits,
    width is ValueWithUnits, rollerDiameter is ValueWithUnits) returns string
{
    const ri = min(bore, od) / 2;                                   // bore radius
    const ro = max(max(bore, od) / 2, ri + MIN_SECTION);            // outside radius
    const pitch = (ri + ro) / 2;                                    // radius of the circle of roller centres
    const scale = min(ro - ri, width);
    // The square raceway must stay inside both rings and the width: its half-diagonal is s / sqrt(2).
    const maxRoller = 0.8 * min(ro - ri, width) / (GROOVE_FIT * sqrt(2));
    const dw = rollerDiameter > 0 * millimeter ? min(rollerDiameter, maxRoller) : ROLLER_SIZE * scale;
    const len = ROLLER_LENGTH * dw;
    const gap = RING_GAP * dw;
    const c = CHAMFER * scale;
    const h = width / 2;

    // Rings: chamfered rectangles, as [radius, height] corners, split at the pitch circle.
    const inner = revolveProfile(context, id + "inner", [
                vector(ri + c, -h), vector(pitch - gap, -h), vector(pitch - gap, h),
                vector(ri + c, h), vector(ri, h - c), vector(ri, -h + c)]);
    const outer = revolveProfile(context, id + "outer", [
                vector(pitch + gap, -h), vector(ro - c, -h), vector(ro, -h + c),
                vector(ro, h - c), vector(ro - c, h), vector(pitch + gap, h)]);

    // Raceway: a square turned 45 degrees on the pitch circle, revolved and cut out of both rings.
    const d = GROOVE_FIT * dw / sqrt(2);
    const groove = revolveProfile(context, id + "groove", [
                vector(pitch - d, 0 * meter), vector(pitch, -d), vector(pitch + d, 0 * meter), vector(pitch, d)]);
    opBoolean(context, id + "raceway", { "tools" : groove, "targets" : qUnion([inner, outer]),
                "operationType" : BooleanOperationType.SUBTRACTION });

    // Rollers: an even count, alternately tilted +45 and -45 degrees in their radial plane.
    var count = 2 * floor(ROLLER_FILL * 2 * PI * pitch / dw / 2);
    count = clamp(count, 4, MAX_ROLLERS);
    const step = 2 * PI / count * radian;
    const a = roller(context, id + "rollerA", pitch, 0 * radian, 1, dw, len);
    const b = roller(context, id + "rollerB", pitch, step, -1, dw, len);
    const rollers = qUnion([copyAroundAxis(context, id + "copiesA", a, count / 2),
                copyAroundAxis(context, id + "copiesB", b, count / 2)]);
    paint(context, rollers, ROLLER_STEEL);

    opCreateCompositePart(context, id + "bearing", { "bodies" : qUnion([inner, outer, rollers]), "closed" : true });
    const bearing = qCreatedBy(id + "bearing", EntityType.BODY);
    const name = "Crossed roller bearing " ~ inMillimeters(2 * ri) ~ " x " ~ inMillimeters(2 * ro) ~ " x "
        ~ inMillimeters(width) ~ " (" ~ count ~ " rollers, " ~ inMillimeters(dw) ~ " dia)";
    setProperty(context, { "entities" : bearing, "propertyType" : PropertyType.NAME,
                "value" : "Crossed roller bearing " ~ inMillimeters(2 * ri) ~ " x " ~ inMillimeters(2 * ro) ~ " x " ~ inMillimeters(width) });
    setProperty(context, { "entities" : bearing, "propertyType" : PropertyType.APPEARANCE, "value" : STEEL });
    return name;
}

// One roller centred on the pitch circle at the given angle, its axis tilted 45 degrees
// from the bearing axis, outward (tilt 1) or inward (tilt -1).
function roller(context is Context, id is Id, pitch is ValueWithUnits, angle is ValueWithUnits, tilt is number,
    dw is ValueWithUnits, len is ValueWithUnits) returns Query
{
    const radial = vector(cos(angle), sin(angle), 0);
    const centre = radial * pitch;
    const direction = (tilt * radial + vector(0, 0, 1)) / sqrt(2);
    fCylinder(context, id, {
                "bottomCenter" : centre - direction * len / 2,
                "topCenter" : centre + direction * len / 2,
                "radius" : dw / 2 });
    return qCreatedBy(id, EntityType.BODY);
}

// Revolves a closed outline of [radius, height] points a full turn about the axis and returns the new body.
function revolveProfile(context is Context, id is Id, points is array) returns Query
{
    const sketch = newSketchOnPlane(context, id + "sketch", { "sketchPlane" : PROFILE_PLANE });
    skPolyline(sketch, "outline", { "points" : append(points, points[0]) });
    skSolve(sketch);
    opRevolve(context, id + "revolve", {
                "entities" : qSketchRegion(id + "sketch"),
                "axis" : AXIS,
                "angleForward" : 2 * PI * radian });
    opDeleteBodies(context, id + "cleanup", { "entities" : qCreatedBy(id + "sketch") });
    return qCreatedBy(id + "revolve", EntityType.BODY);
}

// Copies a body evenly around the axis and returns all of them, the original included.
function copyAroundAxis(context is Context, id is Id, body is Query, count is number) returns Query
{
    if (count < 2)
        return body;
    var turns = [];
    var names = [];
    for (var i = 1; i < count; i += 1)
    {
        turns = append(turns, rotationAround(AXIS, i * 2 * PI / count * radian));
        names = append(names, "copy" ~ i);
    }
    opPattern(context, id, { "entities" : body, "transforms" : turns, "instanceNames" : names });
    return qUnion([body, qCreatedBy(id, EntityType.BODY)]);
}

// Colours bodies face by face, because a composite part shows one body colour but keeps face colours.
function paint(context is Context, bodies is Query, colour is Color)
{
    setProperty(context, { "entities" : qOwnedByBody(bodies, EntityType.FACE), "propertyType" : PropertyType.APPEARANCE, "value" : colour });
}

// A length as a plain number of millimetres, rounded to 0.01, for names.
function inMillimeters(length is ValueWithUnits) returns number
{
    return round(length / millimeter * 100) / 100;
}
