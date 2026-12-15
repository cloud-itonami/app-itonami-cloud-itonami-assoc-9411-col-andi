import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AndiRegulatoryRule } from './AndiRegulatoryRule.js';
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

export namespace AndiRuleRevision {
  export type PropertyKeys =
    | 'approvedAt'
    | 'changeSummary'
    | 'createdAt'
    | 'diffHash'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDraft'
    | 'revisionId'
    | 'revisionNumber'
    | 'ruleId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentRule: $SingleLinkAccessor<AndiRegulatoryRule>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovedAt'
     */
    readonly approvedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChangeSummary'
     */
    readonly changeSummary: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DiffHash'
     */
    readonly diffHash: $PropType['string'] | undefined;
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
     *   display name: 'IsDraft'
     */
    readonly isDraft: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevisionId'
     */
    readonly revisionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RevisionNumber'
     */
    readonly revisionNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleId'
     */
    readonly ruleId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AndiRuleRevision, AndiRuleRevision.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AndiRuleRevision.Props = keyof AndiRuleRevision.Props,
  > = $Osdk.Instance<AndiRuleRevision, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AndiRuleRevision.Props = keyof AndiRuleRevision.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AndiRuleRevision extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AndiRuleRevision';
  primaryKeyApiName: 'revisionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AndiRuleRevision.ObjectSet;
    props: AndiRuleRevision.Props;
    linksType: AndiRuleRevision.Links;
    strictProps: AndiRuleRevision.StrictProps;
    requiredProps: 'revisionId';
    apiName: 'AndiRuleRevision';
    description: 'A specific revision of a regulatory rule, tracking changes, rationale, and approval history.';
    displayName: 'ANDI Rule Revision';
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
      parentRule: $ObjectMetadata.Link<AndiRegulatoryRule, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'revisionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovedAt'
       */
      approvedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChangeSummary'
       */
      changeSummary: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiffHash'
       */
      diffHash: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsDraft'
       */
      isDraft: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevisionId'
       */
      revisionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevisionNumber'
       */
      revisionNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleId'
       */
      ruleId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AndiRuleRevision';
    status: 'ACTIVE';
    titleProperty: 'revisionId';
    type: 'object';
    visibility: undefined;
  };
}

export const AndiRuleRevision = {
  type: 'object',
  apiName: 'AndiRuleRevision',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'revisionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AndiRuleRevision',
  },
} satisfies AndiRuleRevision & { internalDoNotUseMetadata: { rid: string } } as AndiRuleRevision;
