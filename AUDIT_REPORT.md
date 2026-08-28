# VETO PROTOCOL — ARCHITECTURAL AUDIT

## 1. EXECUTION

Start: 2026-08-27 23:44:54
End: 2026-08-28 00:10:00
Duration: ~25 minutes

Files inspected:
- package.json
- README.md
- src/types/index.ts
- src/App.tsx
- src/components/Navigation.tsx
- src/components/UploadPage.tsx
- src/components/OntologyPage.tsx
- src/components/RelationshipsPage.tsx
- src/components/QuestionsPage.tsx
- data/document-ontology.json
- data/document-relationships.json
- data/question-registry.json
- data/mock-contract-family.json
- tsconfig.json, tsconfig.app.json, tsconfig.node.json
- vite.config.ts
- tailwind.config.js
- postcss.config.js
- .oxlintrc.json

## 2. EXECUTIVE VERDICT

**FOUNDATION STATUS: ARCHITECTURALLY UNSAFE**

The current foundation has critical architectural gaps that prevent building the intended evidence engine. The system conflates document-level relationships with clause/proposition-level logic, lacks a clause model entirely, treats evidence as an unstructured string, has no proposition layer for legal reasoning, and the determination model cannot represent missing evidence, contradictions, or override/exception logic. The relationship ontology (85 types) is bloated with duplicates and category errors, while the document ontology contains near-duplicates and SaaS-specific assumptions. Type safety is weak with unconstrained strings throughout. The architecture must be significantly reworked before the evidence engine can be built.

## 3. CRITICAL FINDINGS

### A-001 — No Clause Model Exists

**Severity:** CRITICAL  
**Location:** src/types/index.ts (no Clause type), data/document-ontology.json (no clause-level types)  
**Finding:** There is no Clause type in the type system. Documents have types but no internal structure.  
**Why it matters:** All future proposition extraction, evidence linking, and legal reasoning require clause-level granularity. Without it, "MSA §8.2" cannot be represented, amendments cannot target specific sections, and evidence cannot point to specific text spans.  
**Recommended direction:** Introduce a Clause model with documentId, clauseRef (e.g., "§8.2"), text, parentClauseRef, and ordering. This is a prerequisite for propositions and evidence.

### A-002 — No Proposition Model Exists

**Severity:** CRITICAL  
**Location:** src/types/index.ts (no Proposition type), data/question-registry.json (questions reference document-level evidence only)  
**Finding:** The system has no Proposition concept. Questions reference documents and "requiredEvidence" as string arrays, not propositions.  
**Why it matters:** Legal reasoning operates on propositions ("Customer may terminate with 30 days notice"), not documents. Amendments modify propositions, not whole documents. Supersession, overrides, exceptions, and contradictions are proposition-level operations. The current architecture cannot represent "Amendment §2 amends MSA §8.2 from 30 to 60 days."  
**Recommended direction:** Introduce Proposition model: { id, clauseRef, subject, predicate, modality, temporalScope, sourceDocumentId, version, supersedesPropositionId?, overriddenByPropositionId? }. Questions should reference propositions, not documents.

### A-003 — Evidence Model is a Single Unstructured String

**Severity:** CRITICAL  
**Location:** src/types/index.ts (DocumentRelationship.evidence: string), data/mock-contract-family.json (evidence: "Mock relationship only...")  
**Finding:** `evidence` is a free-text string with no structure. No provenance, no document reference, no clause reference, no text span, no extraction metadata.  
**Why it matters:** Evidence must be traceable to specific document locations (page, section, clause, character offset), have extraction provenance (human/AI, model version, confidence), support temporal applicability, and distinguish supporting vs. contradicting evidence. A string cannot support any of this.  
**Recommended direction:** Replace with structured Evidence model: { id, sourceDocumentId, clauseRef?, textSpan?, page?, extractionProvenance, evidenceType, temporalApplicability, supportsPropositionIds?, contradictsPropositionIds? }.

### A-004 — Relationship Instance Conflates Four Distinct Concepts

**Severity:** CRITICAL  
**Location:** src/types/index.ts (DocumentRelationship interface)  
**Finding:** DocumentRelationship mixes: (1) `confidence` (model confidence), (2) `status` (inferred/confirmed/disputed — factual establishment), (3) `evidence` (evidence strength, but as string), (4) `effectiveFrom`/`effectiveTo` (legal effect/temporal validity).  
**Why it matters:** These are orthogonal dimensions. A relationship can be high-confidence but disputed, or confirmed but low evidence strength, or legally effective retroactively. Conflating them prevents correct reasoning about what is legally effective vs. what is proven vs. what the model predicts.  
**Recommended direction:** Separate into: `modelConfidence` (0-1), `factualStatus` (PROPOSED|CONFIRMED|DISPUTED|WITHDRAWN), `evidenceSet` (Evidence[]), `legalEffectiveFrom`, `legalEffectiveTo`, `legalStatus` (EFFECTIVE|SUPERSEDED|TERMINATED|PENDING).

### A-005 — Contract Family Cannot Represent Version Chains

**Severity:** CRITICAL  
**Location:** src/types/index.ts (ContractFamily, ContractFamilyMember), data/mock-contract-family.json  
**Finding:** ContractFamilyMember has documentId, documentName, documentType only. No version field, no supersedesDocumentId, no amendmentChain, no effective date range. The mock data shows Order Form #2 supersedes Order Form #1 but this is only in relationships, not in the family member model.  
**Why it matters:** Cannot answer "What is currently effective?" without destroying history. Cannot represent MSA v1 → Amendment 1 → MSA v2 → Amendment 2 → MSA v3. Versioning is essential for temporal legal reasoning.  
**Recommended direction:** Add to ContractFamilyMember: `version`, `supersedesDocumentId?`, `amendsDocumentId?`, `effectiveFrom`, `effectiveTo`, `status` (CURRENT|SUPERSEDED|TERMINATED|DRAFT). Add `versionChain` to ContractFamily.

