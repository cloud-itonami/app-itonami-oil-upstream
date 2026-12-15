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
      nullable: true;
      type: 'timestamp';
    };
    coverageAreaSqKm: {
      displayName: 'CoverageAreaSqKm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isInterpretationComplete: {
      displayName: 'IsInterpretationComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    surveyCode: {
      displayName: 'SurveyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surveyType: {
      displayName: 'SurveyType';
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
   * Set isInterpretationComplete to true once geological interpretation of survey data is finalized.
   */
  export interface Params {
    readonly acquisitionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly coverageAreaSqKm: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isInterpretationComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly surveyCode: ActionParam.PrimitiveType<'string'>;

    readonly surveyType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set isInterpretationComplete to true once geological interpretation of survey data is finalized.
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
 * Set isInterpretationComplete to true once geological interpretation of survey data is finalized.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [acquisitionDate]
 * @param {ActionParam.PrimitiveType<"double">} coverageAreaSqKm
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isInterpretationComplete]
 * @param {ActionParam.PrimitiveType<"string">} surveyCode
 * @param {ActionParam.PrimitiveType<"string">} surveyType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeSeismicInterpretation extends ActionDefinition<completeSeismicInterpretation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeSeismicInterpretation';
    description: 'Set isInterpretationComplete to true once geological interpretation of survey data is finalized.';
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
