import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace buildKotobaComponent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    componentId: {
      displayName: 'ComponentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    componentName: {
      displayName: 'ComponentName';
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
    parityVerified: {
      displayName: 'ParityVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    profileId: {
      displayName: 'ProfileId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceNamespace: {
      displayName: 'SourceNamespace';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetFormat: {
      displayName: 'TargetFormat';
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
   * Triggers a JVM-free Kotoba build for the specified component namespace.
   */
  export interface Params {
    readonly buildTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly componentId: ActionParam.PrimitiveType<'string'>;

    readonly componentName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly parityVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly profileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceNamespace: ActionParam.PrimitiveType<'string'>;

    readonly targetFormat: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a JVM-free Kotoba build for the specified component namespace.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: buildKotobaComponent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<buildKotobaComponent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a JVM-free Kotoba build for the specified component namespace.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [buildTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} componentId
 * @param {ActionParam.PrimitiveType<"string">} componentName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [parityVerified]
 * @param {ActionParam.PrimitiveType<"string">} [profileId]
 * @param {ActionParam.PrimitiveType<"string">} sourceNamespace
 * @param {ActionParam.PrimitiveType<"string">} targetFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface buildKotobaComponent extends ActionDefinition<buildKotobaComponent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'buildKotobaComponent';
    description: 'Triggers a JVM-free Kotoba build for the specified component namespace.';
    displayName: 'Build Kotoba Component';
    modifiedEntities: {
      KotobaComponent: {
        created: true;
        modified: false;
      };
    };
    parameters: buildKotobaComponent.ParamsDefinition;
    rid: 'ri.action.build-kotoba-component';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'build-kotoba-component';

    signatures: buildKotobaComponent.Signatures;
  };
  apiName: 'buildKotobaComponent';
  type: 'action';
  unsanitizedApiName: 'build-kotoba-component';
  osdkMetadata: typeof $osdkMetadata;
}

export const buildKotobaComponent: buildKotobaComponent = {
  apiName: 'buildKotobaComponent',
  type: 'action',
  unsanitizedApiName: 'build-kotoba-component',
  osdkMetadata: $osdkMetadata,
};
