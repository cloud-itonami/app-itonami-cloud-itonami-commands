<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-commands — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-commands-v1`
- **Display Name**: COMMANDS Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `commandsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `commandsToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `CommandsSchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (COMMANDS).
- `CommandsConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `CommandsCrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting COMMANDS concepts to external registries.
- `CommandsReceipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for COMMANDS.
