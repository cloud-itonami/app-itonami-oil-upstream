import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace suspendWellBore {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    hasHydrocarbons: {
      displayName: 'HasHydrocarbons';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    spuddedDate: {
      displayName: 'SpuddedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalDepthMeters: {
      displayName: 'TotalDepthMeters';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    wellName: {
      displayName: 'WellName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    wellStatus: {
      displayName: 'WellStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Update wellStatus to 'suspended' and log the suspension reason for operational or safety concerns.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasHydrocarbons?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly spuddedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalDepthMeters: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wellName: ActionParam.PrimitiveType<'string'>;

    readonly wellStatus: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update wellStatus to 'suspended' and log the suspension reason for operational or safety concerns.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: suspendWellBore.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<suspendWellBore.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update wellStatus to 'suspended' and log the suspension reason for operational or safety concerns.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasHydrocarbons]
 * @param {ActionParam.PrimitiveType<"timestamp">} [spuddedDate]
 * @param {ActionParam.PrimitiveType<"integer">} totalDepthMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wellName
 * @param {ActionParam.PrimitiveType<"string">} wellStatus
 */
export interface suspendWellBore extends ActionDefinition<suspendWellBore.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'suspendWellBore';
    description: "Update wellStatus to 'suspended' and log the suspension reason for operational or safety concerns.";
    displayName: 'Suspend Well Bore';
    modifiedEntities: {
      WellBore: {
        created: true;
        modified: false;
      };
    };
    parameters: suspendWellBore.ParamsDefinition;
    rid: 'ri.action.suspend-well-bore';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'suspend-well-bore';

    signatures: suspendWellBore.Signatures;
  };
  apiName: 'suspendWellBore';
  type: 'action';
  unsanitizedApiName: 'suspend-well-bore';
  osdkMetadata: typeof $osdkMetadata;
}

export const suspendWellBore: suspendWellBore = {
  apiName: 'suspendWellBore',
  type: 'action',
  unsanitizedApiName: 'suspend-well-bore',
  osdkMetadata: $osdkMetadata,
};
