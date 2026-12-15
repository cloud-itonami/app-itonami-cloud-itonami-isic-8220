import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceRolloutPhase {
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
   * Advances a campaign through the 0-3 rollout-phase gate, requiring all prior phase checks to pass before progression.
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
     * Advances a campaign through the 0-3 rollout-phase gate, requiring all prior phase checks to pass before progression.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceRolloutPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceRolloutPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advances a campaign through the 0-3 rollout-phase gate, requiring all prior phase checks to pass before progression.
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
export interface advanceRolloutPhase extends ActionDefinition<advanceRolloutPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceRolloutPhase';
    description: 'Advances a campaign through the 0-3 rollout-phase gate, requiring all prior phase checks to pass before progression.';
    displayName: 'Advance Rollout Phase';
    modifiedEntities: {
      CampaignDefinition: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceRolloutPhase.ParamsDefinition;
    rid: 'ri.action.advance-rollout-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-rollout-phase';

    signatures: advanceRolloutPhase.Signatures;
  };
  apiName: 'advanceRolloutPhase';
  type: 'action';
  unsanitizedApiName: 'advance-rollout-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceRolloutPhase: advanceRolloutPhase = {
  apiName: 'advanceRolloutPhase',
  type: 'action',
  unsanitizedApiName: 'advance-rollout-phase',
  osdkMetadata: $osdkMetadata,
};
