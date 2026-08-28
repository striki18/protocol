# VETO Protocol Application

A contract analysis and management application built with React, TypeScript, and Vite.

## Architecture Overview

```
DOCUMENTS
   ↓
DOCUMENT ONTOLOGY
   ↓
RELATIONSHIP ONTOLOGY
   ↓
CONTRACT FAMILY
   ↓
CONTRACT GRAPH
   ↓
CLAUSE / PROPOSITION EVIDENCE
   ↓
QUESTION REGISTRY
   ↓
DETERMINATION
```

### Layer Descriptions

**DOCUMENTS** - Raw uploaded documents (PDFs, emails, etc.)

**DOCUMENT ONTOLOGY** (`data/document-ontology.json`) - Answers "What kind of document is this?"
- Defines document types (MSA, Order Form, SOW, DPA, SLA, Amendment, etc.)
- Organized into categories (Core Agreements, Ancillary Documents, Communications, etc.)

**RELATIONSHIP ONTOLOGY** (`data/document-relationships.json`) - Answers "How do these documents relate to each other?"
- Defines 100+ relationship types across 10 categories
- Categories: Structural, Contractual, Commercial, Operational, Communication/Lifecycle, Legal/Logical, Temporal, Evidence, External, Unknown/Review
- Each relationship has clear semantics (e.g., MODIFIES ≠ SUPERSEDES ≠ AMENDS)

**CONTRACT FAMILY** - Represents a group of documents belonging to the same contractual/vendor relationship
- Example: "Acme SaaS" family containing MSA, Order Forms, SOWs, DPA, SLA, Amendments, etc.
- Defined in `data/mock-contract-family.json` (mock data for demonstration)

**CONTRACT GRAPH** - Document-to-document relationships within a family
- `DocumentRelationship` type links source → target with relationship type
- Includes status (ASSERTED/ESTABLISHED/INFERRED/UNCERTAIN/DISPUTED), confidence, evidence, effective dates
- Future-ready for clause-level references (`sourceClauseRef`, `targetClauseRef`)

**CLAUSE / PROPOSITION EVIDENCE** - (Future) Links to specific clauses and propositions within documents

**QUESTION REGISTRY** (`data/question-registry.json`) - Answers "What do we eventually need to determine?"
- Organized by domain (Term & Renewal, Pricing & Fees, Data Protection, etc.)
- Each question defines required evidence, conflict checks, and determination type

**DETERMINATION** - (Future) Final answers to questions based on evidence

### Key Distinctions

| Concept | Description | Example |
|---------|-------------|---------|
| **Document Type** | Classification of a document | "Amendment", "Order Form", "MSA" |
| **Relationship Type** | Vocabulary of how documents relate | "Modifies", "Supersedes", "Governs" |
| **Relationship Instance** | Specific link between two documents | "Amendment #1 modifies MSA §8.2" |
| **Evidence** | Source text supporting a relationship | "Section 8.2 is amended to 60 days" |
| **Determination** | Final answer to a registered question | "Contract auto-renews unless 60-day notice given" |

### No Fake Intelligence

All relationships in the current implementation are **mock relationships for demonstration only**. They are explicitly labeled as such in the UI. The actual system will eventually derive relationship instances from evidence through document parsing, OCR, and semantic analysis - but those capabilities are not implemented in this layer.

## Pages

1. **Upload** - Bulk document upload UI
2. **Ontology** - Browse document types and categories
3. **Relationships** - Browse relationship types, contract families, and document graphs
4. **Questions** - Browse question registry by domain

## Data Files

- `data/document-ontology.json` - Document type definitions
- `data/document-relationships.json` - Relationship type definitions (100+ types)
- `data/mock-contract-family.json` - Mock contract family with 10 documents and 10 relationships
- `data/question-registry.json` - Question registry by domain

## TypeScript Types

Defined in `src/types/index.ts`:
- `DocumentType`, `OntologyCategory`, `DocumentOntology`
- `RelationshipType`, `RelationshipCategory`, `DocumentRelationships`
- `DocumentRelationship`, `ContractFamily`, `ContractFamilyMember`
- `Question`, `QuestionDomain`, `QuestionRegistry`
- `RelationshipStatus`: 'asserted' | 'established' | 'inferred' | 'uncertain' | 'disputed'

## Development

```bash
npm install
npm run dev
npm run build
```
