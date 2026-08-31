/**
 * VETO Answer Schemas
 *
 * Structured answer types for each atomic question in the VETO questionnaire.
 * Each answer type corresponds to a specific determination type.
 *
 * Key principles:
 * - Every FOUND answer MUST have evidence
 * - Answer states: FOUND, NOT_FOUND, AMBIGUOUS, CONFLICTED
 * - Answers preserve factual structure, not just summary strings
 * - Conditions, exceptions, carve-outs are preserved
 * - Derived answers identify their source inputs
 * - Multi-document evidence is supported
 */

// ============================================
// BASE VALUE TYPES
// ============================================

export interface Evidence {
  documentRecordId: string;
  structuredDocumentId: string;
  elementId: string;
  pageNumber: number;
  sectionPath?: string;
  sourceText: string;
  charStart?: number;
  charEnd?: number;
  bbox?: {
    l: number;
    t: number;
    r: number;
    b: number;
    coordSystem: 'normalized' | 'points';
  };
  readingOrder: number;
}

export interface Party {
  name: string;
  role?: string;
  entityType?: 'individual' | 'corporation' | 'llc' | 'partnership' | 'government' | 'other';
  jurisdiction?: string;
  address?: string;
  signatory?: string;
  title?: string;
}

export interface MonetaryValue {
  amount: number;
  currency: string;
}

export interface DurationValue {
  value: number;
  unit: 'days' | 'weeks' | 'months' | 'years' | 'business-days' | 'custom';
  customUnit?: string;
}

export interface DateValue {
  date: string; // ISO 8601 format
  precision: 'day' | 'month' | 'year' | 'exact';
}

export interface Condition {
  description: string;
  evidence: Evidence[];
}

export interface Exception {
  description: string;
  evidence: Evidence[];
}

// ============================================
// SUPPORTING TYPES (for complex answers)
// ============================================

export interface Consequence {
  type: string;
  description: string;
  amount?: MonetaryValue;
  conditions?: Condition[];
  evidence: Evidence[];
}

export interface Trigger {
  description: string;
  evidence: Evidence[];
}

export interface InventoryItem {
  name: string;
  description?: string;
  category?: string;
  documentRecordId: string;
  evidence: Evidence[];
  [key: string]: any;
}

export interface StatusItem {
  name: string;
  description?: string;
  status?: string;
  evidence: Evidence[];
}

export interface ProcedureStep {
  step: number;
  description: string;
  timeframe?: DurationValue;
  evidence: Evidence[];
}

export interface FinancialItem {
  name: string;
  amount: MonetaryValue;
  frequency?: string;
  basis?: string;
  payer?: Party;
  payee?: Party;
  conditions?: Condition[];
  evidence: Evidence[];
}

export interface PaymentEvidenceItem {
  description: string;
  evidence: Evidence[];
}

export interface ConsistencyFinding {
  finding: string;
  severity: 'info' | 'warning' | 'error';
  evidence: Evidence[];
}

export interface SummaryCategory {
  name: string;
  items: SummaryItem[];
}

export interface SummaryItem {
  label: string;
  value: string;
  evidence: Evidence[];
}

export interface ComparisonValue {
  aspect: string;
  initialTerm: string;
  renewalTerm: string;
  areDifferent: boolean;
  evidence: Evidence[];
}

export interface ConflictProvision {
  provision: string;
  documentRecordId: string;
  value: string;
  evidence: Evidence[];
}

export interface PrecedenceItem {
  higherPriority: string;
  lowerPriority: string;
  evidence: Evidence[];
}

export interface AmbiguityItem {
  alternatives: string[];
  evidence: Evidence[];
}

export interface GapItem {
  provision: string;
  missing: string;
  evidence: Evidence[];
}

export interface GuidanceSource {
  source: string;
  description: string;
  evidence: Evidence[];
}

export interface ActionItem {
  action: string;
  responsibleParty?: Party;
  deadline?: DurationValue | DateValue;
  evidence: Evidence[];
}

export interface ValidationItem {
  check: string;
  passed: boolean;
  evidence: Evidence[];
}

export interface InterpretiveProvision {
  provision: string;
  interpretation: string;
  confidence: number;
  evidence: Evidence[];
}

// Supporting types for specific contractual areas
export interface PostTerminationObligation {
  type: 'data-return' | 'transition-assistance' | 'confidentiality' | 'ip-license-termination' | 'custom';
  customType?: string;
  description: string;
  deadline?: DurationValue | DateValue;
  evidence: Evidence[];
}

export interface SurvivalProvision {
  provisionName: string;
  survivalDuration?: DurationValue;
  description: string;
  evidence: Evidence[];
}

export interface FinancialConsequence {
  type: 'accrued-payments' | 'prepaid-refund' | 'termination-fee' | 'liquidated-damages' | 'custom';
  customType?: string;
  description: string;
  amount?: MonetaryValue;
  calculationMethod?: string;
  conditions?: Condition[];
  evidence: Evidence[];
}

export interface NonFinancialConsequence {
  type: 'data-return' | 'transition-assistance' | 'confidentiality' | 'ip-license-termination' | 'custom';
  customType?: string;
  description: string;
  deadline?: DurationValue | DateValue;
  evidence: Evidence[];
}

export interface NoticeDetails {
  method?: string;
  address?: string;
  attention?: string;
  email?: string;
  deemedReceived?: string;
  evidence: Evidence[];
}

export interface LiabilityCap {
  name: string;
  description: string;
  amount: MonetaryValue;
  calculationBasis: 'contract-value' | 'fees-paid' | 'fees-payable' | 'annual-fees' | 'fixed-amount' | 'custom';
  customBasis?: string;
  liableParty: Party;
  protectedParty: Party;
  liabilityTypes: string[];
  evidence: Evidence[];
}

export interface CarveOut {
  liabilityType: string;
  description: string;
  evidence: Evidence[];
}

