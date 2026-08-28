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
      <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-500">
        <p>Loading ontology...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Universal Document Ontology</h1>
        <p className="text-gray-600 mt-1">
          Version {ontology.version} — {ontology.categories.length} categories, {totalTypes} document types
        </p>
      </header>

      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="relative max-w-md">
          <input
            type="text"
            placeholder="Search document types..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            aria-label="Search document types"
          />
          <svg className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <div className="flex gap-2">
          <button onClick={expandAll} className="px-3 py-1.5 text-sm border border-gray-300 rounded hover:bg-gray-50">
            Expand All
          </button>
          <button onClick={collapseAll} className="px-3 py-1.5 text-sm border border-gray-300 rounded hover:bg-gray-50">
            Collapse All
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredCategories.map((category) => (
          <CategorySection
            key={category.id}
            category={category}
            isExpanded={expandedCategories.has(category.id)}
            onToggle={() => toggleCategory(category.id)}
          />
        ))}

        {filteredCategories.length === 0 && searchTerm && (
          <div className="text-center py-12 text-gray-500">
            <p>No document types match "{searchTerm}"</p>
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
    <section className="border border-gray-200 rounded-lg bg-white">
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset rounded-lg"
        aria-expanded={isExpanded}
      >
        <div className="flex items-center gap-3">
          <svg
            className={`h-5 w-5 text-gray-500 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <div>
            <h2 className="text-base font-medium text-gray-900">{category.name}</h2>
            <p className="text-xs text-gray-500">{category.documentTypes.length} document types</p>
          </div>
        </div>
        <span className="px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-700 rounded">
          {category.id}
        </span>
      </button>

      {isExpanded && (
        <div className="border-t border-gray-200 bg-gray-50 rounded-b-lg">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-4 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wider">Document Type</th>
                <th className="px-4 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wider">Aliases</th>
                <th className="px-4 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wider">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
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
    <tr className="hover:bg-white">
      <td className="px-4 py-3">
        <span className="font-medium text-gray-900">{docType.name}</span>
        <span className="ml-2 px-1.5 py-0.5 text-xs bg-gray-200 text-gray-700 rounded font-mono">{docType.id}</span>
      </td>
      <td className="px-4 py-3 text-sm text-gray-600">
        {docType.aliases.length > 0 ? (
          <span className="font-mono">{docType.aliases.join(', ')}</span>
        ) : (
          <span className="text-gray-400">—</span>
        )}
      </td>
      <td className="px-4 py-3 text-sm text-gray-600 max-w-md">{docType.description}</td>
    </tr>
  );
}