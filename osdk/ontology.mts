import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4649 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHouseholdOrder = defineObject({
  apiName: "HouseholdOrder",
  displayName: "Household Order",
  pluralDisplayName: "Household Orders",
  description: "A wholesale purchase order for household goods, small appliances, furniture, toys, or similar consumer goods not classified elsewhere under ISIC 4649.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    orderDate: ts(),
    totalAmount: dbl(),
    isUrgent: bool(),
    lineItemCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCounterpartyRegistry = defineObject({
  apiName: "CounterpartyRegistry",
  displayName: "Counterparty Registry",
  pluralDisplayName: "Counterparty Registrys",
  description: "A registered trading counterparty (buyer or seller) with associated credit, sanctions, and regulatory standing data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryId: str(),
    legalName: str(),
    jurisdictionCode: str(),
    creditScore: dbl(),
    sanctionsCleared: bool(),
    lastScreenedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductSafetyRecord = defineObject({
  apiName: "ProductSafetyRecord",
  displayName: "Product Safety Record",
  pluralDisplayName: "Product Safety Records",
  description: "Consumer-product-safety verification record for a household goods item, including recall status, certification, and children's-product compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productSku: str(),
    safetyCertified: bool(),
    isChildProduct: bool(),
    activeRecallFlag: bool(),
    certificationExpiry: ts(),
    recallCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchShipment = defineObject({
  apiName: "DispatchShipment",
  displayName: "Dispatch Shipment",
  pluralDisplayName: "Dispatch Shipments",
  description: "A physical shipment record tracking the movement of household goods from warehouse to counterparty.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shipmentId: str(),
    dispatchDate: ts(),
    estimatedDeliveryDate: ts(),
    weightKg: dbl(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvoiceSettlement = defineObject({
  apiName: "InvoiceSettlement",
  displayName: "Invoice Settlement",
  pluralDisplayName: "Invoice Settlements",
  description: "An invoice record tracking payment settlement for a completed wholesale order.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    invoiceNumber: str(),
    issuedAt: ts(),
    amountDue: dbl(),
    isSettled: bool(),
    daysOverdue: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorVerdict = defineObject({
  apiName: "GovernorVerdict",
  displayName: "Governor Verdict",
  pluralDisplayName: "Governor Verdicts",
  description: "A decision record produced by the Consumer Product Safety Governor for a counterparty or product, capturing pass/fail status and reasoning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdictId: str(),
    decision: str(),
    rationale: str(),
    evaluatedAt: ts(),
    riskScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderHasCounterparty = defineLink({
  apiName: "orderHasCounterparty",
  one: {
    object: objHouseholdOrder,
    metadata: {
      apiName: "counterparty",
      displayName: "counterparty",
      pluralDisplayName: "counterparty",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCounterpartyRegistry,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderContainsProduct = defineLink({
  apiName: "orderContainsProduct",
  one: {
    object: objHouseholdOrder,
    metadata: {
      apiName: "product",
      displayName: "product",
      pluralDisplayName: "product",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductSafetyRecord,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderDispatchedAs = defineLink({
  apiName: "orderDispatchedAs",
  one: {
    object: objHouseholdOrder,
    metadata: {
      apiName: "shipment",
      displayName: "shipment",
      pluralDisplayName: "shipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchShipment,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderSettledBy = defineLink({
  apiName: "orderSettledBy",
  one: {
    object: objHouseholdOrder,
    metadata: {
      apiName: "invoice",
      displayName: "invoice",
      pluralDisplayName: "invoice",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvoiceSettlement,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductGovernedBy = defineLink({
  apiName: "productGovernedBy",
  one: {
    object: objProductSafetyRecord,
    metadata: {
      apiName: "verdict",
      displayName: "verdict",
      pluralDisplayName: "verdict",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorVerdict,
    metadata: {
      apiName: "products",
      displayName: "products",
      pluralDisplayName: "products",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakeHouseholdOrder = defineCreateObjectAction({
  objectType: objHouseholdOrder,
  apiName: "intake-household-order",
  displayName: "Intake Household Order",
  description: "Create a new household order record from incoming purchase request data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    orderDate: reqTs(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenCounterparty = defineCreateObjectAction({
  objectType: objCounterpartyRegistry,
  apiName: "screen-counterparty",
  displayName: "Screen Counterparty",
  description: "Trigger sanctions and credit screening for a counterparty and update clearance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registryId: reqStr(),
    legalName: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyProductSafety = defineCreateObjectAction({
  objectType: objProductSafetyRecord,
  apiName: "verify-product-safety",
  displayName: "Verify Product Safety",
  description: "Run consumer-product-safety checks including recall lookup and certification validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productSku: reqStr(),
    safetyCertified: reqBool(),
    isChildProduct: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipment = defineCreateObjectAction({
  objectType: objDispatchShipment,
  apiName: "dispatch-shipment",
  displayName: "Dispatch Shipment",
  description: "Create and dispatch a physical shipment for an approved order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shipmentId: reqStr(),
    dispatchDate: reqTs(),
    estimatedDeliveryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleInvoice = defineCreateObjectAction({
  objectType: objInvoiceSettlement,
  apiName: "settle-invoice",
  displayName: "Settle Invoice",
  description: "Mark an invoice as settled and record payment details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invoiceNumber: reqStr(),
    issuedAt: reqTs(),
    amountDue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorVerdict = defineCreateObjectAction({
  objectType: objGovernorVerdict,
  apiName: "issue-governor-verdict",
  displayName: "Issue Governor Verdict",
  description: "Produce a governor decision for a product or counterparty based on accumulated evidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdictId: reqStr(),
    decision: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