export interface LiabilityExclusion {
  exclusionType: string;
  description: string;
  evidence: Evidence[];
}

export interface IndemnityObligation {
  indemnifyingParty: Party;
  indemnifiedParty: Party;
  trigger: Trigger;
  coveredClaims: string[];
  ipClaimsCovered?: boolean;
  thirdPartyClaimsCovered?: boolean;
  procedure?: {
    description: string;
    defenseControl?: 'indemnitor' | 'indemnitee' | 'joint';
    settlementRestrictions?: string[];
    evidence: Evidence[];
  };
  limitations?: Array<{
    description: string;
    evidence: Evidence[];
  }>;
  survivesTermination?: boolean;
  evidence: Evidence[];
}

export interface DefenseControl {
  control: 'indemnitor' | 'indemnitee' | 'joint';
  evidence: Evidence[];
}

export interface SettlementRights {
  restrictions: string[];
  evidence: Evidence[];
}

export interface IndemnificationProcedure {
  description: string;
  defenseControl?: 'indemnitor' | 'indemnitee' | 'joint';
  settlementRestrictions?: string[];
  evidence: Evidence[];
}

export interface InsurancePolicy {
  policyType: string;
  coverageLimit: MonetaryValue;
  limitType: 'per-occurrence' | 'aggregate' | 'per-claim' | 'custom';
  customLimitType?: string;
  maintainingParty: Party;
  additionalInsuredRequired?: boolean;
  additionalInsuredParty?: Party;
  waiverOfSubrogation?: boolean;
  evidenceRequired?: boolean;
  evidenceDeadline?: DurationValue | DateValue;
  evidence: Evidence[];
}

export interface AssignmentException {
  description: string;
  appliesTo: 'customer' | 'vendor' | 'both';
  evidence: Evidence[];
}

export interface FlowDownRequirement {
  description: string;
  evidence: Evidence[];
}

export interface ForceMajeureEvent {
  event: string;
  evidence: Evidence[];
}

export interface SuspensionRight {
  description: string;
  evidence: Evidence[];
}

export interface TerminationRight {
  permitted: boolean;
  terminatingParty: Party;
  terminationType: 'convenience' | 'cause' | 'insolvency' | 'change-of-control' | 'force-majeure' | 'material-breach' | 'other';
  customTerminationType?: string;
  trigger?: Trigger;
  noticeRequired: boolean;
  noticePeriod?: DurationValue;
  noticeForm?: string;
  noticeRecipient?: Party;
  cureRequired: boolean;
  curePeriod?: DurationValue;
  immediateTerminationPermitted?: boolean;
  conditions?: Condition[];
  exceptions?: Exception[];
  rationale?: string;
  evidence: Evidence[];
}

export interface Warranty {
  warrantingParty: Party;
  description: string;
  duration?: DurationValue;
  evidence: Evidence[];
}

export interface Disclaimer {
  description: string;
  evidence: Evidence[];
}

export interface FeeItem {
  name: string;
  description?: string;
  amount: MonetaryValue;
  frequency?: 'monthly' | 'quarterly' | 'annually' | 'one-time' | 'usage-based' | 'milestone' | 'custom';
  customFrequency?: string;
  pricingBasis?: 'fixed' | 'time-materials' | 'consumption' | 'tiered' | 'per-user' | 'per-transaction' | 'custom';
  customPricingBasis?: string;
  payer?: Party;
  payee?: Party;
  minimumCommitment?: MonetaryValue;
  usageCharges?: Array<{
    description: string;
    includedAmount?: string;
    overageRate?: MonetaryValue;
    unit?: string;
  }>;
  priceIncrease?: {
    permitted: boolean;
    mechanism?: string;
    maxIncrease?: MonetaryValue;
    noticePeriod?: DurationValue;
  };
  taxesAdditional?: boolean;
  conditions?: Condition[];
  evidence: Evidence[];
}

export interface MinimumCommitment {
  amount: MonetaryValue;
  description: string;
  evidence: Evidence[];
}

export interface PriceIncreaseTerms {
  permitted: boolean;
  mechanism?: string;
  maxIncrease?: MonetaryValue;
  noticePeriod?: DurationValue;
  evidence: Evidence[];
}

export interface PriceChange {
  description: string;
  newAmount?: MonetaryValue;
  effectiveDate?: DateValue;
  evidence: Evidence[];
}

export interface TaxTreatment {
  taxesAdditional: boolean;
  description?: string;
  evidence: Evidence[];
}

export interface LateFeeTerms {
  description: string;
  rate?: MonetaryValue;
  gracePeriod?: DurationValue;
  evidence: Evidence[];
}

// ============================================
// BASE ANSWER TYPES
// ============================================

export interface BaseAnswer {
  questionId: string;
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  evidence: Evidence[];
  // For derived answers
  derived?: boolean;
  derivationInputs?: string[]; // questionIds of input facts
}

// ============================================
// PRIMITIVE ANSWER TYPES
// ============================================

/**
 * Date answer - for specific dates (effective date, termination date, etc.)
 */
export interface DateAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  date?: DateValue;
  dateType?: string; // e.g., 'effective', 'expiration', 'termination', 'renewal-deadline'
}

/**
 * Boolean answer - for yes/no determinations (can terminate, auto-renews, etc.)
 */
export interface BooleanAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  value?: boolean;
  rationale?: string;
  conditions?: Condition[];
  exceptions?: Exception[];
}

/**
 * Period answer - for durations (term, notice period, cure period, etc.)
 */
export interface PeriodAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  period?: DurationValue;
  periodType?: string; // e.g., 'initial-term', 'renewal-term', 'notice-period', 'cure-period'
  noticeForm?: string; // e.g., 'written', 'electronic', 'certified-mail'
  recipient?: Party;
}

/**
 * Party answer - for identifying parties (legal parties, guarantors, indemnitors, etc.)
 */
