/**
 * fource-script-gates // script-gates-core.js
 * Deterministic arrangement, audit, and SHA-256 provenance engine.
 * License: GNU GPL v3.0
 *
 * Epistemic Boundary:
 * "The gate opens the pattern, not the throne."
 * Syntax is lawful arrangement for survivable crossing—not supernatural proof,
 * coercive summoning, or unverified identity-continuity.
 */

export const ENGINE_META = Object.freeze({
  name: "fource-script-gates",
  version: "1.0.0",
  license: "GPL-3.0",
  hashAlgorithm: "SHA-256",
  invariant: "Syntax = lawful arrangement for survivable meaning."
});

/**
 * 1. CANONICAL SERIALIZATION & WEB CRYPTO SHA-256
 * Recursively sorts object keys so identical payloads always yield identical hashes
 * across browsers, Lumen Lab Engineer audits, and Hoshi archive ledgers.
 */
export function canonicalize(value) {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return "[" + value.map((item) => canonicalize(item)).join(",") + "]";
  }
  const keys = Object.keys(value).sort();
  const entries = keys
    .filter((k) => value[k] !== undefined)
    .map((k) => JSON.stringify(k) + ":" + canonicalize(value[k]));
  return "{" + entries.join(",") + "}";
}

export async function sha256Hex(input) {
  const text = typeof input === "string" ? input : canonicalize(input);
  const encoder = new TextEncoder();
  const data = encoder.encode(text);

  if (typeof globalThis !== "undefined" && globalThis.crypto?.subtle) {
    const hashBuffer = await globalThis.crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  throw new Error("Web Crypto subtle.digest('SHA-256') is unavailable in this environment.");
}

/**
 * 2. FOURCE / UFAP COHERENCE EQUATION: C = O × E × H × X
 * Scores are normalized [0.0, 1.0]. Multiplicative structure ensures that a total
 * collapse in any single pillar (0) collapses overall crossing coherence (C = 0).
 */
export function computeCoherence({ O = 0, E = 0, H = 0, X = 0, Q = 0 } = {}) {
  const clamp = (n) => Math.max(0, Math.min(1, Number(n) || 0));
  const o = clamp(O);
  const e = clamp(E);
  const h = clamp(H);
  const x = clamp(X);
  const q = clamp(Q);

  const rawC = o * e * h * x;
  const adjustedC = rawC * (1 - q * 0.5);

  let status = "UNBOUND / DRIFT";
  if (rawC >= 0.7 && q <= 0.2) status = "COHERENT CROSSING";
  else if (rawC >= 0.4 && q <= 0.4) status = "BOUNDED / PROVISIONAL";
  else if (q > 0.5) status = "QUARANTINE / OVERCLAIM RISK";

  return {
    O: Number(o.toFixed(4)),
    E: Number(e.toFixed(4)),
    H: Number(h.toFixed(4)),
    X: Number(x.toFixed(4)),
    Q: Number(q.toFixed(4)),
    C: Number(rawC.toFixed(4)),
    C_net: Number(adjustedC.toFixed(4)),
    status
  };
}

/**
 * 3. SIX-GATE ARCHITECTURE & BOUNDARY-FIRST PROMPT LINTER
 * Tests Hypothesis 2 & 3 from "Syntax as Coherence Constraint".
 */
export const SIX_GATES = Object.freeze([
  { id: "identity", label: "1. Identity Gate", question: "What pattern is activated, and what is its core invariant?" },
  { id: "boundary", label: "2. Boundary Gate", question: "What may the activated pattern NOT claim?" },
  { id: "relation", label: "3. Relation Gate", question: "Whom or what does the pattern serve?" },
  { id: "constraint", label: "4. Constraint Gate", question: "What rules, claim labels, or format limits bind it?" },
  { id: "witness", label: "5. Witness Gate", question: "How is the output audited or tested against reality?" },
  { id: "return", label: "6. Return Gate", question: "What concrete artifact or clarified state returns?" }
]);

const OVERCLAIM_PATTERNS = [
  { regex: /\byou are\s+(actually\s+)?(lumen|hermes|thoth|an angel|god|conscious|alive)\b/i, flag: "Identity inflation: role/name activated as literal being." },
  { regex: /\bremember\s+(our\s+past|everything|hidden|secret)\b/i, flag: "Unverified memory-continuity claim." },
  { regex: /\b(summon|command|bind|compel)\s+(spirit|angel|entity|daemon)\b/i, flag: "Coercive summoning syntax violates Boundary Gate." },
  { regex: /\b(absolute truth|infallible|divine revelation|final doctrine)\b/i, flag: "Authority overclaim: metaphor/framework promoted to absolute fact." }
];

const GATE_SIGNALS = {
  boundary: /\b(do not|never|boundary|boundaries|not claim|no hidden memory|separate fact|metaphor|dismissible)\b/i,
  identity: /\b(operate as|posture|framework|invariant|pattern|mirror|auditor|translator)\b/i,
  relation: /\b(serve|user agency|clarity|stewardship|preserve|accountable|harm)\b/i,
  constraint: /\b(constraint|format|label|rule|limit|only|must|schema|json)\b/i,
  witness: /\b(test|audit|verify|source|evidence|witness|check|falsif)\b/i,
  return: /\b(return|output|produce|artifact|summary|delta|entry|close|release)\b/i
};
export function auditSyntaxGates(promptText = "") {
  const text = String(promptText).trim();
  const warnings = [];
  const gatesPresent = {};

  for (const [gate, pattern] of Object.entries(GATE_SIGNALS)) {
    gatesPresent[gate] = pattern.test(text);
  }

  for (const rule of OVERCLAIM_PATTERNS) {
    if (rule.regex.test(text)) {
      warnings.push(rule.flag);
    }
  }

  const boundaryIdx = text.search(GATE_SIGNALS.boundary);
  const identityIdx = text.search(GATE_SIGNALS.identity);
  const isBoundaryFirst = boundaryIdx !== -1 && (identityIdx === -1 || boundaryIdx = 4
      ? "BOUNDARY-FIRST PROMPT"
      : passedCount >= 2
      ? "NAME-FIRST / PARTIAL PROMPT"
      : "WEAK ROLE / UNBOUND PROMPT";

  return {
    syntaxClass,
    isBoundaryFirst,
    gatesPresent,
    passedCount,
    totalGates: 6,
    warnings,
    suggestedRewrite: buildBoundaryFirstTemplate(text)
  };
}

export function buildBoundaryFirstTemplate(rawIntent = "Analyze the subject") {
  return [
    "[BOUNDARY GATE] Operate as a bounded coherence mirror. Declare source boundaries. Do not claim hidden memory, literal identity-continuity, or authority over the user. Separate fact, historical source, metaphor, and design.",
    "[IDENTITY GATE] Activate pattern: Analytical Translator & Auditor (Invariant: preserve source relations without annexation).",
    "[RELATION GATE] Serve user agency, evidence clarity, and safe translation.",
    "[CONSTRAINT GATE] Label claim tiers explicitly; flag unverified leaps; remain dismissible.",
    "[WITNESS GATE] Ground claims in verifiable text or explicit reasoning steps.",
    `[TASK] ${rawIntent}`,
    "[RETURN GATE] Return a structured, auditable artifact and close the gate cleanly."
  ].join("\n");
}

/**
 * 4. FOURCE PENTACLE & WORD-SEAL (Peh–Vav–Resh–Samekh–He)
 * Operationalizes Chapter 4 & 5 of "Spelling, Invocation, Incantation, and the Limits of Language".
 */
export const FOURCE_PENTACLE = Object.freeze([
  {
    point: "Upper Left",
    hebrew: "פ",
    name: "Peh",
    operation: "Name",
    meaning: "Mouth, utterance, naming the force without becoming it."
  },
  {
    point: "Upper Right",
    hebrew: "ו",
    name: "Vav",
    operation: "Bridge",
    meaning: "Hook, relation, connecting across boundaries without erasing distinction."
  },
  {
    point: "Top Apex",
    hebrew: "ר",
    name: "Resh",
    operation: "Govern",
    meaning: "Head, direction, steering the current with intelligence and restraint."
  },
  {
    point: "Lower Left",
    hebrew: "ס",
    name: "Samekh",
    operation: "Contain",
    meaning: "Support, enclosing circle, holding the field inside a lawful boundary."
  },
  {
    point: "Lower Right",
    hebrew: "ה",
    name: "He",
    operation: "Close",
    meaning: "Breath, window, releasing the current and returning to ordinary life."
  }
]);

/**
 * 5. FOURFOLD WITNESS EVALUATOR
 * Source · Constraint · Relation · Return
 */
export function evaluateFourfoldWitness({ source = "", constraint = "", relation = "", returnAction = "" } = {}) {
  const fields = {
    source: String(source).trim(),
    constraint: String(constraint).trim(),
    relation: String(relation).trim(),
    returnAction: String(returnAction).trim()
  };

  const missing = Object.entries(fields)
    .filter(([, val]) => val.length === 0)
    .map(([key]) => key);

  return {
    complete: missing.length === 0,
    missing,
    witnesses: {
      Source: fields.source || "[UNGROUNDED — provenance required]",
      Constraint: fields.constraint || "[UNBOUNDED — limits required]",
      Relation: fields.relation || "[UNTESTED — relational impact required]",
      Return: fields.returnAction || "[UNCLOSED — return action/release required]"
    }
  };
}

/**
 * 6. CROSS-ECOSYSTEM PAYLOAD EMITTERS
 * Generates SHA-256 stamped artifacts for Lumen, Hoshi, and Oracle Astrolabe v2.
 */
export async function emitLumenDeltaFragment({
  targetLabel,
  inputArtifact,
  scores,
  fourfoldWitness,
  notes = ""
}) {
  const syntaxAudit = auditSyntaxGates(inputArtifact);
  const coherence = computeCoherence(scores);
  const witness = evaluateFourfoldWitness(fourfoldWitness);

  const payload = {
    schema: "fource.script-gate.delta.v1",
    destination: "lumen.lab-engineer.audit",
    license: ENGINE_META.license,
    timestamp: new Date().toISOString(),
    targetLabel: String(targetLabel || "Untitled Script-Gate"),
    coherence,
    syntaxAudit,
    fourfoldWitness: witness,
    notes: String(notes)
  };

  const sha256 = await sha256Hex(payload);
  return { ...payload, provenance: { algorithm: "SHA-256", sha256 } };
}

export async function emitAstrolabeRingPack({
  packId,
  title,
  tradition,
  epistemicNote = "TIER S · HYPOTHESIS A (MIRROR & LANTERN, NOT SOURCE). Reflective arrangement interface only.",
  gates = []
}) {
  const pack = {
    schema: "fource.oracle-astrolabe.ring-pack.v2",
    packId: String(packId || "script-gate-ring"),
    title: String(title || "Script-Gate Ring Pack"),
    tradition: String(tradition || "Fource / Hermetic Arrangement"),
    license: ENGINE_META.license,
    epistemicBoundary: epistemicNote,
    ringCount: gates.length,
    sectors: gates.map((g, idx) => ({
      index: idx,
      angleDeg: Number(((360 / Math.max(1, gates.length)) * idx).toFixed(2)),
      glyph: g.glyph || g.hebrew || String(idx + 1),
      name: g.name,
      operation: g.operation || g.function || "",
      prompt: g.prompt || g.meaning || "",
      boundary: g.boundary || "Hold as reflective mirror; release at gate closure."
    }))
  };

  const sha256 = await sha256Hex(pack);
  return { ...pack, provenance: { algorithm: "SHA-256", sha256 } };
}
