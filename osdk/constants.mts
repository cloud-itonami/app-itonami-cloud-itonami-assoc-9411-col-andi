export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-col-andi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.andiindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411ColAn" as const;
export const ONTOLOGY_DISPLAY_NAME = "ANDI Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking, auditing, and governing the self-regulatory rules and compliance facts published by ANDI (Asociación Nacional de Empresarios de Colombia) under ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/andi-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AndiRegulatoryRule": "ruleId",
  "AndiMemberOrganization": "memberId",
  "AndiComplianceFact": "factId",
  "AndiAuditLedgerEntry": "ledgerEntryId",
  "AndiSectorClassification": "sectorId",
  "AndiRuleRevision": "revisionId"
} as const;
export const ACTION_BINDINGS = {
  "publish-regulatory-rule": {
    "objectType": "AndiRegulatoryRule",
    "primaryKey": "ruleId"
  },
  "record-compliance-fact": {
    "objectType": "AndiComplianceFact",
    "primaryKey": "factId"
  },
  "approve-rule-revision": {
    "objectType": "AndiRuleRevision",
    "primaryKey": "revisionId"
  },
  "enroll-member-organization": {
    "objectType": "AndiMemberOrganization",
    "primaryKey": "memberId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AndiAuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
