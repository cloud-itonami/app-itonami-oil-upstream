import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ExplorationBlock } from './ExplorationBlock.js';
import type { DrillingRig } from './DrillingRig.js';
import type { ProductionFacility } from './ProductionFacility.js';
import type { ReservoirAssessment } from './ReservoirAssessment.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WellBore {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasHydrocarbons'
    | 'spuddedDate'
    | 'totalDepthMeters'
    | 'updatedAt'
    | 'validationDigest'
    | 'wellName'
    | 'wellStatus';

  export interface Links {
    readonly containingBlock: $SingleLinkAccessor<ExplorationBlock>;
    readonly drillingRig: $SingleLinkAccessor<DrillingRig>;
    readonly feedingFacilities: ProductionFacility.ObjectSet;
    readonly reservoirAssessments: ReservoirAssessment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasHydrocarbons'
     */
    readonly hasHydrocarbons: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpuddedDate'
     */
    readonly spuddedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalDepthMeters'
     */
    readonly totalDepthMeters: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WellName'
     */
    readonly wellName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WellStatus'
     */
    readonly wellStatus: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WellBore, WellBore.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WellBore.Props = keyof WellBore.Props,
  > = $Osdk.Instance<WellBore, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WellBore.Props = keyof WellBore.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WellBore extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WellBore';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WellBore.ObjectSet;
    props: WellBore.Props;
    linksType: WellBore.Links;
    strictProps: WellBore.StrictProps;
    requiredProps: 'entityId';
    apiName: 'WellBore';
    description: 'A drilled well within an exploration block for oil or gas extraction.';
    displayName: 'Well Bore';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      containingBlock: $ObjectMetadata.Link<ExplorationBlock, false>;
      drillingRig: $ObjectMetadata.Link<DrillingRig, false>;
      feedingFacilities: $ObjectMetadata.Link<ProductionFacility, true>;
      reservoirAssessments: $ObjectMetadata.Link<ReservoirAssessment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasHydrocarbons'
       */
      hasHydrocarbons: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpuddedDate'
       */
      spuddedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalDepthMeters'
       */
      totalDepthMeters: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WellName'
       */
      wellName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WellStatus'
       */
      wellStatus: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WellBore';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const WellBore = {
  type: 'object',
  apiName: 'WellBore',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WellBore',
  },
} satisfies WellBore & { internalDoNotUseMetadata: { rid: string } } as WellBore;
