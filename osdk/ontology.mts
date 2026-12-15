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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8220 under ADR-2608130100 and ADR-0093.",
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

export const objAgentRegistration = defineObject({
  apiName: "AgentRegistration",
  displayName: "Agent Registration",
  pluralDisplayName: "Agent Registrations",
  description: "A registered human or robotics-assisted agent eligible to handle inbound/outbound customer contact sessions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agentId: str(),
    agentType: str(),
    registrationTimestamp: ts(),
    trainingCompleted: bool(),
    activeSessionCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataHandlingScope = defineObject({
  apiName: "DataHandlingScope",
  displayName: "Data Handling Scope",
  pluralDisplayName: "Data Handling Scopes",
  description: "A governed scope defining what categories of customer data an agent or campaign may access and process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scopeId: str(),
    dataCategory: str(),
    complianceLevel: str(),
    scopeExcluded: bool(),
    lastAuditTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriageSession = defineObject({
  apiName: "TriageSession",
  displayName: "Triage Session",
  pluralDisplayName: "Triage Sessions",
  description: "A robotics-assisted first-line voice or chat triage session that screens and routes customer contact before human-agent handoff.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionId: str(),
    channelType: str(),
    triageOutcome: str(),
    confidenceScore: dbl(),
    handoffTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityRecord = defineObject({
  apiName: "QualityRecord",
  displayName: "Quality Record",
  pluralDisplayName: "Quality Records",
  description: "A quality-assurance record capturing evaluation metrics, coaching notes, and compliance checks for a contact session.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordId: str(),
    evaluationScore: dbl(),
    complianceCheckPassed: bool(),
    coachingNotes: str(),
    reviewTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCampaignDefinition = defineObject({
  apiName: "CampaignDefinition",
  displayName: "Campaign Definition",
  pluralDisplayName: "Campaign Definitions",
  description: "A defined outbound or inbound campaign with verified scope, allowlist constraints, and rollout-phase gating.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignId: str(),
    campaignType: str(),
    rolloutPhase: int(),
    campaignVerified: bool(),
    closedOpAllowlist: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisputeReferral = defineObject({
  apiName: "DisputeReferral",
  displayName: "Dispute Referral",
  pluralDisplayName: "Dispute Referrals",
  description: "A referral record that converts a support contact into a formal dispute without unilateral decision-making by either party.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    referralId: str(),
    sourceSessionId: str(),
    referralStatus: str(),
    verdictAttached: bool(),
    referralTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAgentAssignedToSession = defineLink({
  apiName: "agentAssignedToSession",
  one: {
    object: objAgentRegistration,
    metadata: {
      apiName: "assignedSessions",
      displayName: "assignedSessions",
      pluralDisplayName: "assignedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriageSession,
    metadata: {
      apiName: "assignedAgent",
      displayName: "assignedAgent",
      pluralDisplayName: "assignedAgent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionEvaluatedByRecord = defineLink({
  apiName: "sessionEvaluatedByRecord",
  one: {
    object: objTriageSession,
    metadata: {
      apiName: "qualityRecords",
      displayName: "qualityRecords",
      pluralDisplayName: "qualityRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityRecord,
    metadata: {
      apiName: "evaluatedSession",
      displayName: "evaluatedSession",
      pluralDisplayName: "evaluatedSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignGovernsScope = defineLink({
  apiName: "campaignGovernsScope",
  one: {
    object: objCampaignDefinition,
    metadata: {
      apiName: "governedScopes",
      displayName: "governedScopes",
      pluralDisplayName: "governedScopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDataHandlingScope,
    metadata: {
      apiName: "governingCampaign",
      displayName: "governingCampaign",
      pluralDisplayName: "governingCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionTriggeredReferral = defineLink({
  apiName: "sessionTriggeredReferral",
  one: {
    object: objTriageSession,
    metadata: {
      apiName: "triggeredReferrals",
      displayName: "triggeredReferrals",
      pluralDisplayName: "triggeredReferrals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisputeReferral,
    metadata: {
      apiName: "triggeringSession",
      displayName: "triggeringSession",
      pluralDisplayName: "triggeringSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAgentCoveredByScope = defineLink({
  apiName: "agentCoveredByScope",
  one: {
    object: objDataHandlingScope,
    metadata: {
      apiName: "coveredAgents",
      displayName: "coveredAgents",
      pluralDisplayName: "coveredAgents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAgentRegistration,
    metadata: {
      apiName: "coveringScope",
      displayName: "coveringScope",
      pluralDisplayName: "coveringScope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAgent = defineCreateObjectAction({
  objectType: objAgentRegistration,
  apiName: "register-agent",
  displayName: "Register Agent",
  description: "Registers a new human or robotics-assisted agent into the call-centre operations system with initial training status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agentId: reqStr(),
    agentType: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCampaignScope = defineCreateObjectAction({
  objectType: objCampaignDefinition,
  apiName: "verify-campaign-scope",
  displayName: "Verify Campaign Scope",
  description: "Runs the three HARD permanent checks (campaign-unverified, effect-not-propose, scope-exclusion scan) to validate a campaign against its governed data-handling scopes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignId: reqStr(),
    campaignType: reqStr(),
    rolloutPhase: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateTriageSession = defineCreateObjectAction({
  objectType: objTriageSession,
  apiName: "escalate-triage-session",
  displayName: "Escalate Triage Session",
  description: "Escalates a robotics-assisted triage session to a human agent when confidence falls below threshold or customer requests human contact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionId: reqStr(),
    channelType: reqStr(),
    triageOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteQualityReview = defineCreateObjectAction({
  objectType: objQualityRecord,
  apiName: "complete-quality-review",
  displayName: "Complete Quality Review",
  description: "Finalizes a quality-assurance evaluation for a contact session, recording compliance check results and coaching feedback.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordId: reqStr(),
    evaluationScore: reqDbl(),
    complianceCheckPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateDisputeReferral = defineCreateObjectAction({
  objectType: objDisputeReferral,
  apiName: "initiate-dispute-referral",
  displayName: "Initiate Dispute Referral",
  description: "Creates a dispute referral from a support contact session, enforcing the referral contract that refuses any referral carrying a verdict.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    referralId: reqStr(),
    sourceSessionId: reqStr(),
    referralStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceRolloutPhase = defineCreateObjectAction({
  objectType: objCampaignDefinition,
  apiName: "advance-rollout-phase",
  displayName: "Advance Rollout Phase",
  description: "Advances a campaign through the 0-3 rollout-phase gate, requiring all prior phase checks to pass before progression.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignId: reqStr(),
    campaignType: reqStr(),
    rolloutPhase: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
