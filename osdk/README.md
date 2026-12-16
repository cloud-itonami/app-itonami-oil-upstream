<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-oil-upstream — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-upstream-v1`
- **Display Name**: Oil Upstream Exploration Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `oilUpstreamExplorationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `oilUpstreamExplorationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 0 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ExplorationBlock` (PK: `entityId`) — A geographically defined concession area where oil exploration activities are authorized and tracked.
- `SeismicSurvey` (PK: `entityId`) — A geophysical survey campaign conducted to map subsurface geological structures within an exploration block.
- `ReservoirAssessment` (PK: `entityId`) — An engineering assessment of recoverable hydrocarbon volumes and reservoir characteristics.
- `WellBore` (PK: `entityId`) — A drilled wellbore within an exploration block used for exploration, appraisal, or production purposes.
- `DrillingRig` (PK: `entityId`) — A mobile or fixed drilling unit deployed to drill wellbores within an exploration block.
- `ProductionFacility` (PK: `entityId`) — An onshore or offshore installation that processes and exports hydrocarbons from producing wells.
