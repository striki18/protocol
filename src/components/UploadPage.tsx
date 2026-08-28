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
    <div className="space-y-6">
      {/* Page Header */}
      <header className="veto-page-header">
        <h1 className="veto-page-title">Upload Documents</h1>
        <p className="veto-page-description">
          Provide documents relating to a vendor/service relationship. Supported formats: PDF, DOCX, XLSX, CSV, EML, MSG, ZIP, TXT
        </p>
      </header>

      {/* Drop Zone */}
      <div
        className={`veto-panel p-8 text-center transition-all duration-fast ${
          dragActive
            ? 'border-veto-accent bg-veto-accent-light/10'
            : 'hover:border-veto-border-hover'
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
        <svg
          className="mx-auto w-12 h-12 text-veto-text-muted mb-3"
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
        <p className="text-veto-text-secondary">
          Drag and drop files here, or
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-veto-accent hover:text-veto-accent-hover font-medium underline ml-1"
          >
            browse
          </button>
        </p>
        <p className="mt-2 text-sm text-veto-text-muted">
          Multiple files and ZIP archives supported. Maximum file size: 100MB per file.
        </p>
      </div>

      {/* Documents List */}
      {documents.length > 0 ? (
        <section className="animate-in">
          <div className="veto-section-header">
            <div>
              <h2 className="veto-section-title">Documents ({documents.length} file{documents.length !== 1 ? 's' : ''})</h2>
              <p className="veto-section-description">Total size: {formatFileSize(totalSize)}</p>
            </div>
          </div>
          <div className="veto-panel overflow-hidden">
            <table className="veto-table">
              <thead>
                <tr>
                  <th className="w-64">File Name</th>
                  <th className="w-32">Type</th>
                  <th className="w-32">Size</th>
                  <th className="w-40">Status</th>
                  <th className="w-48">Uploaded</th>
                  <th className="w-24 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-veto-border/50">
                {documents.map((doc) => (
                  <tr key={doc.id}>
                    <td className="font-mono text-veto-text-primary truncate max-w-xs" title={doc.fileName}>
                      {doc.fileName}
                    </td>
                    <td>
                      <span className="veto-badge veto-badge-neutral">{doc.fileType}</span>
                    </td>
                    <td className="font-mono text-veto-text-secondary">{formatFileSize(doc.fileSize)}</td>
                    <td>
                      <span className="veto-badge veto-badge-success">{doc.status}</span>
                    </td>
                    <td className="text-veto-text-secondary">
                      {doc.uploadedAt.toLocaleDateString()} {doc.uploadedAt.toLocaleTimeString()}
                    </td>
                    <td className="text-right">
                      <button
                        onClick={() => removeDocument(doc.id)}
                        className="veto-btn-ghost veto-btn-sm text-veto-text-muted hover:text-veto-error hover:bg-veto-error-bg/10"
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
      ) : (
        <div className="veto-empty">
          <svg className="veto-empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          <p className="veto-empty-title">No documents uploaded yet</p>
          <p className="veto-empty-description">Drag and drop files above or click browse to get started</p>
        </div>
      )}
    </div>
  );
}