export const REPO_FULL_NAME = "cloud-itonami/app-itonami-oil-upstream" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-upstream-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.oilupstreammurakumo" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOilUpstream" as const;
export const ONTOLOGY_DISPLAY_NAME = "Murakumo Oil Upstream Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for upstream oil exploration, drilling, and production management within the Itonami Murakumo field operations." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/oil-upstream-murakumo-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ExplorationBlock": "entityId",
  "DrillingRig": "entityId",
  "WellBore": "entityId",
  "ProductionFacility": "entityId",
  "SeismicSurvey": "entityId",
  "ReservoirAssessment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-exploration-block": {
    "objectType": "ExplorationBlock",
    "primaryKey": "entityId"
  },
  "decommission-drilling-rig": {
    "objectType": "DrillingRig",
    "primaryKey": "entityId"
  },
  "suspend-well-bore": {
    "objectType": "WellBore",
    "primaryKey": "entityId"
  },
  "approve-reservoir-assessment": {
    "objectType": "ReservoirAssessment",
    "primaryKey": "entityId"
  },
  "complete-seismic-interpretation": {
    "objectType": "SeismicSurvey",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
