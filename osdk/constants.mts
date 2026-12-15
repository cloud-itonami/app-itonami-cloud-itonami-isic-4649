export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4649" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-464-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.householdgoodswholesale" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4649" as const;
export const ONTOLOGY_DISPLAY_NAME = "HousewareTradeAdvisor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4649 wholesale of other household goods, covering order intake, counterparty diligence, consumer-product-safety verification, physical dispatch, and invoice settlement." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/household-goods-wholesale-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HouseholdOrder": "entityId",
  "CounterpartyRegistry": "entityId",
  "ProductSafetyRecord": "entityId",
  "DispatchShipment": "entityId",
  "InvoiceSettlement": "entityId",
  "GovernorVerdict": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-household-order": {
    "objectType": "HouseholdOrder",
    "primaryKey": "entityId"
  },
  "screen-counterparty": {
    "objectType": "CounterpartyRegistry",
    "primaryKey": "entityId"
  },
  "verify-product-safety": {
    "objectType": "ProductSafetyRecord",
    "primaryKey": "entityId"
  },
  "dispatch-shipment": {
    "objectType": "DispatchShipment",
    "primaryKey": "entityId"
  },
  "settle-invoice": {
    "objectType": "InvoiceSettlement",
    "primaryKey": "entityId"
  },
  "issue-governor-verdict": {
    "objectType": "GovernorVerdict",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
