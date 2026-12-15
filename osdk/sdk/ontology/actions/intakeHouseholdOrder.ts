import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace intakeHouseholdOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isUrgent: {
      displayName: 'IsUrgent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lineItemCount: {
      displayName: 'LineItemCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    orderDate: {
      displayName: 'OrderDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    orderNumber: {
      displayName: 'OrderNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalAmount: {
      displayName: 'TotalAmount';
      multiplicity: false;
      nullable: false;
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
   * Create a new household order record from incoming purchase request data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUrgent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lineItemCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly orderDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly orderNumber: ActionParam.PrimitiveType<'string'>;

    readonly totalAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new household order record from incoming purchase request data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: intakeHouseholdOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<intakeHouseholdOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new household order record from incoming purchase request data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isUrgent]
 * @param {ActionParam.PrimitiveType<"integer">} [lineItemCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} orderDate
 * @param {ActionParam.PrimitiveType<"string">} orderNumber
 * @param {ActionParam.PrimitiveType<"double">} totalAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface intakeHouseholdOrder extends ActionDefinition<intakeHouseholdOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'intakeHouseholdOrder';
    description: 'Create a new household order record from incoming purchase request data.';
    displayName: 'Intake Household Order';
    modifiedEntities: {
      HouseholdOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: intakeHouseholdOrder.ParamsDefinition;
    rid: 'ri.action.intake-household-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'intake-household-order';

    signatures: intakeHouseholdOrder.Signatures;
  };
  apiName: 'intakeHouseholdOrder';
  type: 'action';
  unsanitizedApiName: 'intake-household-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const intakeHouseholdOrder: intakeHouseholdOrder = {
  apiName: 'intakeHouseholdOrder',
  type: 'action',
  unsanitizedApiName: 'intake-household-order',
  osdkMetadata: $osdkMetadata,
};
