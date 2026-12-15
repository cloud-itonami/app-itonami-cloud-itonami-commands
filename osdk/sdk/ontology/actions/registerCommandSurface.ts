import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCommandSurface {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aliasCount: {
      displayName: 'AliasCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    commandId: {
      displayName: 'CommandId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    commandName: {
      displayName: 'CommandName';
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
      nullable: true;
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
    hasFlags: {
      displayName: 'HasFlags';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    profileId: {
      displayName: 'ProfileId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resolvedPath: {
      displayName: 'ResolvedPath';
      multiplicity: false;
      nullable: false;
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
   * Registers a new command entry in the command surface table from the app's route definitions.
   */
  export interface Params {
    readonly aliasCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly commandId: ActionParam.PrimitiveType<'string'>;

    readonly commandName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defaultsId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasFlags: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly profileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resolvedPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new command entry in the command surface table from the app's route definitions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCommandSurface.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCommandSurface.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new command entry in the command surface table from the app's route definitions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [aliasCount]
 * @param {ActionParam.PrimitiveType<"string">} commandId
 * @param {ActionParam.PrimitiveType<"string">} commandName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [defaultsId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasFlags
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} [profileId]
 * @param {ActionParam.PrimitiveType<"string">} resolvedPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCommandSurface extends ActionDefinition<registerCommandSurface.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCommandSurface';
    description: "Registers a new command entry in the command surface table from the app's route definitions.";
    displayName: 'Register Command Surface';
    modifiedEntities: {
      CommandSurface: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCommandSurface.ParamsDefinition;
    rid: 'ri.action.register-command-surface';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-command-surface';

    signatures: registerCommandSurface.Signatures;
  };
  apiName: 'registerCommandSurface';
  type: 'action';
  unsanitizedApiName: 'register-command-surface';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCommandSurface: registerCommandSurface = {
  apiName: 'registerCommandSurface',
  type: 'action',
  unsanitizedApiName: 'register-command-surface',
  osdkMetadata: $osdkMetadata,
};
