import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-col-andi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAndiRegulatoryRule = defineObject({
  apiName: "AndiRegulatoryRule",
  displayName: "ANDI Regulatory Rule",
  pluralDisplayName: "ANDI Regulatory Rules",
  description: "A self-regulatory rule or standard published by ANDI governing member conduct, industry practice, or compliance obligations.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isActive: bool(),
    memberId: str(),
    factId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAndiMemberOrganization = defineObject({
  apiName: "AndiMemberOrganization",
  displayName: "ANDI Member Organization",
  pluralDisplayName: "ANDI Member Organizations",
  description: "A business entity or association that holds membership in ANDI and is subject to its self-regulatory rules.",
  primaryKeyPropertyApiName: "memberId",
  titlePropertyApiName: "memberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberId: str(),
    legalName: str(),
    nitNumber: str(),
    membershipTier: str(),
    joinedDate: ts(),
    sectorCode: str(),
    complianceStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAndiComplianceFact = defineObject({
  apiName: "AndiComplianceFact",
  displayName: "ANDI Compliance Fact",
  pluralDisplayName: "ANDI Compliance Facts",
  description: "An auditable fact record documenting a member's compliance or non-compliance event against a specific regulatory rule.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    factType: str(),
    factDescription: str(),
    occurredAt: ts(),
    severityLevel: int(),
    isResolved: bool(),
    evidenceHash: str(),
    memberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAndiAuditLedgerEntry = defineObject({
  apiName: "AndiAuditLedgerEntry",
  displayName: "ANDI Audit Ledger Entry",
  pluralDisplayName: "ANDI Audit Ledger Entrys",
  description: "An immutable, append-only ledger entry recording a governance action or state transition for audit transparency.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionType: str(),
    actorId: str(),
    recordedAt: ts(),
    previousStateHash: str(),
    currentHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAndiSectorClassification = defineObject({
  apiName: "AndiSectorClassification",
  displayName: "ANDI Sector Classification",
  pluralDisplayName: "ANDI Sector Classifications",
  description: "An ISIC-aligned sector classification used to categorize member organizations and group regulatory rules by industry.",
  primaryKeyPropertyApiName: "sectorId",
  titlePropertyApiName: "sectorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sectorId: str(),
    isicCode: str(),
    sectorName: str(),
    parentSectorId: str(),
    memberCount: int(),
    isActive: bool(),
    memberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAndiRuleRevision = defineObject({
  apiName: "AndiRuleRevision",
  displayName: "ANDI Rule Revision",
  pluralDisplayName: "ANDI Rule Revisions",
  description: "A specific revision of a regulatory rule, tracking changes, rationale, and approval history.",
  primaryKeyPropertyApiName: "revisionId",
  titlePropertyApiName: "revisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    revisionId: str(),
    revisionNumber: int(),
    changeSummary: str(),
    approvedAt: ts(),
    diffHash: str(),
    isDraft: bool(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberSubjectToRule = defineLink({
  apiName: "memberSubjectToRule",
  one: {
    object: objAndiMemberOrganization,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAndiRegulatoryRule,
    metadata: {
      apiName: "subjectMembers",
      displayName: "subjectMembers",
      pluralDisplayName: "subjectMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkComplianceFactConcernsRule = defineLink({
  apiName: "complianceFactConcernsRule",
  one: {
    object: objAndiComplianceFact,
    metadata: {
      apiName: "relatedFacts",
      displayName: "relatedFacts",
      pluralDisplayName: "relatedFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAndiRegulatoryRule,
    metadata: {
      apiName: "concernedFact",
      displayName: "concernedFact",
      pluralDisplayName: "concernedFact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "factId",
});

export const linkMemberHasComplianceFact = defineLink({
  apiName: "memberHasComplianceFact",
  one: {
    object: objAndiMemberOrganization,
    metadata: {
      apiName: "complianceFacts",
      displayName: "complianceFacts",
      pluralDisplayName: "complianceFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAndiComplianceFact,
    metadata: {
      apiName: "member",
      displayName: "member",
      pluralDisplayName: "member",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkRuleHasRevision = defineLink({
  apiName: "ruleHasRevision",
  one: {
    object: objAndiRegulatoryRule,
    metadata: {
      apiName: "revisions",
      displayName: "revisions",
      pluralDisplayName: "revisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAndiRuleRevision,
    metadata: {
      apiName: "parentRule",
      displayName: "parentRule",
      pluralDisplayName: "parentRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkMemberClassifiedInSector = defineLink({
  apiName: "memberClassifiedInSector",
  one: {
    object: objAndiMemberOrganization,
    metadata: {
      apiName: "sectorMembers",
      displayName: "sectorMembers",
      pluralDisplayName: "sectorMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAndiSectorClassification,
    metadata: {
      apiName: "classifiedMember",
      displayName: "classifiedMember",
      pluralDisplayName: "classifiedMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const actionPublishRegulatoryRule = defineCreateObjectAction({
  objectType: objAndiRegulatoryRule,
  apiName: "publish-regulatory-rule",
  displayName: "Publish Regulatory Rule",
  description: "Publishes a new self-regulatory rule into the ANDI catalog and creates an initial audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceFact = defineCreateObjectAction({
  objectType: objAndiComplianceFact,
  apiName: "record-compliance-fact",
  displayName: "Record Compliance Fact",
  description: "Records a compliance or non-compliance event against a member and rule, linking evidence and updating compliance status.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    factType: reqStr(),
    factDescription: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveRuleRevision = defineCreateObjectAction({
  objectType: objAndiRuleRevision,
  apiName: "approve-rule-revision",
  displayName: "Approve Rule Revision",
  description: "Formally approves a draft rule revision, transitioning it to active status and logging the approval in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    revisionId: reqStr(),
    revisionNumber: reqInt(),
    changeSummary: reqStr(),
    approvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollMemberOrganization = defineCreateObjectAction({
  objectType: objAndiMemberOrganization,
  apiName: "enroll-member-organization",
  displayName: "Enroll Member Organization",
  description: "Registers a new member organization in the ANDI catalog, assigns a membership tier, and links it to relevant sector classifications.",
  status: "active",
  parameterConfiguration: {
    memberId: reqStr(),
    legalName: reqStr(),
    nitNumber: reqStr(),
    membershipTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAndiAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Marks an audit ledger entry as immutable, computing and verifying the chain-of-custody hash for tamper detection.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
