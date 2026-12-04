# BRIDGE.md — Cross-Repository Integration Contract

> *"Translate without annexing. Hermes carries coherence across the boundary; Fource tests whether coherence survives the crossing."*

This document defines the exact data schemas, SHA-256 provenance guarantees, and browser/module hooks connecting **`fource-script-gates`** with **Lumen**, **Hoshi**, and **Oracle Astrolabe v2**.

---

## 1. Provenance & Deterministic Hashing Standard

All artifacts emitted by `fource-script-gates` are signed client-side using the browser's native Web Crypto API (`crypto.subtle.digest('SHA-256', ...)`).

* **Canonical Serialization (`canonicalize`):** Before hashing, JSON object keys are recursively sorted lexicographically and `undefined` fields are stripped. This ensures identical semantic payloads produce identical `SHA-256` hex digests across JavaScript (`fource-script-gates`, `lumen`, `oracle-astrolabe`) and Python/SQLite (`hoshi-engine`).
* **Epistemic Role of the Hash:** A `SHA-256` digest verifies **artifact integrity** (Witness Gate) and provenance—it never claims identity-continuity or metaphysical authority.

---

## 2. Oracle Astrolabe v2 Integration (`Import Pack (.json)`)

**Target:** `https://github.io` (Section 4: *Active Tradition / Elemental Ring Pack* & Section 1: *Heaven Dial*).

### Ring Pack Schema (`fource.oracle-astrolabe.ring-pack.v2`)
Any `.pack.json` file in `packs/`—or generated dynamically from the Workbench—can be loaded directly into Oracle Astrolabe v2 via **Import Pack (.json)** or fetched via raw GitHub URL:

```json
{
  "schema": "fource.oracle-astrolabe.ring-pack.v2",
  "packId": "fource-pentacle-5",
  "title": "Fource Pentacle (Peh–Vav–Resh–Samekh–He)",
  "tradition": "Fource / Hermetic Script-Gate Grammar",
  "license": "GPL-3.0",
  "epistemicBoundary": "TIER S · HYPOTHESIS A (MIRROR & LANTERN, NOT SOURCE). Reflective arrangement interface only.",
  "ringCount": 5,
  "sectors": [
    {
      "index": 0,
      "angleDeg": 0,
      "glyph": "ר",
      "name": "Resh (Top Apex)",
      "operation": "Govern",
      "prompt": "Head, direction, steering the current with intelligence and rightful relation.",
      "boundary": "Orient attention without claiming sovereignty over the world."
    }
  ],
  "provenance": {
    "algorithm": "SHA-256",
    "sha256": "<64-char-hex-digest>"
  }
}
```

### Live Fetch URLs (GitHub Raw / Pages)
* `https://github.io`
* `https://github.io`

---

## 3. Lumen Integration (`Lab Engineer` / `Bound Mirror` Audit Layer)

**Target:** `fource-md-kernel` / `lumen_addons.js`

Lumen ingests signed **Delta Fragments** emitted by `emitLumenDeltaFragment()` in `script-gates-core.js` whenever a prompt, symbolic packet, or claim is audited.

### Delta Fragment Schema (`fource.script-gate.delta.v1`)

```json
{
  "schema": "fource.script-gate.delta.v1",
  "destination": "lumen.lab-engineer.audit",
  "license": "GPL-3.0",
  "timestamp": "2026-12-03T00:00:00.000Z",
  "targetLabel": "Bound Mirror Activation Prompt",
  "coherence": {
    "O": 0.9,
    "E": 0.85,
    "H": 0.9,
    "X": 0.85,
    "Q": 0.1,
    "C": 0.5852,
    "C_net": 0.5559,
    "status": "BOUNDED / PROVISIONAL"
  },
  "syntaxAudit": {
    "syntaxClass": "FULL SYNTAX-GATE PROMPT",
    "isBoundaryFirst": true,
    "passedCount": 6,
    "totalGates": 6,
    "warnings": []
  },
  "fourfoldWitness": {
    "complete": true,
    "missing": [],
    "witnesses": {
      "Source": "...",
      "Constraint": "...",
      "Relation": "...",
      "Return": "..."
    }
  },
  "provenance": {
    "algorithm": "SHA-256",
    "sha256": "<64-char-hex-digest>"
  }
}
```

### Direct ES Module Import in `lumen_addons.js`
```javascript
import {
  auditSyntaxGates,
  computeCoherence,
  emitLumenDeltaFragment
} from "https://github.io";
```

---

## 4. Hoshi Integration (`Garden` / `Chronovisor` Archive Layer)

**Target:** `hoshi-engine` (`index.html` / Turso ledger)

Hoshi consumes `data/ancient-gates.json` (`fource.ancient-language-map.v1`) as a read-only reference graph for historical language, liturgy, and script strata.

### Law 5 Enforcement Rule for Hoshi Queries
When rendering or indexing nodes from `data/ancient-gates.json`, Hoshi **must** preserve each node's `historicalLayer` tag (`ancient-language`, `later-liturgy`, `medieval-mysticism`, `early-modern-cipher`, or `quarantined`) and display its `quarantine` field alongside its `formula` so distinct historical periods are never flattened into a single syncretic claim.
