#!/usr/bin/env python3
"""
Docling Document Understanding Parser Service
=============================================

This service provides document parsing using the Docling library.
It runs as a standalone HTTP service that the VETO frontend can call.

The service accepts file uploads and returns structured document representations
compatible with VETO's StructuredDocument type.
"""

import os
import sys
import json
import uuid
import time
import hashlib
from pathlib import Path
from typing import Dict, List, Any, Optional
from dataclasses import dataclass, asdict
from datetime import datetime

from fastapi import FastAPI, File, UploadFile, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn

# Docling imports
try:
    from docling.document_converter import DocumentConverter
    from docling.datamodel.base_models import InputFormat
    from docling.datamodel.document import DoclingDocument
    from docling.datamodel.pipeline_options import PdfPipelineOptions
    from docling.backend.pypdfium2_backend import PyPdfiumDocumentBackend
    from docling.backend.docling_parse_backend import DoclingParseDocumentBackend
    DOCLING_AVAILABLE = True
except ImportError as e:
    print(f"Warning: Docling not available: {e}")
    DOCLING_AVAILABLE = False

app = FastAPI(title="VETO Docling Parser Service", version="1.0.0")

# Enable CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Storage for parsed documents (in production, use a proper database)
PARSED_DOCUMENTS_DIR = Path("./parsed_documents")
PARSED_DOCUMENTS_DIR.mkdir(exist_ok=True)

# Initialize Docling converter
converter = None
if DOCLING_AVAILABLE:
    try:
        pipeline_options = PdfPipelineOptions()
        pipeline_options.do_ocr = False  # Disable OCR for speed, enable if needed
        pipeline_options.do_table_structure = True
        converter = DocumentConverter(
            pipeline_options=pipeline_options,
            allowed_formats=[
                InputFormat.PDF,
                InputFormat.DOCX,
                InputFormat.PPTX,
                InputFormat.HTML,
                InputFormat.IMAGE,
                InputFormat.ASCIIDOC,
                InputFormat.MD,
            ]
        )
        print("Docling converter initialized successfully")
    except Exception as e:
        print(f"Failed to initialize Docling converter: {e}")
        DOCLING_AVAILABLE = False


class ParseRequest(BaseModel):
    document_record_id: str
    filename: str
    file_type: str
    file_size: int


class ParseResponse(BaseModel):
    success: bool
    structured_document_id: Optional[str] = None
    status: str
    error: Optional[str] = None
    processing_time_ms: int


def generate_stable_id(filename: str, file_content: bytes) -> str:
    """Generate a stable document ID based on filename and content hash."""
    content_hash = hashlib.sha256(file_content).hexdigest()[:16]
    return f"doc_{content_hash}"


def convert_bbox_to_provenance(bbox, page_num: int, doc_id: str, parser: str) -> Dict[str, Any]:
    """Convert Docling bbox to VETO provenance format."""
    if bbox is None:
        return {
            "documentId": doc_id,
            "pageNumber": page_num,
            "parser": parser,
        }
    
    # Docling bbox format: [l, t, r, b] in points (PDF coordinates)
    # Normalize to 0-1 relative to page size if possible
    return {
        "documentId": doc_id,
        "pageNumber": page_num,
        "bbox": {
            "l": float(bbox.l) if hasattr(bbox, 'l') else float(bbox[0]),
            "t": float(bbox.t) if hasattr(bbox, 't') else float(bbox[1]),
            "r": float(bbox.r) if hasattr(bbox, 'r') else float(bbox[2]),
            "b": float(bbox.b) if hasattr(bbox, 'b') else float(bbox[3]),
            "coordSystem": "points"
        },
        "parser": parser,
    }


def extract_table_data(docling_table, doc_id: str, page_num: int, parser: str) -> Dict[str, Any]:
    """Extract table data from Docling table element."""
    rows = []
    for row in docling_table.data.grid:
        row_data = []
        for cell in row:
            cell_data = {
                "text": cell.text if hasattr(cell, 'text') else str(cell),
                "rowSpan": getattr(cell, 'row_span', 1),
                "colSpan": getattr(cell, 'col_span', 1),
                "isHeader": getattr(cell, 'is_header', False),
                "provenance": convert_bbox_to_provenance(
                    getattr(cell, 'bbox', None), page_num, doc_id, parser
                )
            }
            row_data.append(cell_data)
        rows.append(row_data)
    
    return {
        "rows": rows,
        "numRows": len(rows),
        "numCols": len(rows[0]) if rows else 0,
        "caption": getattr(docling_table, 'caption', None),
        "provenance": convert_bbox_to_provenance(
            getattr(docling_table, 'bbox', None), page_num, doc_id, parser
        )
    }


