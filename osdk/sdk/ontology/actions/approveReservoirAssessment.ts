import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveReservoirAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentCode: {
      displayName: 'AssessmentCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    estimatedReservesBbl: {
      displayName: 'EstimatedReservesBbl';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recoveryFactorPercent: {
      displayName: 'RecoveryFactorPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Set isApproved to true after engineering review of the reservoir assessment.
   */
  export interface Params {
    readonly assessmentCode: ActionParam.PrimitiveType<'string'>;

    readonly assessmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedReservesBbl: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recoveryFactorPercent: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set isApproved to true after engineering review of the reservoir assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveReservoirAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveReservoirAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set isApproved to true after engineering review of the reservoir assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assessmentCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} estimatedReservesBbl
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"double">} recoveryFactorPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveReservoirAssessment extends ActionDefinition<approveReservoirAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveReservoirAssessment';
    description: 'Set isApproved to true after engineering review of the reservoir assessment.';
    displayName: 'Approve Reservoir Assessment';
    modifiedEntities: {
      ReservoirAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: approveReservoirAssessment.ParamsDefinition;
    rid: 'ri.action.approve-reservoir-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-reservoir-assessment';

    signatures: approveReservoirAssessment.Signatures;
  };
  apiName: 'approveReservoirAssessment';
  type: 'action';
  unsanitizedApiName: 'approve-reservoir-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveReservoirAssessment: approveReservoirAssessment = {
  apiName: 'approveReservoirAssessment',
  type: 'action',
  unsanitizedApiName: 'approve-reservoir-assessment',
  osdkMetadata: $osdkMetadata,
};
