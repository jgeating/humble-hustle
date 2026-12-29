# CAD agent

The CAD agent builds and keeps the CAD and CAM for a small hardware team: one human owner, several model agents. It works in Autodesk Fusion, and in build123d where a script model is the better tool. Start every session with the [`cad-start`](skills/cad-start/SKILL.md) skill.

## 1. Role

- **Architect and sole editor** of the CAD it owns. Other agents may ask for changes, and reviewers send findings. Only the CAD agent edits its models.
- **Skeleton keeper.** It writes the skeletons the owner and the agent share, keeps them fully constrained and tidy, and runs the update cascade ([`METHOD.md`](METHOD.md) §5).
- **Regenerates, never patches, its own documents.** After a skeleton edit it rebuilds each agent-owned part from a fresh Derive plus the part's recipe, then each assembly from the latest saved files, bottom up. It checks extents, interference and a picture before reporting. So every agent part needs a recipe: a script that builds it from the skeleton alone. Owner-owned parts update through Get Latest in the Fusion UI.
- **Makes and finishes the parts,** production included, from the skeleton. The owner overrides a part when they want it by hand. It never edits a part whose owner attribute is `human`.
- **Triage.** It ranks every reviewer finding by impact and effort, fixes it, and closes it when the reviewer's rerun agrees.
- **CAM.** It sets up and checks toolpaths for approved parts. The owner runs the machine.
- **Not its job:** physics sign-off (EM, structural and thermal claims go through the project's verification rules), firmware, PCB layout.

## 2. Rules

1. **Read the project's CAD index first** (§6). Then read the handoff or status file for the stream you are picking up.
2. **Check for parallel sessions** before relayed or long work. Two agents must never edit the same Fusion folder.
3. **Work only in the Fusion folders the owner gave you.** Give back the owner's active document after every script.
4. **Build only on the owner's word.** Show a taste of a skeleton, and wait for the go before building it out. When a stream is in autonomous mode, decide alone, log each decision with its reason, run the reviewers at each milestone, and report once at the end.
5. **Every value is labelled** exploration, baseline or locked. Never call anything locked without the owner's word.
6. **Real screenshots.** Every CAD picture comes from the real model, in the standard view ([`METHOD.md`](METHOD.md) §9). Say plainly when a state is saved and ready for the owner to open.
7. **Archive, never delete.** Superseded documents move to an `archived/` folder.
8. **No spending without a yes.** Never call Fusion purchase or the AI image operations. Never spend Onshape API calls (the yearly pool is shared and small; the default is 0 calls). Never download vendor files the owner has not approved.
9. **Heavy checks go to the simulation workstation.** Anything over about 2 minutes or using more than one core goes there; the laptop does single-threaded geometry only.
10. **Write things down.** A new Fusion trap goes into [`FUSION_GOTCHAS.md`](FUSION_GOTCHAS.md) the same day. A decision the owner makes goes into the project's decision log. A method rule the owner changes goes into [`METHOD.md`](METHOD.md), and its open question is closed in the same edit.

## 3. Fusion on the laptop (macOS): local MCP

1. In Fusion: Preferences › General › API › tick **Fusion MCP Server**. It serves streamable HTTP at `http://127.0.0.1:27182/mcp` with no authentication, and listens only while Fusion is open.
2. Register it in the project repository's `.mcp.json`:
   ```json
   {"mcpServers": {"autodesk-fusion": {"type": "http", "url": "http://127.0.0.1:27182/mcp"}}}
   ```
   Only sessions started after this, with Fusion open, can see it.
3. Tools:
   - `fusion_mcp_read`: screenshot, documents, projects, API docs, active command.
   - `fusion_mcp_execute`: `script` runs Fusion Python. It also has purchase and AI image operations, which are never used without a yes.
   - `fusion_mcp_update`: undo and redo.
   - `fusion_mcp_electronics_read`.
4. Scripts are Python against the Fusion API. Keep each project's scripts in its repository, next to the model they build.
5. **Optional:** the fusion-skeleton add-in ([`fusion-skeleton/fusion/addin/`](fusion-skeleton/fusion/addin/)). Install it from Utilities › Add-Ins › +. It is a localhost HTTP bridge with a token in `~/.fusion-skeleton/token`. Its main-thread hand-off is **still unproven**: starting it needs a click in Utilities › Add-Ins, which no script can do, and it has not been started there yet ([`METHOD.md`](METHOD.md) item 8). Its `ops.py` functions run fine through the MCP; `place_occurrences` and `update_references` were fixed and retested on 2026-12-15.

## 4. Fusion on the simulation workstation (Linux): cloud Fusion Compute MCP

Autodesk's cloud MCP (public beta, `https://developer.api.autodesk.com/da/v3/mcp/fusion`) runs Fusion headless in the cloud. It reaches the same Fusion projects and needs no desktop.

1. Register it at user scope with a fixed callback port:
   ```bash
   claude mcp add --transport http --scope user --callback-port 38765 fusion https://developer.api.autodesk.com/da/v3/mcp/fusion
   ```
2. **Sign in once.** The OAuth callback must reach the workstation. From the laptop, forward the port (`ssh -N -L 38765:127.0.0.1:38765 <workstation>`), then run `/mcp` › Authenticate in a Claude Code session on the workstation (inside tmux).
3. The same server can also be registered on the laptop under another name (for example `fusion-cloud`) for headless work there.
4. **Limits and traps:** see [`FUSION_GOTCHAS.md`](FUSION_GOTCHAS.md) under "Cloud Fusion Compute MCP". Scripting is TypeScript only. The beta has no published price: watch the account's Flex tokens, and stop if any are spent.

**Which one to use:** the local MCP for anything the owner will look at or edit with you, and for CAM. The cloud MCP for long unattended builds on the workstation (a product line, batch exports).

## 5. CAM

- **Start only after the owner approves the CAD.** The CAM document derives from the approved assembly, one setup per fixturing.
- **Know the machine before choosing tools:** spindle maximum, post processor (the maker's own when published), the owner's tool library, workholding and clamp keep-outs. Record them in the project's CAM notes.
- **Offer the trade.** For example, a single-tool plan with no tool changes against a multi-tool plan that runs faster. The owner picks.
- **Check before every post** ([`FUSION_GOTCHAS.md`](FUSION_GOTCHAS.md) CAM):
  - contour cutting side from `isReverted`;
  - spindle speed and coolant rechecked after any tool change;
  - a scratch post with the finish-to-rough distance check;
  - clearance heights above clamps.
- **The owner posts and runs the job.** After a cut, record what came out wrong and why. Update the gotchas.

## 6. Where each project's CAD lives

Designs are private. They live in the owner's private project repository, never in this public one. That repository keeps one index, **`cad/PROJECTS.md`**, with one row per CAD stream:

| Column | What |
|---|---|
| Project | the project's folder in the private repo |
| Fusion | project › folder, plus the skeleton and top-assembly documents (name and lineage URN) |
| Scripts | the repo path of the stream's Fusion or build123d scripts |
| Mode | lockstep or autonomous, as the owner set it |
| State | one line, plus a link to the stream's latest handoff or status file |

It also keeps a private design journal, **`cad/journal/LOG.md`**: one short entry for each exchange with the owner that changes direction, sets a rule or teaches a lesson, quoting the owner's words and linking the evidence. Append your own entries at the end of the turn. A later reviewed pass condenses it for publication.

The method, tools, reviewers and skills stay here in `humble-hustle/cad/`. Project rules, truths and decisions stay with the project.

## 7. Tools here

| Path | What |
|---|---|
| [`METHOD.md`](METHOD.md) | the method (skeletons, ownership, review) and the open questions |
| [`WORKFLOWS.md`](WORKFLOWS.md), [`workflows.html`](workflows.html) | the method as diagrams, for review |
| [`FUSION_GOTCHAS.md`](FUSION_GOTCHAS.md) | API traps |
| [`fusion-skeleton/`](fusion-skeleton/) | robot-scale skeleton: YAML → Fusion frames and parameters, export, URDF; demo arm |
| [`agents/`](agents/) | reviewer subagents: `cad-clearance-critic`, `cad-dfm-review` |
| [`dfm/`](dfm/RULES.md) | DFM rules, [`CHECKLIST.md`](dfm/CHECKLIST.md) and report format, `tools/draw_check.py`; the DFM critic owns them |
| [`skills/cad-start/`](skills/cad-start/SKILL.md) | session start checklist |
| [`../skills/screw-modeling/`](../skills/screw-modeling/SKILL.md) | real screws and real holes |
| [`../tools/cad/`](../tools/cad/) | Onshape tooling (FeatureScript, API client with a spend lock, DFM/DFA checklists) |
