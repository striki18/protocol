import { useState, useEffect } from 'react';
import type { 
  RelationshipType, 
  RelationshipCategory, 
  DocumentRelationship, 
  ContractFamily,
  EcosystemCategory,
  EcosystemItem,
  Vendor,
  ToolProductService,
  DocumentCollection
} from '../types';

interface RelationshipsData {
  relationshipTypes: RelationshipType[];
  categories: RelationshipCategory[];
}

// Helper functions
function getCategoryName(relationshipsData: RelationshipsData | null, categoryId: string): string {
  const category = relationshipsData?.categories.find(c => c.id === categoryId);
  return category?.name || categoryId;
}

function getRelationshipLabel(relationshipsData: RelationshipsData | null, typeId: string): string {
  const rel = relationshipsData?.relationshipTypes.find(r => r.id === typeId);
  return rel?.label || typeId;
}

function getDocumentName(contractFamily: ContractFamily | null, docId: string): string {
  const member = contractFamily?.members.find(m => m.documentId === docId);
  return member?.documentName || docId;
}

function formatStatus(status: string): string {
  const statusMap: Record<string, string> = {
    'asserted': 'ASSERTED',
    'established': 'ESTABLISHED',
    'inferred': 'INFERRED',
    'uncertain': 'UNCERTAIN',
    'disputed': 'DISPUTED'
  };
  return statusMap[status] || status.toUpperCase();
}

function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    'asserted': 'bg-green-100 text-green-800',
    'established': 'bg-blue-100 text-blue-800',
    'inferred': 'bg-yellow-100 text-yellow-800',
    'uncertain': 'bg-gray-100 text-gray-800',
    'disputed': 'bg-red-100 text-red-800'
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

// ===== RELATIONSHIP TYPES VIEW =====

