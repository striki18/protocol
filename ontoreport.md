# VETO PROTOCOL — FOUNDATION ONTOLOGY REPORT

**Generation Date/Time:** 2026-08-28 06:47:00 UTC+5:30

---

## 1. DOCUMENT ONTOLOGY

### Source: `data/document-ontology.json`

**Total Categories:** 8  
**Total Document Types:** 45

### Categories and Document Types

| Category ID | Category Name | Description | Document Types (Count) |
|-------------|---------------|-------------|------------------------|
| `core_agreements` | Core Agreements | Primary governing agreements establishing the contractual relationship | 6 |
| `commercial` | Commercial & Financial | Pricing, billing, invoicing, and commercial terms | 6 |
| `lifecycle` | Lifecycle & Changes | Renewals, amendments, terminations, and lifecycle events | 7 |
| `operational` | Operational & Delivery | Service delivery, acceptance, performance, and operations | 7 |
| `governance_risk` | Governance, Risk & Compliance | Policies, compliance, audit, insurance, and risk management | 7 |
| `legal_regulatory` | Legal & Regulatory | Legal formalities, regulatory compliance, and statutory requirements | 5 |
| `communications` | Communications & Records | Correspondence, notices, and meeting records | 5 |
| `reference` | Reference & Supporting | Reference materials, schedules, and supporting documents | 3 |

### All Document Types by Category

#### 1. Core Agreements (`core_agreements`)
| ID | Name | Aliases | Description |
|----|------|---------|-------------|
| `msa` | Master Services Agreement | `["msa", "master_services_agreement", "master_agreement", "framework_agreement"]` | Primary governing agreement establishing the overall terms between parties |
| `order_form` | Order Form | `["order_form", "order", "service_order", "purchase_order", "quote_acceptance"]` | Individual purchase/service order under a master agreement |
| `sow` | Statement of Work | `["sow", "statement_of_work", "scope_of_work", "work_order", "project_specification"]` | Detailed scope, deliverables, and timeline for specific work |
| `terms_of_service` | Terms of Service | `["terms_of_service", "terms_and_conditions", "tos", "t&c", "user_agreement", "service_terms"]` | Standard terms governing use of a service or platform |
| `dpa` | Data Processing Addendum | `["dpa", "data_processing_addendum", "data_processing_agreement", "gdpr_addendum", "privacy_addendum"]` | Data protection and privacy terms for personal data processing |
| `sla` | Service Level Agreement | `["sla", "service_level_agreement", "service_levels", "performance_guarantee", "availability_commitment"]` | Service performance commitments, uptime guarantees, and remedies |

#### 2. Commercial & Financial (`commercial`)
| ID | Name | Aliases | Description |
|----|------|---------|-------------|
| `pricing_schedule` | Pricing Schedule | `["pricing_schedule", "price_list", "rate_card", "fee_schedule", "pricing_appendix"]` | Detailed pricing, rates, and fee structures |
| `quote` | Quote/Proposal | `["quote", "quotation", "proposal", "estimate", "bid", "commercial_proposal"]` | Formal price quotation or commercial proposal |
| `invoice` | Invoice | `["invoice", "bill", "billing_statement", "account_statement"]` | Request for payment for goods/services delivered |
| `purchase_order` | Purchase Order | `["purchase_order", "po", "buy_order", "procurement_order"]` | Buyer's formal order to procure goods/services |
| `payment_terms` | Payment Terms | `["payment_terms", "payment_schedule", "billing_terms", "payment_conditions", "net_terms"]` | Terms governing when and how payments are made |
| `credit_note` | Credit Note | `["credit_note", "credit_memo", "adjustment_note", "refund_note"]` | Document reducing amount owed or documenting a refund |

#### 3. Lifecycle & Changes (`lifecycle`)
| ID | Name | Aliases | Description |
|----|------|---------|-------------|
| `amendment` | Amendment | `["amendment", "amendment_agreement", "modification", "change_order", "variation"]` | Formal modification to an existing agreement |
| `addendum` | Addendum | `["addendum", "supplement", "appendix", "attachment", "annex"]` | Additional terms appended to an agreement |
| `renewal_notice` | Renewal Notice | `["renewal_notice", "renewal_letter", "auto_renewal_notice", "extension_notice"]` | Notice regarding contract renewal or auto-renewal |
| `termination_notice` | Termination Notice | `["termination_notice", "termination_letter", "notice_of_termination", "cancellation_notice"]` | Formal notice ending the agreement |
| `cancellation_notice` | Cancellation Notice | `["cancellation_notice", "cancellation_letter", "notice_of_cancellation", "withdrawal_notice"]` | Notice cancelling an order, subscription, or agreement |
| `expiration_notice` | Expiration Notice | `["expiration_notice", "expiry_notice", "end_of_term_notice"]` | Notice that agreement term is ending |
| `notice_of_change` | Notice of Change | `["notice_of_change", "change_notification", "modification_notice", "material_change_notice"]` | Notification of changes to terms, services, or pricing |

#### 4. Operational & Delivery (`operational`)
| ID | Name | Aliases | Description |
|----|------|---------|-------------|
| `acceptance_record` | Acceptance Record | `["acceptance_record", "acceptance_certificate", "sign_off", "delivery_acceptance", "user_acceptance"]` | Formal acceptance of deliverables or services |
| `delivery_record` | Delivery Record | `["delivery_record", "delivery_note", "shipment_record", "fulfillment_record", "handover_record"]` | Record of delivery or fulfillment |
| `usage_record` | Usage Record | `["usage_record", "consumption_record", "utilization_log", "metering_data", "usage_report"]` | Record of service/resource consumption |
| `performance_record` | Performance Record | `["performance_record", "performance_report", "kpi_report", "sla_report", "service_quality_report"]` | Record of service performance against metrics |
| `service_report` | Service Report | `["service_report", "status_report", "progress_report", "activity_report", "operational_report"]` | Regular report on service activities and status |
| `incident_report` | Incident Report | `["incident_report", "incident_log", "outage_report", "problem_report", "service_disruption_record"]` | Record of service incidents, outages, or problems |
| `uptime_report` | Uptime Report | `["uptime_report", "availability_report", "reliability_report", "downtime_log"]` | Report on system/service availability and uptime |

#### 5. Governance, Risk & Compliance (`governance_risk`)
| ID | Name | Aliases | Description |
|----|------|---------|-------------|
| `policy` | Policy Document | `["policy", "company_policy", "corporate_policy", "internal_policy", "governance_policy"]` | Organizational policy governing behavior or processes |
| `compliance_certificate` | Compliance Certificate | `["compliance_certificate", "certification", "attestation", "compliance_attestation", "audit_certificate"]` | Certificate or attestation of compliance with standards |
| `audit_report` | Audit Report | `["audit_report", "audit_findings", "audit_opinion", "examination_report", "review_report"]` | Report from an audit or examination |
| `insurance_certificate` | Insurance Certificate | `["insurance_certificate", "certificate_of_insurance", "coi", "insurance_evidence", "coverage_certificate"]` | Evidence of insurance coverage |
| `risk_assessment` | Risk Assessment | `["risk_assessment", "risk_analysis", "risk_register", "threat_assessment", "vulnerability_assessment"]` | Assessment of risks and mitigation strategies |
| `business_continuity_plan` | Business Continuity Plan | `["business_continuity_plan", "bcp", "disaster_recovery_plan", "drp", "resilience_plan"]` | Plan for maintaining operations during disruptions |
| `incident_response_plan` | Incident Response Plan | `["incident_response_plan", "irp", "security_incident_plan", "breach_response_plan", "escalation_plan"]` | Plan for responding to security or operational incidents |

#### 6. Legal & Regulatory (`legal_regulatory`)
| ID | Name | Aliases | Description |
|----|------|---------|-------------|
| `nda` | Non-Disclosure Agreement | `["nda", "non_disclosure_agreement", "confidentiality_agreement", "confidential_disclosure_agreement", "cd"]` | Agreement protecting confidential information |
| `exhibit` | Exhibit | `["exhibit", "schedule", "attachment", "annex", "appendix"]` | Referenced attachment forming part of an agreement |
| `governing_law` | Governing Law Clause | `["governing_law", "choice_of_law", "applicable_law", "jurisdiction_clause"]` | Clause specifying governing law and jurisdiction |
| `dispute_resolution` | Dispute Resolution | `["dispute_resolution", "arbitration_clause", "mediation_clause", "adr_clause", "conflict_resolution"]` | Mechanism for resolving disputes |
| `regulatory_filing` | Regulatory Filing | `["regulatory_filing", "sec_filing", "compliance_filing", "statutory_filing", "government_filing"]` | Filing made with a regulatory or government body |

#### 7. Communications & Records (`communications`)
| ID | Name | Aliases | Description |
|----|------|---------|-------------|
| `email` | Email Correspondence | `["email", "e-mail", "electronic_mail", "message", "correspondence"]` | Email communication between parties |
| `meeting_minutes` | Meeting Minutes | `["meeting_minutes", "minutes", "meeting_record", "meeting_notes", "mom"]` | Formal record of meeting proceedings |
| `correspondence` | Formal Correspondence | `["correspondence", "letter", "formal_letter", "written_communication", "official_correspondence"]` | Formal written communication |
| `notice` | Legal/Contractual Notice | `["notice", "formal_notice", "legal_notice", "contractual_notice", "written_notice"]` | Formal notice given under contract terms |
| `record_of_discussion` | Record of Discussion | `["record_of_discussion", "discussion_record", "conversation_record", "verbal_agreement_record"]` | Written record of verbal discussions |

#### 8. Reference & Supporting (`reference`)
| ID | Name | Aliases | Description |
|----|------|---------|-------------|
| `schedule` | Schedule | `["schedule", "attachment_schedule", "pricing_schedule", "technical_schedule", "milestone_schedule"]` | Detailed schedule attached to an agreement |
| `specification` | Technical Specification | `["specification", "technical_specification", "spec", "requirements_specification", "functional_specification"]` | Detailed technical or functional requirements |
| `appendix` | Appendix | `["appendix", "appendices", "supplementary_material", "supporting_document"]` | Supplementary material appended to a document |

### Special / Unknown / Unclassified Types
- The ontology includes an explicit "Unknown / Unclassified" handling in the ecosystem inventory (see Section 2), but the document ontology itself does not define a special "unknown" document type.
- All 45 document types are explicitly classified into one of the 8 categories.

### Actual Schema/Fields Used

```json
{
  "version": "string",
  "categories": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "documentTypes": [
        {
          "id": "string",
          "name": "string",
          "aliases": "string[]",
          "description": "string"
        }
      ]
    }
  ]
}
```

