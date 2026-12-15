import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CommandSurface } from './CommandSurface.js';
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

export namespace CliAlias {
  export type PropertyKeys =
    | 'aliasId'
    | 'aliasName'
    | 'canonicalCommand'
    | 'commandId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isReviewed'
    | 'reviewScore'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly command: $SingleLinkAccessor<CommandSurface>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AliasId'
     */
    readonly aliasId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AliasName'
     */
    readonly aliasName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalCommand'
     */
    readonly canonicalCommand: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommandId'
     */
    readonly commandId: $PropType['string'] | undefined;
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
     *   display name: 'IsReviewed'
     */
    readonly isReviewed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewScore'
     */
    readonly reviewScore: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CliAlias, CliAlias.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CliAlias.Props = keyof CliAlias.Props,
  > = $Osdk.Instance<CliAlias, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CliAlias.Props = keyof CliAlias.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CliAlias extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CliAlias';
  primaryKeyApiName: 'aliasId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CliAlias.ObjectSet;
    props: CliAlias.Props;
    linksType: CliAlias.Links;
    strictProps: CliAlias.StrictProps;
    requiredProps: 'aliasId';
    apiName: 'CliAlias';
    description: 'A reviewed alias entry in the cli-aliases table mapping short names to canonical commands.';
    displayName: 'CLI Alias';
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
      command: $ObjectMetadata.Link<CommandSurface, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'aliasId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AliasId'
       */
      aliasId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AliasName'
       */
      aliasName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalCommand'
       */
      canonicalCommand: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommandId'
       */
      commandId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsReviewed'
       */
      isReviewed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewScore'
       */
      reviewScore: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.CliAlias';
    status: 'ACTIVE';
    titleProperty: 'aliasId';
    type: 'object';
    visibility: undefined;
  };
}

export const CliAlias = {
  type: 'object',
  apiName: 'CliAlias',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'aliasId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CliAlias',
  },
} satisfies CliAlias & { internalDoNotUseMetadata: { rid: string } } as CliAlias;