export interface PartyAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  parties: Array<{
    party: Party;
    role: string; // e.g., 'customer', 'vendor', 'guarantor', 'affiliate', 'indemnitor', 'additional-insured'
    isAffiliate?: boolean;
    evidence: Evidence[];
  }>;
}

/**
 * Monetary answer - for fee amounts, caps, limits, etc.
 */
export interface MonetaryAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  items: Array<{
    name: string;
    amount: MonetaryValue;
    frequency?: string; // e.g., 'monthly', 'quarterly', 'annually', 'one-time'
    basis?: string; // e.g., 'fixed', 'usage', 'per-user', 'tiered'
    payer?: Party;
    payee?: Party;
    conditions?: Condition[];
    evidence: Evidence[];
  }>;
  totalCount?: number;
}

/**
 * Text/description answer - for narrative descriptions (scope, obligations, etc.)
 */
export interface DescriptionAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  descriptions: Array<{
    description: string;
    category?: string;
    evidence: Evidence[];
  }>;
}

// ============================================
// COMPLEX ANSWER TYPES
// ============================================

/**
 * Inventory answer - for lists of items (fees, deliverables, warranties, etc.)
 */
export interface InventoryAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  items: InventoryItem[];
  totalCount?: number;
}

/**
 * Status answer - for identifying a single item with status (agreement type, current status)
 */
export interface StatusAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  identifiedItem?: StatusItem;
}

/**
 * Termination rights answer - for can X terminate for Y
 */
export interface TerminationRightsAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  rights: TerminationRight[];
}

/**
 * Termination triggers answer - for what events trigger termination for cause
 */
export interface TerminationTriggersAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  triggers: Array<{
    triggerEvent: string;
    partyEntitled: 'customer' | 'vendor' | 'either' | 'both';
    materialityThreshold?: string;
    curePeriod?: DurationValue;
    noticeRequired?: boolean;
    noticePeriod?: DurationValue;
    evidence: Evidence[];
  }>;
}

/**
 * Post-termination answer - for what happens after termination
 */
export interface PostTerminationAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  financialConsequences?: FinancialConsequence[];
  nonFinancialConsequences?: NonFinancialConsequence[];
  survivalProvisions?: SurvivalProvision[];
}

/**
 * Renewal answer - for renewal terms
 */
export interface RenewalAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  autoRenews?: boolean;
  renewalTerm?: DurationValue;
  renewalMechanism?: 'automatic' | 'mutual-agreement' | 'option' | 'custom';
  customMechanism?: string;
  noticeToPrevent?: DurationValue;
  noticeDeadline?: DateValue;
  partyWhoMayPrevent?: 'customer' | 'vendor' | 'either' | 'both';
  missedDeadlineConsequence?: string;
  renewalTermsDifferent?: boolean;
  differences?: ComparisonValue[];
}

/**
 * Fee answer - comprehensive fee structure
 */
export interface FeeAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  fees: FeeItem[];
}

/**
 * Liability answer - for liability caps and carve-outs
 */
export interface LiabilityAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  caps: LiabilityCap[];
  excludedFromCap: CarveOut[];
  uncappedLiabilities: CarveOut[];
  consequentialDamagesExcluded?: boolean;
  damagesExclusions: LiabilityExclusion[];
}

/**
 * Indemnification answer
 */
export interface IndemnificationAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  indemnities: IndemnityObligation[];
}

/**
 * Insurance answer
 */
export interface InsuranceAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  policies: InsurancePolicy[];
}

/**
 * IP ownership answer
 */
export interface IPOwnershipAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  ownership: Array<{
    ipType: 'pre-existing' | 'created' | 'background' | 'foreground' | 'improvements' | 'work-product' | 'deliverables' | 'custom';
    customType?: string;
    owner: Party;
    description?: string;
    evidence: Evidence[];
  }>;
}

/**
 * IP license answer
 */
export interface IPLicenseAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  licenses: Array<{
    grantedRights: string[]; // e.g., ['use', 'reproduce', 'modify', 'distribute', 'sublicense']
    licensor: Party;
    licensee: Party;
    scope?: 'exclusive' | 'non-exclusive' | 'sole' | 'custom';
    customScope?: string;
    territory?: string;
    fieldOfUse?: string;
    restrictions?: Array<{
      description: string;
      evidence: Evidence[];
    }>;
    postTerminationRights?: string;
    evidence: Evidence[];
  }>;
}

/**
 * Confidentiality answer
 */
export interface ConfidentialityAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  confidentialInfo?: {
    definition: string;
    categories?: string[];
    exceptions?: Exception[];
    evidence: Evidence[];
  };
  obligations?: Array<{
    description: string;
    appliesTo: Party;
    evidence: Evidence[];
  }>;
  duration?: DurationValue;
  postTerminationHandling?: {
    description: string;
    returnOrDestroy?: 'return' | 'destroy' | 'both' | 'custom';
    customHandling?: string;
    deadline?: DurationValue;
    certificationRequired?: boolean;
    evidence: Evidence[];
  };
}

/**
 * Data privacy answer
 */
export interface DataPrivacyAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  hasPrivacyObligations?: boolean;
  dataCategories?: Array<{
    category: string;
    description?: string;
    evidence: Evidence[];
  }>;
  roles?: Array<{
    party: Party;
    role: 'controller' | 'processor' | 'sub-processor' | 'joint-controller' | 'custom';
    customRole?: string;
    evidence: Evidence[];
  }>;
  securityObligations?: Array<{
    description: string;
    evidence: Evidence[];
  }>;
  breachNotification?: {
    required: boolean;
    noticePeriod?: DurationValue;
    noticeContent?: string[];
    evidence: Evidence[];
  };
  subprocessorRestrictions?: Array<{
    description: string;
    evidence: Evidence[];
  }>;
  dataSubjectRights?: Array<{
    right: string;
    obligation: string;
    evidence: Evidence[];
  }>;
  dpaOrAddendum?: {
    exists: boolean;
    reference?: string;
    evidence: Evidence[];
  };
}