### What This Ontology Means

The Document Ontology is a **universal classification taxonomy** for all document types that can exist in a vendor/contract relationship. It provides:

1. **Standardized identification** — Each document type has a unique `id` (e.g., `msa`, `order_form`, `invoice`)
2. **Alias support** — Multiple common names/aliases map to the same canonical type for flexible matching
3. **Hierarchical organization** — 8 top-level categories group semantically related document types
4. **Descriptive metadata** — Each type has a human-readable name and description
5. **Versioned** — The ontology carries a version string (`1.0.0`) for evolution tracking

This ontology serves as the **canonical reference vocabulary** for:
- Document classification during upload/processing
- Ecosystem inventory expected document types (Section 2)
- Relationship type source/target constraints (Section 3)
- Evidence source mapping in question registries (Sections 4-5)

It does **not** represent document instances, relationships, or evidence — only the type taxonomy.

---

## 2. CONTRACT / VENDOR ECOSYSTEM ONTOLOGY

### Source Files Inspected
- `src/types/index.ts` — Type definitions: `EcosystemCategory`, `EcosystemItem`, `EcosystemInventory`, `ContractFamily`, `ContractFamilyMember`
- `data/mock-contract-family.json` — Mock contract family instance
- `src/components/RelationshipsPage.tsx` — `EcosystemInventoryView` component (lines 491-713)

### Actual Current Schema

#### EcosystemCategory (from `src/types/index.ts` line 136-142)
```typescript
export interface EcosystemCategory {
  id: string;
  name: string;
  description: string;
  expectedDocumentTypes: string[];  // References DocumentType.id from document ontology
  order: number;
}
```

#### EcosystemItem (from `src/types/index.ts` line 144-151)
```typescript
export interface EcosystemItem {
  documentType: string;           // DocumentType.id
  documentName?: string;          // Actual filename if found
  documentId?: string;            // DocumentRecord.id if found
  status: 'expected' | 'found' | 'missing' | 'unknown';
  evidence?: string;              // Explanation for status
  foundAt?: string;               // Source reference
}
```

#### EcosystemInventory (from `src/types/index.ts` line 153-158)
```typescript
export interface EcosystemInventory {
  contractFamilyId: string;
  vendorName: string;
  categories: EcosystemCategory[];
  items: EcosystemItem[];
}
```

#### ContractFamily (from `src/types/index.ts` line 98-104)
```typescript
export interface ContractFamily {
  id: string;
  name: string;
  description: string;
  members: ContractFamilyMember[];
  relationships: DocumentRelationship[];
}
```

#### ContractFamilyMember (from `src/types/index.ts` line 92-96)
```typescript
export interface ContractFamilyMember {
  documentId: string;
  documentName: string;
  documentType: string;  // DocumentType.id
}
```

### What Can Belong to One Vendor/Contract Relationship?

Based on the current implementation, a **single vendor/contract relationship** (represented as a `ContractFamily`) can contain:

1. **Multiple documents** of varying types (MSA, Order Forms, SOWs, Amendments, DPA, SLA, Invoices, Renewal Notices, Emails, etc.)
2. **Multiple documents of the SAME type** — e.g., two `order_form` documents (Order_Form_001.pdf, Order_Form_002.pdf)
3. **Relationships between documents** — Directed, typed relationships (governed_by, supersedes, modifies, supplements, invoices_under, provides_notice_of, requests)
4. **Temporal metadata** — Effective dates, creation timestamps
5. **Confidence scoring** — Each relationship has a confidence value (0.0-1.0)
6. **Status tracking** — asserted, established, inferred, uncertain, disputed
7. **Evidence references** — Textual evidence descriptions and optional clause references

### All Ecosystem Categories Currently Implemented

The `EcosystemInventoryView` component (RelationshipsPage.tsx lines 499-542) defines **6 hardcoded categories**:

| Order | Category ID | Name | Description | Expected Document Types (Count) |
|-------|-------------|------|-------------|----------------------------------|
| 1 | `contractual` | Contractual | Core contractual agreements governing the vendor relationship | 10 |
| 2 | `commercial` | Commercial | Pricing, billing, and commercial terms | 8 |
| 3 | `lifecycle` | Lifecycle | Renewal, termination, and lifecycle communications | 7 |
| 4 | `operational` | Operational | Delivery, acceptance, usage, and performance records | 7 |
| 5 | `external_referenced` | External / Referenced | Incorporated terms, policies, and external references | 8 |
| 6 | `unknown_unclassified` | Unknown / Unclassified | Documents not yet classified | 1 (`unknown`) |

### For Each Category: Expected/Possible, Actual/Found, Missing, Unknown, Not-Applicable

#### Category 1: Contractual (Order: 1)
**Expected Document Types (10):** `msa`, `order_form`, `sow`, `amendment`, `dpa`, `sla`, `terms_of_service`, `addendum`, `exhibit`, `schedule`

| Document Type | Status in Mock Family | Evidence |
|---------------|----------------------|----------|
| `msa` | **FOUND** | doc-1: MSA.pdf |
| `order_form` | **FOUND** (2 instances) | doc-2: Order_Form_001.pdf, doc-3: Order_Form_002.pdf |
| `sow` | **FOUND** | doc-4: SOW_001.pdf |
| `amendment` | **FOUND** | doc-6: Amendment_001.pdf |
| `dpa` | **FOUND** | doc-5: DPA.pdf |
| `sla` | **FOUND** | doc-7: SLA.pdf |
| `terms_of_service` | **MISSING** | Not found in uploaded materials |
| `addendum` | **MISSING** | Not found in uploaded materials |
| `exhibit` | **MISSING** | Not found in uploaded materials |
| `schedule` | **MISSING** | Not found in uploaded materials |

**Summary:** 6 FOUND (7 instances), 4 MISSING, 0 UNKNOWN, 0 NOT APPLICABLE

#### Category 2: Commercial (Order: 2)
**Expected Document Types (8):** `quote`, `pricing_schedule`, `invoice`, `receipt`, `credit_note`, `purchase_order`, `payment_terms`, `fee_schedule`

| Document Type | Status in Mock Family | Evidence |
|---------------|----------------------|----------|
| `quote` | **MISSING** | Not found in uploaded materials |
| `pricing_schedule` | **MISSING** | Not found in uploaded materials |
| `invoice` | **FOUND** | doc-8: Invoice_2026_07.pdf |
| `receipt` | **MISSING** | Not found in uploaded materials |
| `credit_note` | **MISSING** | Not found in uploaded materials |
| `purchase_order` | **MISSING** | Not found in uploaded materials |
| `payment_terms` | **MISSING** | Not found in uploaded materials |
| `fee_schedule` | **MISSING** | Not found in uploaded materials |

**Summary:** 1 FOUND, 7 MISSING, 0 UNKNOWN, 0 NOT APPLICABLE

#### Category 3: Lifecycle (Order: 3)
**Expected Document Types (7):** `renewal_notice`, `cancellation_notice`, `termination_notice`, `email`, `correspondence`, `notice_of_change`, `expiration_notice`

| Document Type | Status in Mock Family | Evidence |
|---------------|----------------------|----------|
| `renewal_notice` | **FOUND** | doc-9: Renewal_Notice.pdf |
| `cancellation_notice` | **MISSING** | Not found in uploaded materials |
| `termination_notice` | **MISSING** | Not found in uploaded materials |
| `email` | **FOUND** | doc-10: Cancellation_Email.eml |
| `correspondence` | **MISSING** | Not found in uploaded materials |
| `notice_of_change` | **MISSING** | Not found in uploaded materials |
| `expiration_notice` | **MISSING** | Not found in uploaded materials |

**Summary:** 2 FOUND, 5 MISSING, 0 UNKNOWN, 0 NOT APPLICABLE

#### Category 4: Operational (Order: 4)
**Expected Document Types (7):** `acceptance_record`, `delivery_record`, `usage_record`, `performance_record`, `service_report`, `incident_report`, `uptime_report`

| Document Type | Status in Mock Family | Evidence |
|---------------|----------------------|----------|
| `acceptance_record` | **MISSING** | Not found in uploaded materials |
| `delivery_record` | **MISSING** | Not found in uploaded materials |
| `usage_record` | **MISSING** | Not found in uploaded materials |
| `performance_record` | **MISSING** | Not found in uploaded materials |
| `service_report` | **MISSING** | Not found in uploaded materials |
| `incident_report` | **MISSING** | Not found in uploaded materials |
| `uptime_report` | **MISSING** | Not found in uploaded materials |

**Summary:** 0 FOUND, 7 MISSING, 0 UNKNOWN, 0 NOT APPLICABLE

#### Category 5: External / Referenced (Order: 5)
**Expected Document Types (8):** `incorporated_terms`, `online_terms`, `policy`, `external_schedule`, `referenced_agreement`, `third_party_terms`, `privacy_policy`, `acceptable_use_policy`

| Document Type | Status in Mock Family | Evidence |
|---------------|----------------------|----------|
| `incorporated_terms` | **MISSING** | Not found in uploaded materials |
| `online_terms` | **MISSING** | Not found in uploaded materials |
| `policy` | **MISSING** | Not found in uploaded materials |
| `external_schedule` | **MISSING** | Not found in uploaded materials |
| `referenced_agreement` | **MISSING** | Not found in uploaded materials |
| `third_party_terms` | **MISSING** | Not found in uploaded materials |
| `privacy_policy` | **MISSING** | Not found in uploaded materials |
| `acceptable_use_policy` | **MISSING** | Not found in uploaded materials |

**Summary:** 0 FOUND, 8 MISSING, 0 UNKNOWN, 0 NOT APPLICABLE

#### Category 6: Unknown / Unclassified (Order: 6)
**Expected Document Types (1):** `unknown`

| Document Type | Status in Mock Family | Evidence |
|---------------|----------------------|----------|
| `unknown` | **UNKNOWN** (0) | No documents classified as unknown in mock family |

**Summary:** 0 FOUND, 0 MISSING, 0 UNKNOWN (no unclassified docs in mock), 0 NOT APPLICABLE

### FOUND / MISSING / UNKNOWN / NOT EXPECTED / NOT APPLICABLE Distinctions

**The current implementation explicitly supports and displays these four statuses:**

| Status | Definition | Visual Indicator | Used In |
|--------|------------|------------------|---------|
| `found` | Document exists in uploaded materials | Green badge (bg-green-100 text-green-800) | EcosystemInventoryView |
| `missing` | Expected document type not found | Yellow badge (bg-yellow-100 text-yellow-800) | EcosystemInventoryView |
| `unknown` | Classification not yet established | Gray badge (bg-gray-100 text-gray-800) | EcosystemInventoryView |
| `expected` | (Internal) Document type is expected per category | Not directly displayed as item status | EcosystemCategory.expectedDocumentTypes |

