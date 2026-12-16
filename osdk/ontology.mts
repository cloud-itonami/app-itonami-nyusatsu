import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProcurementActor = defineObject({
  apiName: "ProcurementActor",
  displayName: "Procurement Actor",
  pluralDisplayName: "Procurement Actors",
  description: "A registered participant in the procurement graph, identified by a DID and manifest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    manifestUri: str(),
    registrationTimestamp: ts(),
    activeStatus: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementCharter = defineObject({
  apiName: "ProcurementCharter",
  displayName: "Procurement Charter",
  pluralDisplayName: "Procurement Charters",
  description: "A governance charter that authorizes execution scope and egress posture for procurement operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    charterCode: str(),
    issuedTimestamp: ts(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRecord = defineObject({
  apiName: "ProcurementRecord",
  displayName: "Procurement Record",
  pluralDisplayName: "Procurement Records",
  description: "A normalized procurement record produced by the normalize pipeline, linked to actors and charters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordCode: str(),
    normalizedPayload: str(),
    ingestTimestamp: ts(),
    validationPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoIngestBatch = defineObject({
  apiName: "MurakumoIngestBatch",
  displayName: "Murakumo Ingest Batch",
  pluralDisplayName: "Murakumo Ingest Batchs",
  description: "A batch of records ingested through the Murakumo pipeline, tracked for provenance and replay.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    recordCount: int(),
    ingestedAt: ts(),
    replayable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialGraphEdge = defineObject({
  apiName: "SocialGraphEdge",
  displayName: "Social Graph Edge",
  pluralDisplayName: "Social Graph Edges",
  description: "A directed edge in the social graph connecting actors, established via establishSocialEdge action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    edgeType: str(),
    edgeWeight: dbl(),
    establishedAt: ts(),
    revoked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorCharter = defineLink({
  apiName: "actorCharter",
  one: {
    object: objProcurementActor,
    metadata: {
      apiName: "charterRecords",
      displayName: "charterRecords",
      pluralDisplayName: "charterRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementCharter,
    metadata: {
      apiName: "actorRecord",
      displayName: "actorRecord",
      pluralDisplayName: "actorRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCharterRecord = defineLink({
  apiName: "charterRecord",
  one: {
    object: objProcurementCharter,
    metadata: {
      apiName: "recordEntries",
      displayName: "recordEntries",
      pluralDisplayName: "recordEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRecord,
    metadata: {
      apiName: "charterRecord",
      displayName: "charterRecord",
      pluralDisplayName: "charterRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchRecord = defineLink({
  apiName: "batchRecord",
  one: {
    object: objMurakumoIngestBatch,
    metadata: {
      apiName: "recordEntries",
      displayName: "recordEntries",
      pluralDisplayName: "recordEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRecord,
    metadata: {
      apiName: "batchRecord",
      displayName: "batchRecord",
      pluralDisplayName: "batchRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorEdge = defineLink({
  apiName: "actorEdge",
  one: {
    object: objProcurementActor,
    metadata: {
      apiName: "edgeRecords",
      displayName: "edgeRecords",
      pluralDisplayName: "edgeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialGraphEdge,
    metadata: {
      apiName: "actorRecord",
      displayName: "actorRecord",
      pluralDisplayName: "actorRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEdgeActor = defineLink({
  apiName: "edgeActor",
  one: {
    object: objSocialGraphEdge,
    metadata: {
      apiName: "targetActorRecords",
      displayName: "targetActorRecords",
      pluralDisplayName: "targetActorRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementActor,
    metadata: {
      apiName: "edgeRecord",
      displayName: "edgeRecord",
      pluralDisplayName: "edgeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "nyusatsuProcurementGraphToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "nyusatsuProcurementGraphGovernedRecords",
      displayName: "nyusatsuProcurementGraphGovernedRecords",
      pluralDisplayName: "nyusatsuProcurementGraphGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementActor,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "nyusatsuProcurementGraphToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "nyusatsuProcurementGraphDomainItems",
      displayName: "nyusatsuProcurementGraphDomainItems",
      pluralDisplayName: "nyusatsuProcurementGraphDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementActor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterActor = defineCreateObjectAction({
  objectType: objProcurementActor,
  apiName: "register-actor",
  displayName: "Register Actor",
  description: "Registers a new procurement actor from a DID manifest, validating identity and setting active status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    manifestUri: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueCharter = defineCreateObjectAction({
  objectType: objProcurementCharter,
  apiName: "issue-charter",
  displayName: "Issue Charter",
  description: "Issues a new procurement charter with execution mode, egress posture, and validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    charterCode: reqStr(),
    issuedTimestamp: reqTs(),
    statusLabel: reqStr(),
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
  description: "Ingests a batch of procurement records through the Murakumo pipeline and tracks provenance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    recordCount: reqInt(),
    ingestedAt: reqTs(),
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
  description: "Normalizes a raw procurement record payload and validates Kotoba invariants.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordCode: reqStr(),
    normalizedPayload: reqStr(),
    ingestTimestamp: reqTs(),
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
  description: "Creates a directed social graph edge between two actors with configurable weight and type.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    edgeType: reqStr(),
    edgeWeight: reqDbl(),
    establishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
