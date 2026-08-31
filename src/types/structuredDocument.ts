import type { DocumentRecord } from './index';

/**
 * VETO Structured Document Representation
 * 
 * This is the output of the Docling document understanding layer.
 * It preserves document hierarchy, reading order, tables, and provenance.
 * 
 * This does NOT replace DocumentRecord - it extends it with parsed content.
 */

// ============================================
// BASE VALUE TYPES (used by answer schemas for validation)
// ============================================

export interface Evidence {
  documentRecordId: string;
  structuredDocumentId: string;
  elementId: string;
  pageNumber: number;
  sectionPath?: string;
  sourceText: string;
  charStart?: number;
  charEnd?: number;
  bbox?: {
    l: number;
    t: number;
    r: number;
    b: number;
    coordSystem: 'normalized' | 'points';
  };
  readingOrder: number;
}

export interface Party {
  name: string;
  role?: string;
  entityType?: 'individual' | 'corporation' | 'llc' | 'partnership' | 'government' | 'other';
  jurisdiction?: string;
  address?: string;
  signatory?: string;
  title?: string;
}

export interface MonetaryValue {
  amount: number;
  currency: string;
}

export interface DurationValue {
  value: number;
  unit: 'days' | 'weeks' | 'months' | 'years' | 'business-days' | 'custom';
  customUnit?: string;
}

export interface DateValue {
  date: string; // ISO 8601 format
  precision: 'day' | 'month' | 'year' | 'exact';
}

export interface Condition {
  description: string;
  evidence: Evidence[];
}

export interface Exception {
  description: string;
  evidence: Evidence[];
}

export type StructuredElementType = 
  | 'heading' 
  | 'paragraph' 
  | 'list' 
  | 'listItem' 
  | 'table' 
  | 'tableRow' 
  | 'tableCell' 
  | 'section' 
  | 'subsection' 
  | 'header' 
  | 'footer' 
  | 'pageNumber' 
  | 'footnote' 
  | 'caption' 
  | 'figure' 
  | 'formula' 
  | 'code' 
  | 'blockquote' 
  | 'toc' 
  | 'index' 
  | 'other';

export interface BoundingBox {
  /** Left coordinate (normalized 0-1 or absolute points) */
  l: number;
  /** Top coordinate (normalized 0-1 or absolute points) */
  t: number;
  /** Right coordinate (normalized 0-1 or absolute points) */
  r: number;
  /** Bottom coordinate (normalized 0-1 or absolute points) */
  b: number;
  /** Coordinate system: 'normalized' (0-1 relative to page) or 'points' (absolute PDF points) */
  coordSystem: 'normalized' | 'points';
}

export interface Provenance {
  /** Document ID this element belongs to */
  documentId: string;
  /** Page number (1-indexed) */
  pageNumber: number;
  /** Bounding box on the page */
  bbox?: BoundingBox;
  /** Character offset in the full document text (if available) */
  charStart?: number;
  charEnd?: number;
  /** Source parser that produced this element */
  parser: string;
  /** Confidence score from parser (0-1) */
  confidence?: number;
}

export interface TableCellData {
  /** Cell text content */
  text: string;
  /** Row span */
  rowSpan?: number;
  /** Column span */
  colSpan?: number;
  /** Whether this is a header cell */
  isHeader?: boolean;
  /** Cell provenance */
  provenance?: Provenance;
}

export interface TableData {
  /** Table rows */
  rows: TableCellData[][];
  /** Number of rows */
  numRows: number;
  /** Number of columns */
  numCols: number;
  /** Table caption if any */
  caption?: string;
  /** Table provenance */
  provenance?: Provenance;
}

export interface StructuredElement {
  /** Unique element ID within the document */
  id: string;
  /** Element type */
  type: StructuredElementType;
  /** Text content (for text-based elements) */
  text?: string;
  /** Heading level (1-6) for heading elements */
  level?: number;
  /** For list elements: ordered or unordered */
  ordered?: boolean;
  /** Table data for table elements */
  tableData?: TableData;
  /** Child elements (for hierarchical elements like sections) */
  children?: StructuredElement[];
  /** Parent element ID */
  parentId?: string;
  /** Provenance/location information */
  provenance: Provenance;
  /** Reading order index (0-based global order in document) */
  readingOrder: number;
  /** Additional metadata from parser */
  metadata?: Record<string, unknown>;
}

export interface DocumentPage {
  /** Page number (1-indexed) */
  pageNumber: number;
  /** Page dimensions in points */
  width: number;
  height: number;
  /** Elements that appear on this page (references by element ID) */
  elementIds: string[];
  /** Page provenance */
  provenance: Provenance;
}

export interface StructuredDocument {
  /** Stable document identifier */
  id: string;
  /** Original filename */
  filename: string;
  /** Source file type (PDF, DOCX, etc.) */
  fileType: string;
  /** File size in bytes */
  fileSize: number;
  /** Document title (from metadata or first heading) */
  title?: string;
  /** Document author (from metadata) */
  author?: string;
  /** Document creation date (from metadata) */
  creationDate?: string;
  /** Document modification date (from metadata) */
  modificationDate?: string;
  /** Number of pages */
  pageCount: number;
  /** All pages in the document */
  pages: DocumentPage[];
  /** Root structural elements (top-level hierarchy) */
  structure: StructuredElement[];
  /** Flat list of all elements for easy lookup */
  allElements: StructuredElement[];
  /** Parser used */
  parser: string;
  /** Parser version */
  parserVersion: string;
  /** When this structured document was created */
  parsedAt: string;
  /** Processing time in milliseconds */
  processingTimeMs: number;
  /** Any warnings during parsing */
  warnings?: string[];
}

/**
 * Result of document understanding processing
 */
export interface DocumentUnderstandingResult {
  /** The structured document representation */
  structuredDocument: StructuredDocument;
  /** Reference to the original DocumentRecord ID */
  documentRecordId: string;
  /** Processing status */
  status: 'success' | 'partial' | 'error';
  /** Error message if status is error */
  error?: string;
}

/**
 * Minimal extension to DocumentRecord to reference structured document
 */
export interface DocumentRecordWithStructure extends DocumentRecord {
  /** ID of the associated structured document (if parsed) */
  structuredDocumentId?: string;
  /** Whether document has been processed by document understanding */
  isParsed: boolean;
  /** Parsing status */
  parseStatus?: 'pending' | 'processing' | 'success' | 'partial' | 'error';
  /** Parse error message if any */
  parseError?: string;
  /** When parsing was completed */
  parsedAt?: Date;
}

/**
 * Re-export DocumentRecord for convenience
 */
export type { DocumentRecord };