**NOT IMPLEMENTED / NOT REPRESENTED:**
- `not_applicable` — No semantic for "not applicable" exists in `EcosystemItem.status` type
- `not_expected` — No distinction for document types that exist but weren't expected
- Per-vendor expected-set customization — Categories and expected types are hardcoded, not configurable per vendor
- Document-type-level "required vs optional" — All expected types treated equally

### How Multiple Contracts with Same Vendor Are Represented

**Current representation (from mock-contract-family.json):**
- A single `ContractFamily` object represents **one vendor relationship** (Acme SaaS)
- Multiple documents of the same type are represented as **separate `ContractFamilyMember` entries** with different `documentId` and `documentName` but same `documentType`
- Example: Two `order_form` documents (doc-2, doc-3) both with `documentType: "order_form"`
- Relationships differentiate them via `sourceDocumentId`/`targetDocumentId` (e.g., rel-3: doc-3 supersedes doc-2)

**Limitations:**
- No support for **multiple distinct contract families for the same vendor** (e.g., separate MSA for different business units)
- No `parentContractFamilyId` or hierarchy of contract families
- No vendor-level entity separate from contract family — vendor name is just a string field in `EcosystemInventory`

### How Ecosystem Ontology Differs from Document Ontology

| Aspect | Document Ontology | Ecosystem Ontology |
|--------|-------------------|-------------------|
| **Purpose** | Universal taxonomy of all possible document types | Inventory of what *should* exist vs *does* exist for a specific vendor relationship |
| **Scope** | Global, vendor-agnostic | Per-contract-family (vendor-specific) |
| **Structure** | 8 categories × 45 types (fixed) | 6 categories × ~41 expected types (configurable per implementation) |
| **Instances** | None — only type definitions | Yes — `EcosystemItem` tracks actual documents with status |
| **Status tracking** | Not applicable | FOUND / MISSING / UNKNOWN / expected |
| **Evidence** | Not applicable | Textual evidence per item |
| **Relationship to document ontology** | Source of truth for `documentType` values | References `DocumentType.id` from document ontology |
| **Cardinality** | One global ontology | One inventory per contract family |

---

## 3. DOCUMENT RELATIONSHIP ONTOLOGY

### Source: `data/document-relationships.json`

**Total Relationship Types:** 14  
**Total Relationship Categories:** 4

### Relationship Categories

| Category ID | Name | Description |
|-------------|------|-------------|
| `hierarchical` | Hierarchical | Parent-child document relationships (governance, supersession) |
| `modification` | Modification | Relationships where one document changes another |
| `supplementary` | Supplementary | Documents that add to or complement another |
| `operational` | Operational | Transactional and operational document relationships |

### All Relationship Types

| ID | Label | Description | Category | Source Types | Target Types | Directional | Material |
|----|-------|-------------|----------|--------------|--------------|-------------|----------|
| `governed_by` | Governed By | Source document is governed by the terms of the target document | hierarchical | `["order_form", "sow", "sla", "dpa", "terms_of_service"]` | `["msa", "terms_of_service"]` | true | true |
| `supersedes` | Supersedes | Source document replaces/supersedes the target document | hierarchical | `["order_form", "sow", "amendment", "addendum", "terms_of_service"]` | `["order_form", "sow", "msa", "terms_of_service", "amendment"]` | true | true |
| `amends` | Amends | Source document formally amends the target document | modification | `["amendment", "addendum", "change_order"]` | `["msa", "order_form", "sow", "terms_of_service", "dpa", "sla", "amendment"]` | true | true |
| `modifies` | Modifies | Source document modifies specific terms of the target document | modification | `["amendment", "addendum", "change_order", "notice_of_change"]` | `["msa", "order_form", "sow", "terms_of_service", "dpa", "sla", "pricing_schedule", "payment_terms"]` | true | true |
| `supplements` | Supplements | Source document supplements the target document with additional terms | supplementary | `["dpa", "sla", "exhibit", "schedule", "addendum", "appendix", "specification"]` | `["msa", "order_form", "sow", "terms_of_service", "dpa", "sla"]` | true | false |
| `incorporates_by_reference` | Incorporates by Reference | Source document incorporates the target document by reference | supplementary | `["msa", "order_form", "sow", "terms_of_service"]` | `["policy", "online_terms", "external_schedule", "referenced_agreement", "third_party_terms", "privacy_policy", "acceptable_use_policy"]` | true | true |
| `references` | References | Source document references the target document | supplementary | `["msa", "order_form", "sow", "amendment", "email", "correspondence", "notice"]` | `["msa", "order_form", "sow", "dpa", "sla", "policy", "exhibit", "schedule", "specification", "terms_of_service"]` | true | false |
| `invoices_under` | Invoices Under | Source invoice is issued under the target commercial document | operational | `["invoice", "credit_note"]` | `["order_form", "purchase_order", "pricing_schedule", "quote", "msa"]` | true | true |
| `pays_under` | Pays Under | Source payment relates to the target invoice/order | operational | `["receipt", "payment_record"]` | `["invoice", "order_form", "purchase_order", "credit_note"]` | true | true |
| `provides_notice_of` | Provides Notice Of | Source document provides notice regarding the target document/event | operational | `["renewal_notice", "termination_notice", "cancellation_notice", "expiration_notice", "notice_of_change", "email", "correspondence", "notice"]` | `["msa", "order_form", "sow", "terms_of_service"]` | true | true |
| `requests` | Requests | Source document requests action on the target document | operational | `["email", "correspondence", "notice", "cancellation_notice", "termination_notice"]` | `["msa", "order_form", "sow", "terms_of_service", "amendment"]` | true | false |
| `acknowledges` | Acknowledges | Source document acknowledges the target document | operational | `["email", "correspondence", "acceptance_record", "delivery_record", "notice"]` | `["invoice", "order_form", "sow", "notice", "termination_notice", "cancellation_notice", "renewal_notice"]` | true | false |
| `evidences` | Evidences | Source document provides evidence for the target document/claim | operational | `["acceptance_record", "delivery_record", "usage_record", "performance_record", "service_report", "incident_report", "uptime_report", "audit_report", "compliance_certificate", "insurance_certificate"]` | `["sow", "order_form", "sla", "msa", "terms_of_service", "dpa"]` | true | false |
| `attaches_to` | Attaches To | Source document is attached to the target document | supplementary | `["exhibit", "schedule", "appendix", "specification", "appendix"]` | `["msa", "order_form", "sow", "terms_of_service", "dpa", "sla", "amendment", "addendum"]` | true | false |

### What This Registry Means

The **Document Relationship Ontology** defines the **universe of valid typed relationships between document instances**. It is:

1. **A controlled vocabulary** — 14 relationship types with unique IDs, labels, descriptions
2. **Typed and constrained** — Each type declares valid `sourceTypes` and `targetTypes` (referencing DocumentType IDs from the Document Ontology)
3. **Directional semantics** — `directional: true` means source→target has distinct meaning from target→source
4. **Materiality flagged** — `material: true` indicates the relationship changes legal/commercial obligations
5. **Categorized** — 4 categories group relationship semantics
6. **Versioned** — Carries version (`1.0.0`)

**This is a TYPE REGISTRY only** — it defines what relationship *types* can exist. Actual relationship *instances* (with specific document IDs, confidence, status, evidence, dates) live in `ContractFamily.relationships` (see mock-contract-family.json).

### Distinction from Contract/Vendor Ecosystem Ontology

| Aspect | Document Relationship Ontology | Ecosystem Ontology |
|--------|-------------------------------|-------------------|
| **What it models** | Typed links between specific document instances | Inventory of expected vs actual document types for a vendor |
| **Granularity** | Instance-to-instance (doc A → doc B) | Category-level (expected types per category) |
| **Directionality** | Explicit source→target with semantics | No direction — presence/absence only |
| **Materiality** | Per-type material flag | Not represented |
| **Confidence/Status** | Not in type registry (in instances only) | Not represented |
| **Temporal** | Not in type registry (in instances only) | Not represented |
| **Primary use** | Validating/constraining relationship extraction | Gap analysis: what's missing from a vendor file |
| **Data source** | `document-relationships.json` (static) | `EcosystemInventoryView` computes from contract family + hardcoded categories |

---

## 4. PRIORITY / SMART QUESTIONS

### Source: `data/priority-question-registry.json`

**Exact Total Question Count:** 25  
**Total Categories:** 8

### Priority Question Categories

| Category ID | Name | Description | Order | Question Count |
|-------------|------|-------------|-------|----------------|
| `contract_status` | Current Contract & Status | What contracts are currently in effect? | 1 | 2 |
| `term_dates` | Term & End Dates | When do contracts start, end, and renew? | 2 | 3 |
| `renewal` | Renewal | How does renewal work? | 3 | 3 |
| `termination` | Cancellation & Termination | How can contracts be ended? | 4 | 4 |
| `notice` | Notice Requirements | What notice is required for changes/termination? | 5 | 2 |
| `financial` | Money & Commitment | What are the financial obligations? | 6 | 4 |
| `pricing` | Pricing & Fees | How does pricing work? | 7 | 3 |
| `risk_obligations` | Risk & Obligations | What are the key risks and obligations? | 8 | 4 |

### All 25 Priority Questions

