/**
 * VETO Docling Parser Client Service
 * 
 * TypeScript client for communicating with the Python Docling parser service.
 * This runs in the browser and calls the local FastAPI service.
 */

import type { 
  StructuredDocument,
  DocumentRecord 
} from '../types/structuredDocument';

const PARSER_SERVICE_URL = import.meta.env.VITE_PARSER_SERVICE_URL || 'http://localhost:8001';

export interface ParseDocumentOptions {
  documentRecordId: string;
  file: File;
  onProgress?: (progress: number) => void;
}

export interface ParseResult {
  success: boolean;
  structuredDocumentId?: string;
  status: 'success' | 'partial' | 'error';
  error?: string;
  processingTimeMs: number;
}

export interface ServiceHealth {
  status: string;
  docling_available: boolean;
  service: string;
}

/**
 * Check if the parser service is healthy
 */
export async function checkParserHealth(): Promise<ServiceHealth> {
  const response = await fetch(`${PARSER_SERVICE_URL}/health`);
  if (!response.ok) {
    throw new Error(`Parser service health check failed: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Parse a document using the Docling parser service
 */
export async function parseDocument(options: ParseDocumentOptions): Promise<ParseResult> {
  const { documentRecordId, file, onProgress } = options;
  
  const formData = new FormData();
  formData.append('file', file);
  formData.append('document_record_id', documentRecordId);
  
  // Simulate progress for better UX
  if (onProgress) {
    onProgress(10);
  }
  
  const response = await fetch(`${PARSER_SERVICE_URL}/parse`, {
    method: 'POST',
    body: formData,
  });
  
  if (onProgress) {
    onProgress(90);
  }
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: response.statusText }));
    throw new Error(`Parse failed: ${error.detail || response.statusText}`);
  }
  
  const result = await response.json();
  
  if (onProgress) {
    onProgress(100);
  }
  
  return result;
}

/**
 * Retrieve a structured document by ID
 */
export async function getStructuredDocument(structuredDocumentId: string): Promise<StructuredDocument> {
  const response = await fetch(`${PARSER_SERVICE_URL}/document/${structuredDocumentId}`);
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Structured document not found');
    }
    throw new Error(`Failed to fetch structured document: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Retrieve a specific element from a structured document
 */
export async function getDocumentElement(
  structuredDocumentId: string, 
  elementId: string
): Promise<StructuredDocument['allElements'][0]> {
  const response = await fetch(`${PARSER_SERVICE_URL}/document/${structuredDocumentId}/element/${elementId}`);
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Element not found');
    }
    throw new Error(`Failed to fetch element: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Find elements by type in a structured document
 */
export function findElementsByType(
  doc: StructuredDocument, 
  type: StructuredDocument['allElements'][0]['type']
): StructuredDocument['allElements'] {
  return doc.allElements.filter(elem => elem.type === type);
}

/**
 * Find elements by page number
 */
export function findElementsByPage(
  doc: StructuredDocument, 
  pageNumber: number
): StructuredDocument['allElements'] {
  return doc.allElements.filter(elem => elem.provenance.pageNumber === pageNumber);
}

/**
 * Find heading elements and build a table of contents
 */
export function buildTableOfContents(doc: StructuredDocument): Array<{
  id: string;
  text: string;
  level: number;
  pageNumber: number;
  elementId: string;
}> {
  return doc.allElements
    .filter(elem => elem.type === 'heading' && elem.text)
    .map(elem => ({
      id: elem.id,
      text: elem.text!,
      level: elem.level || 1,
      pageNumber: elem.provenance.pageNumber,
      elementId: elem.id,
    }))
    .sort((a, b) => a.pageNumber - b.pageNumber || a.level - b.level);
}

/**
 * Get the full hierarchy path for an element (e.g., "Section 1 > Section 1.2 > Paragraph")
 */
export function getElementHierarchyPath(
  doc: StructuredDocument, 
  elementId: string
): Array<{ id: string; text?: string; type: string; level?: number }> {
  const elementMap = new Map(doc.allElements.map(e => [e.id, e]));
  const path: Array<{ id: string; text?: string; type: string; level?: number }> = [];
  
  let current: StructuredDocument['allElements'][0] | undefined = elementMap.get(elementId);
  
  while (current) {
    path.unshift({
      id: current.id,
      text: current.text,
      type: current.type,
      level: current.level,
    });
    
    if (current.parentId) {
      current = elementMap.get(current.parentId);
    } else {
      break;
    }
  }
  
  return path;
}

/**
 * Get sibling elements (same parent, adjacent in reading order)
 */
export function getSiblingElements(
  doc: StructuredDocument, 
  elementId: string,
  count: number = 3
): StructuredDocument['allElements'] {
  const element = doc.allElements.find(e => e.id === elementId);
  if (!element || !element.parentId) return [];
  
  const siblings = doc.allElements
    .filter(e => e.parentId === element.parentId && e.id !== elementId)
    .sort((a, b) => a.readingOrder - b.readingOrder);
  
  const currentIndex = siblings.findIndex(e => e.readingOrder > element.readingOrder);
  
  const before = siblings.slice(Math.max(0, currentIndex - count), currentIndex);
  const after = siblings.slice(currentIndex, currentIndex + count);
  
  return [...before, ...after];
}

/**
 * Get all table elements from a document
 */
export function getTables(doc: StructuredDocument): Array<{
  element: StructuredDocument['allElements'][0];
  tableData: NonNullable<StructuredDocument['allElements'][0]['tableData']>;
}> {
  return doc.allElements
    .filter(elem => elem.type === 'table' && elem.tableData)
    .map(elem => ({
      element: elem,
      tableData: elem.tableData!,
    }));
}

/**
 * Get document statistics
 */
export function getDocumentStats(doc: StructuredDocument): {
  totalElements: number;
  elementsByType: Record<string, number>;
  totalPages: number;
  totalTables: number;
  totalHeadings: number;
  totalParagraphs: number;
  readingOrderRange: { min: number; max: number };
} {
  const elementsByType: Record<string, number> = {};
  
  for (const elem of doc.allElements) {
    elementsByType[elem.type] = (elementsByType[elem.type] || 0) + 1;
  }
  
  const readingOrders = doc.allElements.map(e => e.readingOrder);
  
  return {
    totalElements: doc.allElements.length,
    elementsByType,
    totalPages: doc.pageCount,
    totalTables: elementsByType['table'] || 0,
    totalHeadings: elementsByType['heading'] || 0,
    totalParagraphs: elementsByType['paragraph'] || 0,
    readingOrderRange: {
      min: Math.min(...readingOrders),
      max: Math.max(...readingOrders),
    },
  };
}

/**
 * Check if a DocumentRecord has been parsed
 */
export function isDocumentParsed(record: DocumentRecord): boolean {
  return (record as any).isParsed === true && 
         (record as any).parseStatus === 'success' && 
         !!(record as any).structuredDocumentId;
}

/**
 * Get parse status display string
 */
export function getParseStatusDisplay(record: DocumentRecord): string {
  const extRecord = record as any;
  if (!extRecord.isParsed) return 'Not parsed';
  switch (extRecord.parseStatus) {
    case 'pending': return 'Pending';
    case 'processing': return 'Processing...';
    case 'success': return 'Parsed';
    case 'partial': return 'Partially parsed';
    case 'error': return `Error: ${extRecord.parseError || 'Unknown'}`;
    default: return 'Unknown';
  }
}