def docling_element_to_structured(element, doc_id: str, parser: str, reading_order: int, 
                                   parent_id: Optional[str] = None) -> List[Dict[str, Any]]:
    """Convert Docling document elements to VETO structured elements."""
    elements = []
    
    # Get element type and label
    label = getattr(element, 'label', None) or getattr(element, 'type', 'other')
    
    # Map Docling labels to VETO types
    type_map = {
        'section_header': 'heading',
        'title': 'heading',
        'heading': 'heading',
        'text': 'paragraph',
        'paragraph': 'paragraph',
        'list': 'list',
        'list_item': 'listItem',
        'table': 'table',
        'table_row': 'tableRow',
        'table_cell': 'tableCell',
        'caption': 'caption',
        'figure': 'figure',
        'formula': 'formula',
        'code': 'code',
        'footnote': 'footnote',
        'page_header': 'header',
        'page_footer': 'footer',
        'page_number': 'pageNumber',
        'toc': 'toc',
        'index': 'index',
    }
    
    veto_type = type_map.get(label.lower(), 'other')
    
    # Get text content
    text = getattr(element, 'text', None) or getattr(element, 'content', None)
    
    # Get heading level
    level = None
    if veto_type == 'heading':
        level = getattr(element, 'level', None)
        if level is None:
            # Try to infer from text
            if text and text.strip():
                level = 1
    
    # Get bbox/provenance
    bbox = getattr(element, 'bbox', None)
    page_num = 1
    if bbox and hasattr(bbox, 'page'):
        page_num = getattr(bbox, 'page', 1)
    
    # Create provenance
    provenance = convert_bbox_to_provenance(bbox, page_num, doc_id, parser)
    
    # Generate element ID
    elem_id = f"{doc_id}_elem_{reading_order}"
    
    # Create base element
    base_element = {
        "id": elem_id,
        "type": veto_type,
        "provenance": provenance,
        "readingOrder": reading_order,
        "parentId": parent_id,
    }
    
    if text:
        base_element["text"] = str(text)
    
    if level is not None:
        base_element["level"] = level
    
    # Handle tables specially
    children = []
    if veto_type == 'table' and hasattr(element, 'data'):
        table_data = extract_table_data(element, doc_id, page_num, parser)
        base_element["tableData"] = table_data
    
    elements.append(base_element)
    
    # Process children recursively
    child_elements = getattr(element, 'children', None) or getattr(element, 'content', None)
    if child_elements and isinstance(child_elements, list):
        for child in child_elements:
            child_elements_list = docling_element_to_structured(
                child, doc_id, parser, reading_order + len(elements), elem_id
            )
            elements.extend(child_elements_list)
            children.extend([c["id"] for c in child_elements_list])
    
    if children:
        base_element["children"] = [{"id": cid} for cid in children]
    
    return elements


def docling_document_to_structured(docling_doc: DoclingDocument, doc_id: str, 
                                    filename: str, file_type: str, file_size: int,
                                    parser_version: str) -> Dict[str, Any]:
    """Convert DoclingDocument to VETO StructuredDocument."""
    
    parser = f"docling-{parser_version}"
    start_time = time.time()
    
    # Extract metadata
    title = getattr(docling_doc, 'title', None) or filename
    author = getattr(docling_doc, 'author', None)
    creation_date = getattr(docling_doc, 'creation_date', None)
    modification_date = getattr(docling_doc, 'modification_date', None)
    
    # Get pages info
    pages = []
    all_elements = []
    reading_order = 0
    
    # Docling document structure
    # The main content is typically in docling_doc.body or docling_doc.content
    body = getattr(docling_doc, 'body', None) or getattr(docling_doc, 'content', None)
    
    if body:
        if isinstance(body, list):
            for elem in body:
                elements = docling_element_to_structured(elem, doc_id, parser, reading_order)
                all_elements.extend(elements)
                reading_order += len(elements)
        else:
            elements = docling_element_to_structured(body, doc_id, parser, reading_order)
            all_elements.extend(elements)
            reading_order += len(elements)
    
    # Build page references from elements
    page_elements: Dict[int, List[str]] = {}
    for elem in all_elements:
        page_num = elem["provenance"]["pageNumber"]
        if page_num not in page_elements:
            page_elements[page_num] = []
        page_elements[page_num].append(elem["id"])
    
    # Create page objects
    for page_num in sorted(page_elements.keys()):
        pages.append({
            "pageNumber": page_num,
            "width": 612,  # Default letter width in points
            "height": 792,  # Default letter height in points
            "elementIds": page_elements[page_num],
            "provenance": {
                "documentId": doc_id,
                "pageNumber": page_num,
                "parser": parser,
            }
        })
    
    # Build hierarchy - find root elements (those without parents or with parent not in list)
    element_ids = {e["id"] for e in all_elements}
    root_elements = [e for e in all_elements if not e.get("parentId") or e["parentId"] not in element_ids]
    
    processing_time = int((time.time() - start_time) * 1000)
    
    return {
        "id": doc_id,
        "filename": filename,
        "fileType": file_type,
        "fileSize": file_size,
        "title": title,
        "author": author,
        "creationDate": str(creation_date) if creation_date else None,
        "modificationDate": str(modification_date) if modification_date else None,
        "pageCount": len(pages),
        "pages": pages,
        "structure": root_elements,
        "allElements": all_elements,
        "parser": parser,
        "parserVersion": parser_version,
        "parsedAt": datetime.utcnow().isoformat() + "Z",
        "processingTimeMs": processing_time,
        "warnings": [],
    }