| ID | Question | Category | Priority | Description | Required Evidence | Possible Evidence Sources | Related Master Question IDs | Determination Type | Consequence Categories | Ambiguity Handling | User Action |
|----|----------|----------|----------|-------------|-------------------|---------------------------|----------------------------|-------------------|----------------------|-------------------|-------------|
| `PQ-001` | What is the current governing agreement? | contract_status | 1 | Identify the active MSA or master agreement governing the relationship | MSA document, amendments, order forms referencing MSA | MSA, amendments, order forms, SOWs | `MQ-CS-001`, `MQ-CS-002` | document_identification | `["contract_gap"]` | If multiple MSAs exist, identify the latest by effective date | Review uploaded documents for MSA |
| `PQ-002` | Are there any active Order Forms or SOWs? | contract_status | 2 | Identify all currently active Order Forms and Statements of Work | Order forms, SOWs, MSA references, amendment references | Order forms, SOWs, MSA, amendments | `MQ-CS-003`, `MQ-CS-004` | document_identification | `["contract_gap"]` | Check MSA for incorporation by reference clauses | List all order forms/SOWs found |
| `PQ-003` | When does the current term end? | term_dates | 1 | Determine the expiration date of the current contract term | MSA term clause, order form term, renewal notices | MSA, order forms, SOWs, renewal notices | `MQ-TD-001`, `MQ-TD-002` | date_extraction | `["renewal_risk", "expiration_risk"]` | If term not explicit, check for auto-renewal provisions | Note end date or auto-renewal terms |
| `PQ-004` | When is the renewal notice deadline? | term_dates | 2 | Identify the deadline to give notice of non-renewal | Renewal clause, notice period, renewal notices | MSA, order forms, renewal notices | `MQ-TD-003`, `MQ-RN-001` | date_extraction | `["renewal_risk", "auto_renewal_risk"]` | If unclear, flag for legal review | Calculate notice deadline from term end |
| `PQ-005` | What is the original effective date? | term_dates | 3 | Determine when the contractual relationship began | MSA effective date, first order form date | MSA, first order form, earliest document | `MQ-TD-004` | date_extraction | `["tenure_analysis"]` | Use earliest document date if MSA date unclear | Record earliest contractual date |
| `PQ-006` | Does the contract auto-renew? | renewal | 1 | Determine if the contract renews automatically without action | Renewal clause, auto-renewal terms, notice requirements | MSA, order forms, SOWs | `MQ-RN-001`, `MQ-RN-002` | yes_no_with_conditions | `["auto_renewal_risk", "renewal_risk"]` | If ambiguous, assume auto-renewal applies | Flag auto-renewal status clearly |
| `PQ-007` | What is the renewal term length? | renewal | 2 | If it renews, for how long does each renewal term extend? | Renewal clause, renewal term specification | MSA, order forms, SOWs | `MQ-RN-003` | duration_extraction | `["renewal_risk"]` | If not specified, note as perpetual or unclear | Extract renewal term duration |
| `PQ-008` | Are there renewal price/cap provisions? | renewal | 3 | Are there caps or formulas for price increases on renewal? | Renewal pricing clause, price cap, CPI references | MSA, order forms, pricing schedules | `MQ-RN-004`, `MQ-PR-002` | yes_no_with_details | `["cost_increase_risk"]` | If absent, flag as uncapped renewal risk | Identify renewal pricing mechanism |
| `PQ-009` | How can either party terminate for convenience? | termination | 1 | What are the termination for convenience provisions? | Termination for convenience clause, notice period | MSA, order forms, SOWs | `MQ-TM-001`, `MQ-TM-002` | yes_no_with_details | `["termination_flexibility", "exit_cost"]` | If absent, note no convenience termination | Extract notice period and conditions |
| `PQ-010` | What are the termination for cause triggers? | termination | 2 | What events allow termination for cause/material breach? | Termination for cause clause, material breach definition | MSA, order forms, SOWs | `MQ-TM-003`, `MQ-TM-004` | list_extraction | `["termination_risk", "breach_exposure"]` | List all stated triggers; flag if vague | List all termination for cause triggers |
| `PQ-011` | What are the post-termination obligations? | termination | 3 | What survives termination (confidentiality, payment, transition)? | Survival clause, post-termination obligations | MSA, order forms, DPA, SLA | `MQ-TM-005`, `MQ-TM-006` | list_extraction | `["post_termination_risk", "transition_risk"]` | Categorize by obligation type | List surviving obligations by category |
| `PQ-012` | What are the termination fees/penalties? | termination | 4 | Are there early termination fees, liquidated damages, or penalties? | Termination fee clause, liquidated damages, penalty provisions | MSA, order forms, pricing schedules | `MQ-TM-007`, `MQ-FN-003` | monetary_extraction | `["exit_cost", "financial_risk"]` | If ambiguous, flag for legal review | Extract all termination-related costs |
| `PQ-013` | What notice periods apply for termination? | notice | 1 | What notice periods are required for different termination types? | Termination notice clauses, notice periods by type | MSA, order forms, SOWs | `MQ-NT-001`, `MQ-NT-002` | duration_extraction | `["notice_compliance_risk"]` | Distinguish by termination type (convenience vs cause) | List notice periods by termination type |
| `PQ-014` | What are the notice delivery requirements? | notice | 2 | How must notice be delivered (method, address, recipient)? | Notice clause, delivery methods, addresses | MSA, order forms, notices | `MQ-NT-003`, `MQ-NT-004` | list_extraction | `["notice_compliance_risk"]` | If multiple methods, list all valid methods | Extract notice delivery mechanics |
| `PQ-015` | What is the total committed spend? | financial | 1 | What is the total financial commitment across all active documents? | Order form amounts, pricing schedules, invoices | Order forms, pricing schedules, invoices, MSA | `MQ-FN-001`, `MQ-FN-002` | monetary_extraction | `["budget_risk", "commitment_exposure"]` | Sum committed amounts; distinguish committed vs variable | Calculate total committed spend |
| `PQ-016` | What are the payment terms and schedule? | financial | 2 | When and how must payments be made? | Payment terms, net terms, payment schedule, milestones | MSA, order forms, invoices, payment_terms | `MQ-FN-003`, `MQ-FN-004` | list_extraction | `["cash_flow_risk", "late_payment_risk"]` | Distinguish fixed vs milestone vs usage-based | Extract payment terms per document |
| `PQ-017` | Are there late payment penalties? | financial | 3 | What are the consequences of late payment? | Late payment clause, interest rate, penalties | MSA, order forms, payment_terms | `MQ-FN-005`, `MQ-FN-006` | monetary_extraction | `["financial_risk", "compliance_risk"]` | Extract rate and trigger conditions | Identify late payment provisions |
| `PQ-018` | Are there volume/commitment discounts? | financial | 4 | Do discounts apply based on volume or commitment levels? | Volume discount clauses, commitment discounts, tiered pricing | Pricing schedules, order forms, MSA | `MQ-PR-003`, `MQ-PR-004` | yes_no_with_details | `["cost_optimization", "commitment_risk"]` | If thresholds exist, extract them | Identify discount structures |
| `PQ-019` | What is the base pricing model? | pricing | 1 | Is pricing fixed, usage-based, tiered, or hybrid? | Pricing schedule, order form pricing, MSA pricing terms | Pricing schedules, order forms, MSA | `MQ-PR-001` | categorization | `["pricing_model_risk"]` | If hybrid, break down components | Classify pricing model per service |
| `PQ-020` | Are there price increase mechanisms? | pricing | 2 | Can prices increase during the term (CPI, annual, notice)? | Price increase clause, CPI index, annual increase caps | MSA, order forms, pricing schedules | `MQ-PR-002`, `MQ-PR-005` | yes_no_with_details | `["cost_increase_risk"]` | Extract mechanism, frequency, and caps | List all price increase provisions |
| `PQ-021` | What are the billing frequency and method? | pricing | 3 | How often and by what method is billing done? | Billing frequency, invoice method, payment methods | Order forms, invoices, payment_terms | `MQ-PR-006`, `MQ-FN-004` | list_extraction | `["billing_compliance_risk"]` | Distinguish per document if different | Extract billing mechanics |
| `PQ-022` | What are the key service level commitments? | risk_obligations | 1 | What SLAs, uptime guarantees, performance standards exist? | SLA document, service level clauses, performance metrics | SLA, MSA, order forms, SOWs | `MQ-RO-001`, `MQ-RO-002` | list_extraction | `["sla_breach_risk", "performance_risk"]` | Extract metrics, thresholds, remedies | List all service level commitments |
| `PQ-023` | What are the liability caps and exclusions? | risk_obligations | 2 | What are the limitation of liability provisions? | Liability cap clause, exclusions, carve-outs | MSA, order forms, DPA | `MQ-RO-003`, `MQ-RO-004` | monetary_extraction | `["liability_exposure", "financial_risk"]` | Distinguish cap amount and carve-outs | Extract liability limitation terms |
| `PQ-024` | What are the indemnification obligations? | risk_obligations | 3 | Who indemnifies whom for what? | Indemnification clause, scope, procedures | MSA, order forms, DPA | `MQ-RO-005`, `MQ-RO-006` | list_extraction | `["indemnification_risk", "third_party_risk"]` | Categorize by indemnifying party and trigger | Extract indemnification provisions |
| `PQ-025` | What are the data protection/privacy obligations? | risk_obligations | 4 | What DPA, privacy, security obligations exist? | DPA, privacy policy, security addenda, compliance certs | DPA, MSA, privacy_policy, compliance_certificate | `MQ-RO-007`, `MQ-RO-008` | list_extraction | `["privacy_risk", "regulatory_risk"]` | Distinguish controller/processor roles | Extract data protection obligations |

### What the Priority Question Layer Is Intended to Answer

The Priority Question layer represents **high-value, first-pass questions** that a user most urgently wants answered after uploading a contract/vendor document dump. Characteristics:

- **User-centric** — Questions framed in business language, not legal/technical jargon
- **Actionable** — Each has `userAction` guidance for what to do with the answer
- **Consequence-aware** — `consequenceCategories` flag risk areas (renewal_risk, auto_renewal_risk, cost_increase_risk, etc.)
- **Evidence-linked** — `requiredEvidence` and `possibleEvidenceSources` map to document types
- **Master-linked** — `relatedMasterQuestionIds` connect to detailed Master Questions for drill-down
- **Prioritized** — Numeric `priority` (1=highest) within each category
- **Determination-typed** — `determinationType` indicates answer shape (yes_no_with_conditions, date_extraction, monetary_extraction, list_extraction, categorization, document_identification, duration_extraction)

### Coverage of Major User-Facing Areas

| Area | Status | Priority Questions Covering |
|------|--------|----------------------------|
| Current contract/status | **PRESENT** | PQ-001, PQ-002 |
| Term/end date | **PRESENT** | PQ-003, PQ-005 |
| Renewal | **PRESENT** | PQ-006, PQ-007, PQ-008 |
| Cancellation/termination | **PRESENT** | PQ-009, PQ-010, PQ-011, PQ-012 |
| Notice | **PRESENT** | PQ-013, PQ-014 |
| Money/commitment | **PRESENT** | PQ-015, PQ-016, PQ-017, PQ-018 |
| Pricing | **PRESENT** | PQ-019, PQ-020, PQ-021 |
| Obligations | **PRESENT** | PQ-022, PQ-023, PQ-024, PQ-025 |
| Risk | **PRESENT** | PQ-022, PQ-023, PQ-024, PQ-025 (via risk_obligations category) |
| Changes/amendments | **ABSENT** | No dedicated priority questions |
| Contradictions/conflicts | **ABSENT** | No dedicated priority questions |
| Missing evidence/documents | **PARTIAL** | Implied via `requiredEvidence` but no explicit question |
| Consequences/actions | **PRESENT** | Via `consequenceCategories` and `userAction` on each question |
| Assignment/change of control | **ABSENT** | No priority questions |
| Subcontracting | **ABSENT** | No priority questions |
| Insurance | **ABSENT** | No priority questions (covered in master registry) |
| Force majeure | **ABSENT** | No priority questions |
| Governing law/disputes | **ABSENT** | No priority questions |
| Audit rights | **ABSENT** | No priority questions |
| Transition/exit | **PARTIAL** | PQ-011 (post-termination obligations) touches on transition |