### A-006 — Determination Model Cannot Represent Missing Evidence or Contradictions

**Severity:** CRITICAL  
**Location:** src/types/index.ts (no Determination type), data/question-registry.json (determinationType field but no determination model)  
**Finding:** There is no Determination type. Questions have `determinationType` (interpretive, quantitative, procedural, legal, factual, relational, determination) but no actual determination object with status, reasoning, evidence gaps, contradictions.  
**Why it matters:** The system must represent: "We cannot determine X because evidence Y is missing" and "Proposition A and B contradict; current effective is ambiguous." Current statuses (PROVEN, PARTIALLY_PROVEN, UNDETERMINED, CONTRADICTED, NOT_APPLICABLE) are insufficient — they don't capture WHY, what evidence is missing, or what the consequences are.  
**Recommended direction:** Introduce Determination model: { questionId, status, reasoning, supportingEvidence[], contradictingEvidence[], missingEvidence[], unresolvedContradictions[], consequences[], confidence }.

### A-007 — Relationship Ontology Has ~35% Duplicate/Redundant Types

**Severity:** CRITICAL  
**Location:** data/document-relationships.json (85 relationship types)  
**Finding:** Analysis of 85 relationships reveals extensive redundancy:
- `belongs_to` + `part_of` + `attached_to` + `exhibits` + `schedules` + `annexes` = 6 types for structural containment (should be 1-2 with attributes)
- `governs` + `governed_by` = inverse pair, should be single bidirectional type
- `modifies` + `amends` + `addendum` + `rider` + `change_order` + `modification_agreement` = overlapping modification types
- `replaces` + `supersedes` + `overrides` = semantically overlapping
- `terminates` + `cancels` + `negates` = overlapping termination/negation
- `evidences` + `supports` + `proves` + `partially_supports` + `fails_to_support` = evidence strength gradient, not distinct types
- `references` + `references_external` + `linked_external_terms` = 3 types for "references"
- `precedes` + `follows` + `effective_after` + `effective_before` + `effective_on` = temporal ordering redundancy
- `conflicts_with` + `contradicts` = near-duplicate
- `potentially_related` + `relationship_uncertain` + `relationship_unknown` = 3 types for "unknown"

**Why it matters:** Bloated ontology increases cognitive load, creates inconsistent classification, makes reasoning engines complex, and indicates unclear conceptual boundaries.  
**Recommended direction:** Collapse to ~30 core relationship types with attributes (e.g., `structuralContainment` with `containmentType: COMPONENT|EXHIBIT|SCHEDULE|ANNEX`, `modification` with `modificationType: AMENDS|REPLACES|SUPERSEDES|OVERRIDES|EXTENDS|LIMITS|EXPANDS|CREATES_EXCEPTION`, `evidentiary` with `evidenceStrength: PROVES|SUPPORTS|PARTIALLY_SUPPORTS|CONTRADICTS|FAILS_TO_SUPPORT`).

### A-008 — Document Ontology Has Near-Duplicates and SaaS Bias

**Severity:** CRITICAL  
**Location:** data/document-ontology.json  
**Finding:**
- `msa` (id) + `master_services_agreement` (id) = duplicate with swapped aliases
- `sow` + `statement_of_work` = duplicate
- `dpa` + `data_processing_agreement` = duplicate
- `saas_agreement`, `subscription_agreement` = SaaS-specific; missing general `license_agreement` for on-premise, `professional_services_agreement`, `consulting_agreement`, `distribution_agreement`, `reseller_agreement`, `escrow_agreement`, `source_code_escrow`
- `payment_evidence` + `proof_of_payment` = near-duplicate
- `unknown` + `unclassified` + `other` = 3 types for "don't know"
- No distinction between document *type* (MSA) and document *role* (governing agreement, amendment, exhibit) — these are orthogonal

**Why it matters:** Duplicate IDs break type safety. SaaS bias limits generality. Unknown triplication indicates unclear taxonomy. Type vs. role confusion prevents correct relationship validation.  
**Recommended direction:** Deduplicate IDs. Separate documentType (MSA, SOW, Amendment) from documentRole (GOVERNING, AMENDMENT, EXHIBIT, SCHEDULE, ANNEX, NOTICE, EVIDENCE, COMMUNICATION). Add missing universal types.

---

## 4. HIGH PRIORITY FINDINGS

### B-001 — Temporal Model Inadequate for Legal Reasoning

**Severity:** HIGH  
**Location:** src/types/index.ts (DocumentRelationship.effectiveFrom, effectiveTo only), data/mock-contract-family.json  
**Finding:** Only `effectiveFrom` and `effectiveTo` on relationships. No execution date, commencement date, expiration date, renewal period, retroactive effective date, future-effective amendment, expired clause tracking, superseded clause tracking, overlapping provisions, or historical state reconstruction.  
**Why it matters:** Legal effectiveness depends on: execution date vs. effective date vs. commencement date; retroactive amendments; future-effective amendments; clauses that expire while agreement continues; overlapping provisions during transition. Current model cannot represent any of this.  
**Recommended direction:** Add temporal fields to Document (executionDate, effectiveDate, commencementDate, expirationDate, renewalTerms), Clause (effectiveFrom, effectiveTo, supersededByClauseId?), and Relationship (legalEffectiveFrom, legalEffectiveTo, retroactive, prospective). Implement temporal query: "What was effective on date X?"

