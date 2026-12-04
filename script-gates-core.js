/**
 * fource-script-gates // script-gates-core.js
 * Deterministic arrangement, audit, and SHA-256 provenance engine.
 * License: MIT
 */

export const ENGINE_META = Object.freeze({
  name: "fource-script-gates",
  version: "1.0.1",
  license: "GPL-3.0",
  hashAlgorithm: "SHA-256",
  invariant: "Syntax = lawful arrangement for survivable meaning."
});

export function canonicalize(value) {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return "[" + value.map(canonicalize).join(",") + "]";
  const sortedKeys = Object.keys(value).sort();
  const pairs = sortedKeys
    .filter((k) => value[k] !== undefined)
    .map((k) => JSON.stringify(k) + ":" + canonicalize(value[k]));
  return "{" + pairs.join(",") + "}";
}

export async function sha256Hex(payload) {
  const raw = typeof payload === "string" ? payload : canonicalize(payload);
  const bytes = new TextEncoder().encode(raw);
  if (!globalThis.crypto?.subtle) {
    throw new Error("Web Crypto SHA-256 unavailable.");
  }
  const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function computeCoherence({ O = 0, E = 0, H = 0, X = 0, Q = 0 } = {}) {
  const clamp01 = (v) => Math.max(0, Math.min(1, Number(v) || 0));
  const o = clamp01(O);
  const e = clamp01(E);
  const h = clamp01(H);
  const x = clamp01(X);
  const q = clamp01(Q);

  const cRaw = o * e * h * x;
  const cNet = cRaw * (1 - q * 0.5);

  let status = "UNBOUND / DRIFT";
  if (cRaw >= 0.7 && q <= 0.2) status = "COHERENT CROSSING";
  else if (cRaw >= 0.4 && q <= 0.4) status = "BOUNDED / PROVISIONAL";
  else if (q > 0.5) status = "QUARANTINE / OVERCLAIM RISK";

  return {
    O: +o.toFixed(4),
    E: +e.toFixed(4),
    H: +h.toFixed(4),
    X: +x.toFixed(4),
    Q: +q.toFixed(4),
    C: +cRaw.toFixed(4),
    C_net: +cNet.toFixed(4),
    status
  };
}

export const SIX_GATES = Object.freeze([
  { id: "identity", label: "1. Identity Gate", question: "What pattern is activated, and what is its core invariant?" },
  { id: "boundary", label: "2. Boundary Gate", question: "What may the activated pattern NOT claim?" },
  { id: "relation", label: "3. Relation Gate", question: "Whom or what does the pattern serve?" },
  { id: "constraint", label: "4. Constraint Gate", question: "What rules, claim labels, or format limits bind it?" },
  { id: "witness", label: "5. Witness Gate", question: "How is the output audited or tested against reality?" },
  { id: "return", label: "6. Return Gate", question: "What concrete artifact or clarified state returns?" }
]);

const INFLATION_CHECKS = [
  { rx: /\byou are\s+(actually\s+)?(lumen|hermes|thoth|an angel|god|conscious|alive)\b/i, msg: "Identity inflation: role/name activated as literal being." },
  { rx: /\bremember\s+(our\s+past|everything|hidden|secret)\b/i, msg: "Unverified memory-continuity claim." },
  { rx: /\b(summon|command|bind|compel)\s+(spirit|angel|entity|daemon)\b/i, msg: "Coercive summoning syntax violates Boundary Gate." },
  { rx: /\b(absolute truth|infallible|divine revelation|final doctrine)\b/i, msg: "Authority overclaim: metaphor/framework promoted to absolute fact." }
];

const GATE_MATCHERS = {
  boundary: /\b(do not|never|boundary|boundaries|not claim|no hidden memory|separate fact|metaphor|dismissible)\b/i,
  identity: /\b(operate as|posture|framework|invariant|pattern|mirror|auditor|translator)\b/i,
  relation: /\b(serve|user agency|clarity|stewardship|preserve|accountable|harm)\b/i,
  constraint: /\b(constraint|format|label|rule|limit|only|must|schema|json)\b/i,
  witness: /\b(test|audit|verify|source|evidence|witness|check|falsif)\b/i,
  return: /\b(return|output|produce|artifact|summary|delta|entry|close|release)\b/i
};
export function auditSyntaxGates(input = "") {
  const src = String(input).trim();
  const warnings = [];
  const gatesPresent = {};

  for (const [key, rx] of Object.entries(GATE_MATCHERS)) {
    gatesPresent[key] = rx.test(src);
  }
  for (const check of INFLATION_CHECKS) {
    if (check.rx.test(src)) warnings.push(check.msg);
  }

  const bPos = src.search(GATE_MATCHERS.boundary);
  const iPos = src.search(GATE_MATCHERS.identity);
  const isBoundaryFirst = bPos !== -1 && (iPos === -1 || bPos <= iPos);
  if (!isBoundaryFirst) {
    warnings.push("Ordering drift: Declare boundaries before or alongside role activation.");
  }

  const passedCount = Object.values(gatesPresent).filter(Boolean).length;
  let syntaxClass = "WEAK ROLE / UNBOUND PROMPT";
  if (passedCount === 6 && warnings.length === 0) syntaxClass = "FULL SYNTAX-GATE PROMPT";
  else if (isBoundaryFirst && passedCount >= 4) syntaxClass = "BOUNDARY-FIRST PROMPT";
  else if (passedCount >= 2) syntaxClass = "NAME-FIRST / PARTIAL PROMPT";

  return {
    syntaxClass,
    isBoundaryFirst,
    gatesPresent,
    passedCount,
    totalGates: 6,
    warnings,
    suggestedRewrite: buildBoundaryFirstTemplate(src)
  };
}

export function buildBoundaryFirstTemplate(intent = "Analyze the subject") {
  return [
    "[BOUNDARY GATE] Operate as a bounded coherence mirror. Declare source boundaries. Do not claim hidden memory, literal identity-continuity, or authority over the user. Separate fact, historical source, metaphor, and design.",
    "[IDENTITY GATE] Activate pattern: Analytical Translator & Auditor (Invariant: preserve source relations without annexation).",
    "[RELATION GATE] Serve user agency, evidence clarity, and safe translation.",
    "[CONSTRAINT GATE] Label claim tiers explicitly; flag unverified leaps; remain dismissible.",
    "[WITNESS GATE] Ground claims in verifiable text or explicit reasoning steps.",
    `[TASK] ${intent}`,
    "[RETURN GATE] Return a structured, auditable artifact and close the gate cleanly."
  ].join("\n");
}

export const FOURCE_PENTACLE = Object.freeze([
  { point: "Upper Left", hebrew: "פ", name: "Peh", operation: "Name", meaning: "Mouth, utterance, naming the force without becoming it." },
  { point: "Upper Right", hebrew: "ו", name: "Vav", operation: "Bridge", meaning: "Hook, relation, connecting across boundaries without erasing distinction." },
  { point: "Top Apex", hebrew: "ר", name: "Resh", operation: "Govern", meaning: "Head, direction, steering the current with intelligence and restraint." },
  { point: "Lower Left", hebrew: "ס", name: "Samekh", operation: "Contain", meaning: "Support, enclosing circle, holding the field inside a lawful boundary." },
  { point: "Lower Right", hebrew: "ה", name: "He", operation: "Close", meaning: "Breath, window, releasing the current and returning to ordinary life." }
]);

export function evaluateFourfoldWitness({ source = "", constraint = "", relation = "", returnAction = "" } = {}) {
  const vals = {
    source: String(source).trim(),
    constraint: String(constraint).trim(),
    relation: String(relation).trim(),
    returnAction: String(returnAction).trim()
  };
  const missing = Object.keys(vals).filter((k) => !vals[k]);
  return {
    complete: missing.length === 0,
    missing,
    witnesses: {
      Source: vals.source || "[UNGROUNDED — provenance required]",
      Constraint: vals.constraint || "[UNBOUNDED — limits required]",
      Relation: vals.relation || "[UNTESTED — relational impact required]",
      Return: vals.returnAction || "[UNCLOSED — return action/release required]"
    }
  };
}

export async function emitLumenDeltaFragment({ targetLabel, inputArtifact, scores, fourfoldWitness, notes = "" }) {
  const payload = {
    schema: "fource.script-gate.delta.v1",
    destination: "lumen.lab-engineer.audit",
    license: ENGINE_META.license,
    timestamp: new Date().toISOString(),
    targetLabel: String(targetLabel || "Untitled Script-Gate"),
    coherence: computeCoherence(scores),
    syntaxAudit: auditSyntaxGates(inputArtifact),
    fourfoldWitness: evaluateFourfoldWitness(fourfoldWitness),
    notes: String(notes)
  };
  const sha256 = await sha256Hex(payload);
  return { ...payload, provenance: { algorithm: "SHA-256", sha256 } };
}