---

## 5. MASTER QUESTION REGISTRY

### Source: `data/question-registry.json`

**Exact Question Count:** 58  
**Exact Domain Count:** 8

### Domains and Question Counts

| Domain ID | Name | Description | Question Count |
|-----------|------|-------------|----------------|
| `contract_formation` | Contract Formation & Scope | Questions about how the contract was formed, what it covers, and its legal status | 6 |
| `term_renewal` | Term & Renewal | Questions about contract duration, renewal mechanics, and expiration | 9 |
| `termination` | Termination & Exit | Questions about how the contract can be ended and post-termination effects | 10 |
| `financial_terms` | Financial Terms | Questions about pricing, payment, fees, and financial obligations | 8 |
| `service_levels` | Service Levels & Performance | Questions about SLAs, performance standards, and service quality | 6 |
| `liability_indemnity` | Liability & Indemnity | Questions about limitation of liability, indemnification, and risk allocation | 8 |
| `data_protection` | Data Protection & Privacy | Questions about data processing, privacy, and security obligations | 6 |
| `governance_disputes` | Governance & Disputes | Questions about governing law, dispute resolution, audit, and change control | 5 |

### All Fields in Schema (from `Question` interface, `src/types/index.ts` line 29-38)

```typescript
export interface Question {
  id: string;
  domain: string;              // Domain ID
  question: string;            // Question text
  description: string;         // Detailed explanation
  status: string;              // e.g., "active"
  requiredEvidence: string[];  // Evidence types needed (free-text strings)
  conflictChecks: string[];    // Cross-question conflict identifiers
  determinationType: string;   // Answer shape: "yes_no", "date", "monetary", "list", "text", "categorization", "duration", "boolean_with_conditions"
}
```

### Required Evidence Structure

- **Array of free-text strings** — Not typed/enumerated
- Examples: `["MSA", "Order Forms", "Amendments"]`, `["Term clause", "Renewal clause"]`, `["Liability cap clause", "Indemnification clause"]`
- No formal evidence type taxonomy — relies on document type names and clause references

### Possible Evidence Sources

- **NOT PRESENT in Master Question schema** — Only in Priority Questions (`possibleEvidenceSources`)
- Master questions only have `requiredEvidence` (free-text hints)

### Conflict Checks

- **Array of free-text strings** — Identifiers for cross-question consistency validation
- Examples: `["term_consistency"]`, `["renewal_consistency"]`, `["termination_consistency"]`, `["financial_consistency"]`, `["liability_consistency"]`
- Not formally typed or validated in current implementation

### Determination Types (observed in data)

| Determination Type | Count | Description |
|-------------------|-------|-------------|
| `yes_no` | 10 | Simple yes/no answer |
| `yes_no_with_conditions` | 8 | Yes/no with qualifying conditions |
| `date` | 6 | Specific date extraction |
| `date_or_auto_renewal` | 1 | Date or auto-renewal indication |
| `duration` | 4 | Time period extraction |
| `monetary` | 7 | Dollar amount extraction |
| `list` | 12 | Multiple items extraction |
| `text` | 6 | Free-text answer |
| `categorization` | 3 | Classification into predefined categories |
| `boolean_with_conditions` | 2 | Boolean with qualifying details |

### Temporal / Cross-Document Fields

- **NOT PRESENT in Master Question schema**
- No explicit `temporalScope`, `crossDocument`, `appliesToDocumentTypes` fields

### Missing-Evidence / Consequence Fields

- **NOT PRESENT in Master Question schema**
- No `missingEvidenceAction`, `consequenceCategories`, `userAction`, `ambiguityHandling` fields
- These exist only in Priority Questions

### All 58 Master Questions by Domain

#### Domain: contract_formation (6 questions)
1. **MQ-CF-001** — Is there a validly executed Master Services Agreement? (yes_no)
2. **MQ-CF-002** — What is the effective date of the MSA? (date)
3. **MQ-CF-003** — What services are covered under the MSA? (list)
4. **MQ-CF-004** — Are there any Order Forms or SOWs incorporated? (yes_no_with_conditions)
5. **MQ-CF-005** — What is the governing law? (text)
6. **MQ-CF-006** — What is the dispute resolution mechanism? (categorization)

#### Domain: term_renewal (9 questions)
1. **MQ-TR-001** — What is the initial term length? (duration)
2. **MQ-TR-002** — When does the initial term expire? (date)
3. **MQ-TR-003** — Does the agreement auto-renew? (yes_no_with_conditions)
4. **MQ-TR-004** — What is the renewal term length? (duration)
5. **MQ-TR-005** — What is the notice period for non-renewal? (duration)
6. **MQ-TR-006** — Are there limits on number of renewals? (yes_no_with_conditions)
7. **MQ-TR-007** — Can either party opt out of auto-renewal? (yes_no_with_conditions)
8. **MQ-TR-008** — What are the renewal pricing terms? (text)
9. **MQ-TR-009** — Is there a renewal cap on price increases? (yes_no_with_conditions)

#### Domain: termination (10 questions)
1. **MQ-TM-001** — Can either party terminate for convenience? (yes_no_with_conditions)
2. **MQ-TM-002** — What is the notice period for termination for convenience? (duration)
3. **MQ-TM-003** — What constitutes material breach for termination for cause? (list)
4. **MQ-TM-004** — What is the cure period for material breach? (duration)
5. **MQ-TM-005** — What obligations survive termination? (list)
6. **MQ-TM-006** — What are the post-termination transition obligations? (list)
7. **MQ-TM-007** — Are there termination fees or penalties? (yes_no_with_conditions)
8. **MQ-TM-008** — What is the amount of termination fees? (monetary)
9. **MQ-TM-009** — Can termination occur for insolvency/bankruptcy? (yes_no)
10. **MQ-TM-010** — What is the effect of termination on Order Forms/SOWs? (text)

#### Domain: financial_terms (8 questions)
1. **MQ-FN-001** — What are the total fees under the current Order Forms? (monetary)
2. **MQ-FN-002** — What is the pricing model (fixed, usage, tiered)? (categorization)
3. **MQ-FN-003** — What are the payment terms (net days)? (duration)
4. **MQ-FN-004** — What is the billing frequency? (categorization)
5. **MQ-FN-005** — Are there late payment fees or interest? (yes_no_with_conditions)
6. **MQ-FN-006** — What is the late payment interest rate? (monetary)
7. **MQ-FN-007** — Are there volume or commitment discounts? (yes_no_with_conditions)
8. **MQ-FN-008** — Are there pass-through or third-party costs? (yes_no_with_conditions)

#### Domain: service_levels (6 questions)
1. **MQ-SL-001** — Is there a Service Level Agreement? (yes_no)
2. **MQ-SL-002** — What are the uptime/availability commitments? (text)
3. **MQ-SL-003** — What are the performance metrics and targets? (list)
4. **MQ-SL-004** — What are the remedies for SLA breaches? (list)
5. **MQ-SL-005** — Are there service credits or penalties? (yes_no_with_conditions)
6. **MQ-SL-006** — How are SLA metrics measured and reported? (text)

#### Domain: liability_indemnity (8 questions)
1. **MQ-LI-001** — What is the overall liability cap? (monetary)
2. **MQ-LI-002** — What is the liability cap basis (fees paid, fixed amount)? (categorization)
3. **MQ-LI-003** — What are the carve-outs from the liability cap? (list)
4. **MQ-LI-004** — Are there exclusions for indirect/consequential damages? (yes_no)
5. **MQ-LI-005** — Is there mutual indemnification? (yes_no_with_conditions)
6. **MQ-LI-006** — What triggers indemnification obligations? (list)
7. **MQ-LI-007** — Are there indemnification procedures? (yes_no_with_conditions)
8. **MQ-LI-008** — Is there an IP infringement indemnity? (yes_no)

#### Domain: data_protection (6 questions)
1. **MQ-DP-001** — Is there a Data Processing Addendum? (yes_no)
2. **MQ-DP-002** — What personal data is processed? (list)
3. **MQ-DP-003** — What are the data subject rights obligations? (list)
4. **MQ-DP-004** — What are the security requirements? (list)
5. **MQ-DP-005** — What are the cross-border transfer mechanisms? (list)
6. **MQ-DP-006** — What are the breach notification requirements? (duration)

#### Domain: governance_disputes (5 questions)
1. **MQ-GD-001** — What is the governing law/jurisdiction? (text)
2. **MQ-GD-002** — What is the dispute resolution process? (categorization)
3. **MQ-GD-003** — Are there audit rights? (yes_no_with_conditions)
4. **MQ-GD-004** — What is the change control/amendment process? (text)
5. **MQ-GD-005** — Are there assignment/change of control restrictions? (yes_no_with_conditions)

---

## 6. QUESTION ARCHITECTURE

### Current Distinction: Priority Questions vs Master Questions

| Aspect | Priority Questions | Master Questions |
|--------|-------------------|------------------|
| **Purpose** | High-value, user-facing "smart questions" for immediate answers | Exhaustive, detailed question set for comprehensive analysis |
| **Count** | 25 | 58 |
| **Organization** | 8 categories (business-focused) | 8 domains (legal/technical-focused) |
| **Schema** | Rich: priority, consequenceCategories, userAction, ambiguityHandling, possibleEvidenceSources, relatedMasterQuestionIds | Minimal: requiredEvidence, conflictChecks, determinationType |
| **Determination types** | Business-oriented (date_extraction, monetary_extraction, list_extraction, categorization, yes_no_with_conditions, document_identification, duration_extraction) | Technical-oriented (yes_no, yes_no_with_conditions, date, date_or_auto_renewal, duration, monetary, list, text, categorization, boolean_with_conditions) |
| **Evidence mapping** | Explicit `possibleEvidenceSources` (document type names) + `requiredEvidence` | Only `requiredEvidence` (free-text hints) |
| **Cross-references** | `relatedMasterQuestionIds` links to Master Questions | `conflictChecks` for internal consistency |
| **Status field** | Not present | `status: string` (all "active") |
| **Consequence tracking** | `consequenceCategories` (e.g., `renewal_risk`, `auto_renewal_risk`) | Not present |
| **User guidance** | `userAction`, `ambiguityHandling` | Not present |

