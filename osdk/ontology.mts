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

export const objExplorationBlock = defineObject({
  apiName: "ExplorationBlock",
  displayName: "Exploration Block",
  pluralDisplayName: "Exploration Blocks",
  description: "A geographically defined concession area where oil exploration activities are authorized and tracked.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blockCode: str(),
    areaSquareKm: dbl(),
    licenseExpiryDate: ts(),
    isActive: bool(),
    operatorEntity: str(),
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

export const objSeismicSurvey = defineObject({
  apiName: "SeismicSurvey",
  displayName: "Seismic Survey",
  pluralDisplayName: "Seismic Surveys",
  description: "A geophysical survey campaign conducted to map subsurface geological structures within an exploration block.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surveyName: str(),
    acquisitionDate: ts(),
    lineKilometers: dbl(),
    interpretationComplete: bool(),
    dataQualityScore: dbl(),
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

export const objReservoirAssessment = defineObject({
  apiName: "ReservoirAssessment",
  displayName: "Reservoir Assessment",
  pluralDisplayName: "Reservoir Assessments",
  description: "An engineering assessment of recoverable hydrocarbon volumes and reservoir characteristics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentName: str(),
    originalOilInPlaceBbl: dbl(),
    recoveryFactorPercent: dbl(),
    assessmentDate: ts(),
    isApproved: bool(),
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

export const objWellBore = defineObject({
  apiName: "WellBore",
  displayName: "Well Bore",
  pluralDisplayName: "Well Bores",
  description: "A drilled wellbore within an exploration block used for exploration, appraisal, or production purposes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    wellName: str(),
    totalDepthMeters: dbl(),
    drillingStartDate: ts(),
    isSuspended: bool(),
    wellType: str(),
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

export const objDrillingRig = defineObject({
  apiName: "DrillingRig",
  displayName: "Drilling Rig",
  pluralDisplayName: "Drilling Rigs",
  description: "A mobile or fixed drilling unit deployed to drill wellbores within an exploration block.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rigName: str(),
    rigType: str(),
    commissionDate: ts(),
    isDecommissioned: bool(),
    operatingHours: int(),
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

export const objProductionFacility = defineObject({
  apiName: "ProductionFacility",
  displayName: "Production Facility",
  pluralDisplayName: "Production Facilitys",
  description: "An onshore or offshore installation that processes and exports hydrocarbons from producing wells.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityName: str(),
    dailyCapacityBbl: dbl(),
    commissioningDate: ts(),
    isOperational: bool(),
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

export const linkBlockHasSeismicSurvey = defineLink({
  apiName: "blockHasSeismicSurvey",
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
      apiName: "surveyedBlock",
      displayName: "surveyedBlock",
      pluralDisplayName: "surveyedBlock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeismicSurveyInformsAssessment = defineLink({
  apiName: "seismicSurveyInformsAssessment",
  one: {
    object: objSeismicSurvey,
    metadata: {
      apiName: "informedAssessments",
      displayName: "informedAssessments",
      pluralDisplayName: "informedAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReservoirAssessment,
    metadata: {
      apiName: "informingSurvey",
      displayName: "informingSurvey",
      pluralDisplayName: "informingSurvey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWellBoreDrilledByRig = defineLink({
  apiName: "wellBoreDrilledByRig",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "oilUpstreamExplorationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "oilUpstreamExplorationGovernedRecords",
      displayName: "oilUpstreamExplorationGovernedRecords",
      pluralDisplayName: "oilUpstreamExplorationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExplorationBlock,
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
  apiName: "oilUpstreamExplorationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "oilUpstreamExplorationDomainItems",
      displayName: "oilUpstreamExplorationDomainItems",
      pluralDisplayName: "oilUpstreamExplorationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExplorationBlock,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateExplorationBlock = defineCreateObjectAction({
  objectType: objExplorationBlock,
  apiName: "activate-exploration-block",
  displayName: "Activate Exploration Block",
  description: "Sets the isActive property to true, authorizing operations within the exploration block.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blockCode: reqStr(),
    areaSquareKm: reqDbl(),
    licenseExpiryDate: reqTs(),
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
  description: "Marks the reservoir assessment as formally approved by setting isApproved to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentName: reqStr(),
    originalOilInPlaceBbl: reqDbl(),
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
  description: "Flags the seismic survey as having completed interpretation by setting interpretationComplete to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surveyName: reqStr(),
    acquisitionDate: reqTs(),
    lineKilometers: reqDbl(),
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
  description: "Marks the drilling rig as decommissioned by setting isDecommissioned to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rigName: reqStr(),
    rigType: reqStr(),
    commissionDate: reqTs(),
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
  description: "Suspends drilling or production operations on the well bore by setting isSuspended to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wellName: reqStr(),
    totalDepthMeters: reqDbl(),
    drillingStartDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