/**
 * Assignment answer
 */
export interface AssignmentAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  customerCanAssign?: boolean;
  vendorCanAssign?: boolean;
  consentRequired?: boolean;
  exceptions?: AssignmentException[];
  changeOfControlTriggersRestriction?: boolean;
  evidence: Evidence[];
}

/**
 * Subcontracting answer
 */
export interface SubcontractingAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  vendorCanSubcontract?: boolean;
  consentRequired?: boolean;
  flowDownObligations?: FlowDownRequirement[];
  vendorResponsible?: boolean;
  evidence: Evidence[];
}

/**
 * Force majeure answer
 */
export interface ForceMajeureAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  coveredEvents?: ForceMajeureEvent[];
  excludedEvents?: ForceMajeureEvent[];
  noticeRequired?: DurationValue;
  mitigationObligations?: Array<{
    description: string;
    evidence: Evidence[];
  }>;
  suspendedObligations?: SuspensionRight[];
  prolongedFmTerminationRight?: {
    exists: boolean;
    durationThreshold?: DurationValue;
    partyEntitled?: 'customer' | 'vendor' | 'either';
    evidence: Evidence[];
  };
}

/**
 * Warranties answer
 */
export interface WarrantiesAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  vendorWarranties?: Warranty[];
  customerWarranties?: Warranty[];
  disclaimers?: Disclaimer[];
  remedies?: Array<{
    description: string;
    appliesTo: 'vendor-warranties' | 'customer-warranties' | 'both';
    evidence: Evidence[];
  }>;
  // Legacy warranties field (for backward compatibility)
  warranties?: Warranty[];
  // Legacy remedies field (for backward compatibility) - renamed to avoid conflict
  legacyRemedies?: Disclaimer[];
}

/**
 * Legal/forum answer
 */
export interface LegalAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  governingLaw?: {
    jurisdiction: string;
    evidence: Evidence[];
  };
  jurisdiction?: {
    court: string;
    type: 'exclusive' | 'non-exclusive' | 'custom';
    evidence: Evidence[];
  };
  venue?: {
    location: string;
    evidence: Evidence[];
  };
  disputeResolution?: {
    mechanism: 'litigation' | 'arbitration' | 'mediation' | 'escalation-then-arbitration' | 'escalation-then-litigation' | 'custom';
    customMechanism?: string;
    institution?: string;
    rules?: string;
    evidence: Evidence[];
  };
  escalationRequired?: {
    required: boolean;
    steps?: ProcedureStep[];
    evidence: Evidence[];
  };
}

/**
 * Notices answer
 */
export interface NoticesAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  methods?: Array<{
    method: string; // e.g., 'email', 'certified-mail', 'courier', 'electronic-portal'
    details?: string;
    evidence: Evidence[];
  }>;
  addresses?: Array<{
    party: Party;
    address: string;
    attention?: string;
    email?: string;
    evidence: Evidence[];
  }>;
  deemedReceived?: {
    rule: string; // e.g., 'upon-personal-delivery', '3-business-days-after-mailing', 'upon-email-acknowledgment'
    evidence: Evidence[];
  };
  differentRulesByType?: Array<{
    noticeType: string;
    method?: string;
    address?: string;
    deemedReceived?: string;
    evidence: Evidence[];
  }>;
}

/**
 * Audit answer
 */
export interface AuditAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  customerHasAuditRights?: boolean;
  auditScope?: Array<{
    description: string;
    evidence: Evidence[];
  }>;
  frequency?: DurationValue;
  costResponsibility?: 'customer' | 'vendor' | 'shared' | 'depends-on-result' | 'custom';
  customCostResponsibility?: string;
  noticeRequired?: DurationValue;
  cooperationObligations?: Array<{
    description: string;
    evidence: Evidence[];
  }>;
}

/**
 * Amendment answer
 */
export interface AmendmentAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  amendmentMethod?: string; // e.g., 'written-agreement', 'signed-amendment', 'change-order'
  approvalRequired?: Array<{
    party: Party;
    role?: string; // e.g., 'authorized-signatory', 'executive'
    evidence: Evidence[];
  }>;
  writingRequired?: boolean;
  electronicSignaturesPermitted?: boolean;
  orderFormsModify?: boolean;
  precedenceRules?: PrecedenceItem[];
}

/**
 * Other material provisions answer (P170)
 */
export interface OtherProvisionsAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  provisions: Array<{
    name: string;
    description: string;
    category?: string;
    materialityRationale: string;
    evidence: Evidence[];
  }>;
}

/**
 * Derived financial answer (for P061, P062)
 */
export interface DerivedFinancialAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  derivedValue?: MonetaryValue;
  derivationMethod: string;
  inputFacts: Array<{
    questionId: string;
    question: string;
    value: any;
    evidence: Evidence[];
  }>;
  assumptions?: string[];
}

/**
 * Consequence answer - for what happens when trigger occurs
 */
export interface ConsequenceAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  trigger: Trigger;
  consequences: Consequence[];
}

/**
 * Comparison answer - for comparing terms (renewal vs initial, etc.)
 */
export interface ComparisonAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  comparisons: ComparisonValue[];
}

/**
 * Provision answer - for identifying specific provisions
 */
export interface ProvisionAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  provisions: Array<{
    name: string;
    description: string;
    survives?: boolean;
    evidence: Evidence[];
  }>;
}

/**
 * Standard answer - for standards, certifications, frameworks
 */
export interface StandardAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  standards: Array<{
    name: string;
    version?: string;
    issuer?: string;
    scope?: string;
    evidence: Evidence[];
  }>;
}

/**
 * Role answer - for controller/processor, party roles
 */
