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

export namespace AppDefaults {
  export type PropertyKeys =
    | 'configKey'
    | 'createdAt'
    | 'defaultsId'
    | 'defaultValue'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOverridable'
    | 'overrideCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly applicableCommands: CommandSurface.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConfigKey'
     */
    readonly configKey: $PropType['string'] | undefined;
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
    readonly defaultsId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DefaultValue'
     */
    readonly defaultValue: $PropType['string'] | undefined;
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
     *   display name: 'IsOverridable'
     */
    readonly isOverridable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OverrideCount'
     */
    readonly overrideCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AppDefaults, AppDefaults.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AppDefaults.Props = keyof AppDefaults.Props,
  > = $Osdk.Instance<AppDefaults, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AppDefaults.Props = keyof AppDefaults.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AppDefaults extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AppDefaults';
  primaryKeyApiName: 'defaultsId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AppDefaults.ObjectSet;
    props: AppDefaults.Props;
    linksType: AppDefaults.Links;
    strictProps: AppDefaults.StrictProps;
    requiredProps: 'defaultsId';
    apiName: 'AppDefaults';
    description: "The application's configuration defaults as declared in resources/cloud-itonami-app.defaults.edn.";
    displayName: 'App Defaults';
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
      applicableCommands: $ObjectMetadata.Link<CommandSurface, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'defaultsId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConfigKey'
       */
      configKey: $PropertyDef<'string', 'nullable', 'single'>;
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
      defaultsId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DefaultValue'
       */
      defaultValue: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsOverridable'
       */
      isOverridable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OverrideCount'
       */
      overrideCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.AppDefaults';
    status: 'ACTIVE';
    titleProperty: 'defaultsId';
    type: 'object';
    visibility: undefined;
  };
}

export const AppDefaults = {
  type: 'object',
  apiName: 'AppDefaults',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'defaultsId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AppDefaults',
  },
} satisfies AppDefaults & { internalDoNotUseMetadata: { rid: string } } as AppDefaults;
