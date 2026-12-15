import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyProductSafety {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeRecallFlag: {
      displayName: 'ActiveRecallFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    certificationExpiry: {
      displayName: 'CertificationExpiry';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isChildProduct: {
      displayName: 'IsChildProduct';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    productSku: {
      displayName: 'ProductSku';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recallCount: {
      displayName: 'RecallCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    safetyCertified: {
      displayName: 'SafetyCertified';
      multiplicity: false;
      nullable: false;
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
   * Run consumer-product-safety checks including recall lookup and certification validation.
   */
  export interface Params {
    readonly activeRecallFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly certificationExpiry?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isChildProduct: ActionParam.PrimitiveType<'boolean'>;

    readonly productSku: ActionParam.PrimitiveType<'string'>;

    readonly recallCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly safetyCertified: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run consumer-product-safety checks including recall lookup and certification validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyProductSafety.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyProductSafety.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run consumer-product-safety checks including recall lookup and certification validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeRecallFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} [certificationExpiry]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isChildProduct
 * @param {ActionParam.PrimitiveType<"string">} productSku
 * @param {ActionParam.PrimitiveType<"integer">} [recallCount]
 * @param {ActionParam.PrimitiveType<"boolean">} safetyCertified
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyProductSafety extends ActionDefinition<verifyProductSafety.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyProductSafety';
    description: 'Run consumer-product-safety checks including recall lookup and certification validation.';
    displayName: 'Verify Product Safety';
    modifiedEntities: {
      ProductSafetyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyProductSafety.ParamsDefinition;
    rid: 'ri.action.verify-product-safety';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-product-safety';

    signatures: verifyProductSafety.Signatures;
  };
  apiName: 'verifyProductSafety';
  type: 'action';
  unsanitizedApiName: 'verify-product-safety';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyProductSafety: verifyProductSafety = {
  apiName: 'verifyProductSafety',
  type: 'action',
  unsanitizedApiName: 'verify-product-safety',
  osdkMetadata: $osdkMetadata,
};
