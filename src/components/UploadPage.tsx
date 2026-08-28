import { useState, useCallback, useRef } from 'react';
import type { DocumentRecord } from '../types';

const ACCEPTED_EXTENSIONS = ['.pdf', '.docx', '.xlsx', '.csv', '.eml', '.msg', '.zip', '.txt'];

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

function getFileType(file: File): string {
  const ext = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
  const typeMap: Record<string, string> = {
    '.pdf': 'PDF',
    '.docx': 'DOCX',
    '.xlsx': 'XLSX',
    '.csv': 'CSV',
    '.eml': 'EML',
    '.msg': 'MSG',
    '.zip': 'ZIP',
    '.txt': 'TXT',
  };
  return typeMap[ext] || 'UNKNOWN';
}

function isAcceptedFile(file: File): boolean {
  const ext = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
  return ACCEPTED_EXTENSIONS.includes(ext);
}

export function UploadPage({ onDocumentsChange }: { onDocumentsChange: (docs: DocumentRecord[]) => void }) {
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [dragCount, setDragCount] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addFiles = useCallback((files: FileList | File[]) => {
    const newDocs: DocumentRecord[] = Array.from(files)
      .filter(isAcceptedFile)
      .map((file) => ({
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        fileName: file.name,
        fileType: getFileType(file),
        fileSize: file.size,
        status: 'uploaded' as const,
        uploadedAt: new Date(),
      }));

    setDocuments((prev) => {
      const combined = [...prev, ...newDocs];
      onDocumentsChange(combined);
      return combined;
    });
  }, [onDocumentsChange]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragCount((c) => c + 1);
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragCount((c) => c - 1);
      if (dragCount === 1) setDragActive(false);
    }
  }, [dragCount]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setDragCount(0);
    if (e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
    }
  }, [addFiles]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addFiles(e.target.files);
      e.target.value = '';
    }
  }, [addFiles]);

  const removeDocument = useCallback((id: string) => {
    setDocuments((prev) => {
      const filtered = prev.filter((d) => d.id !== id);
      onDocumentsChange(filtered);
      return filtered;
    });
  }, [onDocumentsChange]);

  const totalSize = documents.reduce((sum, d) => sum + d.fileSize, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Upload Documents</h1>
        <p className="text-gray-600 mt-1">
          Provide documents relating to a vendor/service relationship. Supported formats: PDF, DOCX, XLSX, CSV, EML, MSG, ZIP, TXT
        </p>
      </header>

      <div
        className={`border-2 border-dashed rounded-lg p-8 transition-colors ${
          dragActive
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={ACCEPTED_EXTENSIONS.join(',')}
          onChange={handleFileSelect}
          className="hidden"
          id="file-upload"
        />
        <div className="text-center">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
          <p className="mt-2 text-gray-600">
            Drag and drop files here, or
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-blue-600 hover:text-blue-700 font-medium underline"
            >
              browse
            </button>
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Multiple files and ZIP archives supported. Maximum file size: 100MB per file.
          </p>
        </div>
      </div>

      {documents.length > 0 && (
        <section className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium text-gray-900">
              Documents ({documents.length} file{documents.length !== 1 ? 's' : ''})
            </h2>
            <span className="text-sm text-gray-500">Total: {formatFileSize(totalSize)}</span>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">File Name</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">Type</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">Size</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">Uploaded</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-900 font-mono truncate max-w-xs" title={doc.fileName}>
                      {doc.fileName}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700">
                        {doc.fileType}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 font-mono">{formatFileSize(doc.fileSize)}</td>
                    <td className="px-4 py-3 text-sm">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700">
                        {doc.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {doc.uploadedAt.toLocaleDateString()} {doc.uploadedAt.toLocaleTimeString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => removeDocument(doc.id)}
                        className="text-gray-400 hover:text-red-600 text-sm font-medium"
                        aria-label={`Remove ${doc.fileName}`}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {documents.length === 0 && (
        <div className="mt-8 text-center text-gray-500">
          <p>No documents uploaded yet.</p>
        </div>
      )}
    </div>
  );
}