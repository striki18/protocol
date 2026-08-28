import type { DocumentOntology, DocumentType } from '../types';
import documentOntologyData from '../../data/document-ontology.json';

const documentOntology = documentOntologyData as DocumentOntology;

/**
 * Build a lookup map from documentType ID to its category and subcategory info
 */
function buildDocumentTypeLookup() {
  const lookup = new Map<string, { categoryId: string; categoryName: string; subcategoryId: string; subcategoryName: string; documentType: DocumentType }>();
  
  for (const category of documentOntology.categories) {
    for (const docType of category.documentTypes) {
      lookup.set(docType.id, {
        categoryId: category.id,
        categoryName: category.name,
        subcategoryId: '', // document-ontology.json doesn't have subcategories, using category as both
        subcategoryName: category.name,
        documentType: docType
      });
    }
  }
  return lookup;
}

const DOCUMENT_TYPE_LOOKUP = buildDocumentTypeLookup();

/**
 * Build a map of all document names and aliases for filename matching
 * Returns entries with: normalized name, documentTypeId, and whether it's a primary name or alias
 */
function buildFilenameMatchMap() {
  const entries: Array<{
    normalizedName: string;
    documentTypeId: string;
    isAlias: boolean;
    originalName: string;
  }> = [];
  
  for (const category of documentOntology.categories) {
    for (const docType of category.documentTypes) {
      // Primary name
      entries.push({
        normalizedName: normalizeForMatch(docType.name),
        documentTypeId: docType.id,
        isAlias: false,
        originalName: docType.name
      });
      
      // Aliases
      for (const alias of docType.aliases) {
        entries.push({
          normalizedName: normalizeForMatch(alias),
          documentTypeId: docType.id,
          isAlias: true,
          originalName: alias
        });
      }
    }
  }
  return entries;
}

const FILENAME_MATCH_ENTRIES = buildFilenameMatchMap();

/**
 * Normalize a string for fuzzy matching:
 * - lowercase
 * - remove non-alphanumeric except spaces
 * - collapse multiple spaces
 * - trim
 */
function normalizeForMatch(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extract the base filename without extension
 */
function getBaseFilename(fileName: string): string {
  const lastDot = fileName.lastIndexOf('.');
  return lastDot > 0 ? fileName.substring(0, lastDot) : fileName;
}

/**
 * Check if a filename matches a document type name/alias unambiguously
 * Returns the matched documentTypeId or null if no match or ambiguous
 */
function matchFilenameToDocumentType(fileName: string): string | null {
  const baseName = getBaseFilename(fileName);
  const normalizedBase = normalizeForMatch(baseName);
  
  // Find all matching entries
  const matches = FILENAME_MATCH_ENTRIES.filter(entry => {
    // Exact match on normalized name
    if (entry.normalizedName === normalizedBase) return true;
    
    // Check if the normalized filename contains the normalized name as a whole word
    const wordBoundaryRegex = new RegExp(`\\b${entry.normalizedName.replace(/\s+/g, '\\s+')}\\b`);
    if (wordBoundaryRegex.test(normalizedBase)) return true;
    
    return false;
  });
  
  // Group matches by documentTypeId
  const matchesByType = new Map<string, typeof matches>();
  for (const match of matches) {
    if (!matchesByType.has(match.documentTypeId)) {
      matchesByType.set(match.documentTypeId, []);
    }
    matchesByType.get(match.documentTypeId)!.push(match);
  }
  
  // If exactly one document type matches, it's unambiguous
  if (matchesByType.size === 1) {
    const firstKey = matchesByType.keys().next().value;
    return firstKey ?? null;
  }
  
  // Multiple document types match - ambiguous
  return null;
}

/**
 * Classification result for a document
 */
export interface ClassificationResult {
  documentTypeId: string | null;
  documentTypeName: string | null;
  categoryId: string | null;
  categoryName: string | null;
  subcategoryId: string | null;
  subcategoryName: string | null;
  isClassified: boolean;
  classificationSource: 'existing' | 'filename-match' | 'none';
}

/**
 * Classify a document record
 * Priority:
 * 1. If documentType already set and valid in ontology → use it, derive category/subcategory
 * 2. Otherwise, try filename matching against ontology names/aliases
 * 3. Only accept unambiguous filename matches
 * 4. Otherwise → UNKNOWN/UNCLASSIFIED
 */
export function classifyDocument(record: { documentType?: string | null; fileName: string }): ClassificationResult {
  // 1. Check if document already has a valid documentType from ontology
  const docType = record.documentType ?? null;
  if (docType && DOCUMENT_TYPE_LOOKUP.has(docType)) {
    const info = DOCUMENT_TYPE_LOOKUP.get(docType)!;
    return {
      documentTypeId: info.documentType.id,
      documentTypeName: info.documentType.name,
      categoryId: info.categoryId,
      categoryName: info.categoryName,
      subcategoryId: info.subcategoryId,
      subcategoryName: info.subcategoryName,
      isClassified: true,
      classificationSource: 'existing'
    };
  }
  
  // 2. Try filename matching
  const matchedTypeId = matchFilenameToDocumentType(record.fileName);
  if (matchedTypeId && DOCUMENT_TYPE_LOOKUP.has(matchedTypeId)) {
    const info = DOCUMENT_TYPE_LOOKUP.get(matchedTypeId)!;
    return {
      documentTypeId: info.documentType.id,
      documentTypeName: info.documentType.name,
      categoryId: info.categoryId,
      categoryName: info.categoryName,
      subcategoryId: info.subcategoryId,
      subcategoryName: info.subcategoryName,
      isClassified: true,
      classificationSource: 'filename-match'
    };
  }
  
  // 3. Unknown / Unclassified
  return {
    documentTypeId: null,
    documentTypeName: null,
    categoryId: null,
    categoryName: null,
    subcategoryId: null,
    subcategoryName: null,
    isClassified: false,
    classificationSource: 'none'
  };
}

/**
 * Get display string for classification state
 */
export function getClassificationDisplay(result: ClassificationResult): string {
  if (!result.isClassified) {
    return 'UNKNOWN / UNCLASSIFIED';
  }
  return `${result.categoryName} → ${result.subcategoryName} → ${result.documentTypeName}`;
}

/**
 * Get short display for badge
 */
export function getClassificationBadge(result: ClassificationResult): { label: string; className: string } {
  if (!result.isClassified) {
    return { label: 'UNKNOWN', className: 'veto-badge-neutral' };
  }
  return { 
    label: result.documentTypeName || 'UNKNOWN', 
    className: 'veto-badge-primary' 
  };
}