### B-002 — Question Registry Has Structural Problems

**Severity:** HIGH  
**Location:** data/question-registry.json (205 questions across 15 domains)  
**Finding:**
- **Semantic duplicates:** Multiple questions ask "Can X be established from available evidence?" (determination questions) — these should be generated, not enumerated
- **Questions that should be facts:** "What is the termination notice period?" — this is a fact extraction target, not a question
- **Questions that should be propositions:** "Does Amendment modify MSA §8.2?" — this is a proposition comparison
- **Missing cross-document questions:** No systematic questions for "What is the current effective notice period across MSA, Amendment, Order Form, Renewal Email?"
- **Missing temporal questions:** No questions about "Was this clause effective on date X?"
- **Missing precedence questions:** No systematic "Which document governs when MSA and Order Form conflict?"
- **Missing supersession questions:** No "Has this document been superseded?"
- **Missing exception questions:** No "Are there exceptions to this rule?"
- **Missing current-state questions:** No "What is currently effective?" for key provisions
- **Impossible evidence requirements:** Many questions require evidence that doesn't exist as document types (e.g., "true_up_calculation", "metering_data", "destruction_certificate")

**Why it matters:** Registry is over-specified in wrong places (enumerating determination questions) and under-specified in right places (missing systematic cross-document, temporal, precedence, exception questions). Evidence requirements reference non-existent document types.  
**Recommended direction:** Restructure registry: (1) Fact extraction targets (not questions), (2) Proposition templates, (3) Systematic conflict/precedence/supersession questions generated from document graph, (4) Determination questions auto-generated from gaps, (5) Evidence requirements mapped to actual document/ontology types.

### B-003 — Question/Evidence Chain is Broken

**Severity:** HIGH  
**Location:** data/question-registry.json (requiredEvidence, possibleEvidenceSources), src/types/index.ts  
**Finding:** Questions have `requiredEvidence: string[]` and `possibleEvidenceSources: string[]` but these are free-text strings with no linkage to document ontology, relationship ontology, or clause model. No traceability from question → evidence → document → clause → proposition → determination.  
**Why it matters:** Cannot automate evidence gathering. Cannot verify if evidence exists. Cannot trace determination to source. The chain is conceptual only, not implemented in types or data.  
**Recommended direction:** Replace string arrays with typed references: `requiredEvidence: EvidenceRequirement[]` where `EvidenceRequirement = { propositionTemplateId?, documentType?, clausePattern?, evidenceType, temporalConstraint? }`. Link to actual document/relationship types.

### B-004 — No Negation/Override/Exception Model

**Severity:** HIGH  
**Location:** data/document-relationships.json (creates_exception_to, limits, expands, conditions, negates, overrides, conflicts_with, contradicts)  
**Finding:** These relationship types exist at document level but cannot represent: base rule + exception + triggering condition + override logic + resulting legal effect. Example: "Notwithstanding §8.2, Customer may terminate immediately for Vendor's material breach" requires representing: base rule (30-day notice), exception (immediate termination), trigger (material breach), scope (applies to §8.2 only), legal effect (override). Current model has none of this.  
**Why it matters:** Legal documents are full of "notwithstanding," "subject to," "except as provided in" clauses. Without exception/override model, the system cannot compute current effective law.  
**Recommended direction:** Introduce Exception/Override model at proposition level: { basePropositionId, exceptionPropositionId, triggerCondition, overrideType: REPLACES|SUSPENDS|MODIFIES|ADDS_CONDITION, legalEffect, temporalScope }.

### B-005 — Type Safety: Unconstrained Strings Throughout

**Severity:** HIGH  
**Location:** src/types/index.ts  
**Finding:** Critical fields are `string` not unions:
- `DocumentRelationship.relationshipType: string` (should be union of 85 types)
- `DocumentRelationship.status: string` (should be union: INFERRED|CONFIRMED|DISPUTED|WITHDRAWN)
- `DocumentRelationship.evidence: string` (should be Evidence[])
- `ContractFamilyMember.documentType: string` (should be DocumentType union)
- `Question.determinationType: string` (should be union)
- `Question.status: string` (should be union)
- `Question.applicability: string` (should be union: ALWAYS|CONDITIONAL)
- `Question.requiredEvidence: string[]` (should be EvidenceRequirement[])
- `Question.possibleEvidenceSources: string[]` (should be DocumentType[])

**Why it matters:** No compile-time validation. Typos in relationship types, statuses, document types go undetected. Refactoring is unsafe. JSON data can diverge from types silently.  
**Recommended direction:** Convert all string fields to proper discriminated unions. Generate types from JSON schemas or vice versa. Enforce exact matching.

### B-006 — UI Components Contain Hardcoded Domain Knowledge

**Severity:** HIGH  
**Location:** src/components/OntologyPage.tsx, src/components/RelationshipsPage.tsx, src/components/QuestionsPage.tsx  
**Finding:**
- OntologyPage: Hardcoded category order, hardcoded "Unknown" handling, renders aliases directly
- RelationshipsPage: Hardcoded category tabs (structural, contractual, commercial, operational, communication_lifecycle, legal_logical, temporal, evidence, external, unknown_review), hardcoded filter logic, renders relationship types directly from data
- QuestionsPage: Hardcoded domain rendering, determinationType display, status display, conflictChecks/modifierChecks/precedenceChecks as raw string arrays

