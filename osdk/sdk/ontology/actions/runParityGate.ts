import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runParityGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    componentId: {
      displayName: 'ComponentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    coveragePercent: {
      displayName: 'CoveragePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateName: {
      displayName: 'GateName';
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
    isBlocking: {
      displayName: 'IsBlocking';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Executes the parity gate test comparing Kotoba output against the Clojure ORACLE.
   */
  export interface Params {
    readonly componentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly coveragePercent: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly gateName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBlocking: ActionParam.PrimitiveType<'boolean'>;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the parity gate test comparing Kotoba output against the Clojure ORACLE.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runParityGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runParityGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the parity gate test comparing Kotoba output against the Clojure ORACLE.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [componentId]
 * @param {ActionParam.PrimitiveType<"double">} coveragePercent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} gateName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isBlocking
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runParityGate extends ActionDefinition<runParityGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runParityGate';
    description: 'Executes the parity gate test comparing Kotoba output against the Clojure ORACLE.';
    displayName: 'Run Parity Gate';
    modifiedEntities: {
      ParityGate: {
        created: true;
        modified: false;
      };
    };
    parameters: runParityGate.ParamsDefinition;
    rid: 'ri.action.run-parity-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-parity-gate';

    signatures: runParityGate.Signatures;
  };
  apiName: 'runParityGate';
  type: 'action';
  unsanitizedApiName: 'run-parity-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const runParityGate: runParityGate = {
  apiName: 'runParityGate',
  type: 'action',
  unsanitizedApiName: 'run-parity-gate',
  osdkMetadata: $osdkMetadata,
};
