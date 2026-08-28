import { useEffect, useState } from 'react';
import type { EcosystemCategory } from '../types';
import { TwoPanelWorkspace } from './TwoPanelWorkspace';

// ===== TYPE DEFINITIONS =====

interface RelationshipType {
  id: string;
  name: string;
  description: string;
  category: string;
  inverseOf?: string;
  symmetric?: boolean;
  temporal?: boolean;
  transitive?: boolean;
}

interface RelationshipCategory {
  id: string;
  name: string;
  description: string;
}

interface DocumentRelationship {
  id: string;
  relationshipType: string;
  sourceDocumentId: string;
  targetDocumentId: string;
  confidence: number;
  status: 'inferred' | 'confirmed' | 'rejected';
  evidence: string;
  effectiveFrom?: string;
  createdAt: string;
}

interface ContractFamilyMember {
  documentId: string;
  documentName: string;
  documentType: string;
}

interface ContractFamily {
  id: string;
  name: string;
  description: string;
  members: ContractFamilyMember[];
  relationships: DocumentRelationship[];
}

interface RelationshipsData {
  relationshipTypes: RelationshipType[];
  categories: RelationshipCategory[];
}

// ===== UTILITY FUNCTIONS =====

const getRelationshipLabel = (data: RelationshipsData, typeId: string) => {
  const type = data.relationshipTypes.find(t => t.id === typeId);
  return type?.name || typeId;
};

const getDocumentName = (family: ContractFamily, docId: string) => {
  const doc = family.members.find(m => m.documentId === docId);
  return doc?.documentName || docId;
};

// ===== COMPONENT: RelationshipInspector =====

