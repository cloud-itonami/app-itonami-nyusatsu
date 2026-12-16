import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace normalizeRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ingestTimestamp: {
      displayName: 'IngestTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    normalizedPayload: {
      displayName: 'NormalizedPayload';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordCode: {
      displayName: 'RecordCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
    validationPassed: {
      displayName: 'ValidationPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Normalizes a raw procurement record payload and validates Kotoba invariants.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly normalizedPayload: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordCode: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validationPassed?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Normalizes a raw procurement record payload and validates Kotoba invariants.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: normalizeRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<normalizeRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Normalizes a raw procurement record payload and validates Kotoba invariants.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} ingestTimestamp
 * @param {ActionParam.PrimitiveType<"string">} normalizedPayload
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} recordCode
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [validationPassed]
 */
export interface normalizeRecord extends ActionDefinition<normalizeRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'normalizeRecord';
    description: 'Normalizes a raw procurement record payload and validates Kotoba invariants.';
    displayName: 'Normalize Record';
    modifiedEntities: {
      ProcurementRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: normalizeRecord.ParamsDefinition;
    rid: 'ri.action.normalize-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'normalize-record';

    signatures: normalizeRecord.Signatures;
  };
  apiName: 'normalizeRecord';
  type: 'action';
  unsanitizedApiName: 'normalize-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const normalizeRecord: normalizeRecord = {
  apiName: 'normalizeRecord',
  type: 'action',
  unsanitizedApiName: 'normalize-record',
  osdkMetadata: $osdkMetadata,
};