@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "docling_available": DOCLING_AVAILABLE,
        "service": "veto-docling-parser"
    }


@app.post("/parse", response_model=ParseResponse)
async def parse_document(
    file: UploadFile = File(...),
    document_record_id: str = Form(...),
):
    """Parse an uploaded document using Docling."""
    start_time = time.time()
    
    if not DOCLING_AVAILABLE or converter is None:
        return ParseResponse(
            success=False,
            status="error",
            error="Docling is not available. Please install docling and its dependencies.",
            processing_time_ms=int((time.time() - start_time) * 1000)
        )
    
    try:
        # Read file content
        file_content = await file.read()
        file_size = len(file_content)
        filename = file.filename or "unknown"
        
        # Determine file type
        ext = Path(filename).suffix.lower()
        type_map = {
            '.pdf': 'PDF',
            '.docx': 'DOCX',
            '.pptx': 'PPTX',
            '.html': 'HTML',
            '.htm': 'HTML',
            '.md': 'MD',
            '.txt': 'TXT',
            '.adoc': 'ASCIIDOC',
        }
        file_type = type_map.get(ext, 'UNKNOWN')
        
        # Generate stable document ID
        doc_id = generate_stable_id(filename, file_content)
        
        # Check if already parsed
        output_path = PARSED_DOCUMENTS_DIR / f"{doc_id}.json"
        if output_path.exists():
            with open(output_path, 'r') as f:
                existing = json.load(f)
            return ParseResponse(
                success=True,
                structured_document_id=doc_id,
                status="success",
                processing_time_ms=int((time.time() - start_time) * 1000)
            )
        
        # Save file temporarily for Docling
        import tempfile
        with tempfile.NamedTemporaryFile(suffix=ext, delete=False) as tmp:
            tmp.write(file_content)
            tmp_path = tmp.name
        
        try:
            # Convert with Docling
            result = converter.convert(tmp_path)
            docling_doc = result.document
            
            # Convert to VETO structured format
            parser_version = "2.0"  # Docling version
            structured = docling_document_to_structured(
                docling_doc, doc_id, filename, file_type, file_size, parser_version
            )
            
            # Save structured document
            with open(output_path, 'w') as f:
                json.dump(structured, f, indent=2)
            
            return ParseResponse(
                success=True,
                structured_document_id=doc_id,
                status="success",
                processing_time_ms=int((time.time() - start_time) * 1000)
            )
            
        finally:
            # Clean up temp file
            try:
                os.unlink(tmp_path)
            except:
                pass
        
    except Exception as e:
        return ParseResponse(
            success=False,
            status="error",
            error=str(e),
            processing_time_ms=int((time.time() - start_time) * 1000)
        )


@app.get("/document/{doc_id}")
async def get_structured_document(doc_id: str):
    """Retrieve a parsed structured document by ID."""
    output_path = PARSED_DOCUMENTS_DIR / f"{doc_id}.json"
    if not output_path.exists():
        raise HTTPException(status_code=404, detail="Document not found")
    
    with open(output_path, 'r') as f:
        return json.load(f)


@app.get("/document/{doc_id}/element/{element_id}")
async def get_element(doc_id: str, element_id: str):
    """Retrieve a specific element from a parsed document."""
    output_path = PARSED_DOCUMENTS_DIR / f"{doc_id}.json"
    if not output_path.exists():
        raise HTTPException(status_code=404, detail="Document not found")
    
    with open(output_path, 'r') as f:
        doc = json.load(f)
    
    for elem in doc.get("allElements", []):
        if elem["id"] == element_id:
            return elem
    
    raise HTTPException(status_code=404, detail="Element not found")


if __name__ == "__main__":
    print("Starting VETO Docling Parser Service...")
    print(f"Docling available: {DOCLING_AVAILABLE}")
    uvicorn.run(app, host="0.0.0.0", port=8001)