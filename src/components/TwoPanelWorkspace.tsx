import { useEffect, useState } from 'react';
import type { EcosystemCategory, EcosystemSubCategory } from '../types';
import ecosystemData from '../../data/ecosystem-ontology.json';
import mockContractFamily from '../../data/mock-contract-family.json';
import { classifyDocument, getClassificationDisplay } from '../utils/documentClassification';

interface UploadedFile {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadedAt: string;
  documentId?: string;
  documentName?: string;
  documentType?: string;
  vendorId?: string;
  toolId?: string;
  documentCategory?: string;
  documentSubcategory?: string;
}

interface SkeletonNode {
  id: string;
  name: string;
  description: string;
  type: 'vendor' | 'tool' | 'collection' | 'category' | 'subcategory' | 'documentType';
  children?: SkeletonNode[];
  count?: number;
  multipleInstancesAllowed?: boolean;
  expectedDocumentTypes?: string[];
  parentId?: string;
  vendorId?: string;
  toolId?: string;
  collectionId?: string;
}

interface DumpNode {
  id: string;
  name: string;
  type: 'dump' | 'file' | 'vendor' | 'tool' | 'collection' | 'category' | 'subcategory' | 'documentType';
  children?: DumpNode[];
  count?: number;
  fileName?: string;
  fileSize?: number;
  fileType?: string;
  uploadedAt?: string;
  documentId?: string;
  documentType?: string;
  vendorId?: string;
  toolId?: string;
  collectionId?: string;
  categoryId?: string;
  subcategoryId?: string;
  status?: 'expected' | 'found' | 'missing' | 'unknown' | 'not_applicable';
  description?: string;
}

function buildSkeletonTree(categories: EcosystemCategory[]): SkeletonNode[] {
  const vendorNode: SkeletonNode = {
    id: 'vendor-root',
    name: 'VENDOR',
    description: 'Vendor/Organization',
    type: 'vendor',
    children: [{
      id: 'tool-root',
      name: 'TOOL / PRODUCT / SERVICE',
      description: 'Tool, Product, or Service',
      type: 'tool',
      children: [{
        id: 'collection-root',
        name: 'DOCUMENT COLLECTION',
        description: 'Document Collection',
        type: 'collection',
        children: categories.map(cat => buildCategoryNode(cat))
      }]
    }]
  };
  return [vendorNode];
}

function buildCategoryNode(cat: EcosystemCategory): SkeletonNode {
  const subCategoryNodes = cat.subCategories?.map(sub => buildSubCategoryNode(sub, cat.id)) || [];
  
  return {
    id: `cat-${cat.id}`,
    name: cat.name.toUpperCase(),
    description: cat.description,
    type: 'category',
    children: subCategoryNodes,
    count: subCategoryNodes.length
  };
}

function buildSubCategoryNode(sub: EcosystemSubCategory, categoryId: string): SkeletonNode {
  return {
    id: `sub-${categoryId}-${sub.id}`,
    name: sub.name,
    description: sub.description,
    type: 'subcategory',
    children: sub.expectedDocumentTypes.map(dt => ({
      id: `dt-${categoryId}-${sub.id}-${dt}`,
      name: dt.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      description: `Document type: ${dt}`,
      type: 'documentType' as const,
      count: 0,
      multipleInstancesAllowed: sub.multipleInstancesAllowed,
      expectedDocumentTypes: [dt]
    })),
    count: sub.expectedDocumentTypes.length,
    multipleInstancesAllowed: sub.multipleInstancesAllowed,
    expectedDocumentTypes: sub.expectedDocumentTypes
  };
}

