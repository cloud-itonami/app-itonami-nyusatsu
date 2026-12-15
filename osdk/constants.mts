export const REPO_FULL_NAME = "cloud-itonami/app-itonami-nyusatsu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-nyusatsu-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nyusatsuprocurementgraph" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNyusatsu" as const;
export const ONTOLOGY_DISPLAY_NAME = "Nyusatsu Procurement Graph" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking nyusatsu (procurement) artifacts, actors, and social-graph relationships within the Murakumo ingestion pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/nyusatsu-procurement-graph-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementCharter": "charterId",
  "ProcurementActor": "actorId",
  "ProcurementRecord": "recordId",
  "SocialGraphEdge": "edgeId",
  "MurakumoIngestBatch": "batchId"
} as const;
export const ACTION_BINDINGS = {
  "issue-charter": {
    "objectType": "ProcurementCharter",
    "primaryKey": "charterId"
  },
  "register-actor": {
    "objectType": "ProcurementActor",
    "primaryKey": "actorId"
  },
  "normalize-record": {
    "objectType": "ProcurementRecord",
    "primaryKey": "recordId"
  },
  "establish-social-edge": {
    "objectType": "SocialGraphEdge",
    "primaryKey": "edgeId"
  },
  "ingest-batch": {
    "objectType": "MurakumoIngestBatch",
    "primaryKey": "batchId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
