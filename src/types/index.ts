export interface DocumentType {
  id: string;
  name: string;
  aliases: string[];
  description: string;
}

export interface OntologyCategory {
  id: string;
  name: string;
  description: string;
  documentTypes: DocumentType[];
}

export interface DocumentOntology {
  version: string;
  categories: OntologyCategory[];
}

export interface Vendor {
  id: string;
  name: string;
  description?: string;
}

export interface ToolProductService {
  id: string;
  vendorId: string;
  name: string;
  description?: string;
  type: 'tool' | 'product' | 'service';
}

export interface DocumentCollection {
  id: string;
  toolId: string;
  name: string;
  description?: string;
}

export interface DocumentRecord {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  status: 'pending' | 'uploaded' | 'error' | 'parsed';
  uploadedAt: Date;
  documentId?: string;
  documentName?: string;
  documentType?: string;
  vendorId?: string;
  toolId?: string;
  documentCategory?: string;
  documentSubcategory?: string;

  // Document parsing fields (added for Docling integration)
  isParsed?: boolean;
  parseStatus?: 'pending' | 'processing' | 'success' | 'partial' | 'error';
  parseError?: string;
  structuredDocumentId?: string;
  parsedAt?: Date;
}

export interface Question {
  id: string;
  domain: string;
  question: string;
  description: string;
  status: string;
  requiredEvidence: string[];
  conflictChecks: string[];
  determinationType: string;
}

export interface QuestionDomain {
  id: string;
  name: string;
  description: string;
  questions: Question[];
}

export interface QuestionRegistry {
  version: string;
  domains: QuestionDomain[];
}

export interface RelationshipType {
  id: string;
  label: string;
  description: string;
  sourceTypes: string[];
  targetTypes: string[];
  directional: boolean;
  material: boolean;
  category: string;
}

export interface RelationshipCategory {
  id: string;
  name: string;
  description: string;
}

export interface DocumentRelationships {
  version: string;
  relationshipTypes: RelationshipType[];
  categories: RelationshipCategory[];
}

export type RelationshipStatus = 'asserted' | 'established' | 'inferred' | 'uncertain' | 'disputed';

export interface DocumentRelationship {
  id: string;
  relationshipType: string;
  sourceDocumentId: string;
  targetDocumentId: string;
  confidence: number;
  status: RelationshipStatus;
  evidence: string;
  effectiveFrom?: string;
  effectiveTo?: string;
  createdAt: string;
  sourceClauseRef?: string;
  targetClauseRef?: string;
}

export interface ContractFamilyMember {
  documentId: string;
  documentName: string;
  documentType: string;
}

export interface ContractFamily {
  id: string;
  name: string;
  description: string;
  members: ContractFamilyMember[];
  relationships: DocumentRelationship[];
}

export interface PriorityQuestion {
  id: string;
  question: string;
  category: string;
  priority: number;
  description: string;
  relatedMasterQuestionIds: string[];
  requiredEvidence: string[];
  possibleEvidenceSources: string[];
  determinationType: string;
  consequenceCategories?: string[];
  ambiguityHandling?: string;
  userAction?: string;
}

export interface PriorityQuestionCategory {
  id: string;
  name: string;
  description: string;
  order: number;
}

export interface PriorityQuestionRegistry {
  version: string;
  description: string;
  lastUpdated: string;
  questions: PriorityQuestion[];
  categories: PriorityQuestionCategory[];
}

export interface EcosystemSubCategory {
  id: string;
  name: string;
  description: string;
  expectedDocumentTypes: string[];
  multipleInstancesAllowed: boolean;
}

export interface EcosystemCategory {
  id: string;
  name: string;
  description: string;
  expectedDocumentTypes: string[];
  order: number;
  subCategories?: EcosystemSubCategory[];
}

export interface EcosystemItem {
  documentType: string;
  documentName?: string;
  documentId?: string;
  status: 'expected' | 'found' | 'missing' | 'unknown' | 'not_applicable';
  evidence?: string;
  foundAt?: string;
}

export interface EcosystemInventory {
  contractFamilyId: string;
  vendorName: string;
  categories: EcosystemCategory[];
  items: EcosystemItem[];
}

export type Page = 'upload' | 'ontology' | 'relationships' | 'questions';

// Re-export answer schemas
export type {
  AnswerState,
  Evidence,
  MonetaryValue,
  DurationValue,
  DateValue,
  Party,
  Condition,
  Exception,
  Consequence,
  Trigger,
  BaseAnswer,
  InventoryAnswer,
  InventoryItem,
  StatusAnswer,
  StatusItem,
  DateAnswer,
  BooleanAnswer,
  PeriodAnswer,
  ConsequenceAnswer,
  LegalAnswer,
  PriorityQuestionAnswer,
  // New contractual answer types
  TerminationRightsAnswer,
  TerminationNoticePeriodAnswer,
  TerminationProcedureAnswer,
  TerminationConsequencesAnswer,
  RenewalTermsAnswer,
  NoticeRequirementsAnswer,
  LiabilityAnswer,
  IndemnificationAnswer,
  InsuranceAnswer,
  SubcontractingAssignmentAnswer,
  ForceMajeureAnswer,
  WarrantiesAnswer,
  DataReturnAnswer,
  ExclusivityAnswer,
  FeeAnswer,
  DerivedFinancialAnswer,
  // Supporting types
  PostTerminationObligation,
  SurvivalProvision,
  FinancialConsequence,
  NonFinancialConsequence,
  NoticeDetails,
  LiabilityCap,
  CarveOut,
  LiabilityExclusion,
  IndemnityObligation,
  DefenseControl,
  SettlementRights,
  IndemnificationProcedure,
  InsurancePolicy,
  AssignmentException,
  FlowDownRequirement,
  ForceMajeureEvent,
  SuspensionRight,
  TerminationRight,
  Warranty,
  Disclaimer,
  FeeItem,
  MinimumCommitment,
  PriceIncreaseTerms,
  PriceChange,
  TaxTreatment,
  LateFeeTerms,
} from './answerSchemas';

export {
  QUESTION_SCHEMA_MAP,
  SCHEMA_PATTERNS,
  getAnswerSchemaType,
  supportsMultipleValues,
  getAllPriorityQuestionIds,
  verifyQuestionMapping,
} from './answerSchemas';

// Re-export validation utilities
export type { ValidationResult } from '../utils/answerValidation';
export {
  validateAnswer,
  validateAnswers,
  isAnswerVerified,
  getMappedQuestionIds,
  getUnmappedQuestionIds,
} from '../utils/answerValidation';
