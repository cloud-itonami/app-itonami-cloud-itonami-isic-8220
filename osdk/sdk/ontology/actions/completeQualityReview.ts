import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeQualityReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coachingNotes: {
      displayName: 'CoachingNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    complianceCheckPassed: {
      displayName: 'ComplianceCheckPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    evaluationScore: {
      displayName: 'EvaluationScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewTimestamp: {
      displayName: 'ReviewTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Finalizes a quality-assurance evaluation for a contact session, recording compliance check results and coaching feedback.
   */
  export interface Params {
    readonly coachingNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly complianceCheckPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluationScore: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly reviewTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes a quality-assurance evaluation for a contact session, recording compliance check results and coaching feedback.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeQualityReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeQualityReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes a quality-assurance evaluation for a contact session, recording compliance check results and coaching feedback.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [coachingNotes]
 * @param {ActionParam.PrimitiveType<"boolean">} complianceCheckPassed
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} evaluationScore
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeQualityReview extends ActionDefinition<completeQualityReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeQualityReview';
    description: 'Finalizes a quality-assurance evaluation for a contact session, recording compliance check results and coaching feedback.';
    displayName: 'Complete Quality Review';
    modifiedEntities: {
      QualityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: completeQualityReview.ParamsDefinition;
    rid: 'ri.action.complete-quality-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-quality-review';

    signatures: completeQualityReview.Signatures;
  };
  apiName: 'completeQualityReview';
  type: 'action';
  unsanitizedApiName: 'complete-quality-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeQualityReview: completeQualityReview = {
  apiName: 'completeQualityReview',
  type: 'action',
  unsanitizedApiName: 'complete-quality-review',
  osdkMetadata: $osdkMetadata,
};
