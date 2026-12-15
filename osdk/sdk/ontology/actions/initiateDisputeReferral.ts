import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateDisputeReferral {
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
    referralId: {
      displayName: 'ReferralId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referralStatus: {
      displayName: 'ReferralStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referralTimestamp: {
      displayName: 'ReferralTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceSessionId: {
      displayName: 'SourceSessionId';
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
    verdictAttached: {
      displayName: 'VerdictAttached';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Creates a dispute referral from a support contact session, enforcing the referral contract that refuses any referral carrying a verdict.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly referralId: ActionParam.PrimitiveType<'string'>;

    readonly referralStatus: ActionParam.PrimitiveType<'string'>;

    readonly referralTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceSessionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdictAttached?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a dispute referral from a support contact session, enforcing the referral contract that refuses any referral carrying a verdict.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateDisputeReferral.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateDisputeReferral.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a dispute referral from a support contact session, enforcing the referral contract that refuses any referral carrying a verdict.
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
 * @param {ActionParam.PrimitiveType<"string">} referralId
 * @param {ActionParam.PrimitiveType<"string">} referralStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [referralTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} sourceSessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verdictAttached]
 */
export interface initiateDisputeReferral extends ActionDefinition<initiateDisputeReferral.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateDisputeReferral';
    description: 'Creates a dispute referral from a support contact session, enforcing the referral contract that refuses any referral carrying a verdict.';
    displayName: 'Initiate Dispute Referral';
    modifiedEntities: {
      DisputeReferral: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateDisputeReferral.ParamsDefinition;
    rid: 'ri.action.initiate-dispute-referral';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-dispute-referral';

    signatures: initiateDisputeReferral.Signatures;
  };
  apiName: 'initiateDisputeReferral';
  type: 'action';
  unsanitizedApiName: 'initiate-dispute-referral';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateDisputeReferral: initiateDisputeReferral = {
  apiName: 'initiateDisputeReferral',
  type: 'action',
  unsanitizedApiName: 'initiate-dispute-referral',
  osdkMetadata: $osdkMetadata,
};