export interface RoleAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  roles: Array<{
    party: Party;
    role: 'controller' | 'processor' | 'sub-processor' | 'joint-controller' | 'indemnitor' | 'indemnitee' | 'additional-insured' | 'custom';
    customRole?: string;
    evidence: Evidence[];
  }>;
}

/**
 * Scope answer - for scope definitions
 */
export interface ScopeAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  scopes: Array<{
    description: string;
    category?: string;
    inclusions?: string[];
    exclusions?: string[];
    geographicScope?: string;
    evidence: Evidence[];
  }>;
}

/**
 * Exception identification answer
 */
export interface ExceptionAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  exceptions: Exception[];
}

/**
 * Exclusion identification answer
 */
export interface ExclusionAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  exclusions: CarveOut[];
}

/**
 * Limitation identification answer
 */
export interface LimitationAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  limitations: Array<{
    type: 'cap' | 'basket' | 'threshold' | 'deductible' | 'time-limit' | 'custom';
    customType?: string;
    description: string;
    value?: MonetaryValue | DurationValue;
    evidence: Evidence[];
  }>;
}

/**
 * Restriction identification answer
 */
export interface RestrictionAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  restrictions: Array<{
    description: string;
    appliesTo: Party;
    category?: 'use' | 'disclosure' | 'modification' | 'reverse-engineering' | 'competitive-use' | 'sublicensing' | 'assignment' | 'subcontracting' | 'custom';
    customCategory?: string;
    evidence: Evidence[];
  }>;
}

/**
 * Deadline answer
 */
export interface DeadlineAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  deadlines: Array<{
    trigger: string;
    deadline: DurationValue | DateValue;
    description: string;
    evidence: Evidence[];
  }>;
}

/**
 * Frequency answer
 */
export interface FrequencyAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  frequencies: Array<{
    frequency: string;
    description?: string;
    evidence: Evidence[];
  }>;
}

/**
 * Mechanism answer - for price increase mechanisms, etc.
 */
export interface MechanismAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  mechanisms: Array<{
    name: string;
    description: string;
    formula?: string;
    noticeRequired?: DurationValue;
    evidence: Evidence[];
  }>;
}

/**
 * Ownership answer
 */
export interface OwnershipAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  ownership: Array<{
    ipType: 'pre-existing' | 'created' | 'background' | 'foreground' | 'improvements' | 'work-product' | 'deliverables' | 'custom';
    customType?: string;
    owner: Party;
    description?: string;
    evidence: Evidence[];
  }>;
}

/**
 * License answer
 */
export interface LicenseAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  licenses: Array<{
    grantedRights: string[];
    licensor: Party;
    licensee: Party;
    scope?: 'exclusive' | 'non-exclusive' | 'sole' | 'custom';
    customScope?: string;
    territory?: string;
    fieldOfUse?: string;
    restrictions?: Array<{
      description: string;
      evidence: Evidence[];
    }>;
    postTerminationRights?: string;
    evidence: Evidence[];
  }>;
}

/**
 * Data return/destruction answer (P134-P139)
 */
export interface DataReturnAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  returnRequired?: boolean;
  destructionRequired?: boolean;
  responsibleParty?: Party;
  dataScope?: string;
  format?: string;
  deadline?: DurationValue | DateValue;
  certificationRequired?: boolean;
  evidence: Evidence[];
}

/**
 * Exclusivity answer (P140-P145)
 */
export interface ExclusivityAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  hasExclusivity?: boolean;
  boundParty?: Party;
  coveredActivities?: string[];
  geographicScope?: string;
  exceptions?: Exception[];
  breachConsequences?: Consequence[];
  evidence: Evidence[];
}

/**
 * Termination notice period answer (P035, P036)
 */
export interface TerminationNoticePeriodAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  customerNoticePeriod?: DurationValue;
  vendorNoticePeriod?: DurationValue;
  noticeForm?: string;
  noticeRecipient?: Party;
  evidence: Evidence[];
}

/**
 * Termination procedure answer (P037-P039)
 */
export interface TerminationProcedureAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  cureRequired?: boolean;
  curePeriod?: DurationValue;
  effectiveUpon?: 'notice' | 'cure-expiration' | 'specific-date' | 'custom';
  customEffectiveRule?: string;
  evidence: Evidence[];
}

/**
 * Termination consequences answer (P040-P043)
 */
export interface TerminationConsequencesAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  outstandingPayments?: string;
  refundsRequired?: boolean;
  earlyTerminationFees?: MonetaryValue;
  postTerminationObligations?: PostTerminationObligation[];
  survivalProvisions?: SurvivalProvision[];
  evidence: Evidence[];
}

/**
 * Renewal terms answer (P018-P024)
 */
export interface RenewalTermsAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  autoRenews?: boolean;
  renewalTerm?: DurationValue;
  noticeToPrevent?: DurationValue;
  noticeDeadline?: DateValue;
  partyWhoMayPrevent?: 'customer' | 'vendor' | 'either' | 'both';
  missedDeadlineConsequence?: string;
  renewalTermsDifferent?: boolean;
  differences?: ComparisonValue[];
  evidence: Evidence[];
}

/**
 * Notice requirements answer (P153-P157)
 */
export interface NoticeRequirementsAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  methods?: Array<{
    method: string;
    details?: string;
    evidence: Evidence[];
  }>;
  addresses?: Array<{
    party: Party;
    address: string;
    attention?: string;
    email?: string;
    evidence: Evidence[];
  }>;
  deemedReceived?: {
    rule: string;
    evidence: Evidence[];
  };
  differentRulesByType?: Array<{
    noticeType: string;
    method?: string;
    address?: string;
    deemedReceived?: string;
    evidence: Evidence[];
  }>;
  evidence: Evidence[];
}

/**
 * Subcontracting/Assignment combined answer
 */
