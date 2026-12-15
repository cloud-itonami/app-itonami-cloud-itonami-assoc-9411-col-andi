import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AndiMemberOrganization } from './AndiMemberOrganization.js';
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

export namespace AndiSectorClassification {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'isicCode'
    | 'memberCount'
    | 'memberId'
    | 'parentSectorId'
    | 'sectorId'
    | 'sectorName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly classifiedMember: $SingleLinkAccessor<AndiMemberOrganization>;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsicCode'
     */
    readonly isicCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberCount'
     */
    readonly memberCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberId'
     */
    readonly memberId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParentSectorId'
     */
    readonly parentSectorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectorId'
     */
    readonly sectorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SectorName'
     */
    readonly sectorName: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AndiSectorClassification, AndiSectorClassification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AndiSectorClassification.Props = keyof AndiSectorClassification.Props,
  > = $Osdk.Instance<AndiSectorClassification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AndiSectorClassification.Props = keyof AndiSectorClassification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AndiSectorClassification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AndiSectorClassification';
  primaryKeyApiName: 'sectorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AndiSectorClassification.ObjectSet;
    props: AndiSectorClassification.Props;
    linksType: AndiSectorClassification.Links;
    strictProps: AndiSectorClassification.StrictProps;
    requiredProps: 'sectorId';
    apiName: 'AndiSectorClassification';
    description: 'An ISIC-aligned sector classification used to categorize member organizations and group regulatory rules by industry.';
    displayName: 'ANDI Sector Classification';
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
      classifiedMember: $ObjectMetadata.Link<AndiMemberOrganization, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sectorId';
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicCode'
       */
      isicCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberCount'
       */
      memberCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberId'
       */
      memberId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParentSectorId'
       */
      parentSectorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorId'
       */
      sectorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorName'
       */
      sectorName: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.AndiSectorClassification';
    status: 'ACTIVE';
    titleProperty: 'sectorId';
    type: 'object';
    visibility: undefined;
  };
}

export const AndiSectorClassification = {
  type: 'object',
  apiName: 'AndiSectorClassification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sectorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AndiSectorClassification',
  },
} satisfies AndiSectorClassification & { internalDoNotUseMetadata: { rid: string } } as AndiSectorClassification;
