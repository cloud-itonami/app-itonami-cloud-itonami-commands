import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviewCliAlias {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aliasId: {
      displayName: 'AliasId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    aliasName: {
      displayName: 'AliasName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalCommand: {
      displayName: 'CanonicalCommand';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    commandId: {
      displayName: 'CommandId';
      multiplicity: false;
      nullable: true;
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
    isReviewed: {
      displayName: 'IsReviewed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    reviewScore: {
      displayName: 'ReviewScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Marks a CLI alias entry as reviewed or unreviewed, updating the review score.
   */
  export interface Params {
    readonly aliasId: ActionParam.PrimitiveType<'string'>;

    readonly aliasName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalCommand: ActionParam.PrimitiveType<'string'>;

    readonly commandId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReviewed: ActionParam.PrimitiveType<'boolean'>;

    readonly reviewScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a CLI alias entry as reviewed or unreviewed, updating the review score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviewCliAlias.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviewCliAlias.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a CLI alias entry as reviewed or unreviewed, updating the review score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aliasId
 * @param {ActionParam.PrimitiveType<"string">} aliasName
 * @param {ActionParam.PrimitiveType<"string">} canonicalCommand
 * @param {ActionParam.PrimitiveType<"string">} [commandId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isReviewed
 * @param {ActionParam.PrimitiveType<"double">} [reviewScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviewCliAlias extends ActionDefinition<reviewCliAlias.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviewCliAlias';
    description: 'Marks a CLI alias entry as reviewed or unreviewed, updating the review score.';
    displayName: 'Review CLI Alias';
    modifiedEntities: {
      CliAlias: {
        created: true;
        modified: false;
      };
    };
    parameters: reviewCliAlias.ParamsDefinition;
    rid: 'ri.action.review-cli-alias';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'review-cli-alias';

    signatures: reviewCliAlias.Signatures;
  };
  apiName: 'reviewCliAlias';
  type: 'action';
  unsanitizedApiName: 'review-cli-alias';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviewCliAlias: reviewCliAlias = {
  apiName: 'reviewCliAlias',
  type: 'action',
  unsanitizedApiName: 'review-cli-alias',
  osdkMetadata: $osdkMetadata,
};