export interface SubcontractingAssignmentAnswer extends BaseAnswer {
  state: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
  // Assignment
  customerCanAssign?: boolean;
  vendorCanAssign?: boolean;
  assignmentConsentRequired?: boolean;
  assignmentExceptions?: AssignmentException[];
  changeOfControlTriggersRestriction?: boolean;
  // Subcontracting
  vendorCanSubcontract?: boolean;
  subcontractingConsentRequired?: boolean;
  flowDownObligations?: FlowDownRequirement[];
  vendorResponsibleForSubcontractors?: boolean;
  evidence: Evidence[];
}

// ============================================
// UNION TYPE FOR ALL PRIORITY ANSWERS
// ============================================

export type PriorityQuestionAnswer =
  | DateAnswer
  | BooleanAnswer
  | PeriodAnswer
  | PartyAnswer
  | MonetaryAnswer
  | DescriptionAnswer
  | InventoryAnswer
  | StatusAnswer
  | TerminationRightsAnswer
  | TerminationTriggersAnswer
  | PostTerminationAnswer
  | RenewalAnswer
  | FeeAnswer
  | LiabilityAnswer
  | IndemnificationAnswer
  | InsuranceAnswer
  | IPOwnershipAnswer
  | IPLicenseAnswer
  | ConfidentialityAnswer
  | DataPrivacyAnswer
  | AssignmentAnswer
  | SubcontractingAnswer
  | ForceMajeureAnswer
  | WarrantiesAnswer
  | DataReturnAnswer
  | ExclusivityAnswer
  | LegalAnswer
  | NoticesAnswer
  | AuditAnswer
  | AmendmentAnswer
  | OtherProvisionsAnswer
  | DerivedFinancialAnswer
  | ConsequenceAnswer
  | ComparisonAnswer
  | ProvisionAnswer
  | StandardAnswer
  | RoleAnswer
  | ScopeAnswer
  | ExceptionAnswer
  | ExclusionAnswer
  | LimitationAnswer
  | RestrictionAnswer
  | DeadlineAnswer
  | FrequencyAnswer
  | MechanismAnswer
  | OwnershipAnswer
  | LicenseAnswer
  | TerminationNoticePeriodAnswer
  | TerminationProcedureAnswer
  | TerminationConsequencesAnswer
  | RenewalTermsAnswer
  | NoticeRequirementsAnswer
  | SubcontractingAssignmentAnswer;

// ============================================
// QUESTION-TO-SCHEMA MAPPING
// ============================================

// Mapping from questionId to answer schema type
// This ensures each question has a defined answer structure

