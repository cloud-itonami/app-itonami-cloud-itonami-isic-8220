import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateTriageSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    channelType: {
      displayName: 'ChannelType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    handoffTimestamp: {
      displayName: 'HandoffTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triageOutcome: {
      displayName: 'TriageOutcome';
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
  };

  /**
   * Escalates a robotics-assisted triage session to a human agent when confidence falls below threshold or customer requests human contact.
   */
  export interface Params {
    readonly channelType: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoffTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly triageOutcome: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalates a robotics-assisted triage session to a human agent when confidence falls below threshold or customer requests human contact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateTriageSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateTriageSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalates a robotics-assisted triage session to a human agent when confidence falls below threshold or customer requests human contact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} channelType
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [handoffTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"string">} triageOutcome
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateTriageSession extends ActionDefinition<escalateTriageSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateTriageSession';
    description: 'Escalates a robotics-assisted triage session to a human agent when confidence falls below threshold or customer requests human contact.';
    displayName: 'Escalate Triage Session';
    modifiedEntities: {
      TriageSession: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateTriageSession.ParamsDefinition;
    rid: 'ri.action.escalate-triage-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-triage-session';

    signatures: escalateTriageSession.Signatures;
  };
  apiName: 'escalateTriageSession';
  type: 'action';
  unsanitizedApiName: 'escalate-triage-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateTriageSession: escalateTriageSession = {
  apiName: 'escalateTriageSession',
  type: 'action',
  unsanitizedApiName: 'escalate-triage-session',
  osdkMetadata: $osdkMetadata,
};
