export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8220" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-822-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.callcentreoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8220" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Call Centre Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8220 call-centre service operations covering agent registration, data-handling scope management, robotics-assisted triage, and quality-assurance governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/call-centre-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AgentRegistration": "entityId",
  "DataHandlingScope": "entityId",
  "TriageSession": "entityId",
  "QualityRecord": "entityId",
  "CampaignDefinition": "entityId",
  "DisputeReferral": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-agent": {
    "objectType": "AgentRegistration",
    "primaryKey": "entityId"
  },
  "verify-campaign-scope": {
    "objectType": "CampaignDefinition",
    "primaryKey": "entityId"
  },
  "escalate-triage-session": {
    "objectType": "TriageSession",
    "primaryKey": "entityId"
  },
  "complete-quality-review": {
    "objectType": "QualityRecord",
    "primaryKey": "entityId"
  },
  "initiate-dispute-referral": {
    "objectType": "DisputeReferral",
    "primaryKey": "entityId"
  },
  "advance-rollout-phase": {
    "objectType": "CampaignDefinition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
