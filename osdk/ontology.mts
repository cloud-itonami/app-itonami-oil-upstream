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
  description: "Common governed interface for cloud-itonami/app-itonami-oil-upstream under ADR-2608130100 and ADR-0093.",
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

export const objExplorationBlock = defineObject({
  apiName: "ExplorationBlock",
  displayName: "Exploration Block",
  pluralDisplayName: "Exploration Blocks",
  description: "A geological exploration block within the Murakumo upstream field area.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blockCode: str(),
    areaSqKm: dbl(),
    licenseExpiryDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDrillingRig = defineObject({
  apiName: "DrillingRig",
  displayName: "Drilling Rig",
  pluralDisplayName: "Drilling Rigs",
  description: "An offshore or onshore drilling rig assigned to upstream operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rigName: str(),
    rigType: str(),
    maxDepthMeters: int(),
    commissionDate: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWellBore = defineObject({
  apiName: "WellBore",
  displayName: "Well Bore",
  pluralDisplayName: "Well Bores",
  description: "A drilled well within an exploration block for oil or gas extraction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    wellName: str(),
    totalDepthMeters: int(),
    wellStatus: str(),
    spuddedDate: ts(),
    hasHydrocarbons: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionFacility = defineObject({
  apiName: "ProductionFacility",
  displayName: "Production Facility",
  pluralDisplayName: "Production Facilitys",
  description: "An offshore or onshore facility processing extracted oil and gas.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityName: str(),
    dailyCapacityBbl: int(),
    commissionDate: ts(),
    isDecommissioned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeismicSurvey = defineObject({
  apiName: "SeismicSurvey",
  displayName: "Seismic Survey",
  pluralDisplayName: "Seismic Surveys",
  description: "A geophysical seismic survey conducted within an exploration block.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surveyCode: str(),
    surveyType: str(),
    coverageAreaSqKm: dbl(),
    acquisitionDate: ts(),
    isInterpretationComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReservoirAssessment = defineObject({
  apiName: "ReservoirAssessment",
  displayName: "Reservoir Assessment",
  pluralDisplayName: "Reservoir Assessments",
  description: "An engineering assessment of recoverable reserves in a well bore.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentCode: str(),
    estimatedReservesBbl: int(),
    recoveryFactorPercent: dbl(),
    assessmentDate: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBlockContainsWellBore = defineLink({
  apiName: "blockContainsWellBore",
  one: {
    object: objExplorationBlock,
    metadata: {
      apiName: "wellBores",
      displayName: "wellBores",
      pluralDisplayName: "wellBores",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWellBore,
    metadata: {
      apiName: "containingBlock",
      displayName: "containingBlock",
      pluralDisplayName: "containingBlock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRigDrillsWellBore = defineLink({
  apiName: "rigDrillsWellBore",
  one: {
    object: objDrillingRig,
    metadata: {
      apiName: "drilledWellBores",
      displayName: "drilledWellBores",
      pluralDisplayName: "drilledWellBores",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWellBore,
    metadata: {
      apiName: "drillingRig",
      displayName: "drillingRig",
      pluralDisplayName: "drillingRig",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWellBoreFeedsFacility = defineLink({
  apiName: "wellBoreFeedsFacility",
  one: {
    object: objWellBore,
    metadata: {
      apiName: "feedingFacilities",
      displayName: "feedingFacilities",
      pluralDisplayName: "feedingFacilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionFacility,
    metadata: {
      apiName: "fedWellBores",
      displayName: "fedWellBores",
      pluralDisplayName: "fedWellBores",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlockHostsSeismicSurvey = defineLink({
  apiName: "blockHostsSeismicSurvey",
  one: {
    object: objExplorationBlock,
    metadata: {
      apiName: "seismicSurveys",
      displayName: "seismicSurveys",
      pluralDisplayName: "seismicSurveys",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeismicSurvey,
    metadata: {
      apiName: "hostingBlock",
      displayName: "hostingBlock",
      pluralDisplayName: "hostingBlock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWellBoreHasReservoirAssessment = defineLink({
  apiName: "wellBoreHasReservoirAssessment",
  one: {
    object: objWellBore,
    metadata: {
      apiName: "reservoirAssessments",
      displayName: "reservoirAssessments",
      pluralDisplayName: "reservoirAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReservoirAssessment,
    metadata: {
      apiName: "assessedWellBore",
      displayName: "assessedWellBore",
      pluralDisplayName: "assessedWellBore",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionActivateExplorationBlock = defineCreateObjectAction({
  objectType: objExplorationBlock,
  apiName: "activate-exploration-block",
  displayName: "Activate Exploration Block",
  description: "Set the isActive property to true for an exploration block, enabling drilling operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blockCode: reqStr(),
    areaSqKm: reqDbl(),
    licenseExpiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDecommissionDrillingRig = defineCreateObjectAction({
  objectType: objDrillingRig,
  apiName: "decommission-drilling-rig",
  displayName: "Decommission Drilling Rig",
  description: "Set isOperational to false and record the decommissioning event for a drilling rig.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rigName: reqStr(),
    rigType: reqStr(),
    maxDepthMeters: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendWellBore = defineCreateObjectAction({
  objectType: objWellBore,
  apiName: "suspend-well-bore",
  displayName: "Suspend Well Bore",
  description: "Update wellStatus to 'suspended' and log the suspension reason for operational or safety concerns.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wellName: reqStr(),
    totalDepthMeters: reqInt(),
    wellStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveReservoirAssessment = defineCreateObjectAction({
  objectType: objReservoirAssessment,
  apiName: "approve-reservoir-assessment",
  displayName: "Approve Reservoir Assessment",
  description: "Set isApproved to true after engineering review of the reservoir assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentCode: reqStr(),
    estimatedReservesBbl: reqInt(),
    recoveryFactorPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteSeismicInterpretation = defineCreateObjectAction({
  objectType: objSeismicSurvey,
  apiName: "complete-seismic-interpretation",
  displayName: "Complete Seismic Interpretation",
  description: "Set isInterpretationComplete to true once geological interpretation of survey data is finalized.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surveyCode: reqStr(),
    surveyType: reqStr(),
    coverageAreaSqKm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
