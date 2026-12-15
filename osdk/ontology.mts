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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-commands under ADR-2608130100 and ADR-0093.",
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

export const objCommandSurface = defineObject({
  apiName: "CommandSurface",
  displayName: "Command Surface",
  pluralDisplayName: "Command Surfaces",
  description: "A named command entry in the itonami command table, resolved by longest-prefix match with path templating, flags, and aliases.",
  primaryKeyPropertyApiName: "commandId",
  titlePropertyApiName: "commandId",
  implementsInterfaces: interfaceMapping,
  properties: {
    commandId: str(),
    commandName: str(),
    resolvedPath: str(),
    hasFlags: bool(),
    aliasCount: int(),
    lastSyncedAt: ts(),
    profileId: str(),
    defaultsId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepositoryProfile = defineObject({
  apiName: "RepositoryProfile",
  displayName: "Repository Profile",
  pluralDisplayName: "Repository Profiles",
  description: "The .itonami/profile.edn admitted or refused by name for a given repository.",
  primaryKeyPropertyApiName: "profileId",
  titlePropertyApiName: "profileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    profileId: str(),
    repoName: str(),
    admitted: bool(),
    botName: str(),
    profileVersion: int(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCliAlias = defineObject({
  apiName: "CliAlias",
  displayName: "CLI Alias",
  pluralDisplayName: "CLI Aliases",
  description: "A reviewed alias entry in the cli-aliases table mapping short names to canonical commands.",
  primaryKeyPropertyApiName: "aliasId",
  titlePropertyApiName: "aliasId",
  implementsInterfaces: interfaceMapping,
  properties: {
    aliasId: str(),
    aliasName: str(),
    canonicalCommand: str(),
    isReviewed: bool(),
    reviewScore: dbl(),
    commandId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppDefaults = defineObject({
  apiName: "AppDefaults",
  displayName: "App Defaults",
  pluralDisplayName: "App Defaultses",
  description: "The application's configuration defaults as declared in resources/cloud-itonami-app.defaults.edn.",
  primaryKeyPropertyApiName: "defaultsId",
  titlePropertyApiName: "defaultsId",
  implementsInterfaces: interfaceMapping,
  properties: {
    defaultsId: str(),
    configKey: str(),
    defaultValue: str(),
    isOverridable: bool(),
    overrideCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaComponent = defineObject({
  apiName: "KotobaComponent",
  displayName: "Kotoba Component",
  pluralDisplayName: "Kotoba Components",
  description: "A compiled Kotoba component (WASM) in the dist directory, built JVM-free for browser or nbb hosts.",
  primaryKeyPropertyApiName: "componentId",
  titlePropertyApiName: "componentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    componentId: str(),
    componentName: str(),
    sourceNamespace: str(),
    targetFormat: str(),
    parityVerified: bool(),
    buildTimestamp: ts(),
    profileId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParityGate = defineObject({
  apiName: "ParityGate",
  displayName: "Parity Gate",
  pluralDisplayName: "Parity Gates",
  description: "A test gate ensuring Kotoba components produce identical results to their Clojure ORACLE counterparts.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateName: str(),
    coveragePercent: dbl(),
    isBlocking: bool(),
    lastRunAt: ts(),
    componentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCommandHasAlias = defineLink({
  apiName: "commandHasAlias",
  one: {
    object: objCommandSurface,
    metadata: {
      apiName: "aliases",
      displayName: "aliases",
      pluralDisplayName: "aliases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCliAlias,
    metadata: {
      apiName: "command",
      displayName: "command",
      pluralDisplayName: "command",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "commandId",
});

export const linkRepositoryHasProfile = defineLink({
  apiName: "repositoryHasProfile",
  one: {
    object: objRepositoryProfile,
    metadata: {
      apiName: "admittedCommands",
      displayName: "admittedCommands",
      pluralDisplayName: "admittedCommands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommandSurface,
    metadata: {
      apiName: "profile",
      displayName: "profile",
      pluralDisplayName: "profile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "profileId",
});

export const linkComponentVerifiedByGate = defineLink({
  apiName: "componentVerifiedByGate",
  one: {
    object: objKotobaComponent,
    metadata: {
      apiName: "verificationGates",
      displayName: "verificationGates",
      pluralDisplayName: "verificationGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParityGate,
    metadata: {
      apiName: "component",
      displayName: "component",
      pluralDisplayName: "component",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "componentId",
});

export const linkAppDefaultsForCommand = defineLink({
  apiName: "appDefaultsForCommand",
  one: {
    object: objAppDefaults,
    metadata: {
      apiName: "applicableCommands",
      displayName: "applicableCommands",
      pluralDisplayName: "applicableCommands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommandSurface,
    metadata: {
      apiName: "defaultsEntry",
      displayName: "defaultsEntry",
      pluralDisplayName: "defaultsEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "defaultsId",
});

export const linkProfileDeclaresBot = defineLink({
  apiName: "profileDeclaresBot",
  one: {
    object: objRepositoryProfile,
    metadata: {
      apiName: "botComponents",
      displayName: "botComponents",
      pluralDisplayName: "botComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaComponent,
    metadata: {
      apiName: "declaringProfile",
      displayName: "declaringProfile",
      pluralDisplayName: "declaringProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "profileId",
});

export const actionRegisterCommandSurface = defineCreateObjectAction({
  objectType: objCommandSurface,
  apiName: "register-command-surface",
  displayName: "Register Command Surface",
  description: "Registers a new command entry in the command surface table from the app's route definitions.",
  status: "active",
  parameterConfiguration: {
    commandId: reqStr(),
    commandName: reqStr(),
    resolvedPath: reqStr(),
    hasFlags: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdmitRepositoryProfile = defineCreateObjectAction({
  objectType: objRepositoryProfile,
  apiName: "admit-repository-profile",
  displayName: "Admit Repository Profile",
  description: "Admits or refuses a repository profile by name, validating it against the command surface.",
  status: "active",
  parameterConfiguration: {
    profileId: reqStr(),
    repoName: reqStr(),
    admitted: reqBool(),
    botName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviewCliAlias = defineCreateObjectAction({
  objectType: objCliAlias,
  apiName: "review-cli-alias",
  displayName: "Review CLI Alias",
  description: "Marks a CLI alias entry as reviewed or unreviewed, updating the review score.",
  status: "active",
  parameterConfiguration: {
    aliasId: reqStr(),
    aliasName: reqStr(),
    canonicalCommand: reqStr(),
    isReviewed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBuildKotobaComponent = defineCreateObjectAction({
  objectType: objKotobaComponent,
  apiName: "build-kotoba-component",
  displayName: "Build Kotoba Component",
  description: "Triggers a JVM-free Kotoba build for the specified component namespace.",
  status: "active",
  parameterConfiguration: {
    componentId: reqStr(),
    componentName: reqStr(),
    sourceNamespace: reqStr(),
    targetFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunParityGate = defineCreateObjectAction({
  objectType: objParityGate,
  apiName: "run-parity-gate",
  displayName: "Run Parity Gate",
  description: "Executes the parity gate test comparing Kotoba output against the Clojure ORACLE.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateName: reqStr(),
    coveragePercent: reqDbl(),
    isBlocking: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncAppDefaults = defineCreateObjectAction({
  objectType: objAppDefaults,
  apiName: "sync-app-defaults",
  displayName: "Sync App Defaults",
  description: "Synchronizes the application configuration defaults from the defaults.edn resource file.",
  status: "active",
  parameterConfiguration: {
    defaultsId: reqStr(),
    configKey: reqStr(),
    defaultValue: reqStr(),
    isOverridable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