export const QUESTION_SCHEMA_MAP: Record<string, string> = {
  // Contract Identity (P001-P008)
  'P001': 'PartyAnswer',
  'P002': 'PartyAnswer',
  'P003': 'PartyAnswer',
  'P004': 'DescriptionAnswer',
  'P005': 'DateAnswer',
  'P006': 'DateAnswer',
  'P007': 'StatusAnswer',
  'P008': 'BooleanAnswer',
  // Scope and Deliverables (P009-P014)
  'P009': 'DescriptionAnswer',
  'P010': 'InventoryAnswer',
  'P011': 'ExclusionAnswer',
  'P012': 'StandardAnswer',
  'P013': 'ProvisionAnswer',
  'P014': 'MechanismAnswer',
  // Term (P015-P017)
  'P015': 'PeriodAnswer',
  'P016': 'DateAnswer',
  'P017': 'ComparisonAnswer',
  // Renewal (P018-P024)
  'P018': 'BooleanAnswer',
  'P019': 'PeriodAnswer',
  'P020': 'PeriodAnswer',
  'P021': 'DateAnswer',
  'P022': 'PartyAnswer',
  'P023': 'ConsequenceAnswer',
  'P024': 'ComparisonAnswer',
  // Termination (P025-P044)
  'P025': 'BooleanAnswer',
  'P026': 'BooleanAnswer',
  'P027': 'BooleanAnswer',
  'P028': 'BooleanAnswer',
  'P029': 'TerminationRightsAnswer',
  'P030': 'TerminationTriggersAnswer',
  'P031': 'TerminationTriggersAnswer',
  'P032': 'BooleanAnswer',
  'P033': 'BooleanAnswer',
  'P034': 'BooleanAnswer',
  'P035': 'TerminationNoticePeriodAnswer',
  'P036': 'TerminationNoticePeriodAnswer',
  'P037': 'BooleanAnswer',
  'P038': 'PeriodAnswer',
  'P039': 'DateAnswer',
  'P040': 'ConsequenceAnswer',
  'P041': 'BooleanAnswer',
  'P042': 'BooleanAnswer',
  'P043': 'ProvisionAnswer',
  'P044': 'InventoryAnswer',
  // Fees and Payment (P045-P062)
  'P045': 'FeeAnswer',
  'P046': 'PartyAnswer',
  'P047': 'PartyAnswer',
  'P048': 'MechanismAnswer',
  'P049': 'FrequencyAnswer',
  'P050': 'BooleanAnswer',
  'P051': 'MonetaryAnswer',
  'P052': 'BooleanAnswer',
  'P053': 'MonetaryAnswer',
  'P054': 'BooleanAnswer',
  'P055': 'MechanismAnswer',
  'P056': 'DescriptionAnswer',
  'P057': 'BooleanAnswer',
  'P058': 'ConsequenceAnswer',
  'P059': 'BooleanAnswer',
  'P060': 'MonetaryAnswer',
  'P061': 'DerivedFinancialAnswer',
  'P062': 'DerivedFinancialAnswer',
  // Obligations (P063-P067)
  'P063': 'InventoryAnswer',
  'P064': 'InventoryAnswer',
  'P065': 'ComparisonAnswer',
  'P066': 'DeadlineAnswer',
  'P067': 'ConsequenceAnswer',
  // Liability (P068-P075)
  'P068': 'MonetaryAnswer',
  'P069': 'MechanismAnswer',
  'P070': 'PartyAnswer',
  'P071': 'ExclusionAnswer',
  'P072': 'ExclusionAnswer',
  'P073': 'LiabilityAnswer',
  'P074': 'BooleanAnswer',
  'P075': 'ExclusionAnswer',
  // Indemnification (P076-P086)
  'P076': 'PartyAnswer',
  'P077': 'PartyAnswer',
  'P078': 'InventoryAnswer',
  'P079': 'InventoryAnswer',
  'P080': 'BooleanAnswer',
  'P081': 'BooleanAnswer',
  'P082': 'MechanismAnswer',
  'P083': 'PartyAnswer',
  'P084': 'RestrictionAnswer',
  'P085': 'LimitationAnswer',
  'P086': 'BooleanAnswer',
  // Insurance (P087-P093)
  'P087': 'InventoryAnswer',
  'P088': 'InsuranceAnswer',
  'P089': 'PartyAnswer',
  'P090': 'BooleanAnswer',
  'P091': 'BooleanAnswer',
  'P092': 'BooleanAnswer',
  'P093': 'DateAnswer',
  // Intellectual Property (P094-P100)
  'P094': 'IPOwnershipAnswer',
  'P095': 'IPOwnershipAnswer',
  'P096': 'IPLicenseAnswer',
  'P097': 'PartyAnswer',
  'P098': 'DescriptionAnswer',
  'P099': 'RestrictionAnswer',
  'P100': 'ConsequenceAnswer',
  // Confidentiality (P101-P105)
  'P101': 'DescriptionAnswer',
  'P102': 'InventoryAnswer',
  'P103': 'ExceptionAnswer',
  'P104': 'PeriodAnswer',
  'P105': 'ConsequenceAnswer',
  // Data Privacy and Security (P106-P113)
  'P106': 'BooleanAnswer',
  'P107': 'InventoryAnswer',
  'P108': 'RoleAnswer',
  'P109': 'InventoryAnswer',
  'P110': 'MechanismAnswer',
  'P111': 'RestrictionAnswer',
  'P112': 'InventoryAnswer',
  'P113': 'ProvisionAnswer',
  // Assignment (P114-P118)
  'P114': 'BooleanAnswer',
  'P115': 'BooleanAnswer',
  'P116': 'BooleanAnswer',
  'P117': 'ExceptionAnswer',
  'P118': 'BooleanAnswer',
  // Subcontracting (P119-P122)
  'P119': 'BooleanAnswer',
  'P120': 'BooleanAnswer',
  'P121': 'InventoryAnswer',
  'P122': 'BooleanAnswer',
  // Force Majeure (P123-P128)
  'P123': 'InventoryAnswer',
  'P124': 'ExclusionAnswer',
  'P125': 'MechanismAnswer',
  'P126': 'InventoryAnswer',
  'P127': 'InventoryAnswer',
  'P128': 'ConsequenceAnswer',
  // Warranties (P129-P133)
  'P129': 'WarrantiesAnswer',
  'P130': 'WarrantiesAnswer',
  'P131': 'PeriodAnswer',
  'P132': 'ExclusionAnswer',
  'P133': 'ConsequenceAnswer',
  // Data Return/Destruction (P134-P139)
  'P134': 'DateAnswer',
  'P135': 'PartyAnswer',
  'P136': 'InventoryAnswer',
  'P137': 'DescriptionAnswer',
  'P138': 'DeadlineAnswer',
  'P139': 'BooleanAnswer',
  // Exclusivity (P140-P145)
  'P140': 'BooleanAnswer',
  'P141': 'PartyAnswer',
  'P142': 'InventoryAnswer',
  'P143': 'DescriptionAnswer',
  'P144': 'ExceptionAnswer',
  'P145': 'ConsequenceAnswer',
  // Governing Law / Disputes (P146-P152)
  'P146': 'DescriptionAnswer',
  'P147': 'DescriptionAnswer',
  'P148': 'DescriptionAnswer',
  'P149': 'MechanismAnswer',
  'P150': 'BooleanAnswer',
  'P151': 'BooleanAnswer',
  'P152': 'BooleanAnswer',
  // Notices (P153-P157)
  'P153': 'InventoryAnswer',
  'P154': 'InventoryAnswer',
  'P155': 'RoleAnswer',
  'P156': 'MechanismAnswer',
  'P157': 'BooleanAnswer',
  // Audit (P158-P163)
  'P158': 'BooleanAnswer',
  'P159': 'InventoryAnswer',
  'P160': 'FrequencyAnswer',
  'P161': 'PartyAnswer',
  'P162': 'MechanismAnswer',
  'P163': 'InventoryAnswer',
  // Amendments / Change (P164-P169)
  'P164': 'MechanismAnswer',
  'P165': 'PartyAnswer',
  'P166': 'BooleanAnswer',
  'P167': 'BooleanAnswer',
  'P168': 'BooleanAnswer',
  'P169': 'ComparisonAnswer',
  // Other Material Provisions (P170)
  'P170': 'OtherProvisionsAnswer',
};