**Why it matters:** Domain logic (category ordering, display names, filtering semantics) lives in UI components instead of data/config. Changing ontology requires code changes. Violates separation of concerns.  
**Recommended direction:** Move all display metadata (category order, labels, descriptions, filter configurations) into JSON data files. Components should be generic renderers driven by data.

---

## 5. MEDIUM FINDINGS

### C-001 — Contract Family Missing Key Document Roles

**Severity:** MEDIUM  
**Location:** src/types/index.ts (ContractFamilyMember), data/mock-contract-family.json  
**Finding:** ContractFamilyMember has only documentId, documentName, documentType. Missing: `role` (GOVERNING|AMENDMENT|EXHIBIT|SCHEDULE|ANNEX|NOTICE|EVIDENCE|COMMUNICATION|EXTERNAL_TERMS), `version`, `status`, `effectiveFrom`, `effectiveTo`, `supersedesDocumentId`, `amendsDocumentId`, `parentDocumentId` (for exhibits/schedules).  
**Why it matters:** Cannot distinguish governing agreement from amendment from exhibit. Cannot build version chains. Cannot query "all current governing documents."  
**Recommended direction:** Add role, version, status, temporal fields, and linkage fields to ContractFamilyMember.

### C-002 — Versioning: No "Current Effective" Query Support

**Severity:** MEDIUM  
**Location:** src/types/index.ts, data/mock-contract-family.json  
**Finding:** No mechanism to determine current effective state. Relationships have `effectiveFrom` but no `effectiveTo` (only 1 of 10 mock relationships has it). No supersedes chain traversal. No "as of date" query.  
**Why it matters:** Core requirement: "What is the current termination notice period?" requires traversing MSA → Amendment → Order Form → Renewal Email, applying precedence rules, respecting effective dates. Current model cannot do this.  
**Recommended direction:** Add `effectiveTo` to all relationships. Add `supersedesRelationshipId` for explicit supersession chains. Implement temporal query engine.

### C-003 — Mock Data Has Semantic Errors

**Severity:** MEDIUM  
**Location:** data/mock-contract-family.json  
**Finding:**
- rel-3: Order Form #2 `supersedes` Order Form #1 — but Order Forms don't supersede each other; they're separate orders under MSA. Should be `replaces` or separate `orders_under` MSA.
- rel-4: Amendment `modifies` MSA with evidence "Amendment modifies MSA Section 8.2" — but no clause reference, no proposition reference.
- rel-9: Renewal Notice `provides_notice_of` MSA — but renewal notice typically references Order Form term, not MSA directly.
- rel-10: Cancellation Email `requests` MSA — email is communication, not a document with legal effect; should be `provides_notice_of` termination.
- All relationships have `status: "inferred"` — no confirmed/disputed examples.
- Confidence values are arbitrary (0.8-0.95) with no calibration.
- Evidence fields are all placeholder strings.

**Why it matters:** Mock data teaches wrong semantics. If used for training or testing, embeds incorrect assumptions.  
**Recommended direction:** Fix mock data to reflect correct legal semantics. Add varied statuses, calibrated confidences, structured evidence.

### C-004 — Missing Gap/Consequence Model

**Severity:** MEDIUM  
**Location:** src/types/index.ts (no Gap, no Consequence types)  
**Finding:** No types for Gap (missing evidence blocking determination) or Consequence (what happens if gap remains unresolved). Questions have `conflictChecks`, `modifierChecks`, `precedenceChecks` but these are string arrays with no operational semantics.  
**Why it matters:** The system must say: "Cannot determine cancellation deadline (Gap: missing current Order Form) → Consequence: cannot confirm if 30/60/90 day notice applies → Risk: wrongful termination exposure."  
**Recommended direction:** Add Gap model: { questionId, missingEvidence[], whyRequired, whereToFind, blockingSince }. Add Consequence model: { gapId, consequenceType, description, severity, mitigation }.

### C-005 — No Provenance Model for Extraction

**Severity:** MEDIUM  
**Location:** src/types/index.ts (no ExtractionProvenance type)  
**Finding:** No tracking of: who/what extracted the data (human, AI model + version, OCR), when, confidence, source location (page, bbox, text span), verification status.  
**Why it matters:** Auditability requires knowing whether a proposition came from human review or AI extraction, which model, when, and whether verified.  
**Recommended direction:** Add ExtractionProvenance: { extractorType: HUMAN|AI, aiModel?, aiVersion?, extractedAt, sourceLocation, verificationStatus, verifiedBy?, verifiedAt }.

---

## 6. LOW FINDINGS

### D-001 — Inconsistent ID Formats

**Severity:** LOW  
**Location:** data/document-ontology.json, data/document-relationships.json, data/question-registry.json  
**Finding:** Document ontology uses kebab-case IDs (msa, saas_agreement, order_form). Relationship ontology uses snake_case IDs (belongs_to, governed_by). Question registry uses domain-prefixed IDs (tc-001, rn-001). No consistent convention.  
**Why it matters:** Minor but indicates lack of governance. Cross-referencing requires string matching with no type safety.  
**Recommended direction:** Adopt consistent ID convention (recommend kebab-case for all). Add ID format validation.

### D-002 — Relationship Category "unknown_review" is a Dump

**Severity:** LOW  
**Location:** data/document-relationships.json (potentially_related, relationship_uncertain, relationship_unknown)  
**Finding:** Three relationship types for "we don't know" with overlapping sourceTypes/targetTypes. Should be a single `relationship_uncertain` with a `uncertaintyReason` field.  
**Why it matters:** Clutters ontology. No semantic distinction between the three.  
**Recommended direction:** Merge into one type with attribute.

