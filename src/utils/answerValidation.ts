/**
 * VETO Answer Schema Validation
 *
 * Minimal validation to ensure answers meet structural requirements.
 * Does NOT introduce a large validation framework - only essential checks.
 *
 * Key rule: An answer with state FOUND must have evidence.
 */

import type {
  Evidence,
  PriorityQuestionAnswer,
} from '../types';

import {
  QUESTION_SCHEMA_MAP,
} from '../types';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Validates that evidence array is not empty when state is FOUND
 * This is the core requirement: No evidence = answer cannot be considered valid
 */
function validateEvidencePresence(
  answer: PriorityQuestionAnswer,
  fieldName: string = 'evidence'
): { errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];

  const evidence = (answer as any)[fieldName];

  if (answer.state === 'FOUND') {
    if (!evidence || !Array.isArray(evidence) || evidence.length === 0) {
      errors.push(`${answer.questionId}: State is FOUND but ${fieldName} is empty. Every FOUND answer must have evidence.`);
    } else {
      // Validate each evidence item has required fields
      evidence.forEach((e: Evidence, idx: number) => {
        if (!e.documentRecordId) errors.push(`${answer.questionId}: Evidence[${idx}] missing documentRecordId`);
        if (!e.structuredDocumentId) errors.push(`${answer.questionId}: Evidence[${idx}] missing structuredDocumentId`);
        if (!e.elementId) errors.push(`${answer.questionId}: Evidence[${idx}] missing elementId`);
        if (typeof e.pageNumber !== 'number') errors.push(`${answer.questionId}: Evidence[${idx}] missing pageNumber`);
        if (!e.sourceText) errors.push(`${answer.questionId}: Evidence[${idx}] missing sourceText`);
        if (typeof e.readingOrder !== 'number') errors.push(`${answer.questionId}: Evidence[${idx}] missing readingOrder`);
      });
    }
  } else if (answer.state === 'NOT_FOUND') {
    // NOT_FOUND can have empty evidence, but warn if there's evidence that contradicts
    if (evidence && Array.isArray(evidence) && evidence.length > 0) {
      warnings.push(`${answer.questionId}: State is NOT_FOUND but evidence exists (${evidence.length} items). Consider AMBIGUOUS or CONFLICTED if evidence suggests otherwise.`);
    }
  } else if (answer.state === 'AMBIGUOUS' || answer.state === 'CONFLICTED') {
    // These states MUST have evidence showing the ambiguity/conflict
    if (!evidence || !Array.isArray(evidence) || evidence.length === 0) {
      errors.push(`${answer.questionId}: State is ${answer.state} but evidence is empty. Must provide evidence of competing provisions.`);
    }
  }

  return { errors, warnings };
}

// validateItemsWithEvidence - kept for potential future use
// function validateItemsWithEvidence(answer: PriorityQuestionAnswer, itemsField: string): ValidationResult {
//   const errors: string[] = [];
//   const warnings: string[] = [];
//
//   const base = validateEvidencePresence(answer);
//   errors.push(...base.errors);
//   warnings.push(...base.warnings);
//
//   if (answer.state === 'FOUND') {
//     const items = (answer as any)[itemsField];
//     if (!items || items.length === 0) {
//       warnings.push(`${answer.questionId}: FOUND state but no ${itemsField}.`);
//     } else {
//       items.forEach((item: any, idx: number) => {
//         if (!item.evidence || item.evidence.length === 0) {
//           errors.push(`${answer.questionId}: ${itemsField}[${idx}] has no evidence.`);
//         }
//       });
//     }
//   }
//
//   return { valid: errors.length === 0, errors, warnings };
// }

/**
 * Validate DateAnswer
 */
function validateDateAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.date) {
      errors.push(`${answer.questionId}: FOUND state but no date value.`);
    } else {
      if (!answer.date.date) errors.push(`${answer.questionId}: date.date is required.`);
      if (!answer.date.precision) errors.push(`${answer.questionId}: date.precision is required.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate BooleanAnswer
 */
function validateBooleanAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (typeof answer.value !== 'boolean') {
      errors.push(`${answer.questionId}: FOUND state but value is not a boolean.`);
    }
    if (!answer.rationale) {
      warnings.push(`${answer.questionId}: FOUND state but no rationale provided.`);
    }
    // Conditions and exceptions should have evidence
    if (answer.conditions) {
      answer.conditions.forEach((c: any, idx: number) => {
        if (!c.evidence || c.evidence.length === 0) {
          warnings.push(`${answer.questionId}: Condition[${idx}] has no evidence.`);
        }
      });
    }
    if (answer.exceptions) {
      answer.exceptions.forEach((e: any, idx: number) => {
        if (!e.evidence || e.evidence.length === 0) {
          warnings.push(`${answer.questionId}: Exception[${idx}] has no evidence.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate PeriodAnswer
 */
function validatePeriodAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.period) {
      errors.push(`${answer.questionId}: FOUND state but no period value.`);
    } else {
      if (!answer.period.value || !answer.period.unit) {
        errors.push(`${answer.questionId}: period.value and period.unit are required.`);
      }
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate PartyAnswer
 */
function validatePartyAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.parties || answer.parties.length === 0) {
      errors.push(`${answer.questionId}: FOUND state but no parties.`);
    } else {
      answer.parties.forEach((p: any, idx: number) => {
        if (!p.party || !p.party.name) {
          errors.push(`${answer.questionId}: Party[${idx}] missing name.`);
        }
        if (!p.role) {
          warnings.push(`${answer.questionId}: Party[${idx}] missing role.`);
        }
        if (!p.evidence || p.evidence.length === 0) {
          errors.push(`${answer.questionId}: Party[${idx}] has no evidence.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate MonetaryAnswer
 */
function validateMonetaryAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.items || answer.items.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no monetary items.`);
    } else {
      answer.items.forEach((item: any, idx: number) => {
        if (!item.amount || typeof item.amount.amount !== 'number' || !item.amount.currency) {
          errors.push(`${answer.questionId}: Item[${idx}] missing amount or currency.`);
        }
        if (!item.evidence || item.evidence.length === 0) {
          errors.push(`${answer.questionId}: Item[${idx}] has no evidence.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate DescriptionAnswer
 */
function validateDescriptionAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.descriptions || answer.descriptions.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no descriptions.`);
    } else {
      answer.descriptions.forEach((d: any, idx: number) => {
        if (!d.evidence || d.evidence.length === 0) {
          warnings.push(`${answer.questionId}: Description[${idx}] has no evidence.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate InventoryAnswer
 */
function validateInventoryAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.items || answer.items.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no items in inventory.`);
    } else {
      answer.items.forEach((item: any, idx: number) => {
        if (!item.evidence || item.evidence.length === 0) {
          errors.push(`${answer.questionId}: Item[${idx}] (${item.name}) has no evidence.`);
        }
        if (!item.documentRecordId) {
          errors.push(`${answer.questionId}: Item[${idx}] missing documentRecordId.`);
        }
      });
    }

    if (answer.totalCount !== undefined && answer.totalCount !== answer.items.length) {
      warnings.push(`${answer.questionId}: totalCount (${answer.totalCount}) doesn't match items.length (${answer.items.length}).`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate StatusAnswer
 */
function validateStatusAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.identifiedItem) {
      errors.push(`${answer.questionId}: FOUND state but no identifiedItem.`);
    } else {
      if (!answer.identifiedItem.evidence || answer.identifiedItem.evidence.length === 0) {
        errors.push(`${answer.questionId}: identifiedItem has no evidence.`);
      }
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate TerminationRightsAnswer
 */
function validateTerminationRightsAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.rights || answer.rights.length === 0) {
      errors.push(`${answer.questionId}: FOUND state but no rights.`);
    } else {
      answer.rights.forEach((r: any, idx: number) => {
        if (typeof r.permitted !== 'boolean') {
          errors.push(`${answer.questionId}: Right[${idx}] permitted is not boolean.`);
        }
        if (!r.terminatingParty) {
          errors.push(`${answer.questionId}: Right[${idx}] missing terminatingParty.`);
        }
        if (!r.terminationType) {
          errors.push(`${answer.questionId}: Right[${idx}] missing terminationType.`);
        }
        if (!r.evidence || r.evidence.length === 0) {
          errors.push(`${answer.questionId}: Right[${idx}] has no evidence.`);
        }
        if (r.noticeRequired && !r.noticePeriod) {
          warnings.push(`${answer.questionId}: Right[${idx}] noticeRequired but no noticePeriod.`);
        }
        if (r.cureRequired && !r.curePeriod) {
          warnings.push(`${answer.questionId}: Right[${idx}] cureRequired but no curePeriod.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate TerminationTriggersAnswer
 */
function validateTerminationTriggersAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.triggers || answer.triggers.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no triggers.`);
    } else {
      answer.triggers.forEach((t: any, idx: number) => {
        if (!t.triggerEvent) {
          errors.push(`${answer.questionId}: Trigger[${idx}] missing triggerEvent.`);
        }
        if (!t.partyEntitled) {
          errors.push(`${answer.questionId}: Trigger[${idx}] missing partyEntitled.`);
        }
        if (!t.evidence || t.evidence.length === 0) {
          errors.push(`${answer.questionId}: Trigger[${idx}] has no evidence.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate PostTerminationAnswer
 */
function validatePostTerminationAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    const hasFinancial = answer.financialConsequences && answer.financialConsequences.length > 0;
    const hasNonFinancial = answer.nonFinancialConsequences && answer.nonFinancialConsequences.length > 0;
    const hasSurvival = answer.survivalProvisions && answer.survivalProvisions.length > 0;

    if (!hasFinancial && !hasNonFinancial && !hasSurvival) {
      warnings.push(`${answer.questionId}: FOUND state but no consequences or survival provisions defined.`);
    }

    if (hasFinancial) {
      answer.financialConsequences.forEach((fc: any, idx: number) => {
        if (!fc.evidence || fc.evidence.length === 0) {
          warnings.push(`${answer.questionId}: FinancialConsequence[${idx}] has no evidence.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate RenewalAnswer
 */
function validateRenewalAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (typeof answer.autoRenews !== 'boolean') {
      errors.push(`${answer.questionId}: FOUND state but autoRenews is not boolean.`);
    }
    if (!answer.renewalMechanism) {
      errors.push(`${answer.questionId}: FOUND state but renewalMechanism is missing.`);
    }
    if (!answer.consentRequired) {
      errors.push(`${answer.questionId}: FOUND state but consentRequired is missing.`);
    }
    if (answer.autoRenews && !answer.renewalTerm) {
      warnings.push(`${answer.questionId}: autoRenews is true but renewalTerm is missing.`);
    }
    if (answer.noticeToPrevent && (!answer.noticeToPrevent.value || !answer.noticeToPrevent.unit)) {
      errors.push(`${answer.questionId}: noticeToPrevent missing value or unit.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate FeeAnswer
 */
function validateFeeAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.fees || answer.fees.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no fees defined.`);
    } else {
      answer.fees.forEach((fee: any, idx: number) => {
        if (!fee.amount || typeof fee.amount.amount !== 'number' || !fee.amount.currency) {
          errors.push(`${answer.questionId}: Fee[${idx}] missing amount or currency.`);
        }
        if (!fee.evidence || fee.evidence.length === 0) {
          errors.push(`${answer.questionId}: Fee[${idx}] has no evidence.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate LiabilityAnswer
 */
function validateLiabilityAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.caps || answer.caps.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no liability caps defined.`);
    }
    if (!answer.liableParty) {
      errors.push(`${answer.questionId}: FOUND state but liableParty is missing.`);
    }
    if (!answer.protectedParty) {
      errors.push(`${answer.questionId}: FOUND state but protectedParty is missing.`);
    }

    if (answer.caps) {
      answer.caps.forEach((cap: any, idx: number) => {
        if (!cap.amount || typeof cap.amount.amount !== 'number' || !cap.amount.currency) {
          errors.push(`${answer.questionId}: Cap[${idx}] missing amount or currency.`);
        }
        if (!cap.calculationBasis) {
          warnings.push(`${answer.questionId}: Cap[${idx}] missing calculationBasis.`);
        }
        if (!cap.evidence || cap.evidence.length === 0) {
          errors.push(`${answer.questionId}: Cap[${idx}] has no evidence.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate IndemnificationAnswer
 */
function validateIndemnificationAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.indemnities || answer.indemnities.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no indemnities defined.`);
    } else {
      answer.indemnities.forEach((ind: any, idx: number) => {
        if (!ind.indemnifyingParty) {
          errors.push(`${answer.questionId}: Indemnity[${idx}] missing indemnifyingParty.`);
        }
        if (!ind.indemnifiedParty) {
          errors.push(`${answer.questionId}: Indemnity[${idx}] missing indemnifiedParty.`);
        }
        if (!ind.trigger || !ind.trigger.description) {
          errors.push(`${answer.questionId}: Indemnity[${idx}] missing trigger.`);
        }
        if (!ind.evidence || ind.evidence.length === 0) {
          errors.push(`${answer.questionId}: Indemnity[${idx}] has no evidence.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate InsuranceAnswer
 */
function validateInsuranceAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.policies || answer.policies.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no insurance policies defined.`);
    } else {
      answer.policies.forEach((policy: any, idx: number) => {
        if (!policy.coverageLimit || typeof policy.coverageLimit.amount !== 'number' || !policy.coverageLimit.currency) {
          errors.push(`${answer.questionId}: Policy[${idx}] missing coverageLimit amount or currency.`);
        }
        if (!policy.limitType) {
          warnings.push(`${answer.questionId}: Policy[${idx}] missing limitType.`);
        }
        if (!policy.evidence || policy.evidence.length === 0) {
          errors.push(`${answer.questionId}: Policy[${idx}] has no evidence.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate IPOwnershipAnswer
 */
function validateIPOwnershipAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.ownership || answer.ownership.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no ownership entries.`);
    } else {
      answer.ownership.forEach((o: any, idx: number) => {
        if (!o.owner || !o.owner.name) {
          errors.push(`${answer.questionId}: Ownership[${idx}] missing owner name.`);
        }
        if (!o.ipType) {
          warnings.push(`${answer.questionId}: Ownership[${idx}] missing ipType.`);
        }
        if (!o.evidence || o.evidence.length === 0) {
          errors.push(`${answer.questionId}: Ownership[${idx}] has no evidence.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate IPLicenseAnswer
 */
function validateIPLicenseAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.licenses || answer.licenses.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no licenses.`);
    } else {
      answer.licenses.forEach((l: any, idx: number) => {
        if (!l.licensor || !l.licensor.name) {
          errors.push(`${answer.questionId}: License[${idx}] missing licensor name.`);
        }
        if (!l.licensee || !l.licensee.name) {
          errors.push(`${answer.questionId}: License[${idx}] missing licensee name.`);
        }
        if (!l.evidence || l.evidence.length === 0) {
          errors.push(`${answer.questionId}: License[${idx}] has no evidence.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate ConfidentialityAnswer
 */
function validateConfidentialityAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.confidentialInfo) {
      warnings.push(`${answer.questionId}: FOUND state but no confidentialInfo definition.`);
    }
    if (!answer.obligations || answer.obligations.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no obligations.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate DataPrivacyAnswer
 */
function validateDataPrivacyAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (answer.hasPrivacyObligations === undefined) {
      warnings.push(`${answer.questionId}: FOUND state but hasPrivacyObligations not specified.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate AssignmentAnswer
 */
function validateAssignmentAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (typeof answer.customerCanAssign !== 'boolean') {
      warnings.push(`${answer.questionId}: customerCanAssign not specified.`);
    }
    if (typeof answer.vendorCanAssign !== 'boolean') {
      warnings.push(`${answer.questionId}: vendorCanAssign not specified.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate SubcontractingAnswer
 */
function validateSubcontractingAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (typeof answer.vendorCanSubcontract !== 'boolean') {
      warnings.push(`${answer.questionId}: vendorCanSubcontract not specified.`);
    }
    if (typeof answer.consentRequired !== 'boolean') {
      warnings.push(`${answer.questionId}: consentRequired not specified.`);
    }
    if (typeof answer.vendorResponsible !== 'boolean') {
      warnings.push(`${answer.questionId}: vendorResponsible not specified.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate ForceMajeureAnswer
 */
function validateForceMajeureAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.coveredEvents || answer.coveredEvents.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no covered events defined.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate WarrantiesAnswer
 */
function validateWarrantiesAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if ((!answer.vendorWarranties || answer.vendorWarranties.length === 0) &&
        (!answer.customerWarranties || answer.customerWarranties.length === 0) &&
        (!answer.warranties || answer.warranties.length === 0)) {
      warnings.push(`${answer.questionId}: FOUND state but no warranties defined.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate LegalAnswer
 */
function validateLegalAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.governingLaw && !answer.jurisdiction && !answer.venue && !answer.disputeResolution) {
      warnings.push(`${answer.questionId}: FOUND state but no governing law, jurisdiction, venue, or dispute resolution.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate NoticesAnswer
 */
function validateNoticesAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.methods || answer.methods.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no notice methods.`);
    }
    if (!answer.addresses || answer.addresses.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no notice addresses.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate AuditAnswer
 */
function validateAuditAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (answer.customerHasAuditRights === undefined) {
      warnings.push(`${answer.questionId}: customerHasAuditRights not specified.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate AmendmentAnswer
 */
function validateAmendmentAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.amendmentMethod) {
      warnings.push(`${answer.questionId}: FOUND state but amendmentMethod missing.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate OtherProvisionsAnswer
 */
function validateOtherProvisionsAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.provisions || answer.provisions.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no provisions.`);
    } else {
      answer.provisions.forEach((p: any, idx: number) => {
        if (!p.evidence || p.evidence.length === 0) {
          errors.push(`${answer.questionId}: Provision[${idx}] has no evidence.`);
        }
        if (!p.materialityRationale) {
          warnings.push(`${answer.questionId}: Provision[${idx}] missing materialityRationale.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate DerivedFinancialAnswer
 */
function validateDerivedFinancialAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.derivedValue || typeof answer.derivedValue.amount !== 'number' || !answer.derivedValue.currency) {
      errors.push(`${answer.questionId}: FOUND state but derivedValue missing or invalid.`);
    }
    if (!answer.derivationMethod) {
      errors.push(`${answer.questionId}: FOUND state but derivationMethod missing.`);
    }
    if (!answer.inputFacts || answer.inputFacts.length === 0) {
      errors.push(`${answer.questionId}: FOUND state but no inputFacts.`);
    }
    // Derived answers must have derivationInputs
    if (!answer.derivationInputs || answer.derivationInputs.length === 0) {
      errors.push(`${answer.questionId}: Derived answer must have derivationInputs.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate ConsequenceAnswer
 */
function validateConsequenceAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.trigger || !answer.trigger.description) {
      errors.push(`${answer.questionId}: FOUND state but trigger is missing.`);
    }
    if (!answer.trigger.evidence || answer.trigger.evidence.length === 0) {
      warnings.push(`${answer.questionId}: trigger has no evidence.`);
    }
    if (!answer.consequences || answer.consequences.length === 0) {
      errors.push(`${answer.questionId}: FOUND state but no consequences defined.`);
    } else {
      answer.consequences.forEach((c: any, idx: number) => {
        if (!c.evidence || c.evidence.length === 0) {
          warnings.push(`${answer.questionId}: Consequence[${idx}] has no evidence.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate ComparisonAnswer
 */
function validateComparisonAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.comparisons || answer.comparisons.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no comparisons.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate ProvisionAnswer
 */
function validateProvisionAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.provisions || answer.provisions.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no provisions.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate StandardAnswer
 */
function validateStandardAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.standards || answer.standards.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no standards.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate RoleAnswer
 */
function validateRoleAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.roles || answer.roles.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no roles.`);
    } else {
      answer.roles.forEach((r: any, idx: number) => {
        if (!r.party || !r.party.name) {
          errors.push(`${answer.questionId}: Role[${idx}] missing party name.`);
        }
        if (!r.role) {
          errors.push(`${answer.questionId}: Role[${idx}] missing role.`);
        }
        if (!r.evidence || r.evidence.length === 0) {
          errors.push(`${answer.questionId}: Role[${idx}] has no evidence.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate ScopeAnswer
 */
function validateScopeAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.scopes || answer.scopes.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no scopes.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate ExceptionAnswer
 */
function validateExceptionAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.exceptions || answer.exceptions.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no exceptions.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate ExclusionAnswer
 */
function validateExclusionAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.exclusions || answer.exclusions.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no exclusions.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate LimitationAnswer
 */
function validateLimitationAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.limitations || answer.limitations.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no limitations.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate RestrictionAnswer
 */
function validateRestrictionAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.restrictions || answer.restrictions.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no restrictions.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate DeadlineAnswer
 */
function validateDeadlineAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.deadlines || answer.deadlines.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no deadlines.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate FrequencyAnswer
 */
function validateFrequencyAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.frequencies || answer.frequencies.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no frequencies.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate MechanismAnswer
 */
function validateMechanismAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.mechanisms || answer.mechanisms.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no mechanisms.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate OwnershipAnswer
 */
function validateOwnershipAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.ownership || answer.ownership.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no ownership entries.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate LicenseAnswer
 */
function validateLicenseAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.licenses || answer.licenses.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no licenses.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate TerminationNoticePeriodAnswer
 */
function validateTerminationNoticePeriodAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.period && !answer.noticePeriodsByType?.length) {
      warnings.push(`${answer.questionId}: FOUND state but no notice period specified.`);
    }
    if (!answer.noticeParty) {
      errors.push(`${answer.questionId}: FOUND state but noticeParty is missing.`);
    }
    if (answer.period && (!answer.period.value || !answer.period.unit)) {
      errors.push(`${answer.questionId}: period.value and period.unit are required.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate TerminationProcedureAnswer
 */
function validateTerminationProcedureAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.steps || answer.steps.length === 0) {
      errors.push(`${answer.questionId}: FOUND state but no procedure steps.`);
    } else {
      answer.steps.forEach((step: any, idx: number) => {
        if (!step.evidence || step.evidence.length === 0) {
          warnings.push(`${answer.questionId}: Step[${idx}] has no evidence.`);
        }
        if (typeof step.order !== 'number') {
          errors.push(`${answer.questionId}: Step[${idx}] missing order.`);
        }
      });
    }
    if (!answer.noticeDetails || !answer.noticeDetails.methods?.length) {
      warnings.push(`${answer.questionId}: FOUND state but noticeDetails missing.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate TerminationConsequencesAnswer
 */
function validateTerminationConsequencesAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.trigger || !answer.trigger.description) {
      errors.push(`${answer.questionId}: FOUND state but trigger is missing.`);
    }
    if (!answer.trigger.evidence || answer.trigger.evidence.length === 0) {
      warnings.push(`${answer.questionId}: trigger has no evidence.`);
    }
    const hasFinancial = answer.financialConsequences && answer.financialConsequences.length > 0;
    const hasNonFinancial = answer.nonFinancialConsequences && answer.nonFinancialConsequences.length > 0;
    const hasPostTerm = answer.postTerminationObligations && answer.postTerminationObligations.length > 0;
    const hasSurvival = answer.survival && answer.survival.length > 0;

    if (!hasFinancial && !hasNonFinancial && !hasPostTerm && !hasSurvival) {
      warnings.push(`${answer.questionId}: FOUND state but no consequences, obligations, or survival provisions defined.`);
    }

    if (hasFinancial) {
      answer.financialConsequences.forEach((fc: any, idx: number) => {
        if (!fc.evidence || fc.evidence.length === 0) {
          warnings.push(`${answer.questionId}: FinancialConsequence[${idx}] has no evidence.`);
        }
        if (!fc.amount && fc.type !== 'custom') {
          warnings.push(`${answer.questionId}: FinancialConsequence[${idx}] missing amount.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate RenewalTermsAnswer
 */
function validateRenewalTermsAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (typeof answer.autoRenews !== 'boolean') {
      errors.push(`${answer.questionId}: FOUND state but autoRenews is not boolean.`);
    }
    if (!answer.renewalMechanism) {
      errors.push(`${answer.questionId}: FOUND state but renewalMechanism is missing.`);
    }
    if (!answer.consentRequired) {
      errors.push(`${answer.questionId}: FOUND state but consentRequired is missing.`);
    }
    if (answer.autoRenews && !answer.renewalTerm) {
      warnings.push(`${answer.questionId}: autoRenews is true but renewalTerm is missing.`);
    }
    if (answer.noticeWindow && !answer.noticeWindow.period) {
      warnings.push(`${answer.questionId}: noticeWindow exists but period is missing.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate NoticeRequirementsAnswer
 */
function validateNoticeRequirementsAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (!answer.noticeDetails || !answer.noticeDetails.methods?.length) {
      errors.push(`${answer.questionId}: FOUND state but noticeDetails missing or no methods.`);
    }
    if (answer.triggeringEvents && answer.triggeringEvents.length === 0) {
      warnings.push(`${answer.questionId}: FOUND state but no triggering events.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate SubcontractingAssignmentAnswer
 */
function validateSubcontractingAssignmentAnswer(answer: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const base = validateEvidencePresence(answer);
  errors.push(...base.errors);
  warnings.push(...base.warnings);

  if (answer.state === 'FOUND') {
    if (typeof answer.permitted !== 'boolean') {
      errors.push(`${answer.questionId}: FOUND state but permitted is not boolean.`);
    }
    if (!answer.actionType) {
      errors.push(`${answer.questionId}: FOUND state but actionType is missing.`);
    }
    if (typeof answer.consentRequired !== 'boolean') {
      errors.push(`${answer.questionId}: FOUND state but consentRequired is not boolean.`);
    }
    if (answer.consentRequired && !answer.consentStandard) {
      warnings.push(`${answer.questionId}: consentRequired is true but consentStandard is missing.`);
    }
    if (typeof answer.responsibilityRetained !== 'boolean') {
      warnings.push(`${answer.questionId}: responsibilityRetained not specified.`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Main validation function - dispatches to type-specific validator
 */
export function validateAnswer(answer: PriorityQuestionAnswer): ValidationResult {
  const schemaType = QUESTION_SCHEMA_MAP[answer.questionId];

  switch (schemaType) {
    case 'DateAnswer':
      return validateDateAnswer(answer);
    case 'BooleanAnswer':
      return validateBooleanAnswer(answer);
    case 'PeriodAnswer':
      return validatePeriodAnswer(answer);
    case 'PartyAnswer':
      return validatePartyAnswer(answer);
    case 'MonetaryAnswer':
      return validateMonetaryAnswer(answer);
    case 'DescriptionAnswer':
      return validateDescriptionAnswer(answer);
    case 'InventoryAnswer':
      return validateInventoryAnswer(answer);
    case 'StatusAnswer':
      return validateStatusAnswer(answer);
    case 'TerminationRightsAnswer':
      return validateTerminationRightsAnswer(answer);
    case 'TerminationTriggersAnswer':
      return validateTerminationTriggersAnswer(answer);
    case 'PostTerminationAnswer':
      return validatePostTerminationAnswer(answer);
    case 'RenewalAnswer':
      return validateRenewalAnswer(answer);
    case 'FeeAnswer':
      return validateFeeAnswer(answer);
    case 'LiabilityAnswer':
      return validateLiabilityAnswer(answer);
    case 'IndemnificationAnswer':
      return validateIndemnificationAnswer(answer);
    case 'InsuranceAnswer':
      return validateInsuranceAnswer(answer);
    case 'IPOwnershipAnswer':
      return validateIPOwnershipAnswer(answer);
    case 'IPLicenseAnswer':
      return validateIPLicenseAnswer(answer);
    case 'ConfidentialityAnswer':
      return validateConfidentialityAnswer(answer);
    case 'DataPrivacyAnswer':
      return validateDataPrivacyAnswer(answer);
    case 'AssignmentAnswer':
      return validateAssignmentAnswer(answer);
    case 'SubcontractingAnswer':
      return validateSubcontractingAnswer(answer);
    case 'ForceMajeureAnswer':
      return validateForceMajeureAnswer(answer);
    case 'WarrantiesAnswer':
      return validateWarrantiesAnswer(answer);
    case 'LegalAnswer':
      return validateLegalAnswer(answer);
    case 'NoticesAnswer':
      return validateNoticesAnswer(answer);
    case 'AuditAnswer':
      return validateAuditAnswer(answer);
    case 'AmendmentAnswer':
      return validateAmendmentAnswer(answer);
    case 'OtherProvisionsAnswer':
      return validateOtherProvisionsAnswer(answer);
    case 'DerivedFinancialAnswer':
      return validateDerivedFinancialAnswer(answer);
    case 'ConsequenceAnswer':
      return validateConsequenceAnswer(answer);
    case 'ComparisonAnswer':
      return validateComparisonAnswer(answer);
    case 'ProvisionAnswer':
      return validateProvisionAnswer(answer);
    case 'StandardAnswer':
      return validateStandardAnswer(answer);
    case 'RoleAnswer':
      return validateRoleAnswer(answer);
    case 'ScopeAnswer':
      return validateScopeAnswer(answer);
    case 'ExceptionAnswer':
      return validateExceptionAnswer(answer);
    case 'ExclusionAnswer':
      return validateExclusionAnswer(answer);
    case 'LimitationAnswer':
      return validateLimitationAnswer(answer);
    case 'RestrictionAnswer':
      return validateRestrictionAnswer(answer);
    case 'DeadlineAnswer':
      return validateDeadlineAnswer(answer);
    case 'FrequencyAnswer':
      return validateFrequencyAnswer(answer);
    case 'MechanismAnswer':
      return validateMechanismAnswer(answer);
    case 'OwnershipAnswer':
      return validateOwnershipAnswer(answer);
    case 'LicenseAnswer':
      return validateLicenseAnswer(answer);
    case 'TerminationNoticePeriodAnswer':
      return validateTerminationNoticePeriodAnswer(answer);
    case 'TerminationProcedureAnswer':
      return validateTerminationProcedureAnswer(answer);
    case 'TerminationConsequencesAnswer':
      return validateTerminationConsequencesAnswer(answer);
    case 'RenewalTermsAnswer':
      return validateRenewalTermsAnswer(answer);
    case 'NoticeRequirementsAnswer':
      return validateNoticeRequirementsAnswer(answer);
    case 'SubcontractingAssignmentAnswer':
      return validateSubcontractingAssignmentAnswer(answer);
    default:
      // Fallback to base validation
      return validateEvidencePresence(answer) as ValidationResult;
  }
}

/**
 * Validate multiple answers
 */
export function validateAnswers(answers: PriorityQuestionAnswer[]): ValidationResult {
  const allErrors: string[] = [];
  const allWarnings: string[] = [];

  answers.forEach(answer => {
    const result = validateAnswer(answer);
    allErrors.push(...result.errors);
    allWarnings.push(...result.warnings);
  });

  return {
    valid: allErrors.length === 0,
    errors: allErrors,
    warnings: allWarnings,
  };
}

/**
 * Quick check: can this answer be considered "verified"?
 * Verified = FOUND state AND has evidence
 */
export function isAnswerVerified(answer: PriorityQuestionAnswer): boolean {
  if (answer.state !== 'FOUND') return false;
  if (!answer.evidence || answer.evidence.length === 0) return false;
  return true;
}

/**
 * Get all question IDs that have schema mappings
 */
export function getMappedQuestionIds(): string[] {
  return Object.keys(QUESTION_SCHEMA_MAP);
}

/**
 * Get unmapped question IDs (should be empty for 54 priority questions)
 */
export function getUnmappedQuestionIds(allQuestionIds: string[]): string[] {
  const mapped = new Set(Object.keys(QUESTION_SCHEMA_MAP));
  return allQuestionIds.filter(id => !mapped.has(id));
}