// Schema patterns for determining answer type from question characteristics
export const SCHEMA_PATTERNS: Array<{ pattern: RegExp; schemaType: string }> = [
  { pattern: /^(P00[1-3]|P11[4-5]|P022|P04[6-7]|P07[0-1]|P07[6-7]|P089|P097|P11[4-5]|P135|P141)$/, schemaType: 'PartyAnswer' },
  { pattern: /^(P00[4-8]|P017|P024|P03[2-4]|P04[1-2]|P05[0-2]|P054|P057|P059|P07[3-5]|P08[0-1]|P086|P09[0-2]|P11[6-8]|P12[0-2]|P139|P15[0-2]|P16[6-8]|P15[0-1])$/, schemaType: 'BooleanAnswer' },
  { pattern: /^(P00[5-6]|P016|P021|P039|P093|P138)$/, schemaType: 'DateAnswer' },
  { pattern: /^(P015|P01[8-9]|P020|P03[5-8]|P058|P104|P125|P131|P160|P162)$/, schemaType: 'PeriodAnswer' },
  { pattern: /^(P009|P010|P050|P051|P060|P068|P072|P088|P151)$/, schemaType: 'MonetaryAnswer' },
  { pattern: /^(P011|P07[1-2]|P075|P103|P124|P144)$/, schemaType: 'ExclusionAnswer' },
  { pattern: /^(P013|P012)$/, schemaType: 'StandardAnswer' },
  { pattern: /^(P014|P048|P055|P065|P069|P07[8-9]|P08[2-5]|P100|P105|P113|P117|P12[16-8]|P13[2-3]|P14[35]|P159|P16[1349]|P169)$/, schemaType: 'DescriptionAnswer' },
  { pattern: /^(P045)$/, schemaType: 'FeeAnswer' },
  { pattern: /^(P049)$/, schemaType: 'FrequencyAnswer' },
  { pattern: /^(P053|P056|P058|P06[1-2])$/, schemaType: 'MonetaryAnswer' },
  { pattern: /^(P06[3-4])$/, schemaType: 'InventoryAnswer' },
  { pattern: /^(P066)$/, schemaType: 'DeadlineAnswer' },
  { pattern: /^(P067)$/, schemaType: 'ConsequenceAnswer' },
  { pattern: /^(P07[0-6])$/, schemaType: 'LiabilityAnswer' },
  { pattern: /^(P07[6-8][0-6])$/, schemaType: 'IndemnificationAnswer' },
  { pattern: /^(P08[7-9]|P09[0-3])$/, schemaType: 'InsuranceAnswer' },
  { pattern: /^(P09[4-5])$/, schemaType: 'IPOwnershipAnswer' },
  { pattern: /^(P09[6-9]|P100)$/, schemaType: 'IPLicenseAnswer' },
  { pattern: /^(P10[1-5])$/, schemaType: 'ConfidentialityAnswer' },
  { pattern: /^(P10[6-9]|P11[0-3])$/, schemaType: 'DataPrivacyAnswer' },
  { pattern: /^(P11[4-8])$/, schemaType: 'AssignmentAnswer' },
  { pattern: /^(P11[9]|P12[0-2])$/, schemaType: 'SubcontractingAnswer' },
  { pattern: /^(P12[3-8])$/, schemaType: 'ForceMajeureAnswer' },
  { pattern: /^(P129|P13[0-3])$/, schemaType: 'WarrantiesAnswer' },
  { pattern: /^(P13[4-9])$/, schemaType: 'DataReturnAnswer' },
  { pattern: /^(P14[0-5])$/, schemaType: 'ExclusivityAnswer' },
  { pattern: /^(P14[6-9]|P15[0-2])$/, schemaType: 'LegalAnswer' },
  { pattern: /^(P15[3-7])$/, schemaType: 'NoticeRequirementsAnswer' },
  { pattern: /^(P15[89]|P16[0-3])$/, schemaType: 'AuditAnswer' },
  { pattern: /^(P16[4-9]|P170)$/, schemaType: 'OtherProvisionsAnswer' },
];

/**
 * Get the answer schema type for a question ID
 */
export function getAnswerSchemaType(questionId: string): string {
  // Direct mapping first
  if (QUESTION_SCHEMA_MAP[questionId]) {
    return QUESTION_SCHEMA_MAP[questionId];
  }
  // Pattern matching
  for (const { pattern, schemaType } of SCHEMA_PATTERNS) {
    if (pattern.test(questionId)) {
      return schemaType;
    }
  }
  // Default
  return 'DescriptionAnswer';
}

/**
 * Check if a question supports multiple values (array-based answer)
 */
export function supportsMultipleValues(questionId: string): boolean {
  const schemaType = getAnswerSchemaType(questionId);
  const multiValueTypes = [
    'PartyAnswer',
    'InventoryAnswer',
    'FeeAnswer',
    'LiabilityAnswer',
    'IndemnificationAnswer',
    'InsuranceAnswer',
    'IPOwnershipAnswer',
    'IPLicenseAnswer',
    'TerminationRightsAnswer',
    'TerminationTriggersAnswer',
    'WarrantiesAnswer',
    'AuditAnswer',
    'DataPrivacyAnswer',
    'DataReturnAnswer',
    'ExclusivityAnswer',
    'PostTerminationAnswer',
    'RenewalAnswer',
    'NoticeRequirementsAnswer',
    'SubcontractingAssignmentAnswer',
    'ComparisonAnswer',
    'ProvisionAnswer',
    'StandardAnswer',
    'RoleAnswer',
    'ScopeAnswer',
    'ExceptionAnswer',
    'ExclusionAnswer',
    'LimitationAnswer',
    'RestrictionAnswer',
    'DeadlineAnswer',
    'FrequencyAnswer',
    'MechanismAnswer',
    'OwnershipAnswer',
    'LicenseAnswer',
    'TerminationNoticePeriodAnswer',
    'TerminationProcedureAnswer',
    'TerminationConsequencesAnswer',
    'RenewalTermsAnswer',
  ];
  return multiValueTypes.includes(schemaType);
}

/**
 * Get all Priority question IDs from the mapping
 */
export function getAllPriorityQuestionIds(): string[] {
  return Object.keys(QUESTION_SCHEMA_MAP).sort();
}

/**
 * Verify that all Priority questions have a schema mapping
 */
export function verifyQuestionMapping(questions: Array<{ id: string }>): { mapped: string[]; unmapped: string[] } {
  const allIds = questions.map(q => q.id);
  const mapped = allIds.filter(id => QUESTION_SCHEMA_MAP[id]);
  const unmapped = allIds.filter(id => !QUESTION_SCHEMA_MAP[id]);
  return { mapped, unmapped };
}

// ============================================
// ANSWER STATE TYPE (for export)
// ============================================

export type AnswerState = 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS' | 'CONFLICTED';
