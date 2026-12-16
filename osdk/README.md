<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-nyusatsu — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-nyusatsu-v1`
- **Display Name**: Nyusatsu Procurement Graph
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `nyusatsuProcurementGraphToRepositoryAnchor` -> `gov.RepositoryAnchor`, `nyusatsuProcurementGraphToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ProcurementActor` (PK: `entityId`) — A registered participant in the procurement graph, identified by a DID and manifest.
- `ProcurementCharter` (PK: `entityId`) — A governance charter that authorizes execution scope and egress posture for procurement operations.
- `ProcurementRecord` (PK: `entityId`) — A normalized procurement record produced by the normalize pipeline, linked to actors and charters.
- `MurakumoIngestBatch` (PK: `entityId`) — A batch of records ingested through the Murakumo pipeline, tracked for provenance and replay.
- `SocialGraphEdge` (PK: `entityId`) — A directed edge in the social graph connecting actors, established via establishSocialEdge action.
