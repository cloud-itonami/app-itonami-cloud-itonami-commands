export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-commands" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-commands-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamicommandsurface" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiCommands" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Command Surface Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the command surface of cloud-itonami-app: what operators can name, how names resolve to commands, and what a repository is allowed to say about its own bot." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-command-surface-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CommandSurface": "commandId",
  "RepositoryProfile": "profileId",
  "CliAlias": "aliasId",
  "AppDefaults": "defaultsId",
  "KotobaComponent": "componentId",
  "ParityGate": "gateId"
} as const;
export const ACTION_BINDINGS = {
  "register-command-surface": {
    "objectType": "CommandSurface",
    "primaryKey": "commandId"
  },
  "admit-repository-profile": {
    "objectType": "RepositoryProfile",
    "primaryKey": "profileId"
  },
  "review-cli-alias": {
    "objectType": "CliAlias",
    "primaryKey": "aliasId"
  },
  "build-kotoba-component": {
    "objectType": "KotobaComponent",
    "primaryKey": "componentId"
  },
  "run-parity-gate": {
    "objectType": "ParityGate",
    "primaryKey": "gateId"
  },
  "sync-app-defaults": {
    "objectType": "AppDefaults",
    "primaryKey": "defaultsId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
