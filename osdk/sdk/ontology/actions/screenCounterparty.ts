import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenCounterparty {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    creditScore: {
      displayName: 'CreditScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastScreenedAt: {
      displayName: 'LastScreenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registryId: {
      displayName: 'RegistryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sanctionsCleared: {
      displayName: 'SanctionsCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Trigger sanctions and credit screening for a counterparty and update clearance status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creditScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly lastScreenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly registryId: ActionParam.PrimitiveType<'string'>;

    readonly sanctionsCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger sanctions and credit screening for a counterparty and update clearance status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenCounterparty.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenCounterparty.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger sanctions and credit screening for a counterparty and update clearance status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [creditScore]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastScreenedAt]
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"string">} registryId
 * @param {ActionParam.PrimitiveType<"boolean">} [sanctionsCleared]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenCounterparty extends ActionDefinition<screenCounterparty.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenCounterparty';
    description: 'Trigger sanctions and credit screening for a counterparty and update clearance status.';
    displayName: 'Screen Counterparty';
    modifiedEntities: {
      CounterpartyRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: screenCounterparty.ParamsDefinition;
    rid: 'ri.action.screen-counterparty';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-counterparty';

    signatures: screenCounterparty.Signatures;
  };
  apiName: 'screenCounterparty';
  type: 'action';
  unsanitizedApiName: 'screen-counterparty';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenCounterparty: screenCounterparty = {
  apiName: 'screenCounterparty',
  type: 'action',
  unsanitizedApiName: 'screen-counterparty',
  osdkMetadata: $osdkMetadata,
};
