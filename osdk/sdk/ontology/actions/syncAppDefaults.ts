import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncAppDefaults {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    configKey: {
      displayName: 'ConfigKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defaultsId: {
      displayName: 'DefaultsId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    defaultValue: {
      displayName: 'DefaultValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    isOverridable: {
      displayName: 'IsOverridable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    overrideCount: {
      displayName: 'OverrideCount';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Synchronizes the application configuration defaults from the defaults.edn resource file.
   */
  export interface Params {
    readonly configKey: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defaultsId: ActionParam.PrimitiveType<'string'>;

    readonly defaultValue: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOverridable: ActionParam.PrimitiveType<'boolean'>;

    readonly overrideCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Synchronizes the application configuration defaults from the defaults.edn resource file.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncAppDefaults.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncAppDefaults.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Synchronizes the application configuration defaults from the defaults.edn resource file.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} configKey
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} defaultsId
 * @param {ActionParam.PrimitiveType<"string">} defaultValue
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOverridable
 * @param {ActionParam.PrimitiveType<"integer">} [overrideCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncAppDefaults extends ActionDefinition<syncAppDefaults.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncAppDefaults';
    description: 'Synchronizes the application configuration defaults from the defaults.edn resource file.';
    displayName: 'Sync App Defaults';
    modifiedEntities: {
      AppDefaults: {
        created: true;
        modified: false;
      };
    };
    parameters: syncAppDefaults.ParamsDefinition;
    rid: 'ri.action.sync-app-defaults';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-app-defaults';

    signatures: syncAppDefaults.Signatures;
  };
  apiName: 'syncAppDefaults';
  type: 'action';
  unsanitizedApiName: 'sync-app-defaults';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncAppDefaults: syncAppDefaults = {
  apiName: 'syncAppDefaults',
  type: 'action',
  unsanitizedApiName: 'sync-app-defaults',
  osdkMetadata: $osdkMetadata,
};
