import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAgent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeSessionCount: {
      displayName: 'ActiveSessionCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    agentId: {
      displayName: 'AgentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    agentType: {
      displayName: 'AgentType';
      multiplicity: false;
      nullable: false;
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
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    trainingCompleted: {
      displayName: 'TrainingCompleted';
      multiplicity: false;
      nullable: true;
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
   * Registers a new human or robotics-assisted agent into the call-centre operations system with initial training status.
   */
  export interface Params {
    readonly activeSessionCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly agentId: ActionParam.PrimitiveType<'string'>;

    readonly agentType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly registrationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly trainingCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new human or robotics-assisted agent into the call-centre operations system with initial training status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAgent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAgent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new human or robotics-assisted agent into the call-centre operations system with initial training status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activeSessionCount]
 * @param {ActionParam.PrimitiveType<"string">} agentId
 * @param {ActionParam.PrimitiveType<"string">} agentType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [trainingCompleted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAgent extends ActionDefinition<registerAgent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAgent';
    description: 'Registers a new human or robotics-assisted agent into the call-centre operations system with initial training status.';
    displayName: 'Register Agent';
    modifiedEntities: {
      AgentRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAgent.ParamsDefinition;
    rid: 'ri.action.register-agent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-agent';

    signatures: registerAgent.Signatures;
  };
  apiName: 'registerAgent';
  type: 'action';
  unsanitizedApiName: 'register-agent';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAgent: registerAgent = {
  apiName: 'registerAgent',
  type: 'action',
  unsanitizedApiName: 'register-agent',
  osdkMetadata: $osdkMetadata,
};