### D-003 — Question Registry: `modifierChecks` and `precedenceChecks` Are Undefined Strings

**Severity:** LOW  
**Location:** data/question-registry.json  
**Finding:** Fields `modifierChecks: string[]`, `precedenceChecks: string[]` contain arbitrary strings like "exception", "expansion", "specific_vs_general", "later_in_time" with no controlled vocabulary or type definition.  
**Why it matters:** Cannot be processed programmatically. No validation.  
**Recommended direction:** Define controlled vocabularies for modifier types and precedence rules. Reference them by ID.

---

## 7. DOCUMENT ONTOLOGY

**Status:** NEEDS MAJOR REWORK

**Problems:**
1. **Duplicate IDs:** `msa` + `master_services_agreement`, `sow` + `statement_of_work`, `dpa` + `data_processing_agreement`
2. **SaaS-specific bias:** `saas_agreement`, `subscription_agreement` — missing general commercial types
3. **Missing universal types:** `license_agreement` (on-premise), `professional_services_agreement`, `consulting_agreement`, `distribution_agreement`, `reseller_agreement`, `escrow_agreement`, `source_code_escrow`, `nda`, `mou`, `loi`, `term_sheet`
4. **Conflated type vs. role:** No separation between document type (MSA) and document role (GOVERNING, AMENDMENT, EXHIBIT)
5. **Near-duplicates:** `payment_evidence` ≈ `proof_of_payment`, `quote` ≈ `proposal`
6. **Unknown triplication:** `unknown`, `unclassified`, `other` — three types for same concept
7. **Inconsistent naming:** Some IDs use underscore (saas_agreement), some don't (msa, sow, dpa)
8. **No hierarchical structure:** Categories are flat; no parent/child relationships between types

**Recommended changes:**
1. Deduplicate IDs (keep canonical: msa, sow, dpa)
2. Separate `documentType` from `documentRole`
3. Add missing universal commercial document types
4. Merge unknown/unclassified/other into single `unclassified` with `classificationConfidence` field
5. Standardize ID format (kebab-case)
6. Add hierarchy: e.g., `agreement` → `msa`, `services_agreement`, `purchase_agreement`; `modification` → `amendment`, `addendum`, `change_order`

---

## 8. RELATIONSHIP ONTOLOGY

**Total currently:** 85  
**Recommended retain:** ~30 core types  
**Potential merge/remove:** ~55

**Problems:**

**Structural containment (6 → 1-2):**
- `belongs_to`, `part_of`, `attached_to`, `exhibits`, `schedules`, `annexes` → merge to `structural_containment` with `containmentType: COMPONENT|EXHIBIT|SCHEDULE|ANNEX|ATTACHMENT`

**Inverse pairs (2 → 1 bidirectional):**
- `governs` + `governed_by` → single `governs` with direction attribute

**Modification family (7 → 1 with attribute):**
- `modifies`, `amends`, `addendum`, `rider`, `change_order`, `modification_agreement`, `extension` → single `modifies` with `modificationType: AMENDS|REPLACES|SUPERSEDES|EXTENDS|LIMITS|EXPANDS|CREATES_EXCEPTION|CLARIFIES`

**Supersession/Override (3 → 1):**
- `replaces`, `supersedes`, `overrides` → `supersedes` with `supersessionType: FULL|PARTIAL|OVERRIDE|EXCEPTION`

**Termination/Negation (3 → 1):**
- `terminates`, `cancels`, `negates` → `terminates` with `terminationType: FULL|PARTIAL|NEGATES_PROVISION`

**Evidence strength gradient (5 → 1):**
- `evidences`, `supports`, `proves`, `partially_supports`, `fails_to_support` → single `evidentiary` with `evidenceStrength: PROVES|STRONGLY_SUPPORTS|SUPPORTS|PARTIALLY_SUPPORTS|NEUTRAL|CONTRADICTS|FAILS_TO_SUPPORT`

**Reference family (3 → 1):**
- `references`, `references_external`, `linked_external_terms` → `references` with `referenceType: INTERNAL|EXTERNAL|INCORPORATED`

**Temporal ordering (5 → 2):**
- `precedes`, `follows`, `effective_after`, `effective_before`, `effective_on` → `temporal_order` (precedes/follows) + `effective_timing` (after/before/on)

**Conflict/Contradiction (2 → 1):**
- `conflicts_with`, `contradicts` → `conflicts_with` with `conflictType: MATERIAL|LOGICAL|TERMINOLOGICAL`

**Unknown (3 → 1):**
- `potentially_related`, `relationship_uncertain`, `relationship_unknown` → `uncertain_relationship` with `uncertaintyLevel: POTENTIAL|UNCERTAIN|UNKNOWN`

**Categories to reconsider:**
- `communication_lifecycle` mixes speech acts (proposes, accepts, rejects) with notices (provides_notice_of) — separate
- `legal_logical` mixes logical operations (limits, expands, conditions) with legal effects (overrides, creates_exception_to) — separate

---

## 9. CONTRACT FAMILY / GRAPH

**Problems:**
1. **No version chain support:** ContractFamilyMember lacks version, supersedes, amends, effective date range
2. **No role field:** Cannot distinguish governing agreement from amendment from exhibit
3. **No status field:** Cannot mark CURRENT|SUPERSEDED|TERMINATED|DRAFT
4. **Graph is document-level only:** No clause-level or proposition-level graph
5. **No "current effective" query:** Cannot compute current state without destroying history
6. **Missing external terms handling:** `external_terms` referenced but not modeled as family members with special status
7. **No amendment ordering:** Multiple amendments to same document — no sequence/order field
8. **Mock data errors:** Order Form supersession incorrect; Renewal Notice targets wrong document