function buildDumpTree(files: UploadedFile[], contractFamily: any): DumpNode[] {
  if (files.length === 0 && (!contractFamily || !contractFamily.members?.length)) {
    return [{
      id: 'uploaded-dump-root',
      name: 'UPLOADED FILES',
      type: 'dump',
      children: [{
        id: 'dump-folder',
        name: 'DUMP',
        type: 'dump',
        children: [],
        count: 0
      }],
      count: 0
    }];
  }

  if (contractFamily && contractFamily.members && contractFamily.members.length > 0) {
    return buildStructuredDumpTree(contractFamily);
  }

  const fileNodes = files.map((file, idx) => ({
    id: `file-${file.id || idx}`,
    name: file.fileName,
    type: 'file' as const,
    fileName: file.fileName,
    fileSize: file.fileSize,
    fileType: file.fileType,
    uploadedAt: file.uploadedAt,
    documentId: file.documentId,
    documentType: file.documentType
  }));

  return [{
    id: 'uploaded-dump-root',
    name: 'UPLOADED FILES',
    type: 'dump',
    children: [{
      id: 'dump-folder',
      name: 'DUMP',
      type: 'dump',
      children: fileNodes.length > 0 ? fileNodes : [{
        id: 'empty-dump',
        name: '(no files uploaded)',
        type: 'file',
        count: 0
      }],
      count: fileNodes.length
    }],
    count: fileNodes.length
  }];
}

function buildStructuredDumpTree(contractFamily: any): DumpNode[] {
  const vendorMap = new Map<string, DumpNode>();
  
  contractFamily.members.forEach((member: any) => {
    const vendorKey = 'unknown-vendor';
    const toolKey = 'unknown-tool';
    
    if (!vendorMap.has(vendorKey)) {
      vendorMap.set(vendorKey, {
        id: vendorKey,
        name: 'UNKNOWN / UNCLASSIFIED',
        type: 'vendor',
        children: []
      });
    }
    
    const vendorNode = vendorMap.get(vendorKey)!;
    if (!vendorNode.children) vendorNode.children = [];
    
    let toolNode = vendorNode.children.find(c => c.id === toolKey);
    if (!toolNode) {
      toolNode = {
        id: toolKey,
        name: 'Unknown Tool/Product/Service',
        type: 'tool',
        children: []
      };
      vendorNode.children.push(toolNode);
    }
    
    if (!toolNode.children) toolNode.children = [];
    
    toolNode.children.push({
      id: `file-${member.documentId}`,
      name: member.documentName,
      type: 'file',
      fileName: member.documentName,
      documentId: member.documentId,
      documentType: member.documentType,
      status: 'found'
    });
  });

  return [{
    id: 'uploaded-dump-root',
    name: 'UPLOADED FILES',
    type: 'dump',
    children: Array.from(vendorMap.values()),
    count: contractFamily.members.length
  }];
}

