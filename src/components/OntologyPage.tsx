import { useEffect, useState } from 'react';
import type { DocumentOntology, OntologyCategory, DocumentType } from '../types';

export function OntologyPage() {
  const [ontology, setOntology] = useState<DocumentOntology | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetch('/data/document-ontology.json')
      .then((res) => res.json())
      .then((data) => setOntology(data))
      .catch((err) => console.error('Failed to load ontology:', err));
  }, []);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  };

  const expandAll = () => {
    if (ontology) {
      setExpandedCategories(new Set(ontology.categories.map((c) => c.id)));
    }
  };

  const collapseAll = () => {
    setExpandedCategories(new Set());
  };

  const filteredCategories = ontology?.categories.map((cat) => {
    if (!searchTerm) return cat;
    const matchingTypes = cat.documentTypes.filter(
      (dt) =>
        dt.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dt.aliases.some((a) => a.toLowerCase().includes(searchTerm.toLowerCase())) ||
        dt.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return { ...cat, documentTypes: matchingTypes };
  }).filter((cat) => cat.documentTypes.length > 0) || [];

  const totalTypes = ontology?.categories.reduce((sum, c) => sum + c.documentTypes.length, 0) || 0;

  if (!ontology) {
    return (
      <div className="veto-empty">
        <svg className="veto-empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        <p className="veto-empty-title">Loading ontology...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <header className="veto-page-header">
        <h1 className="veto-page-title">Universal Document Ontology</h1>
        <p className="veto-page-description">
          Version {ontology.version} — {ontology.categories.length} categories, {totalTypes} document types
        </p>
      </header>

      {/* Toolbar */}
      <div className="veto-section-header flex-wrap">
        <div className="relative max-w-md flex-1 min-w-[250px]">
          <input
            type="text"
            placeholder="Search document types..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="veto-input pr-10"
            aria-label="Search document types"
          />
          <svg className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-veto-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <div className="veto-tabs" role="tablist">
          <button onClick={expandAll} className="veto-tab veto-tab-inactive" role="tab" aria-selected="false">Expand All</button>
          <button onClick={collapseAll} className="veto-tab veto-tab-inactive" role="tab" aria-selected="false">Collapse All</button>
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-3">
        {filteredCategories.map((category) => (
          <CategorySection
            key={category.id}
            category={category}
            isExpanded={expandedCategories.has(category.id)}
            onToggle={() => toggleCategory(category.id)}
          />
        ))}

        {filteredCategories.length === 0 && searchTerm && (
          <div className="veto-empty">
            <svg className="veto-empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="veto-empty-title">No matches found</p>
            <p className="veto-empty-description">No document types match "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
}

function CategorySection({
  category,
  isExpanded,
  onToggle,
}: {
  category: OntologyCategory;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <section className="veto-panel overflow-hidden animate-in">
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-center justify-between text-left veto-tree-node"
        aria-expanded={isExpanded}
      >
        <div className="flex items-center gap-3">
          <svg
            className={`veto-tree-expand w-6 h-6 ${isExpanded ? 'rotate-90' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
          </svg>
          <div>
            <h2 className="text-base font-medium text-veto-text-primary">{category.name}</h2>
            <p className="text-xs text-veto-text-muted">{category.documentTypes.length} document types</p>
          </div>
        </div>
        <span className="veto-badge veto-badge-neutral">{category.id}</span>
      </button>

      {isExpanded && (
        <div className="veto-tree-indent border-l-0">
          <table className="veto-table">
            <thead>
              <tr>
                <th className="w-72">Document Type</th>
                <th className="w-64">Aliases</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-veto-border/50">
              {category.documentTypes.map((docType) => (
                <DocumentTypeRow key={docType.id} docType={docType} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function DocumentTypeRow({ docType }: { docType: DocumentType }) {
  return (
    <tr>
      <td className="font-medium text-veto-text-primary">
        {docType.name}
        <span className="ml-2 veto-badge veto-badge-neutral veto-badge-sm">{docType.id}</span>
      </td>
      <td className="text-veto-text-secondary font-mono text-sm">
        {docType.aliases.length > 0 ? (
          docType.aliases.join(', ')
        ) : (
          <span className="text-veto-text-muted">—</span>
        )}
      </td>
      <td className="text-veto-text-secondary max-w-md">{docType.description}</td>
    </tr>
  );
}