---

## 10. CLAUSE MODEL

**Required:** YES  
**Reason:** The entire future architecture depends on clause-level granularity. Propositions live in clauses. Evidence points to clauses. Amendments target clauses. Supersession happens at clause level. Without clauses, the system cannot represent "MSA §8.2" or "Amendment §2 modifies §8.2."

**Minimum future schema:**
```typescript
interface Clause {
  id: string;
  documentId: string;
  clauseRef: string;           // e.g., "§8.2", "Section 3.1(a)"
  text: string;
  parentClauseId?: string;     // for nested clauses
  order: number;               // document order
  clauseType: ClauseType;      // DEFINITION|OBLIGATION|RIGHT|CONDITION|EXCEPTION|TERMINATION|REMEDY|etc.
  effectiveFrom?: string;      // ISO date
  effectiveTo?: string;        // ISO date
  supersededByClauseId?: string;
  provenance: ExtractionProvenance;
}
```

---

## 11. PROPOSITION MODEL

**Required:** YES  
**Reason:** Legal reasoning operates on propositions, not documents. The current architecture cannot represent: "MSA §8.2 establishes Proposition P1 (Customer may terminate with 30 days notice). Amendment §2 creates Proposition P2 (Customer may terminate with 60 days notice) which supersedes P1. Order Form §4 creates Proposition P3 (90 days) which conflicts. Renewal Email creates Proposition P4 (45 days). Current effective = ?" This requires explicit propositions with versioning, supersession, conflict, and override semantics.

**Minimum future schema:**
```typescript
interface Proposition {
  id: string;
  clauseId: string;
  subject: EntityRef;          // Customer, Vendor, Party
  predicate: Predicate;        // MAY_TERMINATE, MUST_PAY, MUST_PROVIDE, etc.
  parameters: Record<string, any>;  // noticePeriod: 30, unit: DAYS
  modality: Modality;          // OBLIGATION|RIGHT|PROHIBITION|PERMISSION|POWER
  temporalScope: TemporalScope;    // effectiveFrom, effectiveTo, recurring?
  sourceDocumentId: string;
  version: number;
  supersedesPropositionIds?: string[];
  overriddenByPropositionIds?: string[];
  exceptionPropositionIds?: string[];  // propositions that create exceptions
  conflictPropositionIds?: string[];   // propositions that conflict
  provenance: ExtractionProvenance;
  determinationStatus?: DeterminationStatus;
}
```

---

## 12. EVIDENCE MODEL

**Current adequacy:** INADEQUATE

**Problems:**
1. `evidence: string` in DocumentRelationship — completely unstructured
2. No provenance (human/AI, model, version, timestamp)
3. No source location (document, page, section, clause, character offset)
4. No text span / quote
5. No evidence type classification (DIRECT_QUOTE|PARAPHRASE|INFERENCE|CALCULATION|EXTERNAL)
6. No temporal applicability (evidence may only apply during certain period)
7. No linking to propositions (supports/contradicts which proposition)
8. No distinction between supporting and contradicting evidence
9. No extraction confidence separate from relationship confidence
10. Question registry `requiredEvidence` and `possibleEvidenceSources` are free-text strings with no linkage to ontology

---

## 13. QUESTION REGISTRY

**Current questions:** 205 across 15 domains  
**Potential duplicates:** ~30 (mainly determination questions "Can X be established?")  
**Potential structural problems:** ~50

**Coverage gaps:**
1. **No systematic current-state questions:** "What is the currently effective termination notice period?" — must be computed, not enumerated
2. **No temporal questions:** "What was effective on 2025-06-15?"
3. **No precedence questions:** "Which governs: MSA §8.2 or Order Form §4?"
4. **No supersession questions:** "Has Amendment §2 been superseded?"
5. **No exception questions:** "Are there exceptions to the 30-day notice?"
5. **No contradiction questions:** "Do MSA and Order Form contradict on notice period?"
6. **No missing-evidence questions:** "What evidence is missing to determine X?"
7. **Evidence requirements reference non-existent types:** "true_up_calculation", "metering_data", "destruction_certificate", "vendor_metering", "customer_logs" — not in document ontology
8. **Determination questions should be generated:** Every domain ends with "Can X be established?" — these are meta-questions, not primary questions

**Verdict:** OVER-SPECIFIED in wrong places (enumerating meta-questions), UNDER-SPECIFIED in right places (missing systematic cross-document/temporal/precedence/exception questions).

---

## 14. DETERMINATION MODEL

**Current adequacy:** INADEQUATE

**Problems:**
1. **No Determination type exists** — only `determinationType` string on questions
2. **Statuses insufficient:** PROVEN, PARTIALLY_PROVEN, UNDETERMINED, CONTRADICTED, NOT_APPLICABLE don't capture:
   - WHY undetermined (missing evidence? conflicting evidence? ambiguous language?)
   - WHAT evidence is missing
   - WHAT contradictions exist and between which propositions
   - WHAT the consequences are
3. **No reasoning trace:** Cannot show how determination was reached
4. **No confidence separate from evidence strength**
5. **No partial determination with open gaps**
6. **Contradiction handling absent:** No model for "Proposition A and B contradict; neither clearly supersedes; current state ambiguous"

---

## 15. TEMPORAL / VERSION MODEL

**Current adequacy:** INADEQUATE