### Explicit Documentation

#### 1. Whether Priority Questions Reference Master Questions
**YES** — Every Priority Question has a `relatedMasterQuestionIds` array (string[]) linking to one or more Master Question IDs. Example: `PQ-001` references `["MQ-CS-001", "MQ-CS-002"]` (though note: Master Questions use domain prefixes like `MQ-CF-`, `MQ-TR-`, not `MQ-CS-` — this appears to be a naming inconsistency in the mock data).

#### 2. Whether One Underlying Determination Can Answer Multiple Questions
**INTENDED BUT NOT ENFORCED** — The Master Questions UI description states: *"One underlying determination/evidence set may answer multiple questions. Duplication/overlap is intentional and not a reason for deletion."* However:
- No `determinationId` or shared-evidence grouping exists in either schema
- No implementation of shared determination logic
- `conflictChecks` in Master Questions suggest consistency validation but not shared answers

#### 3. Whether Overlapping Questions Currently Exist
**YES** — Significant overlap exists:
- **Term/renewal**: PQ-003/PQ-004/PQ-005 overlap with MQ-TR-001 through MQ-TR-009
- **Termination**: PQ-009-PQ-012 overlap with MQ-TM-001 through MQ-TM-010
- **Financial**: PQ-015-PQ-018 overlap with MQ-FN-001 through MQ-FN-008
- **Pricing**: PQ-019-PQ-021 overlap with MQ-FN-002, MQ-FN-003, MQ-FN-004, MQ-PR-*
- **Risk/Obligations**: PQ-022-PQ-025 overlap with MQ-SL-*, MQ-LI-*, MQ-DP-*

#### 4. Whether Questions Are Uniquely Tied to Evidence or Can Share Evidence
**CAN SHARE EVIDENCE** — Both registries use free-text `requiredEvidence` arrays referencing the same document types (MSA, Order Forms, SOWs, DPA, SLA, etc.). Multiple questions list identical evidence sources. No mechanism prevents or tracks evidence reuse.

#### 5. What Is Currently Implemented vs Merely Future-Ready

| Feature | Priority Questions | Master Questions |
|---------|-------------------|------------------|
| UI display with expandable cards | **IMPLEMENTED** | **IMPLEMENTED** |
| Category/domain navigation | **IMPLEMENTED** | **IMPLEMENTED** |
| Search/filter | **IMPLEMENTED** | **IMPLEMENTED** |
| Evidence tracking per question | **SCHEMA ONLY** (not connected to docs) | **SCHEMA ONLY** (not connected to docs) |
| Master↔Priority cross-links | **DATA ONLY** (relatedMasterQuestionIds present) | **DATA ONLY** (conflictChecks present) |
| Determination execution | **NOT IMPLEMENTED** | **NOT IMPLEMENTED** |
| Answer storage | **NOT IMPLEMENTED** | **NOT IMPLEMENTED** |
| Conflict detection | **NOT IMPLEMENTED** | **NOT IMPLEMENTED** |
| Consequence propagation | **NOT IMPLEMENTED** | **NOT IMPLEMENTED** |
| Evidence→Answer tracing | **NOT IMPLEMENTED** | **NOT IMPLEMENTED** |

---

## 7. CURRENT DATA MODEL

### Source: `src/types/index.ts`

### Relevant Interfaces/Types

#### DocumentType (lines 1-6)
```typescript
export interface DocumentType {
  id: string;
  name: string;
  aliases: string[];
  description: string;
}
```

#### OntologyCategory (lines 8-13)
```typescript
export interface OntologyCategory {
  id: string;
  name: string;
  description: string;
  documentTypes: DocumentType[];
}
```

#### DocumentOntology (lines 15-18)
```typescript
export interface DocumentOntology {
  version: string;
  categories: OntologyCategory[];
}
```

#### DocumentRecord (lines 20-27)
```typescript
export interface DocumentRecord {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  status: 'pending' | 'uploaded' | 'error';
  uploadedAt: Date;
}
```

#### Question (lines 29-38)
```typescript
export interface Question {
  id: string;
  domain: string;
  question: string;
  description: string;
  status: string;
  requiredEvidence: string[];
  conflictChecks: string[];
  determinationType: string;
}
```

#### QuestionDomain (lines 40-45)
```typescript
export interface QuestionDomain {
  id: string;
  name: string;
  description: string;
  questions: Question[];
}
```

#### QuestionRegistry (lines 47-50)
```typescript
export interface QuestionRegistry {
  version: string;
  domains: QuestionDomain[];
}
```

#### RelationshipType (lines 52-61)
```typescript
export interface RelationshipType {
  id: string;
  label: string;
  description: string;
  sourceTypes: string[];      // DocumentType.id values
  targetTypes: string[];      // DocumentType.id values
  directional: boolean;
  material: boolean;
  category: string;           // RelationshipCategory.id
}
```

#### RelationshipCategory (lines 63-67)
```typescript
export interface RelationshipCategory {
  id: string;
  name: string;
  description: string;
}
```

#### DocumentRelationships (lines 69-73)
```typescript
export interface DocumentRelationships {
  version: string;
  relationshipTypes: RelationshipType[];
  categories: RelationshipCategory[];
}
```

#### RelationshipStatus (line 75)
```typescript
export type RelationshipStatus = 'asserted' | 'established' | 'inferred' | 'uncertain' | 'disputed';
```

#### DocumentRelationship (lines 77-90)
```typescript
export interface DocumentRelationship {
  id: string;
  relationshipType: string;        // RelationshipType.id
  sourceDocumentId: string;        // DocumentRecord.id / ContractFamilyMember.documentId
  targetDocumentId: string;
  confidence: number;              // 0.0 - 1.0
  status: RelationshipStatus;
  evidence: string;                // Free-text evidence description
  effectiveFrom?: string;          // ISO date string
  effectiveTo?: string;            // ISO date string
  createdAt: string;               // ISO datetime string
  sourceClauseRef?: string;        // Optional clause reference
  targetClauseRef?: string;        // Optional clause reference
}
```

#### ContractFamilyMember (lines 92-96)
```typescript
export interface ContractFamilyMember {
  documentId: string;
  documentName: string;
  documentType: string;            // DocumentType.id
}
```

#### ContractFamily (lines 98-104)
```typescript
export interface ContractFamily {
  id: string;
  name: string;
  description: string;
  members: ContractFamilyMember[];
  relationships: DocumentRelationship[];
}
```

#### PriorityQuestion (lines 106-119)
```typescript
export interface PriorityQuestion {
  id: string;
  question: string;
  category: string;                // PriorityQuestionCategory.id
  priority: number;                // 1 = highest
  description: string;
  relatedMasterQuestionIds: string[];
  requiredEvidence: string[];
  possibleEvidenceSources: string[];  // DocumentType.id values
  determinationType: string;
  consequenceCategories?: string[];
  ambiguityHandling?: string;
  userAction?: string;
}
```

#### PriorityQuestionCategory (lines 121-126)
```typescript
export interface PriorityQuestionCategory {
  id: string;
  name: string;
  description: string;
  order: number;
}
```

#### PriorityQuestionRegistry (lines 128-134)
```typescript
export interface PriorityQuestionRegistry {
  version: string;
  description: string;
  lastUpdated: string;
  questions: PriorityQuestion[];
  categories: PriorityQuestionCategory[];
}
```

#### EcosystemCategory (lines 136-142)
```typescript
export interface EcosystemCategory {
  id: string;
  name: string;
  description: string;
  expectedDocumentTypes: string[];  // DocumentType.id values
  order: number;
}
```

#### EcosystemItem (lines 144-151)
```typescript
export interface EcosystemItem {
  documentType: string;           // DocumentType.id
  documentName?: string;
  documentId?: string;
  status: 'expected' | 'found' | 'missing' | 'unknown';
  evidence?: string;
  foundAt?: string;
}
```

#### EcosystemInventory (lines 153-158)
```typescript
export interface EcosystemInventory {
  contractFamilyId: string;
  vendorName: string;
  categories: EcosystemCategory[];
  items: EcosystemItem[];
}
```

#### Page (line 160)
```typescript
export type Page = 'upload' | 'ontology' | 'relationships' | 'questions';
```

### Unconstrained Strings, Optional Fields, Enums/Unions

| Type | Field | Constraint |
|------|-------|------------|
| `DocumentType` | `id`, `name`, `description` | Unconstrained strings |
| `DocumentType` | `aliases` | `string[]` — no validation against duplicates |
| `OntologyCategory` | `id`, `name`, `description` | Unconstrained strings |
| `DocumentRecord` | `fileType` | Unconstrained string (derived from extension) |
| `DocumentRecord` | `status` | **Union** — `'pending' \| 'uploaded' \| 'error'` |
| `Question` | `domain`, `question`, `description`, `status`, `determinationType` | Unconstrained strings |
| `Question` | `requiredEvidence`, `conflictChecks` | `string[]` — free text, no taxonomy |
| `RelationshipType` | `sourceTypes`, `targetTypes` | `string[]` — should reference `DocumentType.id` but unenforced |
| `RelationshipType` | `category` | Unconstrained string — should reference `RelationshipCategory.id` |
| `RelationshipType` | `directional`, `material` | **Boolean** — proper enums |
| `DocumentRelationship` | `relationshipType` | Unconstrained string — should reference `RelationshipType.id` |
| `DocumentRelationship` | `confidence` | `number` — no range validation (0-1 expected) |
| `DocumentRelationship` | `status` | **Union** — `'asserted' \| 'established' \| 'inferred' \| 'uncertain' \| 'disputed'` |
| `DocumentRelationship` | `effectiveFrom`, `effectiveTo`, `createdAt` | `string` — ISO format expected but unenforced |
| `DocumentRelationship` | `sourceClauseRef`, `targetClauseRef` | Optional unconstrained strings |
| `ContractFamilyMember` | `documentType` | Unconstrained string — should reference `DocumentType.id` |
| `ContractFamily` | `id`, `name`, `description` | Unconstrained strings |
| `PriorityQuestion` | `category` | Unconstrained string — should reference `PriorityQuestionCategory.id` |
| `PriorityQuestion` | `priority` | `number` — no range validation |
| `PriorityQuestion` | `determinationType` | Unconstrained string |
| `PriorityQuestion` | `consequenceCategories`, `ambiguityHandling`, `userAction` | Optional unconstrained strings |
| `PriorityQuestionCategory` | `id`, `name`, `description` | Unconstrained strings |
| `EcosystemCategory` | `expectedDocumentTypes` | `string[]` — should reference `DocumentType.id` |
| `EcosystemItem` | `status` | **Union** — `'expected' \| 'found' \| 'missing' \| 'unknown'` |
| `EcosystemItem` | `documentType` | Unconstrained string — should reference `DocumentType.id` |

