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
  description: "Common governed interface for cloud-itonami/app-itonami-nyusatsu under ADR-2608130100 and ADR-0093.",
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

export const objProcurementCharter = defineObject({
  apiName: "ProcurementCharter",
  displayName: "Procurement Charter",
  pluralDisplayName: "Procurement Charters",
  description: "A governance charter that defines the scope and invariants of a nyusatsu procurement cycle.",
  primaryKeyPropertyApiName: "charterId",
  titlePropertyApiName: "charterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    charterId: str(),
    title: str(),
    issuedAt: ts(),
    isActive: bool(),
    revisionCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementActor = defineObject({
  apiName: "ProcurementActor",
  displayName: "Procurement Actor",
  pluralDisplayName: "Procurement Actors",
  description: "An entity (person or organization) participating in the nyusatsu procurement process.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    displayName: str(),
    role: str(),
    registeredAt: ts(),
    trustScore: dbl(),
    charterId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRecord = defineObject({
  apiName: "ProcurementRecord",
  displayName: "Procurement Record",
  pluralDisplayName: "Procurement Records",
  description: "An individual procurement record ingested and normalized through the nyusatsu pipeline.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    sourceUri: str(),
    normalizedAt: ts(),
    isNormalized: bool(),
    lineItemCount: int(),
    charterId: str(),
    actorId: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialGraphEdge = defineObject({
  apiName: "SocialGraphEdge",
  displayName: "Social Graph Edge",
  pluralDisplayName: "Social Graph Edges",
  description: "A directed edge in the social graph connecting two procurement actors.",
  primaryKeyPropertyApiName: "edgeId",
  titlePropertyApiName: "edgeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    edgeId: str(),
    edgeType: str(),
    weight: dbl(),
    establishedAt: ts(),
    isActive: bool(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoIngestBatch = defineObject({
  apiName: "MurakumoIngestBatch",
  displayName: "Murakumo Ingest Batch",
  pluralDisplayName: "Murakumo Ingest Batchs",
  description: "A batch of records ingested through the Murakumo pipeline for nyusatsu processing.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    sourceRegistry: str(),
    startedAt: ts(),
    completedAt: ts(),
    recordCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCharterGovernsRecords = defineLink({
  apiName: "charterGovernsRecords",
  one: {
    object: objProcurementCharter,
    metadata: {
      apiName: "governedRecords",
      displayName: "governedRecords",
      pluralDisplayName: "governedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRecord,
    metadata: {
      apiName: "governingCharter",
      displayName: "governingCharter",
      pluralDisplayName: "governingCharter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "charterId",
});

export const linkActorParticipatesInRecord = defineLink({
  apiName: "actorParticipatesInRecord",
  one: {
    object: objProcurementActor,
    metadata: {
      apiName: "participatedRecords",
      displayName: "participatedRecords",
      pluralDisplayName: "participatedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRecord,
    metadata: {
      apiName: "participatingActor",
      displayName: "participatingActor",
      pluralDisplayName: "participatingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkActorConnectedViaEdge = defineLink({
  apiName: "actorConnectedViaEdge",
  one: {
    object: objProcurementActor,
    metadata: {
      apiName: "outgoingEdges",
      displayName: "outgoingEdges",
      pluralDisplayName: "outgoingEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialGraphEdge,
    metadata: {
      apiName: "connectedActor",
      displayName: "connectedActor",
      pluralDisplayName: "connectedActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkBatchContainsRecords = defineLink({
  apiName: "batchContainsRecords",
  one: {
    object: objMurakumoIngestBatch,
    metadata: {
      apiName: "ingestedRecords",
      displayName: "ingestedRecords",
      pluralDisplayName: "ingestedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRecord,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkCharterAuthorizesActor = defineLink({
  apiName: "charterAuthorizesActor",
  one: {
    object: objProcurementCharter,
    metadata: {
      apiName: "authorizedActors",
      displayName: "authorizedActors",
      pluralDisplayName: "authorizedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementActor,
    metadata: {
      apiName: "authorizingCharter",
      displayName: "authorizingCharter",
      pluralDisplayName: "authorizingCharter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "charterId",
});

export const actionIssueCharter = defineCreateObjectAction({
  objectType: objProcurementCharter,
  apiName: "issue-charter",
  displayName: "Issue Charter",
  description: "Issues a new procurement charter and sets its active state.",
  status: "active",
  parameterConfiguration: {
    charterId: reqStr(),
    title: reqStr(),
    issuedAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterActor = defineCreateObjectAction({
  objectType: objProcurementActor,
  apiName: "register-actor",
  displayName: "Register Actor",
  description: "Registers a new procurement actor into the nyusatsu graph.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    displayName: reqStr(),
    role: reqStr(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionNormalizeRecord = defineCreateObjectAction({
  objectType: objProcurementRecord,
  apiName: "normalize-record",
  displayName: "Normalize Record",
  description: "Applies normalization rules to a procurement record via the nyusatsu normalize method.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    sourceUri: reqStr(),
    normalizedAt: reqTs(),
    isNormalized: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEstablishSocialEdge = defineCreateObjectAction({
  objectType: objSocialGraphEdge,
  apiName: "establish-social-edge",
  displayName: "Establish Social Edge",
  description: "Creates a directed edge between two procurement actors in the social graph.",
  status: "active",
  parameterConfiguration: {
    edgeId: reqStr(),
    edgeType: reqStr(),
    weight: reqDbl(),
    establishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestBatch = defineCreateObjectAction({
  objectType: objMurakumoIngestBatch,
  apiName: "ingest-batch",
  displayName: "Ingest Batch",
  description: "Initiates a new Murakumo ingest batch from a registered source.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    sourceRegistry: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