**Problems:**
1. Only `effectiveFrom`/`effectiveTo` on relationships — no execution date, commencement date, expiration date
2. No retroactive amendment support
3. No future-effective amendment support
4. No expired clause tracking (clause expires but agreement continues)
5. No superseded clause tracking
6. No overlapping provisions during transition
7. No historical state reconstruction ("what was effective on date X?")
8. No renewal period modeling
9. ContractFamilyMember has no temporal fields
10. Document has no temporal fields

---

## 16. CONTRADICTION / OVERRIDE MODEL

**Current adequacy:** INADEQUATE

**Problems:**
1. **Contradiction only at document level:** `conflicts_with`, `contradicts` are document-document relationships
2. **No proposition-level contradiction:** Cannot represent "P1 (30 days) contradicts P2 (60 days)"
3. **No override/exception logic:** `creates_exception_to`, `overrides`, `limits`, `expands`, `conditions`, `negates` are document-level relationship types with no operational semantics
4. **No "notwithstanding" modeling:** Cannot represent "Notwithstanding §8.2, immediate termination for material breach"
5. **No precedence resolution:** `precedes`/`follows` are temporal, not legal precedence
6. **No current-effective computation:** Cannot algorithmically determine which proposition wins

**Stress test result (MSA 30d / Amendment 60d / Order Form 90d / Email 45d):**
- ❌ Cannot represent all four propositions with sources
- ❌ Cannot represent their dates and relationships
- ❌ Cannot represent precedence/supersession rules
- ❌ Cannot compute current effective proposition
- ❌ Cannot represent unresolved ambiguity

---

## 17. MISSING EVIDENCE MODEL

**Current adequacy:** INADEQUATE

**Problems:**
1. **No Gap type** — cannot represent "missing current Order Form blocks determination of cancellation deadline"
2. **No linkage** from question to missing evidence to consequence
3. **No "where to find" guidance** — `possibleEvidenceSources` are free-text strings
4. **No blocking semantics** — cannot say "Question Q blocked by Gap G"
5. **No consequence modeling** — cannot say "Gap G → Risk of wrongful termination"
6. **Determination statuses don't distinguish** "missing evidence" from "conflicting evidence" from "ambiguous language"

---

## 18. TYPE SAFETY

**Problems:**
1. **Unconstrained strings for critical enums:** `relationshipType`, `status`, `documentType`, `determinationType`, `applicability`, `category` all `string`
2. **No discriminated unions** for polymorphic types
3. **JSON/Type drift:** `DocumentRelationship.evidence` is `string` in type but should be `Evidence[]`; mock data uses placeholder strings
4. **Optional fields that should be required:** `DocumentRelationship.effectiveTo` (optional but critical for temporal reasoning), `ContractFamilyMember.version` (missing entirely)
5. **Required fields that should be optional:** None critical, but some relationship `sourceTypes`/`targetTypes` arrays are overly restrictive
6. **UI types leaking into domain:** `QuestionsPage` uses `Set<string>` for expanded questions — UI state in domain logic
7. **No branded types** for IDs — `documentId: string` not `DocumentId`
8. **`any` usage:** Not found but implicit `string` unions act as `any`

---

## 19. DOMAIN/UI SEPARATION

**Problems:**
1. **OntologyPage:** Hardcoded category rendering order, hardcoded "Unknown" category handling, inline alias rendering logic
2. **RelationshipsPage:** Hardcoded category tabs array, hardcoded filter logic per category, inline source/target type rendering
3. **QuestionsPage:** Hardcoded domain rendering, determinationType/status display as raw strings, conflictChecks/modifierChecks/precedenceChecks rendered as uninterpreted string arrays
4. **Navigation.tsx:** Hardcoded route structure
5. **All components fetch data directly** — no domain service layer, no abstraction between data loading and rendering

**Result:** Changing ontology categories, relationship types, or question domains requires modifying React components. Domain logic (filtering, sorting, display priority) lives in UI.

---

## 20. OVERENGINEERED

**Things that should potentially be simplified/deleted:**

1. **85 relationship types** → collapse to ~30 with attributes (see Section 8)
2. **3 unknown relationship types** (`potentially_related`, `relationship_uncertain`, `relationship_unknown`) → 1 with attribute
3. **3 unknown document types** (`unknown`, `unclassified`, `other`) → 1 with confidence field
4. **Duplicate document type IDs** (`msa`/`master_services_agreement`, `sow`/`statement_of_work`, `dpa`/`data_processing_agreement`) → remove duplicates
5. **`evidences_payment` vs `pays_for`** — near-duplicate, merge
6. **`invoices_under` vs `bills_under`** — near-duplicate, merge
7. **`measures` vs `evidences_performance` vs `evidences_acceptance`** — overlapping operational evidence types
8. **`proposes` + `accepts` + `rejects` + `requests` + `provides_notice_of` + `confirms` + `acknowledges` + `disputes` + `responds_to`** — 9 speech act types; could be single `communication_act` with `actType` attribute
9. **Hardcoded category tabs in RelationshipsPage** — should be data-driven
10. **Separate `DomainNavItem`, `DomainCard`, `DomainListView`, `DomainDetailView`, `QuestionRow` components** — over-componentized for simple rendering; could be unified

---

## 21. UNDERENGINEERED

**Things that need stronger foundations:**