---

## 8. CURRENT UI

### Pages (from `src/App.tsx` and `Navigation.tsx`)

| Page | Route | Component | Data Source |
|------|-------|-----------|-------------|
| Upload | `/` (default) | `UploadPage` | Local state only |
| Ontology | `/ontology` | `OntologyPage` | `data/document-ontology.json` |
| Relationships | `/relationships` | `RelationshipsPage` | `data/document-relationships.json`, `data/mock-contract-family.json` |
| Questions | `/questions` | `QuestionsPage` | `data/question-registry.json`, `data/priority-question-registry.json` |

### Upload Page (`UploadPage.tsx`)

**What the user can do:**
- Drag-and-drop or browse to upload multiple files
- Supported formats: PDF, DOCX, XLSX, CSV, EML, MSG, ZIP, TXT (max 100MB/file)
- View uploaded documents in a table (name, type, size, status, upload time)
- Remove individual documents

**What data it displays:**
- Document list from local React state (`DocumentRecord[]`)
- File metadata: name, detected type, size, upload timestamp

**What is mock/demo data:** None — uses actual uploaded files

**What is genuinely connected to application state:**
- Documents stored in `App.tsx` state via `onDocumentsChange` callback
- State passed to `UploadPage` but **not consumed by other pages**

**What is not implemented:**
- No document parsing/extraction
- No classification against Document Ontology
- No persistence (state lost on refresh)
- No connection to Contract Family, Relationships, or Questions
- No OCR, text extraction, or clause identification

### Ontology Page (`OntologyPage.tsx`)

**What the user can do:**
- Browse the Document Ontology (categories → document types)
- Search across names, aliases, descriptions
- Expand/collapse categories individually or all at once
- View document type details (ID, aliases, description)

**What data it displays:**
- Full `DocumentOntology` from `data/document-ontology.json` (fetched at runtime)
- Category names, descriptions, document type counts
- Document type names, IDs, aliases, descriptions

**What is mock/demo data:** None — reads actual JSON file

**What is genuinely connected to application state:** Read-only display of static data

**What is not implemented:**
- No editing/creation of ontology
- No validation of uploaded documents against ontology
- No "unknown" document type handling
- No version management UI

### Relationships Page (`RelationshipsPage.tsx`)

**Four tabs:**

#### Tab 1: Relationship Types
**What the user can do:**
- View all 14 relationship types in a searchable, filterable table
- Filter by relationship category
- See source/target types, directionality, materiality

**What data it displays:** Full `DocumentRelationships` registry from `document-relationships.json`

**What is mock/demo data:** None — reads actual JSON

**What is genuinely connected:** Read-only display of static registry

#### Tab 2: Contract Families
**What the user can do:**
- View the mock contract family (Acme SaaS)
- See all 10 member documents with names and types
- See all 10 mock relationships in a clickable list
- Click a relationship to open Relationship Inspector modal

**What data it displays:** Mock contract family from `mock-contract-family.json`

**What is mock/demo data:** **ALL OF IT** — The component explicitly labels: *"Mock contract family for demonstration purposes only"* and *"All relationships shown are mock relationships for demonstration purposes only. They do not represent actual extracted evidence from real documents."*

**What is genuinely connected:** Reads actual JSON file but data is entirely fabricated

**What is not implemented:**
- No creation of contract families from uploaded documents
- No multi-family support
- No vendor management
- No relationship extraction from documents

#### Tab 3: Document Graph
**What the user can do:**
- View hierarchical tree starting from MSA (or first document)
- See outgoing relationships as indented children
- Click documents to select (visual highlight)
- Click relationships to inspect

**What data it displays:** Computed from mock contract family relationships

**What is mock/demo data:** All relationships and hierarchy

**What is not implemented:**
- Full graph visualization (only hierarchical tree from root)
- Cross-reference edges
- Layout algorithms
- Export

#### Tab 4: Ecosystem Inventory
**What the user can do:**
- View 6 ecosystem categories with expected document types
- See summary cards: Expected (40), Found (9), Missing (31), Unknown (0)
- Per-category breakdown with status badges (FOUND/MISSING/UNKNOWN)
- View evidence for each item

**What data it displays:** Computed at render time from:
- Hardcoded `EcosystemCategory` definitions (in component, not data file)
- Mock contract family members

**What is mock/demo data:** 
- Categories are **hardcoded in the component** (not from a data file)
- All "found" items come from mock family
- All "missing" items computed from hardcoded expectations vs mock family
- "Unknown" logic attempts to detect unclassified but finds none in mock

**What is genuinely connected:** Reads mock contract family from JSON

**What is not implemented:**
- Categories not configurable (hardcoded in component)
- No persistence of inventory
- No per-vendor customization of expected types
- Not connected to uploaded documents (only mock family)

### Questions Page (`QuestionsPage.tsx`)

**Two view modes:**

#### Priority Questions View
**What the user can do:**
- Switch between Priority and Master view via tabs
- Filter by 8 priority categories (sidebar navigation)
- Search across questions
- Expand/collapse individual questions
- View full detail: purpose, required evidence, possible evidence sources, determination type, related master questions, consequence categories, ambiguity handling, user action

**What data it displays:** Full `PriorityQuestionRegistry` from `priority-question-registry.json`

**What is mock/demo data:** None — reads actual JSON

**What is genuinely connected:** Read-only display of static registry

**What is not implemented:**
- No answer capture/storage
- No evidence linking to uploaded documents
- No determination execution
- No cross-question conflict detection
- `relatedMasterQuestionIds` displayed as clickable links but no navigation

#### Master Questions View
**What the user can do:**
- Browse 8 domains (sidebar)
- Click domain to see all questions in that domain
- Expand/collapse individual questions
- Expand/collapse all in domain
- Search across all domains
- View question details: description, required evidence, conflict checks, determination type, status

**What data it displays:** Full `QuestionRegistry` from `question-registry.json`

**What is mock/demo data:** None — reads actual JSON

**What is genuinely connected:** Read-only display of static registry

**What is not implemented:**
- No answer capture/storage
- No evidence linking
- No determination execution
- No conflict check execution
- No cross-domain navigation from Priority Questions

---

## 9. CURRENT MOCK CONTRACT FAMILY

### Source: `data/mock-contract-family.json`

### Complete Structure

```json
{
  "version": "1.0.0",
  "contractFamily": {
    "id": "acme-saas",
    "name": "Acme SaaS",
    "description": "Contract family for Acme SaaS vendor relationship",
    "members": [
      { "documentId": "doc-1", "documentName": "MSA.pdf", "documentType": "msa" },
      { "documentId": "doc-2", "documentName": "Order_Form_001.pdf", "documentType": "order_form" },
      { "documentId": "doc-3", "documentName": "Order_Form_002.pdf", "documentType": "order_form" },
      { "documentId": "doc-4", "documentName": "SOW_001.pdf", "documentType": "sow" },
      { "documentId": "doc-5", "documentName": "DPA.pdf", "documentType": "dpa" },
      { "documentId": "doc-6", "documentName": "Amendment_001.pdf", "documentType": "amendment" },
      { "documentId": "doc-7", "documentName": "SLA.pdf", "documentType": "sla" },
      { "documentId": "doc-8", "documentName": "Invoice_2026_07.pdf", "documentType": "invoice" },
      { "documentId": "doc-9", "documentName": "Renewal_Notice.pdf", "documentType": "renewal_notice" },
      { "documentId": "doc-10", "documentName": "Cancellation_Email.eml", "documentType": "email" }
    ],
    "relationships": [
      { "id": "rel-1", "relationshipType": "governed_by", "sourceDocumentId": "doc-2", "targetDocumentId": "doc-1", "confidence": 0.95, "status": "inferred", "evidence": "Mock relationship only - Order Form references MSA as governing agreement", "effectiveFrom": "2025-01-01", "createdAt": "2025-01-15T10:00:00Z" },
      { "id": "rel-2", "relationshipType": "governed_by", "sourceDocumentId": "doc-3", "targetDocumentId": "doc-1", "confidence": 0.95, "status": "inferred", "evidence": "Mock relationship only - Order Form references MSA as governing agreement", "effectiveFrom": "2026-01-01", "createdAt": "2026-01-10T10:00:00Z" },
      { "id": "rel-3", "relationshipType": "supersedes", "sourceDocumentId": "doc-3", "targetDocumentId": "doc-2", "confidence": 0.9, "status": "inferred", "evidence": "Mock relationship only - Order Form #2 states it supersedes Order Form #1", "effectiveFrom": "2026-01-01", "createdAt": "2026-01-10T10:00:00Z" },
      { "id": "rel-4", "relationshipType": "modifies", "sourceDocumentId": "doc-6", "targetDocumentId": "doc-1", "confidence": 0.9, "status": "inferred", "evidence": "Mock relationship only - Amendment modifies MSA Section 8.2", "effectiveFrom": "2025-06-01", "createdAt": "2025-06-15T10:00:00Z" },
      { "id": "rel-5", "relationshipType": "supplements", "sourceDocumentId": "doc-5", "targetDocumentId": "doc-1", "confidence": 0.95, "status": "inferred", "evidence": "Mock relationship only - DPA supplements MSA with data processing terms", "effectiveFrom": "2025-01-01", "createdAt": "2025-01-15T10:00:00Z" },
      { "id": "rel-6", "relationshipType": "governed_by", "sourceDocumentId": "doc-4", "targetDocumentId": "doc-1", "confidence": 0.95, "status": "inferred", "evidence": "Mock relationship only - SOW references MSA as governing agreement", "effectiveFrom": "2025-02-01", "createdAt": "2025-02-10T10:00:00Z" },
      { "id": "rel-7", "relationshipType": "supplements", "sourceDocumentId": "doc-7", "targetDocumentId": "doc-1", "confidence": 0.95, "status": "inferred", "evidence": "Mock relationship only - SLA supplements MSA with service level terms", "effectiveFrom": "2025-01-01", "createdAt": "2025-01-15T10:00:00Z" },
      { "id": "rel-8", "relationshipType": "invoices_under", "sourceDocumentId": "doc-8", "targetDocumentId": "doc-3", "confidence": 0.9, "status": "inferred", "evidence": "Mock relationship only - Invoice references Order Form #2", "effectiveFrom": "2026-07-01", "createdAt": "2026-07-05T10:00:00Z" },
      { "id": "rel-9", "relationshipType": "provides_notice_of", "sourceDocumentId": "doc-9", "targetDocumentId": "doc-1", "confidence": 0.85, "status": "inferred", "evidence": "Mock relationship only - Renewal Notice provides notice of MSA renewal", "effectiveFrom": "2026-10-01", "createdAt": "2026-10-01T10:00:00Z" },
      { "id": "rel-10", "relationshipType": "requests", "sourceDocumentId": "doc-10", "targetDocumentId": "doc-1", "confidence": 0.8, "status": "inferred", "evidence": "Mock relationship only - Cancellation Email requests cancellation of MSA", "effectiveFrom": "2026-11-01", "createdAt": "2026-11-01T10:00:00Z" }
    ]
  }
}
```

