# How we build CAD together

Everything hangs off one skeleton: a file of sketches with no solid parts. The agent draws the skeleton and makes each part. You check it in Fusion and take over any part you want to make by hand.

The interactive version is [`workflows.html`](workflows.html). The full rules are in [`METHOD.md`](METHOD.md).

Example: a robot arm.

```mermaid
flowchart LR
  you([You]) -- checks, edits --> S
  ag([CAD agent]) -- draws, maintains --> S
  S["Arm skeleton<br/>joint frames · link lines · mounting faces"]
  S --> B[Base<br/>agent] & U[Upper arm<br/>yours] & F[Forearm<br/>agent, from code] & SC[Screws]
  A[Actuators<br/>bought]
  B & U & F & SC & A --> T[Arm assembly]
```

## The loop

```mermaid
flowchart LR
  brief[You: brief] --> taste[Taste] -->|you: go| skel[Skeleton] -->|you: look in Fusion| parts[Parts]
  parts --> rev[Review] --> fix[Fix] --> show[Show] -->|you: approve| finish[You take over any part] --> cam[CAM]
```

## Six rules

- **One origin per part group.** Every part of a link is drawn in that link's coordinates, starting at its joint. Bought parts keep their own.
- **Numbers live in sketches**, not in a parameter table.
- **One file per part.** Each part reads the skeleton once. Parts never read from each other.
- **Every part has an owner**: the agent or you. Nobody builds on someone else's part.
- **Bought parts stay exact** on the outside.
- **Show the real model**: Fusion screenshots, not redrawn pictures.

## Updating

Edit the skeleton sketch (never delete and redraw it) → save → **Get Latest** in the assembly → save. One save updates every part that changed.

Catch: shapes update, but numbers carried by Derive don't. For now the agent copies shared numbers into each file; the goal is for Derive to carry everything.

## Who owns what

| Tag | Means |
|---|---|
| `agent-python` | made by a script |
| `agent-fusion` | drawn in Fusion by the agent |
| `human` | yours; the agent only reads it |

## Review

Two reviewers check the saved model, one for clashes and one for things that can't be made. They only report. The agent fixes the worst first, and a problem is closed only when its check passes.

## CAM

Starts only after you approve the part. The agent sets up toolpaths and test-posts every job. You run the machine.

## Robots

A short text file lists the links, joints and actuators. Edits go both ways: change the file and the agent updates Fusion; change a sketch in Fusion and the agent pulls it back. Each actuator brings two standard skeletons, one on each side of the joint, sitting on top of each other and only turned.

## Your decisions (2026-12-15)

- **Directions:** Derive should carry everything. Fusion and the robot file are both truth, synced both ways through sketches. Actuators are two standard skeletons, stacked and only turned.
- **Approved:** positions first, then mounting faces; axis triads for frames; Derive into a holder to reuse skeleton bits; three owner tags; MCP only; Fusion screenshots; robot details as built.