function RelationshipTypesView({ relationshipTypes, categories, getCategoryName }: { 
  relationshipTypes: RelationshipType[]; 
  categories: RelationshipCategory[];
  getCategoryName: (id: string) => string;
}) {
  const [filterCategory, setFilterCategory] = useState<string | 'all'>('all');
  const [search, setSearch] = useState('');

  const filteredTypes = relationshipTypes.filter(rt => {
    const matchesCategory = filterCategory === 'all' || rt.category === filterCategory;
    const matchesSearch = rt.id.toLowerCase().includes(search.toLowerCase()) ||
      rt.label.toLowerCase().includes(search.toLowerCase()) ||
      rt.description.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categoriesWithCounts = categories.map(cat => ({
    ...cat,
    count: relationshipTypes.filter(rt => rt.category === cat.id).length
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Relationship Types</h2>
          <p className="text-sm text-gray-500">
            {relationshipTypes.length} relationship types across {categories.length} categories
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Search relationship types..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-64"
          />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Categories</option>
            {categoriesWithCounts.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.name} ({cat.count})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Label</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Source Types</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Target Types</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Directional</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Material</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredTypes.map(rt => (
              <tr key={rt.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-mono text-gray-900">{rt.id}</td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900">{rt.label}</td>
                <td className="px-4 py-3 text-sm text-gray-600 max-w-xs truncate" title={rt.description}>
                  {rt.description}
                </td>
                <td className="px-4 py-3 text-sm">
                  <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                    {getCategoryName(rt.category)}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-500 max-w-xs truncate" title={rt.sourceTypes.join(', ')}>
                  {rt.sourceTypes.length > 5 ? rt.sourceTypes.slice(0, 5).join(', ') + '...' : rt.sourceTypes.join(', ')}
                </td>
                <td className="px-4 py-3 text-sm text-gray-500 max-w-xs truncate" title={rt.targetTypes.join(', ')}>
                  {rt.targetTypes.length > 5 ? rt.targetTypes.slice(0, 5).join(', ') + '...' : rt.targetTypes.join(', ')}
                </td>
                <td className="px-4 py-3 text-sm text-center">
                  {rt.directional ? (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                      → Directional
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                      ↔ Bidirectional
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-sm text-center">
                  {rt.material ? (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                      Material
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                      Non-material
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredTypes.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No relationship types match your filters.
        </div>
      )}
    </div>
  );
}

// ===== CONTRACT FAMILIES VIEW =====

function ContractFamiliesView({ 
  contractFamily, 
  getRelationshipLabel, 
  getDocumentName,
  onRelationshipSelect 
}: { 
  contractFamily: ContractFamily;
  getRelationshipLabel: (typeId: string) => string;
  getDocumentName: (docId: string) => string;
  onRelationshipSelect: (rel: DocumentRelationship) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Contract Families</h2>
        <p className="text-sm text-gray-500 mt-1">
          Mock contract family for demonstration purposes only
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-900">{contractFamily.name}</h3>
          <p className="text-sm text-gray-600 mt-1">{contractFamily.description}</p>
          <div className="flex gap-4 mt-2 text-sm text-gray-500">
            <span>{contractFamily.members.length} documents</span>
            <span>{contractFamily.relationships.length} relationships</span>
          </div>
        </div>

        <div className="p-6">
          <h4 className="font-medium text-gray-900 mb-4">Documents in Family</h4>
          <div className="space-y-2">
            {contractFamily.members.map(member => (
              <div key={member.documentId} className="flex items-center gap-4 p-3 bg-gray-50 rounded border border-gray-200">
                <span className="font-mono text-sm text-gray-900 w-32">{member.documentName}</span>
                <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                  {member.documentType}
                </span>
              </div>
            ))}
          </div>

          <h4 className="font-medium text-gray-900 mb-4 mt-6">Relationships</h4>
          <div className="space-y-2">
            {contractFamily.relationships.map(rel => (
              <div 
                key={rel.id} 
                className="flex items-center gap-4 p-3 bg-gray-50 rounded border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => onRelationshipSelect(rel)}
              >
                <span className="font-mono text-sm text-gray-900 w-48 truncate">
                  {getDocumentName(rel.sourceDocumentId)}
                </span>
                <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                  {getRelationshipLabel(rel.relationshipType)}
                </span>
                <span className="font-mono text-sm text-gray-900 w-48 truncate">
                  {getDocumentName(rel.targetDocumentId)}
                </span>
                <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getStatusColor(rel.status)}`}>
                  {formatStatus(rel.status)}
                </span>
                <span className="text-sm text-gray-500 ml-auto">
                  Confidence: {(rel.confidence * 100).toFixed(0)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
        <strong>Note:</strong> All relationships shown are mock relationships for demonstration purposes only. 
        They do not represent actual extracted evidence from real documents. The actual system will derive 
        relationship instances from evidence.
      </div>
    </div>
  );
}

// ===== DOCUMENT GRAPH VIEW =====

function DocumentGraphView({ 
  contractFamily, 
  getRelationshipLabel, 
  getDocumentName,
  getRelationshipsForDocument,
  getAllRelationshipsForDocument,
  selectedDocumentId,
  onDocumentSelect
}: { 
  contractFamily: ContractFamily;
  getRelationshipLabel: (typeId: string) => string;
  getDocumentName: (docId: string) => string;
  getRelationshipsForDocument: (docId: string, asSource: boolean) => DocumentRelationship[];
  getAllRelationshipsForDocument: (docId: string) => DocumentRelationship[];
  selectedDocumentId: string | null;
  onDocumentSelect: (docId: string | null) => void;
}) {
  // Find the root document (MSA typically)
  const rootMember = contractFamily.members.find(m => m.documentType === 'msa') || contractFamily.members[0];

  const renderDocumentTree = (docId: string, depth: number = 0, visited: Set<string> = new Set()) => {
    if (visited.has(docId)) return null;
    visited.add(docId);

    const member = contractFamily.members.find(m => m.documentId === docId);
    if (!member) return null;

    const outgoingRels = getRelationshipsForDocument(docId, true);
    const isSelected = selectedDocumentId === docId;

    return (
      <div key={docId} className="relative">
        <div 
          className={`flex items-center gap-2 p-2 rounded cursor-pointer transition-colors ${
            isSelected ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
          }`}
          onClick={() => onDocumentSelect(docId)}
          style={{ paddingLeft: `${depth * 24}px` }}
        >
          <span className="font-mono text-sm font-medium text-gray-900">{member.documentName}</span>
          <span className="px-1.5 py-0.5 text-xs font-medium rounded bg-gray-100 text-gray-700">
            {member.documentType}
          </span>
        </div>

        {outgoingRels.length > 0 && (
          <div className="ml-4 border-l border-gray-200 pl-2">
            {outgoingRels.map(rel => (
              <div key={rel.id} className="mb-2">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-gray-400">├─</span>
                  <span className="px-1.5 py-0.5 text-xs font-medium rounded bg-blue-100 text-blue-800">
                    {getRelationshipLabel(rel.relationshipType)}
                  </span>
                  <span className="font-mono text-gray-900">
                    {getDocumentName(rel.targetDocumentId)}
                  </span>
                  <span className={`px-1.5 py-0.5 text-xs font-medium rounded ${getStatusColor(rel.status)}`}>
                    {formatStatus(rel.status)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Document Graph</h2>
        <p className="text-sm text-gray-500 mt-1">
          Hierarchical view of document relationships within the contract family
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="mb-4 p-3 bg-gray-50 rounded border border-gray-200">
          <h3 className="font-medium text-gray-900">Contract Family: {contractFamily.name}</h3>
          <p className="text-sm text-gray-600 mt-1">
            Click on a document to select it. Click on a relationship to inspect details.
          </p>
        </div>

        <div className="space-y-2">
          {renderDocumentTree(rootMember.documentId)}
          
          {/* Render other documents not connected to root */}
          {contractFamily.members
            .filter(m => m.documentId !== rootMember.documentId)
            .map(member => {
              const allRels = getAllRelationshipsForDocument(member.documentId);
              const isTargetOnly = allRels.length > 0 && allRels.every(r => r.targetDocumentId === member.documentId);
              if (isTargetOnly) {
                return renderDocumentTree(member.documentId);
              }
              return null;
            })}
        </div>
      </div>

      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
        <strong>Note:</strong> This is a simplified hierarchical representation. A full graph visualization 
        would show all connections including cross-references. All relationships shown are mock relationships 
        for demonstration purposes only.
      </div>
    </div>
  );
}

// ===== RELATIONSHIP INSPECTOR =====

function RelationshipInspector({ 
  relationship, 
  getRelationshipLabel, 
  getDocumentName,
  onClose 
}: { 
  relationship: DocumentRelationship;
  getRelationshipLabel: (typeId: string) => string;
  getDocumentName: (docId: string) => string;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Relationship Inspector</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">SOURCE</label>
              <p className="font-mono text-sm text-gray-900">{getDocumentName(relationship.sourceDocumentId)}</p>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">RELATIONSHIP</label>
              <p className="font-medium text-gray-900">{getRelationshipLabel(relationship.relationshipType)}</p>
              <p className="text-xs text-gray-500 font-mono">{relationship.relationshipType}</p>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">TARGET</label>
              <p className="font-mono text-sm text-gray-900">{getDocumentName(relationship.targetDocumentId)}</p>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">STATUS</label>
              <span className={`inline-flex px-2 py-1 text-sm font-medium rounded ${getStatusColor(relationship.status)}`}>
                {formatStatus(relationship.status)}
              </span>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">CONFIDENCE</label>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-gray-200 rounded overflow-hidden">
                  <div 
                    className="h-full bg-blue-500" 
                    style={{ width: `${relationship.confidence * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-mono text-gray-900 w-16 text-right">
                  {(relationship.confidence * 100).toFixed(0)}%
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">EFFECTIVE FROM</label>
              <p className="font-mono text-sm text-gray-900">{relationship.effectiveFrom || '—'}</p>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">EFFECTIVE TO</label>
              <p className="font-mono text-sm text-gray-900">{relationship.effectiveTo || '—'}</p>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">CREATED AT</label>
              <p className="font-mono text-sm text-gray-900">{relationship.createdAt}</p>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">EVIDENCE</label>
              <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded border border-gray-200 font-mono">
                {relationship.evidence}
              </p>
            </div>

            {relationship.sourceClauseRef && (
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">SOURCE CLAUSE REF</label>
                <p className="font-mono text-sm text-gray-900">{relationship.sourceClauseRef}</p>
              </div>
            )}

            {relationship.targetClauseRef && (
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">TARGET CLAUSE REF</label>
                <p className="font-mono text-sm text-gray-900">{relationship.targetClauseRef}</p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-gray-200 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
            <strong>Important:</strong> This is a mock relationship for demonstration purposes only. 
            It does not represent actual extracted evidence from real documents. The actual system will 
            derive relationship instances from evidence.
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== ECOSYSTEM INVENTORY VIEW =====

function EcosystemInventoryView({ 
  contractFamily
}: { 
  contractFamily: ContractFamily;
}) {
  // Build ecosystem categories matching the specification
  const ecosystemCategories: EcosystemCategory[] = [
    {
      id: 'contractual',
      name: 'Contractual',
      description: 'Core contractual agreements governing the vendor relationship',
      expectedDocumentTypes: ['msa', 'order_form', 'sow', 'amendment', 'dpa', 'sla', 'terms_of_service', 'addendum', 'exhibit', 'schedule'],
      order: 1
    },
    {
      id: 'commercial',
      name: 'Commercial',
      description: 'Pricing, billing, and commercial terms',
      expectedDocumentTypes: ['quote', 'pricing_schedule', 'invoice', 'receipt', 'credit_note', 'purchase_order', 'payment_terms', 'fee_schedule'],
      order: 2
    },
    {
      id: 'lifecycle',
      name: 'Lifecycle',
      description: 'Renewal, termination, and lifecycle communications',
      expectedDocumentTypes: ['renewal_notice', 'cancellation_notice', 'termination_notice', 'email', 'correspondence', 'notice_of_change', 'expiration_notice'],
      order: 3
    },
    {
      id: 'operational',
      name: 'Operational',
      description: 'Delivery, acceptance, usage, and performance records',
      expectedDocumentTypes: ['acceptance_record', 'delivery_record', 'usage_record', 'performance_record', 'service_report', 'incident_report', 'uptime_report'],
      order: 4
    },
    {
      id: 'external_referenced',
      name: 'External / Referenced',
      description: 'Incorporated terms, policies, and external references',
      expectedDocumentTypes: ['incorporated_terms', 'online_terms', 'policy', 'external_schedule', 'referenced_agreement', 'third_party_terms', 'privacy_policy', 'acceptable_use_policy'],
      order: 5
    },
    {
      id: 'unknown_unclassified',
      name: 'Unknown / Unclassified',
      description: 'Documents not yet classified',
      expectedDocumentTypes: ['unknown'],
      order: 6
    }
  ];

  // Build ecosystem items from actual contract family members
  const memberDocTypes = new Set(contractFamily.members.map(m => m.documentType));

  const ecosystemItems: EcosystemItem[] = [];

  // Add found items from contract family
  contractFamily.members.forEach(member => {
    ecosystemItems.push({
      documentType: member.documentType,
      documentName: member.documentName,
      documentId: member.documentId,
      status: 'found',
      evidence: `Uploaded as ${member.documentName}`,
      foundAt: 'mock-contract-family.json'
    });
  });

  // Add expected but missing items
  ecosystemCategories.forEach(cat => {
    cat.expectedDocumentTypes.forEach(docType => {
      if (!memberDocTypes.has(docType) && docType !== 'unknown') {
        ecosystemItems.push({
          documentType: docType,
          status: 'missing',
          evidence: 'Not found in uploaded materials'
        });
      }
    });
  });

  // Add unknown items (for demonstration)
  const unknownMembers = contractFamily.members.filter(m => 
    !ecosystemCategories.slice(0, -1).some(cat => cat.expectedDocumentTypes.includes(m.documentType))
  );
  unknownMembers.forEach(member => {
    // Only add if not already added
    if (!ecosystemItems.some(item => item.documentId === member.documentId)) {
      ecosystemItems.push({
        documentType: member.documentType,
        documentName: member.documentName,
        documentId: member.documentId,
        status: 'unknown',
        evidence: 'Classification not yet established'
      });
    }
  });

  // Compute summary counts
  const foundCount = ecosystemItems.filter(i => i.status === 'found').length;
  const missingCount = ecosystemItems.filter(i => i.status === 'missing').length;
  const unknownCount = ecosystemItems.filter(i => i.status === 'unknown').length;
  const expectedCount = ecosystemCategories.slice(0, -1).reduce((sum, c) => sum + c.expectedDocumentTypes.length, 0);

  // Group items by category for display
  const itemsByCategory = ecosystemCategories.map(cat => ({
    category: cat,
    items: ecosystemItems.filter(item => 
      cat.expectedDocumentTypes.includes(item.documentType) || 
      (cat.id === 'unknown_unclassified' && item.status === 'unknown')
    )
  }));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Ecosystem Inventory</h2>
        <p className="text-sm text-gray-500 mt-1">
          Vendor/Contract Relationship Inventory — What can exist, what we found, what's missing, what's unknown
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-sm text-gray-500">Expected Document Types</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{expectedCount}</p>
          <p className="text-xs text-gray-500 mt-1">Across {ecosystemCategories.length - 1} categories</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-sm text-gray-500">Found</p>
          <p className="text-3xl font-bold text-green-600 mt-1">{foundCount}</p>
          <p className="text-xs text-gray-500 mt-1">Documents in contract family</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-sm text-gray-500">Missing</p>
          <p className="text-3xl font-bold text-yellow-600 mt-1">{missingCount}</p>
          <p className="text-xs text-gray-500 mt-1">Expected but not found</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-sm text-gray-500">Unknown</p>
          <p className="text-3xl font-bold text-gray-500 mt-1">{unknownCount}</p>
          <p className="text-xs text-gray-500 mt-1">Classification not established</p>
        </div>
      </div>

      {/* Category details */}
      <div className="space-y-6">
        {itemsByCategory.map(({ category, items }) => (
          items.length > 0 && (
            <div key={category.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{category.description}</p>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-800">
                    {items.filter(i => i.status === 'found').length} found
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-800">
                    {items.filter(i => i.status === 'missing').length} missing
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-800">
                    {items.filter(i => i.status === 'unknown').length} unknown
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="space-y-2">
                  {items.map(item => (
                    <div 
                      key={item.documentId || item.documentType} 
                      className={`flex items-center gap-4 p-3 rounded border ${
                        item.status === 'found' ? 'bg-green-50 border-green-200' :
                        item.status === 'missing' ? 'bg-yellow-50 border-yellow-200' :
                        'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <span className="font-mono text-sm text-gray-900 w-40 truncate">
                        {item.documentType}
                      </span>
                      {item.documentName && (
                        <span className="text-sm text-gray-600 w-48 truncate">
                          {item.documentName}
                        </span>
                      )}
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                        item.status === 'found' ? 'bg-green-100 text-green-800' :
                        item.status === 'missing' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {item.status.toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-500 flex-1 truncate">
                        {item.evidence}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        ))}
      </div>

      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
        <strong>Legend:</strong> 
        <span className="ml-2 px-2 py-0.5 rounded-full bg-green-100 text-green-800 text-xs">FOUND</span> = Document exists in uploaded materials
        <span className="ml-2 px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-800 text-xs">MISSING</span> = Expected document type not found
        <span className="ml-2 px-2 py-0.5 rounded-full bg-gray-100 text-gray-800 text-xs">UNKNOWN</span> = Classification not yet established
      </div>

      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
        <strong>Note:</strong> This is a mock ecosystem inventory for demonstration purposes only. 
        The actual system will derive inventory from actual uploaded documents and classification.
      </div>
    </div>
  );
}

// ===== DOCUMENT HIERARCHY VIEW (Vendor → Tool → Document Collection → Category → Subcategory → Document Type → Document) =====

function HierarchyView({ 
  contractFamily,
  ecosystemCategories
}: { 
  contractFamily: ContractFamily;
  ecosystemCategories: EcosystemCategory[];
}) {
  // Build mock vendors and tools for demonstration
  // In a real implementation, this would come from actual data
  const mockVendors: Vendor[] = [
    { id: 'vendor-acme', name: 'Acme Corp', description: 'SaaS provider' },
    { id: 'vendor-beta', name: 'Beta Systems', description: 'Infrastructure provider' }
  ];

  const mockTools: ToolProductService[] = [
    { id: 'tool-acme-saas', vendorId: 'vendor-acme', name: 'Acme SaaS Platform', type: 'service', description: 'Core SaaS offering' },
    { id: 'tool-acme-api', vendorId: 'vendor-acme', name: 'Acme API Gateway', type: 'tool', description: 'API management tool' },
    { id: 'tool-beta-cloud', vendorId: 'vendor-beta', name: 'Beta Cloud Infrastructure', type: 'product', description: 'Cloud infrastructure product' }
  ];

  const mockCollections: DocumentCollection[] = [
    { id: 'coll-acme-saas', toolId: 'tool-acme-saas', name: 'Acme SaaS Contract Documents', description: 'All documents for Acme SaaS Platform' },
    { id: 'coll-acme-api', toolId: 'tool-acme-api', name: 'Acme API Gateway Documents', description: 'All documents for Acme API Gateway' },
    { id: 'coll-beta-cloud', toolId: 'tool-beta-cloud', name: 'Beta Cloud Documents', description: 'All documents for Beta Cloud Infrastructure' }
  ];

  // Map document types from ecosystem to contract family members
  const docTypeToMembers = new Map<string, typeof contractFamily.members>();
  contractFamily.members.forEach(member => {
    if (!docTypeToMembers.has(member.documentType)) {
      docTypeToMembers.set(member.documentType, []);
    }
    docTypeToMembers.get(member.documentType)!.push(member);
  });

  // Build hierarchy tree
  const buildHierarchy = () => {
    return mockVendors.map(vendor => {
      const vendorTools = mockTools.filter(t => t.vendorId === vendor.id);
      return {
        vendor,
        tools: vendorTools.map(tool => {
          const toolCollections = mockCollections.filter(c => c.toolId === tool.id);
          return {
            tool,
            collections: toolCollections.map(collection => {
              // Build categories from ecosystem ontology
              const categories = ecosystemCategories
                .filter(cat => cat.id !== 'unknown_unclassified') // Skip unknown for main hierarchy
                .map(category => {
                  const subCategories = (category.subCategories || []).map(subCat => {
                    const documentTypes = subCat.expectedDocumentTypes.map(docType => {
                      const members = docTypeToMembers.get(docType) || [];
                      return {
                        id: docType,
                        name: docType.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
                        documents: members.map(m => ({
                          id: m.documentId,
                          name: m.documentName,
                          type: m.documentType
                        }))
                      };
                    }).filter(dt => dt.documents.length > 0);

                    if (documentTypes.length === 0) return null;

                    return {
                      id: subCat.id,
                      name: subCat.name,
                      documentTypes
                    };
                  }).filter((item): item is NonNullable<typeof item> => item !== null);

                  if (subCategories.length === 0) return null;

                  return {
                    id: category.id,
                    name: category.name,
                    subCategories
                  };
                }).filter((item): item is NonNullable<typeof item> => item !== null);

              return {
                collection,
                categories
              };
            })
          };
        })
      };
    });
  };

  const hierarchy = buildHierarchy();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Document Hierarchy</h2>
        <p className="text-sm text-gray-500 mt-1">
          Vendor → Tool/Product/Service → Document Collection → Category → Subcategory → Document Type → Documents
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <h3 className="font-medium text-gray-900">Hierarchy Browser</h3>
          <p className="text-sm text-gray-600 mt-1">
            Expand each level to see the document organization. Documents are grouped by their actual uploaded types.
          </p>
        </div>

        <div className="p-4">
          {hierarchy.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No hierarchy data available.
            </div>
          ) : (
            <div className="space-y-4">
              {hierarchy.map(vendorNode => (
                <div key={vendorNode.vendor.id} className="border border-gray-200 rounded-lg overflow-hidden">
                  <details className="group">
                    <summary className="flex items-center gap-3 p-4 bg-gray-50 border-b border-gray-200 cursor-pointer list-none hover:bg-gray-100 transition-colors">
                      <span className="text-lg font-semibold text-gray-900">{vendorNode.vendor.name}</span>
                      <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-blue-100 text-blue-800">VENDOR</span>
                      {vendorNode.vendor.description && (
                        <span className="text-sm text-gray-500 ml-auto">{vendorNode.vendor.description}</span>
                      )}
                    </summary>
                    <div className="p-4 border-l-4 border-blue-200 ml-4 space-y-4">
                      {vendorNode.tools.map(toolNode => (
                        <div key={toolNode.tool.id} className="border border-gray-200 rounded-lg overflow-hidden">
                          <details className="group">
                            <summary className="flex items-center gap-3 p-3 bg-gray-50 border-b border-gray-200 cursor-pointer list-none hover:bg-gray-100 transition-colors">
                              <span className="font-medium text-gray-900">{toolNode.tool.name}</span>
                              <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-green-100 text-green-800">
                                {toolNode.tool.type.toUpperCase()}
                              </span>
                              {toolNode.tool.description && (
                                <span className="text-sm text-gray-500 ml-auto">{toolNode.tool.description}</span>
                              )}
                            </summary>
                            <div className="p-3 border-l-4 border-green-200 ml-4 space-y-3">
                              {toolNode.collections.map(collectionNode => (
                                <div key={collectionNode.collection.id} className="border border-gray-200 rounded-lg overflow-hidden">
                                  <details className="group">
                                    <summary className="flex items-center gap-3 p-3 bg-gray-50 border-b border-gray-200 cursor-pointer list-none hover:bg-gray-100 transition-colors">
                                      <span className="font-medium text-gray-900">{collectionNode.collection.name}</span>
                                      <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-purple-100 text-purple-800">COLLECTION</span>
                                      {collectionNode.collection.description && (
                                        <span className="text-sm text-gray-500 ml-auto">{collectionNode.collection.description}</span>
                                      )}
                                    </summary>
                                    <div className="p-3 border-l-4 border-purple-200 ml-4 space-y-3">
                                      {collectionNode.categories.map(categoryNode => (
                                        <div key={categoryNode.id} className="border border-gray-200 rounded-lg overflow-hidden">
                                          <details className="group">
                                            <summary className="flex items-center gap-3 p-3 bg-gray-50 border-b border-gray-200 cursor-pointer list-none hover:bg-gray-100 transition-colors">
                                              <span className="font-medium text-gray-900">{categoryNode.name}</span>
                                              <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-orange-100 text-orange-800">CATEGORY</span>
                                            </summary>
                                            <div className="p-3 border-l-4 border-orange-200 ml-4 space-y-3">
                                              {categoryNode.subCategories.map(subCatNode => (
                                                <div key={subCatNode.id} className="border border-gray-200 rounded-lg overflow-hidden">
                                                  <details className="group">
                                                    <summary className="flex items-center gap-3 p-3 bg-gray-50 border-b border-gray-200 cursor-pointer list-none hover:bg-gray-100 transition-colors">
                                                      <span className="font-medium text-gray-900">{subCatNode.name}</span>
                                                      <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-teal-100 text-teal-800">SUBCATEGORY</span>
                                                    </summary>
                                                    <div className="p-3 border-l-4 border-teal-200 ml-4 space-y-2">
                                                      {subCatNode.documentTypes.map(docTypeNode => (
                                                        <div key={docTypeNode.id} className="border border-gray-200 rounded-lg overflow-hidden">
                                                          <details className="group">
                                                            <summary className="flex items-center gap-3 p-3 bg-gray-50 border-b border-gray-200 cursor-pointer list-none hover:bg-gray-100 transition-colors">
                                                              <span className="font-medium text-gray-900">{docTypeNode.name}</span>
                                                              <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-indigo-100 text-indigo-800">DOC TYPE</span>
                                                              <span className="text-sm text-gray-500 ml-auto">
                                                                {docTypeNode.documents.length} document(s)
                                                              </span>
                                                            </summary>
                                                            <div className="p-3 border-l-4 border-indigo-200 ml-4 space-y-2">
                                                              {docTypeNode.documents.map(doc => (
                                                                <div key={doc.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded border border-gray-200">
                                                                  <span className="font-mono text-sm text-gray-900">{doc.name}</span>
                                                                  <span className="px-1.5 py-0.5 text-xs font-medium rounded bg-gray-100 text-gray-700">
                                                                    {doc.type}
                                                                  </span>
                                                                </div>
                                                              ))}
                                                            </div>
                                                          </details>
                                                        </div>
                                                      ))}
                                                    </div>
                                                  </details>
                                                </div>
                                              ))}
                                            </div>
                                          </details>
                                        </div>
                                      ))}
                                    </div>
                                  </details>
                                </div>
                              ))}
                            </div>
                          </details>
                        </div>
                      ))}
                    </div>
                  </details>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
        <strong>Note:</strong> This hierarchy view uses mock vendor/tool/collection data for demonstration. 
        In production, vendors, tools/products/services, and document collections would be derived from 
        actual uploaded documents and user configuration. The categories, subcategories, and document types 
        come from the ecosystem ontology (data/ecosystem-ontology.json).
      </div>

      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
        <strong>Hierarchy Levels:</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>VENDOR</strong> — Company providing the service</li>
          <li><strong>TOOL / PRODUCT / SERVICE</strong> — Specific product/service from that vendor</li>
          <li><strong>DOCUMENT COLLECTION</strong> — Documents associated with that specific tool/product/service</li>
          <li><strong>CATEGORY</strong> — Broad grouping (Contractual, Commercial, Lifecycle, Operational, External/Referenced)</li>
          <li><strong>SUBCATEGORY</strong> — Narrower grouping (e.g., Governing Agreements, Billing, Renewal)</li>
          <li><strong>DOCUMENT TYPE</strong> — MSA, Order Form, SOW, Invoice, Amendment, DPA, etc.</li>
          <li><strong>DOCUMENT</strong> — Actual uploaded document/file</li>
        </ul>
      </div>
    </div>
  );
}

// ===== MAIN RELATIONSHIPS PAGE =====

export function RelationshipsPage() {
  const [relationshipsData, setRelationshipsData] = useState<RelationshipsData | null>(null);
  const [contractFamily, setContractFamily] = useState<ContractFamily | null>(null);
  const [selectedRelationship, setSelectedRelationship] = useState<DocumentRelationship | null>(null);
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'types' | 'families' | 'graph' | 'ecosystem' | 'hierarchy'>('hierarchy');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [relResponse, familyResponse] = await Promise.all([
          fetch('/data/document-relationships.json'),
          fetch('/data/mock-contract-family.json')
        ]);
        
        if (!relResponse.ok) throw new Error('Failed to load relationship types');
        if (!familyResponse.ok) throw new Error('Failed to load contract family');
        
        const relData = await relResponse.json();
        const familyData = await familyResponse.json();
        
        setRelationshipsData({
          relationshipTypes: relData.relationshipTypes,
          categories: relData.categories
        });
        setContractFamily(familyData.contractFamily);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const getRelationshipsForDocument = (docId: string, asSource: boolean = true) => {
    if (!contractFamily) return [];
    return contractFamily.relationships.filter(r => 
      asSource ? r.sourceDocumentId === docId : r.targetDocumentId === docId
    );
  };

  const getAllRelationshipsForDocument = (docId: string) => {
    if (!contractFamily) return [];
    return contractFamily.relationships.filter(r => 
      r.sourceDocumentId === docId || r.targetDocumentId === docId
    );
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-red-600">
        <p>Error loading data: {error}</p>
      </div>
    );
  }

  if (!relationshipsData || !contractFamily) {
    return (
      <div className="p-6 text-gray-600">
        <p>No data available</p>
      </div>
    );
  }

  // Build ecosystem categories for HierarchyView
  const ecosystemCategories: EcosystemCategory[] = [
    {
      id: 'contractual',
      name: 'Contractual',
      description: 'Core contractual agreements governing the vendor relationship',
      expectedDocumentTypes: ['msa', 'order_form', 'sow', 'amendment', 'dpa', 'sla', 'terms_of_service', 'addendum', 'exhibit', 'schedule'],
      order: 1,
      subCategories: [
        { id: 'governing_agreements', name: 'Governing Agreements', description: 'Master agreements, framework agreements, and primary contractual instruments', expectedDocumentTypes: ['master_services_agreement', 'framework_agreement', 'master_purchase_agreement', 'master_subscription_agreement', 'general_terms_agreement'], multipleInstancesAllowed: false },
        { id: 'transaction_commercial_agreements', name: 'Transaction / Commercial Agreements', description: 'Documents that create specific commercial transactions under the governing agreement', expectedDocumentTypes: ['order_form', 'statement_of_work', 'purchase_order', 'service_order', 'quote', 'proposal', 'change_order'], multipleInstancesAllowed: true },
        { id: 'scope_delivery', name: 'Scope / Delivery', description: 'Documents defining scope, specifications, acceptance criteria, and delivery terms', expectedDocumentTypes: ['scope_of_work', 'specifications', 'requirements_document', 'acceptance_criteria', 'delivery_schedule', 'milestone_schedule', 'functional_specifications', 'technical_specifications'], multipleInstancesAllowed: true },
        { id: 'modification', name: 'Modification', description: 'Amendments, addenda, and modifications to the contractual relationship', expectedDocumentTypes: ['amendment', 'addendum', 'supplement', 'modification_agreement', 'side_letter', 'waiver', 'consent'], multipleInstancesAllowed: true },
        { id: 'specialized_legal', name: 'Specialized Legal', description: 'Specialized legal agreements for specific domains', expectedDocumentTypes: ['data_processing_addendum', 'business_associate_agreement', 'non_disclosure_agreement', 'intellectual_property_agreement', 'escrow_agreement', 'reseller_agreement', 'referral_agreement', 'channel_partner_agreement', 'professional_services_agreement', 'maintenance_agreement', 'support_agreement'], multipleInstancesAllowed: true },
        { id: 'supporting_legal', name: 'Supporting Legal', description: 'Supporting legal documents and evidence', expectedDocumentTypes: ['certificate_of_incorporation', 'certificate_of_good_standing', 'authorization_resolution', 'power_of_attorney', 'legal_opinion', 'compliance_certificate', 'insurance_certificate', 'financial_statements'], multipleInstancesAllowed: true }
      ]
    },
    {
      id: 'commercial',
      name: 'Commercial',
      description: 'Commercial terms, pricing, ordering, billing, and payment',
      expectedDocumentTypes: ['quote', 'pricing_schedule', 'invoice', 'receipt', 'credit_note', 'purchase_order', 'payment_terms', 'fee_schedule'],
      order: 2,
      subCategories: [
        { id: 'pricing', name: 'Pricing', description: 'Pricing models, rate cards, fee schedules, and pricing mechanisms', expectedDocumentTypes: ['pricing_schedule', 'rate_card', 'fee_schedule', 'price_list', 'pricing_attachment', 'pricing_exhibit', 'discount_schedule', 'mfn_provisions', 'benchmarking_provisions'], multipleInstancesAllowed: true },
        { id: 'ordering', name: 'Ordering', description: 'Order management, quotes, proposals, and order confirmation documents', expectedDocumentTypes: ['quote', 'proposal', 'order_confirmation', 'order_acknowledgment', 'purchase_order', 'change_order', 'renewal_quote', 'upgrade_quote'], multipleInstancesAllowed: true },
        { id: 'billing', name: 'Billing', description: 'Invoicing, billing statements, and billing-related documents', expectedDocumentTypes: ['invoice', 'billing_statement', 'credit_memo', 'debit_memo', 'adjustment_invoice', 'proforma_invoice', 'recurring_invoice', 'usage_bill', 'true_up_statement'], multipleInstancesAllowed: true },
        { id: 'payment', name: 'Payment', description: 'Payment records, receipts, and payment-related evidence', expectedDocumentTypes: ['payment_receipt', 'wire_confirmation', 'ach_confirmation', 'check_copy', 'payment_schedule', 'payment_plan', 'collection_letter', 'payment_dispute'], multipleInstancesAllowed: true },
        { id: 'financial_evidence', name: 'Financial Evidence', description: 'Financial documentation supporting commercial terms', expectedDocumentTypes: ['purchase_order_history', 'spend_analysis', 'budget_approval', 'cost_allocation', 'roi_analysis', 'tco_analysis', 'financial_model', 'audit_findings'], multipleInstancesAllowed: true }
      ]
    },
    {
      id: 'lifecycle',
      name: 'Lifecycle',
      description: 'Contract lifecycle events: renewal, termination, cancellation, expiration, reinstatement',
      expectedDocumentTypes: ['renewal_notice', 'cancellation_notice', 'termination_notice', 'email', 'correspondence', 'notice_of_change', 'expiration_notice'],
      order: 3,
      subCategories: [
        { id: 'renewal', name: 'Renewal', description: 'Renewal notices, elections, and renewal-related documents', expectedDocumentTypes: ['renewal_notice', 'renewal_agreement', 'renewal_amendment', 'auto_renewal_waiver', 'renewal_negotiation', 'renewal_quote', 'non_renewal_notice'], multipleInstancesAllowed: true },
        { id: 'termination', name: 'Termination', description: 'Termination notices, agreements, and termination-related documents', expectedDocumentTypes: ['termination_notice', 'termination_agreement', 'termination_for_convenience', 'termination_for_cause', 'termination_acceptance', 'cure_notice', 'cure_response', 'termination_effective_date'], multipleInstancesAllowed: true },
        { id: 'cancellation', name: 'Cancellation', description: 'Cancellation notices and cancellation-related documents', expectedDocumentTypes: ['cancellation_notice', 'cancellation_agreement', 'cancellation_confirmation', 'order_cancellation', 'service_cancellation', 'subscription_cancellation'], multipleInstancesAllowed: true },
        { id: 'expiration', name: 'Expiration', description: 'Expiration notices and natural expiration documentation', expectedDocumentTypes: ['expiration_notice', 'expiration_confirmation', 'term_end_confirmation', 'wind_down_plan'], multipleInstancesAllowed: true },
        { id: 'reinstatement', name: 'Reinstatement', description: 'Reinstatement agreements and related documents', expectedDocumentTypes: ['reinstatement_agreement', 'reinstatement_notice', 'reinstatement_conditions', 'cure_and_reinstatement'], multipleInstancesAllowed: true }
      ]
    },
    {
      id: 'operational',
      name: 'Operational',
      description: 'Operational delivery, performance, usage, support, and compliance/audit evidence',
      expectedDocumentTypes: ['acceptance_record', 'delivery_record', 'usage_record', 'performance_record', 'service_report', 'incident_report', 'uptime_report'],
      order: 4,
      subCategories: [
        { id: 'delivery_acceptance', name: 'Delivery / Acceptance', description: 'Delivery confirmations, acceptance certificates, and acceptance-related documents', expectedDocumentTypes: ['delivery_confirmation', 'acceptance_certificate', 'acceptance_test_results', 'user_acceptance_test', 'provisional_acceptance', 'final_acceptance', 'delivery_receipt', 'installation_confirmation'], multipleInstancesAllowed: true },
        { id: 'performance', name: 'Performance', description: 'Performance reports, SLA reports, and performance-related evidence', expectedDocumentTypes: ['sla_report', 'performance_report', 'service_credit_calculation', 'downtime_log', 'incident_report', 'root_cause_analysis', 'performance_dashboard', 'kpi_report', 'service_level_report'], multipleInstancesAllowed: true },
        { id: 'usage', name: 'Usage', description: 'Usage reports, consumption data, and usage-related evidence', expectedDocumentTypes: ['usage_report', 'consumption_report', 'metering_data', 'api_usage_log', 'storage_usage', 'bandwidth_usage', 'user_count_report', 'feature_usage', 'true_up_data'], multipleInstancesAllowed: true },
        { id: 'support', name: 'Support', description: 'Support tickets, support agreements, and support-related documents', expectedDocumentTypes: ['support_ticket', 'support_agreement', 'support_plan', 'escalation_procedure', 'support_contact_list', 'support_sla', 'maintenance_window', 'release_notes', 'patch_notes', 'bug_fix_confirmation'], multipleInstancesAllowed: true },
        { id: 'compliance_audit_evidence', name: 'Compliance / Audit Evidence', description: 'Compliance certifications, audit reports, and regulatory evidence', expectedDocumentTypes: ['soc_report', 'iso_certification', 'pci_attestation', 'hipaa_compliance', 'gdpr_compliance', 'audit_report', 'penetration_test', 'vulnerability_scan', 'compliance_certificate', 'regulatory_filing', 'certification_renewal', 'attestation_letter'], multipleInstancesAllowed: true }
      ]
    },
    {
      id: 'external_referenced',
      name: 'External / Referenced',
      description: 'External documents, policies, standards, and regulatory materials incorporated by reference',
      expectedDocumentTypes: ['incorporated_terms', 'online_terms', 'policy', 'external_schedule', 'referenced_agreement', 'third_party_terms', 'privacy_policy', 'acceptable_use_policy'],
      order: 5,
      subCategories: [
        { id: 'online_terms', name: 'Online Terms', description: 'Online terms of service, terms of use, and clickwrap agreements', expectedDocumentTypes: ['terms_of_service', 'terms_of_use', 'online_terms', 'clickwrap_agreement', 'website_terms', 'platform_terms', 'api_terms'], multipleInstancesAllowed: true },
        { id: 'privacy_policy', name: 'Privacy Policy', description: 'Privacy policies, privacy notices, and data protection policies', expectedDocumentTypes: ['privacy_policy', 'privacy_notice', 'data_protection_policy', 'cookie_policy', 'privacy_shield_certification', 'standard_contractual_clauses'], multipleInstancesAllowed: true },
        { id: 'security_policy', name: 'Security Policy', description: 'Security policies, information security policies, and security documentation', expectedDocumentTypes: ['security_policy', 'information_security_policy', 'data_security_policy', 'incident_response_plan', 'business_continuity_plan', 'disaster_recovery_plan', 'security_whitepaper', 'security_questionnaire_response'], multipleInstancesAllowed: true },
        { id: 'aup', name: 'AUP', description: 'Acceptable Use Policies and fair use policies', expectedDocumentTypes: ['acceptable_use_policy', 'fair_use_policy', 'usage_policy', 'conduct_policy', 'abuse_policy'], multipleInstancesAllowed: true },
        { id: 'data_processing_terms', name: 'Data Processing Terms', description: 'Data processing agreements, addenda, and related terms', expectedDocumentTypes: ['data_processing_addendum', 'data_processing_agreement', 'data_processing_schedule', 'controller_processor_agreement', 'subprocessor_list', 'data_transfer_agreement', 'standard_contractual_clauses', 'binding_corporate_rules'], multipleInstancesAllowed: true },
        { id: 'service_description', name: 'Service Description', description: 'Service descriptions, feature lists, and service catalogs', expectedDocumentTypes: ['service_description', 'service_catalog', 'feature_list', 'product_sheet', 'datasheet', 'service_brochure', 'functional_overview', 'architecture_diagram'], multipleInstancesAllowed: true },
        { id: 'incorporated_external_documents', name: 'Incorporated External Documents', description: 'External documents incorporated by reference in the agreement', expectedDocumentTypes: ['referenced_standard', 'referenced_specification', 'referenced_regulation', 'referenced_policy_url', 'referenced_document', 'incorporated_exhibit', 'incorporated_schedule'], multipleInstancesAllowed: true },
        { id: 'external_standards_regulatory', name: 'External Standards / Regulatory Materials', description: 'External standards, regulations, and regulatory guidance documents', expectedDocumentTypes: ['iso_standard', 'nist_framework', 'regulatory_guidance', 'industry_standard', 'government_regulation', 'statutory_requirement', 'case_law', 'regulatory_interpretation'], multipleInstancesAllowed: true }
      ]
    },
    {
      id: 'unknown_unclassified',
      name: 'Unknown / Unclassified',
      description: 'Documents that cannot be classified or are not yet identified',
      expectedDocumentTypes: ['unknown'],
      order: 6,
      subCategories: [
        { id: 'unknown_document', name: 'Unknown Document', description: 'Documents whose type cannot be determined', expectedDocumentTypes: ['unclassified_document', 'unknown_document_type', 'pending_classification'], multipleInstancesAllowed: true },
        { id: 'unknown_communication', name: 'Unknown Communication', description: 'Communications whose purpose and classification are unknown', expectedDocumentTypes: ['unclassified_email', 'unclassified_letter', 'unclassified_memo', 'unclassified_notice', 'pending_review_communication'], multipleInstancesAllowed: true },
        { id: 'unknown_artifact', name: 'Unknown Artifact', description: 'Artifacts, files, or records that cannot be classified', expectedDocumentTypes: ['unclassified_file', 'unclassified_artifact', 'unclassified_record', 'pending_review_artifact'], multipleInstancesAllowed: true }
      ]
    }
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Relationships</h1>
        <p className="text-gray-600 mt-1">
          Universal Contract / Document Relationship Ontology
        </p>
      </div>

      <div className="mb-6 border-b border-gray-200">
        <nav className="flex gap-4" aria-label="Relationship views">
          <button
            onClick={() => setActiveTab('types')}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition-colors ${
              activeTab === 'types'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Relationship Types
          </button>
          <button
            onClick={() => setActiveTab('families')}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition-colors ${
              activeTab === 'families'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Contract Families
          </button>
          <button
            onClick={() => setActiveTab('graph')}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition-colors ${
              activeTab === 'graph'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Document Graph
          </button>
          <button
            onClick={() => setActiveTab('ecosystem')}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition-colors ${
              activeTab === 'ecosystem'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`} 
          >
            Ecosystem Inventory
          </button>
          <button
            onClick={() => setActiveTab('hierarchy')}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition-colors ${
              activeTab === 'hierarchy'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`} 
          >
            Document Hierarchy
          </button>
        </nav>
      </div>

      {activeTab === 'types' && (
        <RelationshipTypesView
          relationshipTypes={relationshipsData.relationshipTypes}
          categories={relationshipsData.categories}
          getCategoryName={(id) => getCategoryName(relationshipsData, id)}
        />
      )}

      {activeTab === 'families' && (
        <ContractFamiliesView
          contractFamily={contractFamily}
          getRelationshipLabel={(id) => getRelationshipLabel(relationshipsData, id)}
          getDocumentName={(id) => getDocumentName(contractFamily, id)}
          onRelationshipSelect={setSelectedRelationship}
        />
      )}

      {activeTab === 'graph' && (
        <DocumentGraphView
          contractFamily={contractFamily}
          getRelationshipLabel={(id) => getRelationshipLabel(relationshipsData, id)}
          getDocumentName={(id) => getDocumentName(contractFamily, id)}
          getRelationshipsForDocument={getRelationshipsForDocument}
          getAllRelationshipsForDocument={getAllRelationshipsForDocument}
          selectedDocumentId={selectedDocumentId}
          onDocumentSelect={setSelectedDocumentId}
        />
      )}

      {activeTab === 'ecosystem' && (
        <EcosystemInventoryView contractFamily={contractFamily} />
      )}

      {activeTab === 'hierarchy' && (
        <HierarchyView 
          contractFamily={contractFamily}
          ecosystemCategories={ecosystemCategories}
        />
      )}

      {selectedRelationship && (
        <RelationshipInspector
          relationship={selectedRelationship}
          getRelationshipLabel={(id) => getRelationshipLabel(relationshipsData, id)}
          getDocumentName={(id) => getDocumentName(contractFamily, id)}
          onClose={() => setSelectedRelationship(null)}
        />
      )}
    </div>
  );
}