1. **Evidence as string** → structured Evidence model with provenance, location, type, temporal applicability
2. **Relationship as simple edge** → needs legal effect, temporal validity, evidence set, factual status separate from model confidence
3. **Confidence used as truth** → separate `modelConfidence` from `factualStatus` from `legalEffect`
4. **Missing temporal state** → no execution/effective/commencement/expiration dates on documents/clauses
5. **Insufficient provenance** → no extraction provenance on any extracted data
6. **Insufficient versioning** → no version chains, no supersession tracking at clause/proposition level
7. **Inability to trace determinations** → no Determination model with evidence trace, reasoning, gaps, consequences
8. **No clause model** → fundamental gap for all legal reasoning
9. **No proposition model** → fundamental gap for legal reasoning
10. **No exception/override model** → cannot represent "notwithstanding" clauses
11. **No gap/consequence model** → cannot represent missing evidence blocking determinations
12. **Question registry as flat list** → should be generated from proposition templates + conflict patterns

---

## 22. FUTURE EVIDENCE ENGINE READINESS

| Stage | Readiness | Blockers |
|-------|-----------|----------|
| Upload | READY | — |
| Parsing | PARTIAL | No clause extraction, no proposition extraction |
| Classification | PARTIAL | Document ontology has duplicates, SaaS bias, no role/type separation |
| Contract Family | PARTIAL | No version chains, no role field, no temporal fields on members |
| Relationships | BLOCKED | 85 bloated types, document-level only, conflates confidence/status/evidence/legal-effect |
| Clauses | BLOCKED | **No clause model exists** |
| Propositions | BLOCKED | **No proposition model exists** |
| Evidence | BLOCKED | **Evidence is unstructured string**, no provenance, no location, no proposition linkage |
| Questions | PARTIAL | Registry over/under-specified, evidence requirements unlinked to ontology |
| Determination | BLOCKED | **No Determination model**, cannot represent gaps/contradictions/consequences |
| Gaps | BLOCKED | **No Gap model** |
| Consequences | BLOCKED | **No Consequence model** |

---

## 23. PROPOSED FIX ORDER

Do NOT implement. Recommended order only:

1. **Fix document ontology** — deduplicate, separate type from role, add missing universal types, standardize IDs
2. **Collapse relationship ontology** — merge 85 types to ~30 core types with attributes; separate speech acts, logical operations, evidentiary strengths
3. **Introduce structured Evidence model** — with provenance, location, type, temporal applicability, proposition linkage
4. **Separate relationship instance fields** — modelConfidence, factualStatus, evidenceSet, legalEffectiveFrom/To, legalStatus
5. **Introduce Clause model** — with documentId, clauseRef, text, hierarchy, type, temporal fields, provenance
6. **Introduce Proposition model** — subject, predicate, parameters, modality, version, supersedes, overriddenBy, exceptions, conflicts
7. **Add version fields to ContractFamilyMember** — version, supersedesDocumentId, amendsDocumentId, role, status, effectiveFrom/To
8. **Introduce Exception/Override model** — at proposition level with trigger conditions
9. **Introduce Determination model** — with status, reasoning, supporting/contradicting/missing evidence, gaps, consequences, confidence
10. **Introduce Gap and Consequence models** — with blocking semantics and consequence tracing
11. **Restructure Question Registry** — fact extraction targets, proposition templates, systematic generated questions, evidence requirements linked to ontology
12. **Add temporal fields to Document** — executionDate, effectiveDate, commencementDate, expirationDate, renewalTerms
13. **Harden TypeScript types** — discriminated unions, branded IDs, eliminate unconstrained strings, align JSON with types
14. **Move UI display logic to data** — category ordering, labels, filter configs in JSON, generic renderers
15. **Build temporal query engine** — "what was effective on date X?" across document/clause/proposition versions

---

## 24. WHAT NOT TO TOUCH YET

Explicitly remain future work:

1. **Full clause extraction pipeline** — wait for clause model design
2. **AI-powered proposition extraction** — wait for proposition model
3. **Natural language question answering** — wait for determination model
4. **Automated conflict resolution engine** — wait for proposition + exception/override models
5. **Advanced temporal reasoning (retroactive, overlapping)** — wait for temporal model on clauses/propositions
6. **Multi-party contract families** — current single-vendor model is fine for now
7. **Regulatory compliance mapping** — wait for proposition model
8. **Dashboard/UI for determinations** — wait for determination model
9. **Export/reporting** — wait for core models
10. **Authentication/authorization** — orthogonal concern

---

## 25. FINAL VERDICT

**CAN WE SAFELY BUILD THE EVIDENCE ENGINE NOW?**

**NO**

**Minimum blockers:**

1. **No Clause model** — cannot extract, reference, or reason about specific contract sections
2. **No Proposition model** — cannot represent legal rules, amendments, supersession, overrides, exceptions
3. **Evidence is unstructured string** — cannot trace, verify, or link evidence to propositions
4. **Relationship instance conflates confidence/status/evidence/legal-effect** — cannot reason correctly
5. **No Determination model** — cannot represent conclusions, gaps, contradictions, consequences
6. **No Gap/Consequence model** — cannot represent missing evidence blocking determinations
7. **No Exception/Override model** — cannot represent "notwithstanding" and conditional logic
8. **Contract Family lacks versioning** — cannot compute current effective state
9. **Temporal model insufficient** — no execution/effective/commencement/expiration, no retroactive/future-effective
10. **Relationship ontology bloated (85 types)** — must collapse before building reasoning engine
11. **Document ontology has duplicates and SaaS bias** — must clean before classification
12. **Type safety weak** — unconstrained strings prevent safe refactoring

**The current foundation is a document-graph viewer, not a legal reasoning engine.** The architecture must evolve from "documents and relationships" to "clauses, propositions, evidence, and determinations" before the evidence engine can be built.