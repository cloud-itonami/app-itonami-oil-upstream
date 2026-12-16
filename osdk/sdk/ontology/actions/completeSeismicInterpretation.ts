import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeSeismicInterpretation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acquisitionDate: {
      displayName: 'AcquisitionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataQualityScore: {
      displayName: 'DataQualityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    interpretationComplete: {
      displayName: 'InterpretationComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lineKilometers: {
      displayName: 'LineKilometers';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    surveyName: {
      displayName: 'SurveyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Flags the seismic survey as having completed interpretation by setting interpretationComplete to true.
   */
  export interface Params {
    readonly acquisitionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataQualityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly interpretationComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lineKilometers: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly surveyName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags the seismic survey as having completed interpretation by setting interpretationComplete to true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeSeismicInterpretation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeSeismicInterpretation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags the seismic survey as having completed interpretation by setting interpretationComplete to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} acquisitionDate
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [dataQualityScore]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [interpretationComplete]
 * @param {ActionParam.PrimitiveType<"double">} lineKilometers
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} surveyName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeSeismicInterpretation extends ActionDefinition<completeSeismicInterpretation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeSeismicInterpretation';
    description: 'Flags the seismic survey as having completed interpretation by setting interpretationComplete to true.';
    displayName: 'Complete Seismic Interpretation';
    modifiedEntities: {
      SeismicSurvey: {
        created: true;
        modified: false;
      };
    };
    parameters: completeSeismicInterpretation.ParamsDefinition;
    rid: 'ri.action.complete-seismic-interpretation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-seismic-interpretation';

    signatures: completeSeismicInterpretation.Signatures;
  };
  apiName: 'completeSeismicInterpretation';
  type: 'action';
  unsanitizedApiName: 'complete-seismic-interpretation';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeSeismicInterpretation: completeSeismicInterpretation = {
  apiName: 'completeSeismicInterpretation',
  type: 'action',
  unsanitizedApiName: 'complete-seismic-interpretation',
  osdkMetadata: $osdkMetadata,
};
