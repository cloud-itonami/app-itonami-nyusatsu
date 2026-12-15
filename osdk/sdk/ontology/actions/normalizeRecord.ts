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
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    charterId: {
      displayName: 'CharterId';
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
    isNormalized: {
      displayName: 'IsNormalized';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lineItemCount: {
      displayName: 'LineItemCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    normalizedAt: {
      displayName: 'NormalizedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUri: {
      displayName: 'SourceUri';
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
   * Applies normalization rules to a procurement record via the nyusatsu normalize method.
   */
  export interface Params {
    readonly actorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly charterId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isNormalized: ActionParam.PrimitiveType<'boolean'>;

    readonly lineItemCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly normalizedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly sourceUri: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies normalization rules to a procurement record via the nyusatsu normalize method.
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
 * Applies normalization rules to a procurement record via the nyusatsu normalize method.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actorId]
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"string">} [charterId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isNormalized
 * @param {ActionParam.PrimitiveType<"integer">} [lineItemCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} normalizedAt
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"string">} sourceUri
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface normalizeRecord extends ActionDefinition<normalizeRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'normalizeRecord';
    description: 'Applies normalization rules to a procurement record via the nyusatsu normalize method.';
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
