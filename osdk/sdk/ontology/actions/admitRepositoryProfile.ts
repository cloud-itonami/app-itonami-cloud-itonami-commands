import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace admitRepositoryProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    admitted: {
      displayName: 'Admitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    botName: {
      displayName: 'BotName';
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
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    profileId: {
      displayName: 'ProfileId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    profileVersion: {
      displayName: 'ProfileVersion';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    repoName: {
      displayName: 'RepoName';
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
   * Admits or refuses a repository profile by name, validating it against the command surface.
   */
  export interface Params {
    readonly admitted: ActionParam.PrimitiveType<'boolean'>;

    readonly botName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly profileId: ActionParam.PrimitiveType<'string'>;

    readonly profileVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly repoName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Admits or refuses a repository profile by name, validating it against the command surface.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: admitRepositoryProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<admitRepositoryProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Admits or refuses a repository profile by name, validating it against the command surface.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} admitted
 * @param {ActionParam.PrimitiveType<"string">} botName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} profileId
 * @param {ActionParam.PrimitiveType<"integer">} [profileVersion]
 * @param {ActionParam.PrimitiveType<"string">} repoName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface admitRepositoryProfile extends ActionDefinition<admitRepositoryProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'admitRepositoryProfile';
    description: 'Admits or refuses a repository profile by name, validating it against the command surface.';
    displayName: 'Admit Repository Profile';
    modifiedEntities: {
      RepositoryProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: admitRepositoryProfile.ParamsDefinition;
    rid: 'ri.action.admit-repository-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'admit-repository-profile';

    signatures: admitRepositoryProfile.Signatures;
  };
  apiName: 'admitRepositoryProfile';
  type: 'action';
  unsanitizedApiName: 'admit-repository-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const admitRepositoryProfile: admitRepositoryProfile = {
  apiName: 'admitRepositoryProfile',
  type: 'action',
  unsanitizedApiName: 'admit-repository-profile',
  osdkMetadata: $osdkMetadata,
};
