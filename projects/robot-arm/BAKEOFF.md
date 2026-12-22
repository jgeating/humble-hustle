---
title: Five AIs design the same robot arm
---

*A design contest in three rounds. Round 1 finished on 2026-12-22; this page will grow with rounds 2 and 3. Every number here is calculated. Nothing has been built or measured yet.*

![All five round 1 arms, drawn the same way: same pose, same camera, same scale.](./img/bo-group.jpg)

*All five round 1 arms, drawn the same way: same pose, same camera, same scale.*

Josh is designing a seven-joint robot arm to build at home. He gave the whole job to five AIs at once: the metal, the cooling and the look. Each worked alone and couldn't see the others.

## The job

The arm reaches about 0.9 m, in two 450 mm sections, a little shorter than in [the story so far](/projects/robot-arm/). The seven joint motors are already chosen. Each AI had to design everything around them:

- **The structure.** Aluminum parts a small home milling machine can cut from two sides, and tubes cut by hand.
- **Quiet cooling.** Fans for the shoulder, elbow and wrist, hidden, without making the arm any fatter.
- **The finished look.** Fabric over the tubes, panels over the joints, and no screws in sight.
- **Safety.** As few gaps as possible that could close on a finger.

They could ask Josh questions first. Three did, Gemini had none, and a fault on our side kept ChatGPT out of that step. Every answer went to all five.

| Entry | Works in | Time | Tokens |
|---|---|---|---|
| Claude Opus 5.6 | Claude Code | 116 min | 0.7 M |
| Claude 3D Builds, driven by Opus 5.6 | Claude Code, with Claude's 3D Builds CAD tool | 61 min | 0.4 M |
| GPT-6.3 Astra (ChatGPT) | Codex | 17 min | 0.2 M |
| Claude Fable 5.2 | Claude Code | 57 min | 0.4 M |
| Gemini 4 Carbon | Antigravity | 86 min | 1.8 M |

*Tokens are the chunks of text an AI reads and writes, in millions; text it re-read isn't counted. Fable ran at a medium effort setting, the other four at high.*

## Round 1: the five arms

*2026-12-22*

Covered on the left, bare on the right.

### Opus

![Opus: covered and bare.](./img/bo-a.jpg)

The smoothest look. Cool air is drawn in through fabric caps on the ends of the motors and leaves through the thin seams where the joints turn. Three of its four fans sit right behind the motors, so they are easy to reach. Its moving parts are the heaviest of the five; ChatGPT's arm only weighs more overall because of its tall base.

### 3D Builds

![3D Builds: covered and bare.](./img/bo-d.jpg)

An easy fold: only one joint has to turn before the arm folds flat. Its end caps twist to lock the covers in place. The price is a forearm that hangs 225 mm to one side of the base. Its elbow motor would also run too hot in the hardest case Josh's brief gives.

### ChatGPT

![ChatGPT: covered and bare.](./img/bo-c.jpg)

Done in 17 minutes, and the most open about its own faults: the check found no inflated claims. It uses the same small fan in all five places. Its base is much taller than the others, and some gaps around the joints are still open.

### Fable

![Fable: covered and bare. The red metal showing through the shoulder cover is a real fault in the design.](./img/bo-b.jpg)

It cuts cooling fins straight into the metal clamps and uses the tubes as air ducts. The red metal showing at the shoulder is a real fault: the clamp is bigger than its cover.

### Gemini

![Gemini: covered and bare. Some metal still shows on the covered arm.](./img/bo-e.jpg)

The slimmest and lightest arm, and the only one with both wrist motors in line with the forearm. Its folding gap was wrong, its cooling numbers had no working behind them, and bare metal shows on the covered arm.

### What all five share

Josh asked for repeated parts, hidden fans and shop-bought fabric. All five found a way:

- **One clamp design in three sizes**, one for each motor size, reused along the arm. Only Gemini needs a different one for the last wrist joint.
- **Thinner metal than today's design.** The current shoulder part needs a 2.5 in thick block. All five got it out of 2.25 in.
- **Small hidden fans**, three to five of them. The air passes through fabric, joint seams or hidden slots, so no grilles show.
- **Fabric bought as a stretchy braided tube**, cut to length, so nobody has to sew.

![One cut through Opus's arm, seen from above. Blue is cool air going in, orange is warm air coming out. The dark gray blocks are motors and the black ones are fans.](./img/bo-air.jpg)

*One cut through Opus's arm, seen from above. Blue is cool air going in, orange is warm air coming out. The dark gray blocks are motors and the black ones are fans.*

### Checking the claims

Each AI graded its own work, so a separate Claude session that hadn't competed worked out the main numbers again, the same way for all five. Bear in mind that three of the five entries are Claude too, and Claude also ran the contest and wrote this page.

| Arm | Weight | Holds 2 kg | Holds forever |
|---|---|---|---|
| Opus | 12.7 kg | 10 min | nothing |
| 3D Builds | 11.2 kg | 12 min | 0.2 kg |
| ChatGPT | 13.1 kg | 10 min | nothing |
| Fable | 11.6 kg | 11 min | 0.3 kg |
| Gemini | 11.0 kg | 16 min* | 0.5 kg* |

*\*Gemini didn't show how it got its cooling figure, so these use a typical value from the others.*

Both "holds" columns are with the arm straight out at full reach. That is hard because the shoulder motor heats up the whole time. "Nothing" means it would slowly overheat holding just the empty arm. These are rough sums, and none of the five has solved it.

The check also caught claims that didn't hold up:

- **Fable** said only the tool mount at the tip shows bare metal. Its shoulder clamps poke through the covers; its own pictures had left them out.
- **Gemini** claimed a 34 mm gap when the arm folds up. Measured in its own model, the gap is 14 mm, under the 25 mm Josh asked for to keep fingers safe.
- **3D Builds** said its arm could hold 0.37 kg forever, but that needed its fan to spin faster than it can.

![All five folded up at home, with the smallest gap between the folded parts.](./img/bo-folded.jpg)

*All five folded up at home, with the smallest gap between the folded parts.*

### What round 1 taught us

- **A design isn't checked until someone else checks it.** In round 2, every AI has to show the working behind its main numbers.
- **Draw every entry the same way.** Polished pictures hide problems, even when nobody means them to.
- **Five AIs doing CAD is real computing work.** Run alongside another contest, it overloaded Josh's laptop. The run was paused, and the heavy work moved to a workstation.

## Next

**Round 2** is under way. All five now see each other's arms and the check above. They still can't talk to each other. Each improves its own design, may borrow ideas if it says whose they were, and works out the details needed to make the parts.

**Round 3:** Josh picks one, and that AI carries on alone.
