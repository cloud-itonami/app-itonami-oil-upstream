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
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assessmentName: {
      displayName: 'AssessmentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    originalOilInPlaceBbl: {
      displayName: 'OriginalOilInPlaceBbl';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    recoveryFactorPercent: {
      displayName: 'RecoveryFactorPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Marks the reservoir assessment as formally approved by setting isApproved to true.
   */
  export interface Params {
    readonly assessmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assessmentName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly originalOilInPlaceBbl: ActionParam.PrimitiveType<'double'>;

    readonly recoveryFactorPercent: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks the reservoir assessment as formally approved by setting isApproved to true.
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
 * Marks the reservoir assessment as formally approved by setting isApproved to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentDate]
 * @param {ActionParam.PrimitiveType<"string">} assessmentName
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} originalOilInPlaceBbl
 * @param {ActionParam.PrimitiveType<"double">} recoveryFactorPercent
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveReservoirAssessment extends ActionDefinition<approveReservoirAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveReservoirAssessment';
    description: 'Marks the reservoir assessment as formally approved by setting isApproved to true.';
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
