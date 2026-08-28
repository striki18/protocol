import http.server
import socketserver
import json
import os
import tempfile
from docling.document_converter import DocumentConverter

class DoclingHandler(http.server.BaseHTTPRequestHandler):
    def do_POST(self):
        if self.path == '/parse':
            content_length = int(self.headers['Content-Length'])
            content_type = self.headers['Content-Type']
            
            if 'multipart/form-data' not in content_type:
                self.send_response(400)
                self.end_headers()
                self.wfile.write(json.dumps({'error': 'Content-Type must be multipart/form-data'}).encode())
                return
            
            import cgi
            form = cgi.FieldStorage(
                fp=self.rfile,
                headers=self.headers,
                environ={'REQUEST_METHOD': 'POST', 'CONTENT_TYPE': content_type}
            )
            
            file_item = form['file']
            document_id = form.getvalue('documentId')
            
            if not file_item or not file_item.file:
                self.send_response(400)
                self.end_headers()
                self.wfile.write(json.dumps({'error': 'No file provided'}).encode())
                return
            
            if not document_id:
                self.send_response(400)
                self.end_headers()
                self.wfile.write(json.dumps({'error': 'No documentId provided'}).encode())
                return
            
            filename = file_item.filename or 'upload'
            ext = os.path.splitext(filename)[1].lower()
            
            with tempfile.NamedTemporaryFile(suffix=ext, delete=False) as tmp:
                tmp.write(file_item.file.read())
                tmp_path = tmp.name
            
            try:
                converter = DocumentConverter()
                result = converter.convert(tmp_path)
                
                structured_doc = {
                    'id': document_id,
                    'filename': filename,
                    'file_type': ext[1:],
                    'page_count': len(result.document.pages) if hasattr(result.document, 'pages') else 0,
                    'structure': self.extract_structure(result.document),
                    'elements': self.extract_elements(result.document),
                    'provenance': self.extract_provenance(result.document, filename),
                }
                
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'structuredDocument': structured_doc}).encode())
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'error': str(e)}).encode())
            finally:
                os.unlink(tmp_path)
        else:
            self.send_response(404)
            self.end_headers()
    
    def extract_structure(self, document):
        structure = {}
        if hasattr(document, 'texts'):
            structure['texts'] = len(document.texts)
        if hasattr(document, 'tables'):
            structure['tables'] = len(document.tables)
        if hasattr(document, 'pictures'):
            structure['pictures'] = len(document.pictures)
        if hasattr(document, 'pages'):
            structure['pages'] = len(document.pages)
        return structure
    
    def extract_elements(self, document):
        elements = []
        if hasattr(document, 'texts'):
            for text in document.texts:
                elements.append({
                    'type': 'text',
                    'content': text.text if hasattr(text, 'text') else str(text),
                    'page': text.prov[0].page_no if hasattr(text, 'prov') and text.prov else 1,
                })
        return elements
    
    def extract_provenance(self, document, filename):
        return {
            'filename': filename,
            'parser': 'docling',
        }
    
    def log_message(self, format, *args):
        pass

PORT = 8001
with socketserver.TCPServer(('', PORT), DoclingHandler) as httpd:
    print(f'Docling service running on port {PORT}')
    httpd.serve_forever()