function RelationshipInspector({
  relationship,
  getRelationshipLabel,
  getDocumentName,
  onClose
}: {
  relationship: DocumentRelationship;
  getRelationshipLabel: (id: string) => string;
  getDocumentName: (id: string) => string;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="p-4 border-b border-veto-border flex justify-between items-start">
          <h2 className="veto-panel-title">Relationship Details</h2>
          <button onClick={onClose} className="veto-btn veto-btn-ghost veto-btn-sm" aria-label="Close">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-4 space-y-4">
          <div>
            <label className="veto-label">Type</label>
            <p className="veto-text-primary mt-1">{getRelationshipLabel(relationship.relationshipType)}</p>
            <p className="veto-text-muted text-sm mt-0.5">{relationship.relationshipType}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="veto-label">Source Document</label>
              <p className="veto-text-primary mt-1">{getDocumentName(relationship.sourceDocumentId)}</p>
              <p className="veto-text-muted text-sm mt-0.5">{relationship.sourceDocumentId}</p>
            </div>
            <div>
              <label className="veto-label">Target Document</label>
              <p className="veto-text-primary mt-1">{getDocumentName(relationship.targetDocumentId)}</p>
              <p className="veto-text-muted text-sm mt-0.5">{relationship.targetDocumentId}</p>
            </div>
          </div>
          <div>
            <label className="veto-label">Confidence</label>
            <div className="flex items-center gap-3 mt-1">
              <div className="flex-1 h-2 bg-veto-bg-elevated rounded-full overflow-hidden">
                <div 
                  className="h-full bg-veto-accent rounded-full" 
                  style={{ width: `${Math.round(relationship.confidence * 100)}%` }}
                ></div>
              </div>
              <span className="veto-text-secondary font-mono text-sm">{Math.round(relationship.confidence * 100)}%</span>
            </div>
          </div>
          <div>
            <label className="veto-label">Status</label>
            <span className={`veto-badge veto-badge-sm ${
              relationship.status === 'confirmed' ? 'veto-badge-success' :
              relationship.status === 'rejected' ? 'veto-badge-error' :
              'veto-badge-primary'
            }`}>
              {relationship.status}
            </span>
          </div>
          <div>
            <label className="veto-label">Evidence</label>
            <p className="veto-text-secondary mt-1 text-sm">{relationship.evidence}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="veto-label">Effective From</label>
              <p className="veto-text-secondary mt-1 text-sm">
                {relationship.effectiveFrom ? new Date(relationship.effectiveFrom).toLocaleDateString() : '—'}
              </p>
            </div>
            <div>
              <label className="veto-label">Created</label>
              <p className="veto-text-secondary mt-1 text-sm">
                {relationship.createdAt ? new Date(relationship.createdAt).toLocaleDateString() : '—'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== COMPONENT: RelationshipTypesView =====

function RelationshipTypesView({
  relationshipTypes,
  categories
}: {
  relationshipTypes: RelationshipType[];
  categories: RelationshipCategory[];
}) {
  
  return (
    <div className="space-y-6">
      {categories.map(category => {
        const typesInCategory = relationshipTypes.filter(t => t.category === category.id);
        if (typesInCategory.length === 0) return null;
        
        return (
          <details key={category.id} className="veto-panel" open>
            <summary className="veto-panel-header cursor-pointer flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="veto-badge veto-badge-primary">{category.name}</span>
                <span className="veto-text-muted text-sm">{typesInCategory.length} types</span>
              </div>
              <svg className="w-5 h-5 text-veto-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </summary>
            <div className="veto-panel-content p-4 space-y-3">
              {typesInCategory.map(type => (
                <div key={type.id} className="veto-panel p-4 border-l-4 border-veto-accent">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h4 className="veto-text-primary font-medium">{type.name}</h4>
                      <p className="veto-text-muted text-sm mt-1">{type.description}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {type.inverseOf && (
                          <span className="veto-badge veto-badge-neutral veto-badge-xs">Inverse: {type.inverseOf}</span>
                        )}
                        {type.symmetric && <span className="veto-badge veto-badge-success veto-badge-xs">Symmetric</span>}
                        {type.temporal && <span className="veto-badge veto-badge-primary veto-badge-xs">Temporal</span>}
                        {type.transitive && <span className="veto-badge veto-badge-neutral veto-badge-xs">Transitive</span>}
                      </div>
                    </div>
                    <span className="veto-text-muted font-mono text-xs">{type.id}</span>
                  </div>
                </div>
              ))}
            </div>
          </details>
        );
      })}
    </div>
  );
}

// ===== COMPONENT: ContractFamiliesView =====

function ContractFamiliesView({
  contractFamily,
  getRelationshipLabel,
  getDocumentName,
  onRelationshipSelect
}: {
  contractFamily: ContractFamily;
  getRelationshipLabel: (id: string) => string;
  getDocumentName: (id: string) => string;
  onRelationshipSelect: (rel: DocumentRelationship) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="veto-panel p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="veto-panel-title">{contractFamily.name}</h2>
            <p className="veto-text-muted text-sm">{contractFamily.description}</p>
          </div>
          <span className="veto-badge veto-badge-primary">{contractFamily.members.length} documents</span>
        </div>
        
        <div className="space-y-2">
          {contractFamily.members.map(member => (
            <div key={member.documentId} className="veto-panel p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="veto-badge veto-badge-neutral veto-badge-sm font-mono">{member.documentType}</span>
                <span className="veto-text-primary font-medium">{member.documentName}</span>
                <span className="veto-text-muted text-sm font-mono">{member.documentId}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="veto-panel p-4">
        <h3 className="veto-panel-title mb-4">Relationships ({contractFamily.relationships.length})</h3>
        <div className="space-y-2 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-veto-border text-left text-veto-text-muted">
                <th className="pb-2 pr-4 font-medium">Type</th>
                <th className="pb-2 pr-4 font-medium">Source → Target</th>
                <th className="pb-2 pr-4 font-medium">Confidence</th>
                <th className="pb-2 pr-4 font-medium">Status</th>
                <th className="pb-2 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {contractFamily.relationships.map(rel => (
                <tr key={rel.id} className="border-b border-veto-border/50 hover:bg-veto-bg-elevated/50 cursor-pointer" onClick={() => onRelationshipSelect(rel)}>
                  <td className="py-2 pr-4">
                    <span className="veto-badge veto-badge-primary veto-badge-xs">{getRelationshipLabel(rel.relationshipType)}</span>
                  </td>
                  <td className="py-2 pr-4 veto-text-secondary">
                    {getDocumentName(rel.sourceDocumentId)} → {getDocumentName(rel.targetDocumentId)}
                  </td>
                  <td className="py-2 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-veto-bg-elevated rounded-full overflow-hidden max-w-xs">
                        <div 
                          className="h-full bg-veto-accent rounded-full" 
                          style={{ width: `${Math.round(rel.confidence * 100)}%` }}
                        ></div>
                      </div>
                      <span className="veto-text-muted font-mono text-xs">{Math.round(rel.confidence * 100)}%</span>
                    </div>
                  </td>
                  <td className="py-2 pr-4">
                    <span className={`veto-badge veto-badge-sm ${
                      rel.status === 'confirmed' ? 'veto-badge-success' :
                      rel.status === 'rejected' ? 'veto-badge-error' :
                      'veto-badge-primary'
                    }`}>
                      {rel.status}
                    </span>
                  </td>
                  <td className="py-2">
                    <button className="veto-btn veto-btn-ghost veto-btn-sm" onClick={(e) => { e.stopPropagation(); onRelationshipSelect(rel); }}>
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ===== COMPONENT: DocumentGraphView =====

function DocumentGraphView({
  contractFamily,
  getRelationshipLabel,
  getDocumentName,
  getAllRelationshipsForDocument,
  selectedDocumentId,
  onDocumentSelect
}: {
  contractFamily: ContractFamily;
  getRelationshipLabel: (id: string) => string;
  getDocumentName: (id: string) => string;
  getAllRelationshipsForDocument: (docId: string) => DocumentRelationship[];
  selectedDocumentId: string | null;
  onDocumentSelect: (id: string | null) => void;
}) {
  const getConnectedDocs = (docId: string) => {
    const rels = getAllRelationshipsForDocument(docId);
    return new Set(rels.flatMap(r => [r.sourceDocumentId, r.targetDocumentId]));
  };

  return (
    <div className="space-y-4">
      <div className="veto-panel p-4">
        <h3 className="veto-panel-title mb-4">Document Relationship Graph</h3>
        <p className="veto-text-muted text-sm mb-4">
          Click a document to highlight its connections. {contractFamily.members.length} documents, {contractFamily.relationships.length} relationships.
        </p>
        
        <div className="flex flex-wrap gap-2">
          {contractFamily.members.map(member => {
            const isSelected = selectedDocumentId === member.documentId;
            const connected = selectedDocumentId ? getConnectedDocs(selectedDocumentId).has(member.documentId) : false;
            
            return (
              <button
                key={member.documentId}
                onClick={() => onDocumentSelect(isSelected ? null : member.documentId)}
                className={`veto-btn veto-btn-sm transition-all ${
                  isSelected 
                    ? 'veto-btn-primary ring-2 ring-veto-accent ring-offset-2'
                    : connected 
                      ? 'veto-btn-secondary ring-1 ring-veto-accent/50'
                      : 'veto-btn-ghost opacity-50'
                }`}
              >
                <span className="font-mono text-xs mr-1">{member.documentType}</span>
                {member.documentName}
              </button>
            );
          })}
        </div>
      </div>

      {selectedDocumentId && (
        <div className="veto-panel p-4">
          <h4 className="veto-panel-title mb-4">Connections for: {getDocumentName(selectedDocumentId)}</h4>
          <div className="space-y-2">
            {getAllRelationshipsForDocument(selectedDocumentId).map(rel => {
              const isSource = rel.sourceDocumentId === selectedDocumentId;
              const otherDocId = isSource ? rel.targetDocumentId : rel.sourceDocumentId;
              const otherDocName = getDocumentName(otherDocId);
              
              return (
                <div key={rel.id} className="veto-panel p-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`veto-badge veto-badge-sm ${
                      isSource ? 'veto-badge-primary' : 'veto-badge-neutral'
                    }`}>
                      {isSource ? '→' : '←'} {getRelationshipLabel(rel.relationshipType)}
                    </span>
                    <span className="veto-text-primary font-medium">{otherDocName}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="veto-text-muted font-mono">{Math.round(rel.confidence * 100)}%</span>
                    <span className={`veto-badge veto-badge-xs ${
                      rel.status === 'confirmed' ? 'veto-badge-success' :
                      rel.status === 'rejected' ? 'veto-badge-error' :
                      'veto-badge-primary'
                    }`}>
                      {rel.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ===== COMPONENT: EcosystemInventoryView =====

function EcosystemInventoryView({ contractFamily }: { contractFamily: ContractFamily }) {
  const docTypes = [...new Set(contractFamily.members.map(m => m.documentType))].sort();
  
  return (
    <div className="space-y-6">
      <div className="veto-panel p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="veto-panel-title">Ecosystem Inventory</h3>
          <span className="veto-badge veto-badge-primary">{contractFamily.members.length} documents</span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {docTypes.map(type => {
            const count = contractFamily.members.filter(m => m.documentType === type).length;
            const docs = contractFamily.members.filter(m => m.documentType === type);
            
            return (
              <details key={type} className="veto-panel p-4" open>
                <summary className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-3">
                    <span className="veto-badge veto-badge-neutral font-mono">{type}</span>
                    <span className="veto-text-primary font-medium capitalize">{type.replace(/_/g, ' ')}</span>
                  </div>
                  <span className="veto-badge veto-badge-primary">{count}</span>
                </summary>
                <div className="mt-3 space-y-2 border-l-2 border-veto-border pl-3">
                  {docs.map(doc => (
                    <div key={doc.documentId} className="flex items-center gap-2 text-sm">
                      <span className="veto-text-muted font-mono">{doc.documentId}</span>
                      <span className="veto-text-secondary">{doc.documentName}</span>
                    </div>
                  ))}
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ===== COMPONENT: HierarchyView =====

function HierarchyView({ 
  contractFamily, 
  ecosystemCategories 
}: { 
  contractFamily: ContractFamily;
  ecosystemCategories: EcosystemCategory[];
}) {
  const mockVendors = [
    {
      id: 'vendor-acme',
      name: 'Acme Corporation',
      tools: [
        {
          id: 'tool-saas',
          name: 'Acme SaaS Platform',
          type: 'service',
          collections: [
            {
              id: 'coll-primary',
              name: 'Primary Contract Collection',
              documents: contractFamily.members
            }
          ]
        }
      ]
    }
  ];

  const buildHierarchy = () => {
    return mockVendors.map(vendor => ({
      ...vendor,
      tools: vendor.tools.map(tool => ({
        ...tool,
        collections: tool.collections.map(collection => ({
          ...collection,
          categories: ecosystemCategories.map(cat => {
            const subCatsWithDocs = (cat.subCategories || []).map(subCat => {
              const matchingDocs = collection.documents.filter(doc => 
                subCat.expectedDocumentTypes.includes(doc.documentType)
              );
              
              if (matchingDocs.length === 0 && !subCat.expectedDocumentTypes.includes('unknown')) {
                return null;
              }
              
              return {
                ...subCat,
                documents: matchingDocs.length > 0 ? matchingDocs : 
                  (subCat.expectedDocumentTypes.includes('unknown') ? collection.documents.filter(doc => 
                    !ecosystemCategories.flatMap(c => c.subCategories?.flatMap(s => s.expectedDocumentTypes) || []).includes(doc.documentType)
                  ) : [])
              };
            }).filter((subCat): subCat is NonNullable<typeof subCat> => subCat !== null);
            
            return {
              ...cat,
              subCategories: subCatsWithDocs
            };
          })
        }))
      }))
    }));
  };

  const hierarchy = buildHierarchy();

  return (
    <div className="space-y-6">
      <div className="veto-panel p-4">
        <h3 className="veto-panel-title mb-4">Document Hierarchy</h3>
        <p className="veto-text-muted text-sm mb-4">
          Hierarchical view: Vendor → Tool/Product/Service → Document Collection → Category → Subcategory → Document Type → Documents
        </p>
        
        <div className="space-y-4">
          {hierarchy.map(vendor => (
            <details key={vendor.id} className="veto-panel p-4" open>
              <summary className="flex items-center gap-3 cursor-pointer veto-text-primary font-medium">
                <span className="veto-badge veto-badge-primary">VENDOR</span>
                {vendor.name}
                <span className="veto-text-muted text-sm ml-auto">({vendor.tools.length} tools)</span>
              </summary>
              <div className="mt-4 ml-6 space-y-4 border-l-2 border-veto-border">
                {vendor.tools.map(tool => (
                  <details key={tool.id} className="veto-panel p-4" open>
                    <summary className="flex items-center gap-3 cursor-pointer veto-text-primary font-medium">
                      <span className="veto-badge veto-badge-neutral">TOOL / PRODUCT / SERVICE</span>
                      {tool.name} <span className="veto-text-muted text-sm">({tool.type})</span>
                      <span className="veto-text-muted text-sm ml-auto">({tool.collections.length} collections)</span>
                    </summary>
                    <div className="mt-4 ml-6 space-y-4 border-l-2 border-veto-border">
                      {tool.collections.map(collection => (
                        <details key={collection.id} className="veto-panel p-4" open>
                          <summary className="flex items-center gap-3 cursor-pointer veto-text-primary font-medium">
                            <span className="veto-badge veto-badge-neutral">DOCUMENT COLLECTION</span>
                            {collection.name}
                            <span className="veto-text-muted text-sm ml-auto">({collection.documents.length} docs)</span>
                          </summary>
                          <div className="mt-4 ml-6 space-y-4 border-l-2 border-veto-border">
                            {collection.categories.map(cat => (
                              <details key={cat.id} className="veto-panel p-4" open>
                                <summary className="flex items-center gap-3 cursor-pointer veto-text-primary font-medium">
                                  <span className="veto-badge veto-badge-neutral">{cat.name.toUpperCase()}</span>
                                  <span className="veto-text-muted text-sm ml-auto">({cat.subCategories?.filter(s => s.documents?.length > 0).length || 0} subcategories with docs)</span>
                                </summary>
                                <div className="mt-4 ml-6 space-y-3 border-l-2 border-veto-border">
                                  {cat.subCategories?.map(subCat => (
                                    <details key={subCat.id} className="veto-panel p-3" open>
                                      <summary className="flex items-center gap-3 cursor-pointer veto-text-secondary font-medium">
                                        <span className="veto-badge veto-badge-neutral veto-badge-xs">{subCat.name}</span>
                                        <span className="veto-text-muted text-sm ml-auto">({subCat.documents?.length || 0} docs)</span>
                                      </summary>
                                      <div className="mt-3 ml-6 space-y-2 border-l-2 border-veto-border pl-3">
                                        {subCat.documents?.length > 0 ? (
                                          subCat.documents.map(doc => (
                                            <div key={doc.documentId} className="flex items-center gap-3 p-2 bg-veto-bg-elevated/50 rounded border border-veto-border">
                                              <span className="veto-text-primary font-mono text-sm">{doc.documentName}</span>
                                              <span className="veto-badge veto-badge-neutral veto-badge-xs font-mono">{doc.documentType}</span>
                                            </div>
                                          ))
                                        ) : (
                                          <div className="text-veto-text-muted text-sm italic p-2">
                                            No documents of this type
                                          </div>
                                        )}
                                      </div>
                                    </details>
                                  ))}
                                </div>
                              </details>
                            ))}
                          </div>
                        </details>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>

      <div className="veto-panel p-4 border border-veto-warning/30 bg-veto-warning/5">
        <strong className="veto-text-warning">Note:</strong> This hierarchy view uses mock vendor/tool/collection data for demonstration. 
        In production, vendors, tools/products/services, and document collections would be derived from 
        actual uploaded documents and user configuration. The categories, subcategories, and document types 
        come from the ecosystem ontology (data/ecosystem-ontology.json).
      </div>

      <div className="veto-panel p-4 border border-veto-accent/30 bg-veto-accent/5">
        <strong className="veto-text-accent">Hierarchy Levels:</strong>
        <ul className="list-disc list-inside mt-2 space-y-1 veto-text-secondary text-sm">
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
  const [activeTab, setActiveTab] = useState<'workspace' | 'types' | 'families' | 'graph' | 'ecosystem' | 'hierarchy'>('workspace');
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
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-veto-accent border-t-transparent"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 veto-panel">
        <div className="flex items-center gap-3 text-veto-error">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <p>Error loading data: {error}</p>
        </div>
      </div>
    );
  }

  if (!relationshipsData || !contractFamily) {
    return (
      <div className="p-6 veto-panel">
        <p className="veto-text-muted">No data available</p>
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
    <div className="p-6 h-full flex flex-col">
      <div className="mb-6">
        <h1 className="veto-page-title">Relationships</h1>
        <p className="veto-text-muted mt-1">
          Universal Contract / Document Relationship Ontology
        </p>
      </div>

      <div className="mb-4 border-b border-veto-border">
        <nav className="flex gap-1" aria-label="Relationship views" role="tablist">
          <button
            onClick={() => setActiveTab('workspace')}
            className={`veto-tab ${activeTab === 'workspace' ? 'veto-tab-active' : 'veto-tab-inactive'}`}
            role="tab"
            aria-selected={activeTab === 'workspace'}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Workspace
          </button>
          <button
            onClick={() => setActiveTab('types')}
            className={`veto-tab ${activeTab === 'types' ? 'veto-tab-active' : 'veto-tab-inactive'}`}
            role="tab"
            aria-selected={activeTab === 'types'}
          >
            Relationship Types
          </button>
          <button
            onClick={() => setActiveTab('families')}
            className={`veto-tab ${activeTab === 'families' ? 'veto-tab-active' : 'veto-tab-inactive'}`}
            role="tab"
            aria-selected={activeTab === 'families'}
          >
            Contract Families
          </button>
          <button
            onClick={() => setActiveTab('graph')}
            className={`veto-tab ${activeTab === 'graph' ? 'veto-tab-active' : 'veto-tab-inactive'}`}
            role="tab"
            aria-selected={activeTab === 'graph'}
          >
            Document Graph
          </button>
          <button
            onClick={() => setActiveTab('ecosystem')}
            className={`veto-tab ${activeTab === 'ecosystem' ? 'veto-tab-active' : 'veto-tab-inactive'}`}
            role="tab"
            aria-selected={activeTab === 'ecosystem'}
          >
            Ecosystem Inventory
          </button>
          <button
            onClick={() => setActiveTab('hierarchy')}
            className={`veto-tab ${activeTab === 'hierarchy' ? 'veto-tab-active' : 'veto-tab-inactive'}`}
            role="tab"
            aria-selected={activeTab === 'hierarchy'}
          >
            Document Hierarchy
          </button>
        </nav>
      </div>

      <div className="flex-1 overflow-hidden">
        {activeTab === 'workspace' && (
          <TwoPanelWorkspace />
        )}

        {activeTab === 'types' && (
          <RelationshipTypesView
            relationshipTypes={relationshipsData.relationshipTypes}
            categories={relationshipsData.categories}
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
      </div>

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