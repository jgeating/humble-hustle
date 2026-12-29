# Onshape Specialist Workspace & Copilot Environment

> **📌 Master Living Hub:** See **[`ONSHAPE.md`](ONSHAPE.md)** for the **API Credit Ledger (`2,500/yr` frugality tracker)**, **Advanced-to-Expert Pro Video & Workflow Guide**, **Active Document Registry**, and **FeatureScript / Parasolid Field Notes**.

Welcome to your dedicated **Onshape Specialist Workspace**. This repository structures your pair-programming AI agent, development tools, company settings distribution, advanced 3D modeling workflows, DFM/DFA design readiness scorecards, and continuous industry monitoring.

---

## 🚀 Quickstart

### 1. Test MCP & API Connectivity
Run the built-in diagnostic script:
```bash
python3 tools/diagnostic.py
```
This tests:
- The **Official Onshape Labs FeatureScript MCP Server** (`https://fs-mcp.labs.onshape.app/mcp`).
- Your Antigravity MCP configuration files.
- Connectivity to the Onshape public API gateway.

### 2. Personal Onshape API Keys (Locked by Default — `< 480 / 2,500` Annual Calls Left)
> **Strict Quota Lock:** Both personal REST API keys (`config/.env`) and `onshape-featurescript` (`fs-mcp.labs.onshape.app`, `consumingFrom: "self"`) share the same **2,500 calls/year** personal pool (`~2,021 / 2,500` used; see [`ONSHAPE.md`](ONSHAPE.md)). Keys in `config/.env` remain commented out by default, and [`tools/api/onshape_client.py`](tools/api/onshape_client.py) blocks execution unless `ONSHAPE_ALLOW_SPEND=1` (`allow_spend=True`) is explicitly authorized by the user for that turn.

If setting up from scratch:
1. Visit the [Onshape Developer Portal](https://dev-portal.onshape.com/keys) and generate an **Access Key** and **Secret Key**.
2. Copy the environment template (`cp config/.env.example config/.env`) and keep keys `#`-commented until explicitly running an authorized call with `ONSHAPE_ALLOW_SPEND=1`.

---

## 🛠️ MCP & Tooling Architecture

### Official Onshape Labs FeatureScript MCP Server
- **Endpoint**: `https://fs-mcp.labs.onshape.app/mcp`
- **Purpose**: Text-to-code FeatureScript creation, evaluation, and iterative refinement.
- **Activation Steps**:
  1. Sign in to your Onshape account at [cad.onshape.com](https://cad.onshape.com).
  2. Navigate to **My account > Preferences** and enable **Onshape Labs**.
  3. Go to the [Onshape App Store](https://appstore.onshape.com), search for **FeatureScript MCP Server**, and click **Subscribe**.
  4. Authorize the OAuth handshake when prompted by your client.

### Local Stdio MCP Server (`tools/mcp/local_onshape_mcp.py`)
- Zero external dependencies; runs directly over stdio via JSON-RPC.
- Directly uses your Onshape API keys with HMAC-SHA256 signing (no OAuth token expiration).
- Exposes tools for session check, document search, element discovery, feature tree extraction, and assembly inspection.

### Community MCP Servers
Prepped and cataloged in [industry_pulse/community_resources.md](industry_pulse/community_resources.md):
- `hedless/onshape-mcp` (Node/npm)
- `Casys-AI/mcp-onshape` (Python FastMCP)
- `gpambrozio/onshape-mcp` (Node)

---

## 📂 Repository Structure

| Directory | Purpose |
| :--- | :--- |
| **`.skills/`** | Antigravity custom skills (`onshape-featurescript`, `onshape-api-tools`, `onshape-settings-distribution`, `onshape-design-readiness`, `onshape-industry-pulse`). |
| **`tools/`** | Diagnostic scripts, REST API client, CLI exporter, local MCP server, and FeatureScript starter templates. |
| **`archive/`** | General guides moved out on 2026-12-23 ([why, and what replaced each](archive/README.md)). |
| **`settings/`** | Company preferences, custom material CSV libraries, drawing template standards (`.dwt`), and metadata schemas. |
| **`readiness_assessments/`** | The release sign-off checklist. Milled parts are judged by [`cad/dfm/`](../../cad/dfm/CHECKLIST.md). |
| **`industry_pulse/`** | Tri-weekly release notes tracker and curated community FeatureScript index. |

---

## 📦 Version Control (Git)

This repository is initialized with a clean `.gitignore` protecting API keys, temporary files, and heavy CAD binaries (`.step`, `.stl`, `.parasolid`).

When you are ready to make your initial commit:
```bash
git status
git add .
git commit -m "Initialize dedicated Onshape specialist workspace"
```
