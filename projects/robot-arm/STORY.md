---
title: How the arm came together
---

*A short picture story of the design so far, oldest first. Every number here is calculated; nothing has been built or measured yet. Last step added 2026-12-31.*

## 1. Pick the motors first

![The actuator library as it looked on Dec 16: price against strength, with Josh's filters on the left. His green loop and blue circles mark the EYOU motors.](./img/00a-benchmark.jpg)

*The actuator library as it looked on Dec 16: price against strength, with Josh's filters on the left. His green loop and blue circles mark the EYOU motors.*

Agents built a library of about 6,000 robot joint motors from 281 makers, with price, strength, weight and size for each.

Josh kept only the ones that have a hole through the middle for wires, a second sensor after the gearbox, the motor driver built in, and that anyone can buy online. Of what was left, EYOU's motors were by far the cheapest for their strength.

## 2. Rebuild the motors in the computer

*2026-12-08*

![Left: the outside of one EYOU motor. Right: cut in half, showing our best guess at the gears, bearings and motor inside.](./img/00b-eyou-model.jpg)

*Left: the outside of one EYOU motor. Right: cut in half, showing our best guess at the gears, bearings and motor inside.*

Josh asked for the whole EYOU range to be modelled from the maker's drawings, and the inside to be guessed. Agents drew each one in Fusion, then argued over the guesses through several rounds of checks.

The outside matches the maker's drawings. The inside is a guess, and that's fine: the arm only needs to know the size, the mounting holes and roughly how stiff it is.

## 3. What we're building

*2026-12-15*

![The whole arm as it stood on Dec 16. Each colored block holds a motor; the dark gray sections are plain tubes.](./img/00-arm.jpg)

*The whole arm as it stood on Dec 16. Each colored block holds a motor; the dark gray sections are plain tubes.*

A robot arm that reaches about 1.1 m (3½ ft). Like a human arm it has seven joints: it turns at the base, bends at the shoulder, twists, bends at the elbow, twists again, and bends twice at the wrist.

Each joint is a motor bought ready-made. The parts that hold the motors are cut from aluminum plate on a small home milling machine. A fabric cover goes over the top so the finished arm looks smooth.

Josh sketches and decides. A team of AI agents builds the computer models, checks them, and keeps the notes.

## 4. Draw first, then build the model

*2026-12-16*

![Left: Josh's pen lines over the motors, drawn to exact size. Right: the first model laid over the same sketch.](./img/01-sketch-s1.jpg)

*Left: Josh's pen lines over the motors, drawn to exact size. Right: the first model laid over the same sketch.*

An agent draws the motors to exact size. Josh draws the parts around them with a pen on a drawing tablet. An agent then reads his lines back and builds a 3D model.

![The first 3D model of the two shoulder parts (red and blue). Blocky, gappy, with bits sticking out at odd angles.](./img/02-s1-3d.jpg)

*The first 3D model of the two shoulder parts (red and blue). Blocky, gappy, with bits sticking out at odd angles.*

The first model was very bad. Josh's verdict was unprintable; he threw it out and asked for a fresh try.

The cause: Josh had moved a motor before drawing, but the agent read his lines against the old position. Lesson: the drawing and the model must start from the same picture.

## 5. Second try, with a checker

*2026-12-16*

![Second try: the base (green), the shoulder part (red) and the part that carries the upper arm (blue).](./img/03-s2.jpg)

*Second try: the base (green), the shoulder part (red) and the part that carries the upper arm (blue).*

Same sketch, clearer instructions, and an automatic checker. It tests whether parts hit each other, how far the joint can swing, whether each part fits the milling machine, the weight, and how much the part bends under load.

It passed. Then a new agent, the shop checker, looked at it with the milling machine in mind: the curved surfaces would need slow, fiddly cutting with a round-tipped tool.

## 6. Make both shoulder parts the same shape

*2026-12-16*

![Josh's second sketch, and the model built from it. The red and blue parts now share one design.](./img/04-sketch2-s3.jpg)

*Josh's second sketch, and the model built from it. The red and blue parts now share one design.*

Looking at those pictures gave Josh a simpler idea: make the two shoulder parts the same shape.

The new parts are cut only with flat floors and straight walls, which is easy work for the machine. The pair weighs half again as much, 1.6 kg (3.5 lb) instead of 1.1 kg (2.3 lb), but bends less than half as much.

The shop agent then checked it against Josh's real cutters. They are inch sizes, so every inside corner was redrawn to the curve those cutters leave. A skin only 0.7 mm thick over the motor, too thin to cut without tearing, was opened into a window.

## 7. Can the wires get through?

*2026-12-16*

![Each circle is the hollow middle of a motor, to scale, with the wires packed inside it.](./img/t-wires.jpg)

*Each circle is the hollow middle of a motor, to scale, with the wires packed inside it.*

Josh wants the wires to run through the hollow middle of each motor and simply twist as the joint turns. His first question to the electrical agent: will everything fit, all the way up the arm?

The electrical agent checked every hole: power, two data lines and a network cable fit through all of them. The tight spot is the wrist, where the wires have little room to twist.

Josh asked which power plug each motor uses. The maker publishes almost nothing on wiring, so the agent read it off their 3D models: the big shoulder motors use one size of plug and the smaller ones a smaller size. Josh kept those same plugs all the way up the arm.

Josh asked for wires that simply twist inside a thin sleeve, clamped at each motor. The electrical agent found that thick power wire needs more straight length to twist than the arm has. Several thin wires carry the same power and twist in about half the length, so the thick wire first picked was dropped.

## 8. Fit everything under a round cover

*2026-12-16*

![The ribs (the thin walls you can see on the red part) now run straight down its length.](./img/06-s5.jpg)

*The ribs (the thin walls you can see on the red part) now run straight down its length.*

The fabric cover will be a tube about 120 mm (4¾ in) across, so every part has to fit inside it. Squeezing the parts in at first cut off some of their stiffening ribs.

Josh's fix: run the ribs straight down each part, just outside the ring of bolts. Under a round cover a straight rib keeps the same height all the way along, so nothing gets clipped. He also asked for the shoulder to sit lower; it moved down 20 mm (¾ in).

## 9. Let the computer decide where the metal goes

*2026-12-16*

![Left: the part as drawn. Right: the optimizer's answer for the same weight, a closed skin. It is 2.5 times stiffer sideways.](./img/t-topo.jpg)

*Left: the part as drawn. Right: the optimizer's answer for the same weight, a closed skin. It is 2.5 times stiffer sideways.*

The structures agent ran an optimizer: you give it a block of space and the loads, and it keeps only the metal that carries them. For the same weight it found a closed skin, 2.5 times stiffer sideways than the open ribs. The CAD agent redrew the part that way.

A finding from the structures agent: most of the wobble at the tip comes from slack in the motors' gearboxes, about ten times more than the metal parts bend. Josh's correction: each motor reads its angle after the gearbox, so the slack is measured and the arm still knows where its tip is. The metal bending isn't measured. So slack may make the arm harder to control precisely, but it stays aware of where it is. (Worked out on the 300 mm arm.)

## 10. Hide the fan

*2026-12-16*

![The shoulder at the end of Dec 16. The black square is the cooling fan, now bolted to the side of the red part.](./img/08-s8.jpg)

*The shoulder at the end of Dec 16. The black square is the cooling fan, now bolted to the side of the red part.*

The shoulder motor works hardest, so the agents gave it a small fan, stuck on the back. Josh found it ugly. It moved to a low spot behind the base, then, at Josh's call, to the side of the shoulder part.

![An early version of the shoulder, cut in half. Blue arrows: the fan's air running up between the ribs. Purple: soft pads that carry the motor's heat into the metal.](./img/t-shoulder-air.jpg)

*An early version of the shoulder, cut in half. Blue arrows: the fan's air running up between the ribs. Purple: soft pads that carry the motor's heat into the metal.*

The thermal agent drew where the fan's air goes: up between the ribs and out through slots at the top, with soft pads carrying heat from the motors into the metal.

## 11. Solid stops, and how hard they get hit

*2026-12-16*

![Ways to stop a steel pin denting the aluminum it hits. In the end the stops became small hardened steel plates glued in place.](./img/t-sleeve.jpg)

*Ways to stop a steel pin denting the aluminum it hits. In the end the stops became small hardened steel plates glued in place.*

Josh chose solid metal stops at the end of each joint's travel, with no springs or rubber.

The structures agent worked out how hard a joint hits a solid stop. Even a slow hit, about 23 degrees a second, already reaches the limit Josh set.

So the firmware agent wrote a speed limit that shrinks near each stop: the software slows each joint before it can hit hard. Then Josh stretched the arm to 500 mm. With 2 kg that made it 2.6 times harder to stop, so the shoulder must now creep at 5 degrees a second near its stops.

A bare steel stop pin would dent the aluminum it hits, so the structures agent suggested a tough plastic sleeve round the pin. The shop agent then showed that a round pin pressing on a round pin crushes the small patch where they touch. The stops became small hardened steel plates glued in place.

## 12. An extra bearing, kept in the drawer

*2026-12-16*

![A cut through the base. The orange ring is the extra bearing the structures agent suggested.](./img/t-bearing.jpg)

*A cut through the base. The orange ring is the extra bearing the structures agent suggested.*

The structures agent found that the base motor's own bearing isn't rated for a hard stop with the arm stretched out, and drew an extra bearing to carry it.

Josh decided against an extra bearing and accepted the risk. The drawing stays in the drawer as a fallback.

## 13. CAM: teaching the mill what to cut

*2026-12-16*

![The arm's base plate. Each colored line is a move of the cutter. Nothing here is real metal yet.](./img/24-cam-base.jpg)

*The arm's base plate. Each colored line is a move of the cutter. Nothing here is real metal yet.*

A mill can't read a drawing. It needs a list of exact moves for its cutter, and planning those moves is called CAM. It's also a good test: if the cutter can't reach a corner, the part has to change.

An agent planned the base plate first. The software carved a pretend part, then ran the moves on a model of Josh's own mill. By calculation, the top side takes about an hour to cut at careful settings.

![The shoulder part of that day, cut from two sides of a 2-inch block of aluminum.](./img/25-cam-shoulder.jpg)

*The shoulder part of that day, cut from two sides of a 2-inch block of aluminum.*

Then came a much harder part, the shoulder: nine passes with three cutters, and the block turned over once. It was only a trial. The holes, and how to hold the block, still have to be planned.

One mistake along the way: the software read "3" as 3 percent of the cutter's width, not 3 millimeters. The cutter would have shaved off tiny slivers. Fixing that shrank the instructions for one side from about 50 megabytes to 5.

The cutter shapes the part, too. The slots between the cooling ribs were too tight for a quarter-inch cutter, so an earlier check had them widened. The shoulder has been redrawn since, and its cuts will be planned again. A check of the newer one found that its deepest spots need a longer cutter.

## 14. The elbow: a sketch, then a smooth curve

*2026-12-16*

![Josh's elbow sketch, with the agent's reading of it numbered. In the sketch the forearm (4) sits 74 mm (3 in) higher than the upper arm (1).](./img/09-elbow-sketch.jpg)

*Josh's elbow sketch, with the agent's reading of it numbered. In the sketch the forearm (4) sits 74 mm (3 in) higher than the upper arm (1).*

Josh sketched the elbow so the forearm sits higher than the upper arm. That lets the arm fold flat. He then raised it another 20 mm (¾ in) so the elbow can't pinch a finger.

![First elbow (the red part in the middle). Note the sharp bend where it joins the motor.](./img/10-e1.jpg)

*First elbow (the red part in the middle). Note the sharp bend where it joins the motor.*

The first elbow model had a sharp, straight bend. Josh didn't like the sharp bend.

![The first elbow part under load. Bright colors show where the metal is working hardest: at the root of the flat strap.](./img/t-strap.jpg)

*The first elbow part under load. Bright colors show where the metal is working hardest: at the root of the flat strap.*

The structures agent tested the first elbow: the flat strap twists and bends, and the metal at its root works far too hard. The ugly shape was also the weak one, so the elbow was redrawn.

![Second elbow: the part now sweeps round the back of the motor in one smooth curve. Top: the whole arm. Bottom: close-ups of the elbow from both sides.](./img/11-e2.jpg)

*Second elbow: the part now sweeps round the back of the motor in one smooth curve. Top: the whole arm. Bottom: close-ups of the elbow from both sides.*

Josh suggested wrapping the part round the back of the motor. The second elbow does that in one smooth curve, with its ribs hidden inside. It is less stiff than the first elbow; a stiffer shape may come later.

At the same time Josh made the arm longer: each section is now 500 mm (about 20 in), up from 300 mm (12 in). The longer the arm, the harder the shoulder works. By estimate (not yet measured) it can hold a 2 kg (4.4 lb) weight at full stretch for about 9 minutes before the motor gets too hot, and about 0.2 kg (half a pound) for as long as you like. The software will set the weight down before the motor overheats. Josh: track that number, don't treat it as a pass or fail.

A correction along the way: the thermal agent first said 13 minutes. A closer look showed the motor's copper windings overheat before its case does, so it's about 9. The software now watches the copper temperature too.

![Top: one fan in the upper-arm tube. Bottom: two fans in a row. Drawn to scale; the temperatures shown are from the shorter 300 mm arm.](./img/t-fans.jpg)

*Top: one fan in the upper-arm tube. Bottom: two fans in a row. Drawn to scale; the temperatures shown are from the shorter 300 mm arm.*

Josh's idea: put fans inside the arm tubes, blowing down them in a row. The thermal agent found a second fan only cooled the elbow about 2 °C more. Josh kept one fan and left room for another.

![A concept for holding the fan inside the tube on soft legs, so its hum doesn't reach the arm. Not designed yet.](./img/t-fan-mount.jpg)

*A concept for holding the fan inside the tube on soft legs, so its hum doesn't reach the arm. Not designed yet.*

Josh wants the fans close to silent. The thermal agent's idea: hang the fan on soft legs, with a foam-lined inlet and vanes that straighten the air.

## 15. First air simulation

*2026-12-16*

![Left: air flowing past the elbow motor. Right: a cut across the gap, where the bend makes the air swirl.](./img/t-cfd.jpg)

*Left: air flowing past the elbow motor. Right: a cut across the gap, where the bend makes the air swirl.*

The thermal agent's first air-flow simulation, a practice run. Air bending round the elbow motor swirls, and that cools about 50 % better than the hand calculation said. It doesn't change the hold times, because the shoulder sets those.

Josh asked to start simple and only add difficulty once each step works. So the same air was then worked out by a second, independent program. Each drew half of the passage, and the two halves line up.

## 16. A second AI reshapes the elbow

*2026-12-16*

![Gemini's optimized elbow parts. Gray is the outside skin that stays the same; the colored parts are what the optimizer kept inside.](./img/t-gemini-elbow.jpg)

*Gemini's optimized elbow parts. Gray is the outside skin that stays the same; the colored parts are what the optimizer kept inside.*

A structures agent on a different AI, Google's Gemini, ran the optimizer on the new elbow using the big workshop computer. Like bone, which grows only along the paths that carry force, it carved away the metal doing no work. It blended five kinds of load (lifting, pushing, shoves from the side, twisting and sudden stops) into one smooth shape inside the same outside skin. The upper elbow part came out 29 % lighter and nearly three times stiffer sideways. Not built into the design yet.

## 17. How to fix the tubes to the motors

*2026-12-16*

![Eight ways to join a tube (gray) to a motor, drawn to scale and cut in half to show the inside.](./img/12-tube-joints.jpg)

*Eight ways to join a tube (gray) to a motor, drawn to scale and cut in half to show the inside.*

The upper arm and forearm are plain round tubes, Josh's choice. The question was how to hold each tube firmly to the motor at its end, with nothing showing on the outside. The agents drew eight ways: glue, screws, clamps, plugs that expand, long rods that squeeze the tube between its two ends, and more.

![The barrel nut, cut in half and drawn to scale. It wasn't chosen.](./img/13-barrel-nut.jpg)

*The barrel nut, cut in half and drawn to scale. It wasn't chosen.*

One more idea was a barrel nut: a small metal cylinder with a threaded hole, pushed through the tube wall. A screw running along the tube pulls the tube tight onto a plate on the motor. The fabric cover hides the small hole.

In the end Josh chose the long rods, called tie rods.

## 18. A bake-off: five designs, made blind

*2026-12-17*

![One render of each entry. A: Claude Opus 5.5 in Antigravity. B: Claude Fable 5.2 in Claude Code. C: Claude Opus 5.5 in Claude Code. D: Gemini 4 Carbon in Antigravity. E: GPT-6.3 Astra in Codex.](./img/14-bakeoff.jpg)

*One render of each entry. A: Claude Opus 5.5 in Antigravity. B: Claude Fable 5.2 in Claude Code. C: Claude Opus 5.5 in Claude Code. D: Gemini 4 Carbon in Antigravity. E: GPT-6.3 Astra in Codex.*

Josh wrote one brief: tie rods to hold the tubes, few unique parts, parts a small 3-axis mill can make, quiet fans for the elbow and wrist, and a nicer lower elbow. Five AI entries asked him two rounds of questions, then each designed the same section of the arm alone, without seeing the others.

His answers changed the brief in useful ways: the elbow must bend a full 180°, the wrist offset stays small, and parts that don't carry load can be printed.

Each AI worked without knowing which entry was whose, and Josh judged them blind too. Then he dropped the blindfold so he could form real opinions about each model. He kept the tie rods, but didn't pick a winner. This contest is "Tubes, elbow and wrist" under Bake-offs.

## 19. Bake-off 2: the sidestepping arm

*2026-12-17*

![Each AI's tie-rod version. A: Gemini 4 Carbon. B: GPT-6.3 Astra. C: Claude Opus 5.5. D: Claude Fable 5.2.](./img/15-bakeoff2.jpg)

*Each AI's tie-rod version. A: Gemini 4 Carbon. B: GPT-6.3 Astra. C: Claude Opus 5.5. D: Claude Fable 5.2.*

That evening Josh wrote a bigger brief: redesign the whole arm from scratch. Each joint sits off to the side of the tube like a knuckle, rods run down every tube to the motor bolts, the fans sit on soft sheet mounts so they stay quiet, and as a side quest, try aluminium extrusion for the tubes.

Four AIs took it on: Gemini 4 Carbon, GPT-6.3 Astra, Claude Opus 5.5 and Claude Fable 5.2. Each drew the whole arm twice, once with tie rods and once with extrusions. This time everyone knew who made what.

Josh didn't pick one arm. He took the idea they shared: joints that step sideways, like a knuckle.

## 20. Start over at the shoulder

*2026-12-18*

![The first try: one knuckle part used twice, a base collar made from two of its caps, and a fan on the side.](./img/16-k1-shoulder.jpg)

*The first try: one knuckle part used twice, a base collar made from two of its caps, and a fan on the side.*

Josh took the best idea from the second bake-off, a joint that sits beside the tube like a knuckle, and asked for just the first three joints, with a fan built into the side.

The design agent made one knuckle part that serves twice, and a base collar made from two of its caps. It fit and moved, but it was mostly a thin plate standing on edge.

The next morning Josh asked for a much stiffer shape for its weight: a wide stance, ribs that do real work, and deep sections.

## 21. Five shapes, none right

*2026-12-18*

![Five shapes for the same part, A to E, for Josh to rate.](./img/17-k2-five-shapes.jpg)

*Five shapes for the same part, A to E, for Josh to rate.*

The agent drew five shapes for the same part and printed how stiff each one is.

Josh didn't like any of them. The part has to be cut from the direction its bolts go in, from two sides only, with a flat face where the next motor bolts on, tapering down from there.

Lesson: choose the cutting direction before drawing anything. All five had been cut the wrong way.

## 22. Cut from two sides, then ribs from a sketch

*2026-12-18*

![Before: the two-sided part with one round outline. After: Josh's diagonal ribs and a lighter floor.](./img/18-k3-before-after.jpg)

*Before: the two-sided part with one round outline. After: Josh's diagonal ribs and a lighter floor.*

The new part is cut from two sides. Its clamp bolts hide in a groove around the motor. A quick hand check showed that two small bolts couldn't hold the motor's torque, so they became two bigger M5 bolts plus a key. A reviewer that had never seen the design found 20 making problems, such as walls a few hundredths of a millimetre thick, and 11 were fixed.

Josh wanted nothing sticking out: from outside it should read as clean rounds. Then he drew diagonal ribs over a picture of it to make it less boxy.

The agents built his three diagonal options and tested each one in a detailed computer stress run on the workstation. The version with all three is about 10% lighter than the boxy one, and a little stiffer.

## 23. The whole arm, rebuilt around the knuckle

*2026-12-18*

![All seven joints with the new knuckle parts and two 500 mm tubes.](./img/19-full-arm-k3.jpg)

*All seven joints with the new knuckle parts and two 500 mm tubes.*

With the shoulder settled for now, the agent rebuilt the whole arm around the same family of knuckle parts. The second shoulder joint reuses the first one's parts unchanged. The joints step sideways and back so the forearm and wrist stay over the base, and the elbow folds a full 180°.

## 24. The computer's shape depended on a wrong assumption

*2026-12-18*

![The same part, the same weight, shaped by the same software. Only the parts around it changed.](./img/20-flexible-neighbours.jpg)

*The same part, the same weight, shaped by the same software. Only the parts around it changed.*

Software worked out where metal does the most good in the shoulder part, by removing what carries little load. The first run treated the motors and bolts on either side as perfectly rigid.

Josh spotted the flaw: real motors and bolts give a little, and that changes where the load goes.

With flexible neighbours the software moved the metal outward, and the joint flexes about 14% less at the same weight.

## 25. Four AIs, one clamp, and a winner

*2026-12-20*

![ChatGPT's clamp: the screw ears melt into the band.](./img/21-astra-clamp.jpg)

*ChatGPT's clamp: the screw ears melt into the band.*

The screw ears on the shoulder clamp still looked bolted on, so Josh put that one part to a contest. Four AIs each redrew it.

Josh picked ChatGPT's version. It became the shoulder clamp.

## 26. Testing it with its neighbours, and a smoother shoulder

*2026-12-22*

![The base of the shoulder part before and after, and the stress in the new one. Red is the most loaded.](./img/22-smooth-transition.jpg)

*The base of the shoulder part before and after, and the stress in the new one. Red is the most loaded.*

Josh asked for stress tests that include the parts on both sides of a joint, bolts and all. They showed something the simpler tests had hidden: tightening the clamp screws bends the thin tabs they sit on. That still needs fixing.

He also wanted a cleaner blend where the round clamp meets its base. One smooth sweep now replaces two cut cones. It is 5 to 7% stiffer for 4% more weight.

## 27. Five whole arms

*2026-12-22*

![All five first-round arms, drawn the same way.](./img/23-five-arms.jpg)

*All five first-round arms, drawn the same way.*

Next, Josh handed over the whole arm: structure, quiet cooling, fabric sleeves and covers with no screws in sight. The two long sections got shorter, from 500 to 450 mm.

Five AIs each designed a complete arm. All of them can carry 2 kg at full reach for about 10 to 16 minutes by calculation; none can hold much forever yet.

Every part is side by side on the round 1 page, under Bake-offs.

## 28. Round 2: learning from each other

*2026-12-22*

![The five round 2 arms at work (top) and folded up (bottom).](./img/26-round2-arms.jpg)

*The five round 2 arms at work (top) and folded up (bottom).*

The five AIs got to see each other's arms, borrowed the best ideas and tried again. Each arm now folds flat after turning one joint at most. By calculation, they hold 2 kg at full reach for 11 to 18 minutes; round 1's managed 10 to 16.

A separate check still caught mistakes the designers had missed. On Gemini's arm, two covers jam the joints they sit on. On Fable's, no socket can reach the nuts that tighten the tubes. Both look like small fixes.

Every part is side by side on the round 2 page, under Bake-offs.

## 29. One arm from all ten

*2026-12-25*

![The arm on 25 December, with its covers on and off.](./img/28-whole-arm-covers.jpg)

*The arm on 25 December, with its covers on and off.*

Josh picked none of the round 2 arms. Instead, 3D Builds, one of the five, got both rounds to learn from and drew a third, in the style of Claude Opus's round 1 arm.

Over three days it became one complete arm: four quiet fans blowing under the covers, steel stops on all seven joints, and every wire and plug drawn in. By calculation it weighs 13.7 kg and holds 2 kg at full reach, gripper included, for about 11 minutes.

## 30. One cable per joint, plug to plug

*2026-12-28*

![The wires each motor comes with, to scale: power in and out, and data (CAN) in and out. XT60 and XT30 are the bigger and smaller power plugs. Drawn from the maker's sheet; wire thickness is a guess.](./img/29-motor-leads.jpg)

*The wires each motor comes with, to scale: power in and out, and data (CAN) in and out. XT60 and XT30 are the bigger and smaller power plugs. Drawn from the maker's sheet; wire thickness is a guess.*

Every motor arrives with four long wires already attached, at least 1.4 m in all, and there is little room to tuck them behind it.

Josh chose to cut them short, the same way on every motor of a size, so any one can be swapped for another. Each joint then gets one cable, plug to plug, with no splits and no soldering inside the arm. The three joints nearest the base use a bigger plug; the other four use a smaller one.

## 31. From two halves to one piece

*2026-12-30*

![The upper shoulder joint. Before: a cap (blue) and a cradle (gray) squeeze the motor. After: the motor's front is screwed to one gray part, and a finned sleeve cools it.](./img/30-clamp-to-one-piece.jpg)

*The upper shoulder joint. Before: a cap (blue) and a cradle (gray) squeeze the motor. After: the motor's front is screwed to one gray part, and a finned sleeve cools it.*

The clamp needed one more fix: a small slanted lip to stop the motor tilting. In simulation it helped, but each lip would have to be shaved by hand to fit its own motor. No clamp was ever cut.

On 30 December Josh dropped the clamp. Each joint becomes one solid piece of aluminum, cut from a block about 4 inches on a side. The first version fitted together in the computer model, but it was boxy. Its strength and cooling still have to be checked.

## 32. Josh draws the shoulder himself

*2026-12-31*

![Josh's own CAD of the shoulder part, 31 December.](./img/27-josh-bracket.jpg)

*Josh's own CAD of the shoulder part, 31 December.*

Josh took the boxy shoulder part into the CAD program and redrew it by hand. The motor now slides into one round drum, open at the back and cut away at a slant. A large, smooth radius carries it down to a round foot.

As drawn it weighs about 272 g, against 327 g for the boxy one. This is the direction for every joint.

The same round shape then went onto all six brackets that join one motor to the next. In the computer model every joint turns through its full travel without touching anything. Where the arm folds, a gap of about 25 mm stays open, wide enough for a finger. Strength and cooling still have to be checked.