### Key Characteristics

| Aspect | Detail |
|--------|--------|
| **Vendor/Contract Family** | Single family: "Acme SaaS" (id: `acme-saas`) |
| **Documents** | 10 members across 8 distinct document types (order_form appears twice) |
| **Document Types Used** | `msa`, `order_form` (×2), `sow`, `dpa`, `amendment`, `sla`, `invoice`, `renewal_notice`, `email` |
| **Relationships** | 10 instances using 6 relationship types: `governed_by` (×3), `supersedes`, `modifies`, `supplements` (×2), `invoices_under`, `provides_notice_of`, `requests` |
| **Confidence Range** | 0.80 – 0.95 |
| **Status Values Used** | Only `inferred` (no `asserted`, `established`, `uncertain`, `disputed`) |
| **Evidence** | All evidence strings explicitly state "Mock relationship only - ..." |
| **Temporal Fields** | `effectiveFrom` on all, `effectiveTo` on none, `createdAt` on all |
| **Clause References** | `sourceClauseRef`/`targetClauseRef` present in type but **not used** in mock data |

### Mock/Demo Semantics

**ALL DATA IN THIS FILE IS MOCK/DEMO:**
- Explicitly labeled in UI: "Mock contract family for demonstration purposes only"
- All relationship evidence strings begin with "Mock relationship only - "
- No actual document processing, extraction, or classification occurred
- Relationships are hand-crafted for UI demonstration
- Dates are illustrative (2025-2026)
- Confidence scores are assigned, not computed

---

## 10. FOUNDATION COMPLETENESS MATRIX

| Foundation | Exists | Complete | Current Limitation |
|------------|--------|----------|-------------------|
| Document Ontology | ✅ YES | ✅ YES (45 types, 8 categories, versioned, aliased) | No extension mechanism; no "unknown" type in ontology itself; no per-vendor customization |
| Ecosystem Ontology | ✅ YES (types + UI) | ❌ NO | Categories hardcoded in component (not data-driven); no per-vendor expected-set configuration; no "not_applicable" status; not connected to uploaded documents |
| Relationship Ontology | ✅ YES (types + instances) | ✅ YES (14 types, 4 categories, constraints, materiality, directionality) | Type registry complete; instance extraction not implemented; clause references in schema but unused |
| Priority Questions | ✅ YES (25 questions, 8 categories) | ⚠️ PARTIAL | Schema rich but no answer capture, no evidence linking, no determination engine, cross-links to master questions use inconsistent IDs |
| Master Questions | ✅ YES (58 questions, 8 domains) | ⚠️ PARTIAL | Schema minimal; no answer capture, no evidence linking, no determination engine, no temporal/cross-doc fields, no consequence tracking |

---

## 11. CRITICAL DISTINCTIONS

| Concept | Current Representation | Distinction Status |
|---------|----------------------|-------------------|
| **Document** | `DocumentRecord` (uploaded file metadata) + `ContractFamilyMember` (in family) | ✅ Distinct — but two representations exist for different contexts |
| **Document Type** | `DocumentType` (ontology) — canonical type definition | ✅ Distinct — single source of truth in ontology |
| **Ecosystem Item** | `EcosystemItem` — instance in inventory with status (found/missing/unknown) | ✅ Distinct — but only exists in UI computation, not as persisted data |
| **Contract Family** | `ContractFamily` — container for members + relationships | ✅ Distinct — but only one mock exists; no vendor entity separate from family |
| **Relationship Type** | `RelationshipType` — registry entry with constraints | ✅ Distinct — clear separation from instances |
| **Relationship Instance** | `DocumentRelationship` — specific source→target link with confidence, status, evidence | ✅ Distinct — but only in mock data; not extracted from real docs |
| **Priority Question** | `PriorityQuestion` — business-facing, consequence-aware, master-linked | ✅ Distinct — richer schema than Master Question |
| **Master Question** | `Question` — detailed, technical, domain-organized | ✅ Distinct — but schema lacks Priority Question richness |

### Missing or Conflated Distinctions

1. **Document vs DocumentRecord vs ContractFamilyMember** — Three representations for document instances:
   - `DocumentRecord`: Upload metadata (name, size, type, status)
   - `ContractFamilyMember`: Member of a contract family (links to docId, has documentType)
   - No unified "Document" entity with content, clauses, extracted data
   - **CONFLATED**: Upload page uses `DocumentRecord`; Relationships uses `ContractFamilyMember`; no bridge

2. **EcosystemCategory vs OntologyCategory** — Two category systems:
   - `OntologyCategory`: 8 categories for document taxonomy
   - `EcosystemCategory`: 6 categories for vendor inventory (hardcoded in UI)
   - Different IDs, different groupings, different purposes
   - **NOT ALIGNED**: No mapping between them

3. **Relationship Category vs Ecosystem Category** — Unrelated categorizations:
   - Relationship: hierarchical/modification/supplementary/operational
   - Ecosystem: contractual/commercial/lifecycle/operational/external/unknown
   - **CONFLATED TERMINOLOGY**: Both use "category" but mean different things

4. **Priority Question Category vs Master Question Domain** — Different axes:
   - Priority: 8 business-oriented categories
   - Master: 8 legal/technical domains
   - **PARTIALLY ALIGNED** but different granularity and naming

5. **Clause/Proposition/Evidence/Determination** — **NOT MODELED** (see Section 12)

---

## 12. FUTURE-READY BOUNDARY

| Layer | Status | Evidence |
|-------|--------|----------|
| **Document** | ✅ EXISTS | `DocumentRecord`, `ContractFamilyMember`, ontology types |
| **Clause** | ❌ NOT IMPLEMENTED | No `Clause` type; `sourceClauseRef`/`targetClauseRef` exist in `DocumentRelationship` but unused |
| **Proposition** | ❌ NOT IMPLEMENTED | No proposition/claim extraction model |
| **Proposition Relationship** | ❌ NOT IMPLEMENTED | No logic linking propositions across documents |
| **Evidence** | ⚠️ PARTIAL | `evidence` field on `DocumentRelationship` and `requiredEvidence` on questions are free-text only; no structured evidence model |
| **Determination** | ❌ NOT IMPLEMENTED | `determinationType` exists on questions but no determination engine, answer storage, or provenance |
| **Missing Evidence** | ❌ NOT IMPLEMENTED | No tracking of evidence gaps; `EcosystemItem.status='missing'` is closest but document-level not clause-level |
| **Consequence** | ⚠️ PARTIAL | `consequenceCategories` on Priority Questions only; no consequence engine or propagation |
| **User Clarification** | ❌ NOT IMPLEMENTED | `userAction`/`ambiguityHandling` on Priority Questions only; no clarification workflow |

---

## 13. FINAL CURRENT STATE

### LOCKED FOUNDATIONS

1. **Document Ontology** — 8 categories, 45 types, versioned, aliased, descriptions — **COMPLETE**
2. **Document Relationship Ontology** — 14 types, 4 categories, source/target constraints, directionality, materiality — **COMPLETE**
3. **Master Question Registry** — 58 questions, 8 domains, determination types, conflict checks — **SCHEMA COMPLETE, EXECUTION ABSENT**
4. **Priority Question Registry** — 25 questions, 8 categories, consequences, user actions, master links — **SCHEMA COMPLETE, EXECUTION ABSENT**
5. **TypeScript Type System** — All interfaces defined in `src/types/index.ts` — **COMPLETE**
6. **UI Navigation** — 4 pages (Upload, Ontology, Relationships, Questions) — **IMPLEMENTED**
7. **Mock Contract Family** — 1 family, 10 documents, 10 relationships — **DEMO DATA ONLY**

### NOT YET BUILT

1. **Document ingestion pipeline** — Upload → parse → classify → extract clauses
2. **Clause/Proposition model** — No granular document structure
3. **Evidence model** — No structured evidence linking clauses to questions
4. **Determination engine** — No answer computation from evidence
5. **Answer storage** — No persistence of question answers
6. **Conflict detection** — `conflictChecks` defined but not executed
7. **Consequence propagation** — `consequenceCategories` defined but not actioned
8. **Multi-contract-family support** — Single mock family only
9. **Vendor entity** — No vendor master data separate from contract family
10. **Ecosystem configuration** — Categories hardcoded in component, not data-driven
11. **Real relationship extraction** — All relationships currently mock
12. **Persistence layer** — All state in-memory, lost on refresh
13. **User clarification workflow** — `ambiguityHandling`/`userAction` defined but no UI

### KNOWN LIMITATIONS

1. **Upload page disconnected** — Uploaded documents never reach Ontology, Relationships, or Questions pages
2. **Mock-only relationships** — Relationship inspector explicitly warns "mock relationships for demonstration purposes only"
3. **Hardcoded ecosystem categories** — Defined in `RelationshipsPage.tsx` lines 499-542, not in data file
4. **Inconsistent ID prefixes** — Priority Questions reference `MQ-CS-*` but Master Questions use `MQ-CF-*`, `MQ-TR-*`, etc.
5. **No validation** — Unconstrained strings throughout; no runtime validation of cross-references (e.g., `RelationshipType.sourceTypes` vs actual `DocumentType.id`)
6. **No "not applicable" semantics** — EcosystemItem.status lacks `not_applicable`
7. **Single contract family** — Architecture doesn't support multiple families or vendor hierarchy
8. **No clause-level granularity** — `sourceClauseRef`/`targetClauseRef` exist in type but unused
9. **Free-text evidence** — No structured evidence taxonomy; `requiredEvidence` and `evidence` are plain strings
10. **No temporal reasoning** — `effectiveFrom`/`effectiveTo` on relationships but no timeline queries

### BUILD STATUS

```
npm run build
```

**Result:** ✅ **BUILD SUCCESSFUL**

```
> protocol@0.0.0 build
> tsc -b && vite build

vite v8.2.2 building for production...
✓ 30 modules transformed.
✓ built in 1.15s
```

TypeScript compilation passes with no errors. Vite production build completes successfully.