export function TwoPanelWorkspace() {
  const [skeletonTree, setSkeletonTree] = useState<SkeletonNode[]>([]);
  const [dumpTree, setDumpTree] = useState<DumpNode[]>([]);
  const [expandedSkeleton, setExpandedSkeleton] = useState<Set<string>>(new Set());
  const [expandedDump, setExpandedDump] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const ecosystem = ecosystemData.categories as EcosystemCategory[];
        const contractFamily = mockContractFamily.contractFamily;
        
        const uploadRes = await fetch('/api/uploaded-files')
          .catch(() => ({ files: [] }))
          .then(async (r) => {
            if (r instanceof Response) {
              return r.json();
            }
            return r;
          });
        
        const uploadedFiles = uploadRes.files || [];

        const skeleton = buildSkeletonTree(ecosystem);
        setSkeletonTree(skeleton);

        const dump = buildDumpTree(uploadedFiles, contractFamily);
        setDumpTree(dump);

        const firstLevelIds = skeleton.map(n => n.id);
        setExpandedSkeleton(new Set(firstLevelIds));
        
        setExpandedDump(new Set(['uploaded-dump-root']));
      } catch (err) {
        console.error('Failed to load workspace data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const toggleSkeleton = (id: string) => {
    setExpandedSkeleton(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleDump = (id: string) => {
    setExpandedDump(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAllSkeleton = () => {
    const allIds = new Set<string>();
    const collect = (nodes: SkeletonNode[]) => {
      nodes.forEach(n => {
        allIds.add(n.id);
        if (n.children) collect(n.children);
      });
    };
    collect(skeletonTree);
    setExpandedSkeleton(allIds);
  };

  const collapseAllSkeleton = () => {
    setExpandedSkeleton(new Set(['vendor-root', 'tool-root', 'collection-root']));
  };

  const expandAllDump = () => {
    const allIds = new Set<string>();
    const collect = (nodes: DumpNode[]) => {
      nodes.forEach(n => {
        allIds.add(n.id);
        if (n.children) collect(n.children);
      });
    };
    collect(dumpTree);
    setExpandedDump(allIds);
  };

  const collapseAllDump = () => {
    setExpandedDump(new Set(['uploaded-dump-root']));
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-3 border-veto-accent border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="veto-section-header border-b border-veto-border px-4 py-3 bg-veto-bg-elevated/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full">
          <div className="flex items-center gap-3">
            <h2 className="veto-panel-title">VETO SKELETON</h2>
            <span className="veto-badge veto-badge-primary">TARGET STRUCTURE</span>
          </div>
          <div className="veto-tabs veto-tabs-sm" role="tablist">
            <button onClick={expandAllSkeleton} className="veto-tab veto-tab-inactive" role="tab">Expand All</button>
            <button onClick={collapseAllSkeleton} className="veto-tab veto-tab-inactive" role="tab">Collapse All</button>
          </div>
        </div>
        <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full">
          <div className="flex items-center gap-3">
            <h2 className="veto-panel-title">UPLOADED FILE DUMP</h2>
            <span className="veto-badge veto-badge-neutral">ACTUAL MATERIAL</span>
          </div>
          <div className="veto-tabs veto-tabs-sm" role="tablist">
            <button onClick={expandAllDump} className="veto-tab veto-tab-inactive" role="tab">Expand All</button>
            <button onClick={collapseAllDump} className="veto-tab veto-tab-inactive" role="tab">Collapse All</button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-1/2 min-w-[400px] border-r border-veto-border bg-veto-bg overflow-y-auto flex flex-col">
          <div className="p-3 flex-1 overflow-y-auto">
            <SkeletonTree
              nodes={skeletonTree}
              expanded={expandedSkeleton}
              onToggle={toggleSkeleton}
              level={0}
            />
          </div>
        </aside>

        <aside className="w-1/2 min-w-[400px] bg-veto-bg overflow-y-auto flex flex-col">
          <div className="p-3 flex-1 overflow-y-auto">
            <DumpTree
              nodes={dumpTree}
              expanded={expandedDump}
              onToggle={toggleDump}
              level={0}
            />
            {dumpTree.length === 0 && (
              <div className="veto-empty h-full flex flex-col items-center justify-center">
                <svg className="veto-empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
                <p className="veto-empty-title">No uploaded files</p>
                <p className="veto-empty-description">Upload documents to see them here</p>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function SkeletonTree({
  nodes,
  expanded,
  onToggle,
  level = 0
}: {
  nodes: SkeletonNode[];
  expanded: Set<string>;
  onToggle: (id: string) => void;
  level: number;
}) {
  return (
    <ul className="veto-tree" role="tree">
      {nodes.map(node => (
        <SkeletonTreeNode
          key={node.id}
          node={node}
          expanded={expanded}
          onToggle={onToggle}
          level={level}
        />
      ))}
    </ul>
  );
}

function SkeletonTreeNode({
  node,
  expanded,
  onToggle,
  level
}: {
  node: SkeletonNode;
  expanded: Set<string>;
  onToggle: (id: string) => void;
  level: number;
}) {
  const hasChildren = node.children && node.children.length > 0;
  const isExpanded = expanded.has(node.id);
  const indent = level * 24;

  const getIcon = () => {
    switch (node.type) {
      case 'vendor': return <VendorIcon />;
      case 'tool': return <ToolIcon />;
      case 'collection': return <CollectionIcon />;
      case 'category': return <CategoryIcon />;
      case 'subcategory': return <SubCategoryIcon />;
      case 'documentType': return <DocumentTypeIcon multiple={node.multipleInstancesAllowed} />;
      default: return <DefaultIcon />;
    }
  };

  const getStatusBadge = () => {
    if (node.type === 'documentType' && node.count !== undefined) {
      return (
        <span className="veto-badge veto-badge-neutral veto-badge-sm ml-auto">
          {node.count} types
        </span>
      );
    }
    if (node.count !== undefined && node.count > 0) {
      return (
        <span className="veto-badge veto-badge-neutral veto-badge-sm ml-auto">
          {node.count}
        </span>
      );
    }
    return null;
  };

  return (
    <li className="veto-tree-node-container" style={{ paddingLeft: `${indent}px` }}>
      <div className="veto-tree-node-row">
        {hasChildren && (
          <button
            onClick={() => onToggle(node.id)}
            className="veto-tree-expand-btn"
            aria-expanded={isExpanded}
            aria-label={isExpanded ? `Collapse ${node.name}` : `Expand ${node.name}`}
          >
            <svg
              className={`veto-tree-expand ${isExpanded ? 'rotate-90' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
        {!hasChildren && <span className="veto-tree-expand-placeholder" />}

        <div className="veto-tree-node-content flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="veto-tree-icon">{getIcon()}</span>
            <div className="min-w-0">
              <span className="veto-tree-label font-medium text-veto-text-primary truncate block">{node.name}</span>
              {node.description && (
                <span className="veto-tree-description text-xs text-veto-text-muted truncate block">{node.description}</span>
              )}
            </div>
            {getStatusBadge()}
          </div>
        </div>
      </div>

      {hasChildren && isExpanded && (
        <ul className="veto-tree-children" role="group">
          {node.children!.map((child) => (
            <SkeletonTreeNode
              key={child.id}
              node={child}
              expanded={expanded}
              onToggle={onToggle}
              level={level + 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

function DumpTree({
  nodes,
  expanded,
  onToggle,
  level = 0
}: {
  nodes: DumpNode[];
  expanded: Set<string>;
  onToggle: (id: string) => void;
  level: number;
}) {
  return (
    <ul className="veto-tree" role="tree">
      {nodes.map(node => (
        <DumpTreeNode
          key={node.id}
          node={node}
          expanded={expanded}
          onToggle={onToggle}
          level={level}
        />
      ))}
    </ul>
  );
}

function DumpTreeNode({
  node,
  expanded,
  onToggle,
  level
}: {
  node: DumpNode;
  expanded: Set<string>;
  onToggle: (id: string) => void;
  level: number;
}) {
  const hasChildren = node.children && node.children.length > 0;
  const isExpanded = expanded.has(node.id);
  const indent = level * 24;

  // Classify the document if it's a file
  const classification = node.type === 'file' 
    ? classifyDocument({ documentType: node.documentType, fileName: node.fileName || node.name })
    : null;
  const classificationDisplay = classification ? getClassificationDisplay(classification) : null;

  const getIcon = () => {
    switch (node.type) {
      case 'dump': return <DumpIcon />;
      case 'file': return <FileIcon status={node.status} />;
      case 'vendor': return <VendorIcon />;
      case 'tool': return <ToolIcon />;
      case 'collection': return <CollectionIcon />;
      case 'category': return <CategoryIcon />;
      case 'subcategory': return <SubCategoryIcon />;
      case 'documentType': return <DocumentTypeIcon multiple={false} />;
      default: return <DefaultIcon />;
    }
  };

  const getStatusBadge = () => {
    if (node.type === 'file' && node.status) {
      const statusConfig = {
        found: { label: 'Found', class: 'veto-badge-success' },
        missing: { label: 'Missing', class: 'veto-badge-error' },
        expected: { label: 'Expected', class: 'veto-badge-primary' },
        unknown: { label: 'Unknown', class: 'veto-badge-neutral' },
        not_applicable: { label: 'N/A', class: 'veto-badge-neutral' }
      };
      const config = statusConfig[node.status as keyof typeof statusConfig] || statusConfig.unknown;
      return <span className={`veto-badge veto-badge-sm ${config.class}`}>{config.label}</span>;
    }
    if (node.count !== undefined && node.count > 0) {
      return (
        <span className="veto-badge veto-badge-neutral veto-badge-sm ml-auto">
          {node.count}
        </span>
      );
    }
    return null;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <li className="veto-tree-node-container" style={{ paddingLeft: `${indent}px` }}>
      <div className="veto-tree-node-row">
        {hasChildren && (
          <button
            onClick={() => onToggle(node.id)}
            className="veto-tree-expand-btn"
            aria-expanded={isExpanded}
            aria-label={isExpanded ? `Collapse ${node.name}` : `Expand ${node.name}`}
          >
            <svg
              className={`veto-tree-expand ${isExpanded ? 'rotate-90' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
        {!hasChildren && <span className="veto-tree-expand-placeholder" />}

        <div className="veto-tree-node-content flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="veto-tree-icon">{getIcon()}</span>
            <div className="min-w-0">
              <span className="veto-tree-label font-medium text-veto-text-primary truncate block">{node.name}</span>
              {(node.type === 'file' && (node.fileSize || node.fileType || node.uploadedAt)) && (
                <span className="veto-tree-meta text-xs text-veto-text-muted flex flex-wrap gap-3">
                  {node.fileSize && <span>{formatFileSize(node.fileSize)}</span>}
                  {node.fileType && <span className="font-mono">{node.fileType}</span>}
                  {node.uploadedAt && <span>{new Date(node.uploadedAt).toLocaleDateString()}</span>}
                  {node.documentType && <span className="veto-badge veto-badge-neutral veto-badge-xs font-mono">{node.documentType}</span>}
                </span>
              )}
              {classificationDisplay && (
                <span className="veto-tree-meta text-xs text-veto-text-muted flex flex-wrap gap-3">
                  <span className={`veto-badge veto-badge-xs ${
                    classification?.isClassified ? 'veto-badge-primary' : 'veto-badge-neutral'
                  }`}>
                    {classificationDisplay}
                  </span>
                </span>
              )}
              {node.type !== 'file' && node.description && (
                <span className="veto-tree-description text-xs text-veto-text-muted truncate block">{node.description}</span>
              )}
            </div>
            {getStatusBadge()}
          </div>
        </div>
      </div>

      {hasChildren && isExpanded && (
        <ul className="veto-tree-children" role="group">
          {node.children!.map((child) => (
            <DumpTreeNode
              key={child.id}
              node={child}
              expanded={expanded}
              onToggle={onToggle}
              level={level + 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

function VendorIcon() {
  return (
    <svg className="w-5 h-5 text-veto-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  );
}

function ToolIcon() {
  return (
    <svg className="w-5 h-5 text-veto-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function CollectionIcon() {
  return (
    <svg className="w-5 h-5 text-veto-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
    </svg>
  );
}

function CategoryIcon() {
  return (
    <svg className="w-5 h-5 text-veto-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
    </svg>
  );
}

function SubCategoryIcon() {
  return (
    <svg className="w-4 h-4 text-veto-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h7" />
    </svg>
  );
}

function DocumentTypeIcon({ multiple }: { multiple?: boolean }) {
  return (
    <svg className="w-4 h-4 text-veto-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      {multiple && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 9h6M9 13h6M9 17h4" />}
    </svg>
  );
}

function DumpIcon() {
  return (
    <svg className="w-5 h-5 text-veto-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 11h6M9 15h4" />
    </svg>
  );
}

function FileIcon({ status }: { status?: string }) {
  const colorMap: Record<string, string> = {
    found: 'text-veto-success',
    missing: 'text-veto-error',
    expected: 'text-veto-accent',
    unknown: 'text-veto-text-muted',
    not_applicable: 'text-veto-text-muted'
  };
  const color = colorMap[status || 'unknown'] || 'text-veto-text-muted';
  
  return (
    <svg className={`w-4 h-4 ${color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  );
}

function DefaultIcon() {
  return (
    <svg className="w-4 h-4 text-veto-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}