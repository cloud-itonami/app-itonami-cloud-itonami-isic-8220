import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCampaignScope {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    campaignId: {
      displayName: 'CampaignId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    campaignType: {
      displayName: 'CampaignType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    campaignVerified: {
      displayName: 'CampaignVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    closedOpAllowlist: {
      displayName: 'ClosedOpAllowlist';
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
    rolloutPhase: {
      displayName: 'RolloutPhase';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Runs the three HARD permanent checks (campaign-unverified, effect-not-propose, scope-exclusion scan) to validate a campaign against its governed data-handling scopes.
   */
  export interface Params {
    readonly campaignId: ActionParam.PrimitiveType<'string'>;

    readonly campaignType: ActionParam.PrimitiveType<'string'>;

    readonly campaignVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly closedOpAllowlist?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rolloutPhase: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the three HARD permanent checks (campaign-unverified, effect-not-propose, scope-exclusion scan) to validate a campaign against its governed data-handling scopes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCampaignScope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCampaignScope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the three HARD permanent checks (campaign-unverified, effect-not-propose, scope-exclusion scan) to validate a campaign against its governed data-handling scopes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} campaignId
 * @param {ActionParam.PrimitiveType<"string">} campaignType
 * @param {ActionParam.PrimitiveType<"boolean">} [campaignVerified]
 * @param {ActionParam.PrimitiveType<"string">} [closedOpAllowlist]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} rolloutPhase
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyCampaignScope extends ActionDefinition<verifyCampaignScope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCampaignScope';
    description: 'Runs the three HARD permanent checks (campaign-unverified, effect-not-propose, scope-exclusion scan) to validate a campaign against its governed data-handling scopes.';
    displayName: 'Verify Campaign Scope';
    modifiedEntities: {
      CampaignDefinition: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCampaignScope.ParamsDefinition;
    rid: 'ri.action.verify-campaign-scope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-campaign-scope';

    signatures: verifyCampaignScope.Signatures;
  };
  apiName: 'verifyCampaignScope';
  type: 'action';
  unsanitizedApiName: 'verify-campaign-scope';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCampaignScope: verifyCampaignScope = {
  apiName: 'verifyCampaignScope',
  type: 'action',
  unsanitizedApiName: 'verify-campaign-scope',
  osdkMetadata: $osdkMetadata,
};
