import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CliAlias } from './CliAlias.js';
import type { RepositoryProfile } from './RepositoryProfile.js';
import type { AppDefaults } from './AppDefaults.js';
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

export namespace CommandSurface {
  export type PropertyKeys =
    | 'aliasCount'
    | 'commandId'
    | 'commandName'
    | 'createdAt'
    | 'defaultsId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasFlags'
    | 'lastSyncedAt'
    | 'profileId'
    | 'resolvedPath'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly aliases: CliAlias.ObjectSet;
    readonly defaultsEntry: $SingleLinkAccessor<AppDefaults>;
    readonly profile: $SingleLinkAccessor<RepositoryProfile>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AliasCount'
     */
    readonly aliasCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommandId'
     */
    readonly commandId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CommandName'
     */
    readonly commandName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DefaultsId'
     */
    readonly defaultsId: $PropType['string'] | undefined;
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
     *   display name: 'HasFlags'
     */
    readonly hasFlags: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSyncedAt'
     */
    readonly lastSyncedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProfileId'
     */
    readonly profileId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolvedPath'
     */
    readonly resolvedPath: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CommandSurface, CommandSurface.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommandSurface.Props = keyof CommandSurface.Props,
  > = $Osdk.Instance<CommandSurface, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommandSurface.Props = keyof CommandSurface.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CommandSurface extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CommandSurface';
  primaryKeyApiName: 'commandId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CommandSurface.ObjectSet;
    props: CommandSurface.Props;
    linksType: CommandSurface.Links;
    strictProps: CommandSurface.StrictProps;
    requiredProps: 'commandId';
    apiName: 'CommandSurface';
    description: 'A named command entry in the itonami command table, resolved by longest-prefix match with path templating, flags, and aliases.';
    displayName: 'Command Surface';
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
      aliases: $ObjectMetadata.Link<CliAlias, true>;
      defaultsEntry: $ObjectMetadata.Link<AppDefaults, false>;
      profile: $ObjectMetadata.Link<RepositoryProfile, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'commandId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AliasCount'
       */
      aliasCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommandId'
       */
      commandId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommandName'
       */
      commandName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DefaultsId'
       */
      defaultsId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HasFlags'
       */
      hasFlags: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSyncedAt'
       */
      lastSyncedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProfileId'
       */
      profileId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolvedPath'
       */
      resolvedPath: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CommandSurface';
    status: 'ACTIVE';
    titleProperty: 'commandId';
    type: 'object';
    visibility: undefined;
  };
}

export const CommandSurface = {
  type: 'object',
  apiName: 'CommandSurface',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'commandId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CommandSurface',
  },
} satisfies CommandSurface & { internalDoNotUseMetadata: { rid: string } } as CommandSurface;
