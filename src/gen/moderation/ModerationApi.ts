import type { ApiClient, StreamResponse } from '../../gen-imports';
import type {
  AnalyzeRequest,
  AnalyzeResponse,
  AppealRequest,
  AppealResponse,
  BanRequest,
  BulkActionAppealsRequest,
  BulkActionAppealsResponse,
  BulkDeleteActionConfigRequest,
  BulkDeleteActionConfigResponse,
  BulkDismissNoraInsightsRequest,
  BulkDismissNoraInsightsResponse,
  BulkImageModerationRequest,
  BulkImageModerationResponse,
  BulkUpsertActionConfigRequest,
  BulkUpsertActionConfigResponse,
  BypassRequest,
  BypassResponse,
  CheckRequest,
  CheckResponse,
  CheckS3AccessRequest,
  CheckS3AccessResponse,
  CountReviewQueueRequest,
  CountReviewQueueResponse,
  CreatePolicyTestSetRequest,
  CreateQueueRequest,
  CustomCheckRequest,
  CustomCheckResponse,
  DeleteActionConfigResponse,
  DeleteModerationConfigResponse,
  DeleteModerationRuleResponse,
  DeleteModerationTemplateResponse,
  DeleteQueueRequest,
  DismissNoraInsightRequest,
  FlagItemResponse,
  FlagRequest,
  GetActionConfigResponse,
  GetAgentReviewStatusResponse,
  GetAppealResponse,
  GetConfigResponse,
  GetConfigVersionResponse,
  GetFlagCountRequest,
  GetFlagCountResponse,
  GetModerationRuleResponse,
  GetReviewQueueItemResponse,
  GetSetupSessionResponse,
  InsertActionLogRequest,
  InsertActionLogResponse,
  LabelsRequest,
  LabelsResponse,
  ListAgentFeedbackResponse,
  ListConfigVersionsResponse,
  ListQueuesResponse,
  ModerationBanResponse,
  MuteRequest,
  MuteResponse,
  NoraInsightCardResponse,
  PolicyTestRunResponse,
  PolicyTestSetListResponse,
  PolicyTestSetResponse,
  PublishConfigVersionRequest,
  PublishConfigVersionResponse,
  QueryAppealsRequest,
  QueryAppealsResponse,
  QueryFeedModerationTemplatesResponse,
  QueryLabelResultsRequest,
  QueryLabelResultsResponse,
  QueryModerationConfigsRequest,
  QueryModerationConfigsResponse,
  QueryModerationFeedbackRequest,
  QueryModerationFeedbackResponse,
  QueryModerationFlagsRequest,
  QueryModerationFlagsResponse,
  QueryModerationLogsRequest,
  QueryModerationLogsResponse,
  QueryModerationRulesRequest,
  QueryModerationRulesResponse,
  QueryNoraInsightsRequest,
  QueryNoraInsightsResponse,
  QueryReviewQueueRequest,
  QueryReviewQueueResponse,
  QueueResponse,
  Response,
  RevealMediaRequest,
  RevealMediaResponse,
  SaveConfigVersionRequest,
  SaveConfigVersionResponse,
  SubmitActionRequest,
  SubmitActionResponse,
  SubmitAgentFeedbackRequest,
  SubmitAgentFeedbackResponse,
  SubmitModerationFeedbackRequest,
  SubmitModerationFeedbackResponse,
  UnbanRequest,
  UnbanResponse,
  UnmuteRequest,
  UnmuteResponse,
  UpdateQueueRequest,
  UpsertActionConfigRequest,
  UpsertActionConfigResponse,
  UpsertConfigRequest,
  UpsertConfigResponse,
  UpsertModerationRuleRequest,
  UpsertModerationRuleResponse,
  UpsertModerationTemplateRequest,
  UpsertModerationTemplateResponse,
  UpsertSetupSessionRequest,
  UpsertSetupSessionResponse,
} from '../models';
import { decoders } from '../model-decoders/decoders';

export class ModerationApi {
  constructor(public readonly apiClient: ApiClient) {}

  async getActionConfig(request?: {
    queue_type?: string;
    entity_type?: string;
    exclude_defaults?: boolean;
    only_defaults?: boolean;
    user_id?: string;
  }): Promise<StreamResponse<GetActionConfigResponse>> {
    const queryParams = {
      queue_type: request?.queue_type,
      entity_type: request?.entity_type,
      exclude_defaults: request?.exclude_defaults,
      only_defaults: request?.only_defaults,
      user_id: request?.user_id,
    };

    const response = await this.apiClient.sendRequest<GetActionConfigResponse>(
      'GET',
      '/api/v2/moderation/action_config',
      undefined,
      queryParams,
    );

    decoders['GetActionConfigResponse']?.(response);

    return response;
  }

  async upsertActionConfig(
    request: UpsertActionConfigRequest,
  ): Promise<StreamResponse<UpsertActionConfigResponse>> {
    const body = {
      action: request?.action,
      entity_type: request?.entity_type,
      order: request?.order,
      description: request?.description,
      icon: request?.icon,
      id: request?.id,
      queue_type: request?.queue_type,
      user_id: request?.user_id,
      custom: request?.custom,
      user: request?.user,
    };

    const response =
      await this.apiClient.sendRequest<UpsertActionConfigResponse>(
        'POST',
        '/api/v2/moderation/action_config',
        undefined,
        undefined,
        body,
      );

    decoders['UpsertActionConfigResponse']?.(response);

    return response;
  }

  async bulkUpsertActionConfig(
    request: BulkUpsertActionConfigRequest,
  ): Promise<StreamResponse<BulkUpsertActionConfigResponse>> {
    const body = {
      action_configs: request?.action_configs,
      user_id: request?.user_id,
      user: request?.user,
    };

    const response =
      await this.apiClient.sendRequest<BulkUpsertActionConfigResponse>(
        'POST',
        '/api/v2/moderation/action_config/bulk',
        undefined,
        undefined,
        body,
      );

    decoders['BulkUpsertActionConfigResponse']?.(response);

    return response;
  }

  async bulkDeleteActionConfig(
    request: BulkDeleteActionConfigRequest,
  ): Promise<StreamResponse<BulkDeleteActionConfigResponse>> {
    const body = {
      ids: request?.ids,
      user_id: request?.user_id,
      user: request?.user,
    };

    const response =
      await this.apiClient.sendRequest<BulkDeleteActionConfigResponse>(
        'POST',
        '/api/v2/moderation/action_config/bulk_delete',
        undefined,
        undefined,
        body,
      );

    decoders['BulkDeleteActionConfigResponse']?.(response);

    return response;
  }

  async deleteActionConfig(request: {
    id: string;
    user_id?: string;
  }): Promise<StreamResponse<DeleteActionConfigResponse>> {
    const queryParams = {
      user_id: request?.user_id,
    };
    const pathParams = {
      id: request?.id,
    };

    const response =
      await this.apiClient.sendRequest<DeleteActionConfigResponse>(
        'DELETE',
        '/api/v2/moderation/action_config/{id}',
        pathParams,
        queryParams,
      );

    decoders['DeleteActionConfigResponse']?.(response);

    return response;
  }

  async insertActionLog(
    request: InsertActionLogRequest,
  ): Promise<StreamResponse<InsertActionLogResponse>> {
    const body = {
      action_type: request?.action_type,
      entity_creator_id: request?.entity_creator_id,
      entity_id: request?.entity_id,
      entity_type: request?.entity_type,
      reason: request?.reason,
      reporter_type: request?.reporter_type,
      reporter_user_id: request?.reporter_user_id,
      custom: request?.custom,
    };

    const response = await this.apiClient.sendRequest<InsertActionLogResponse>(
      'POST',
      '/api/v2/moderation/action_logs',
      undefined,
      undefined,
      body,
    );

    decoders['InsertActionLogResponse']?.(response);

    return response;
  }

  async listAgentFeedback(request?: {
    limit?: number;
    next?: string;
  }): Promise<StreamResponse<ListAgentFeedbackResponse>> {
    const queryParams = {
      limit: request?.limit,
      next: request?.next,
    };

    const response =
      await this.apiClient.sendRequest<ListAgentFeedbackResponse>(
        'GET',
        '/api/v2/moderation/agent_feedback',
        undefined,
        queryParams,
      );

    decoders['ListAgentFeedbackResponse']?.(response);

    return response;
  }

  async submitAgentFeedback(
    request: SubmitAgentFeedbackRequest,
  ): Promise<StreamResponse<SubmitAgentFeedbackResponse>> {
    const body = {
      item_id: request?.item_id,
      moderator_action: request?.moderator_action,
      improvement: request?.improvement,
      reason: request?.reason,
      user_id: request?.user_id,
      user: request?.user,
    };

    const response =
      await this.apiClient.sendRequest<SubmitAgentFeedbackResponse>(
        'POST',
        '/api/v2/moderation/agent_feedback',
        undefined,
        undefined,
        body,
      );

    decoders['SubmitAgentFeedbackResponse']?.(response);

    return response;
  }

  async getAgentReviewStatus(): Promise<
    StreamResponse<GetAgentReviewStatusResponse>
  > {
    const response =
      await this.apiClient.sendRequest<GetAgentReviewStatusResponse>(
        'GET',
        '/api/v2/moderation/agent_review_status',
        undefined,
        undefined,
      );

    decoders['GetAgentReviewStatusResponse']?.(response);

    return response;
  }

  async analyze(
    request?: AnalyzeRequest,
  ): Promise<StreamResponse<AnalyzeResponse>> {
    const body = {
      async_response: request?.async_response,
      config_key: request?.config_key,
      content_published_at: request?.content_published_at,
      country_code: request?.country_code,
      entity_creator_id: request?.entity_creator_id,
      entity_id: request?.entity_id,
      entity_type: request?.entity_type,
      user_id: request?.user_id,
      country_codes: request?.country_codes,
      content_ids: request?.content_ids,
      custom: request?.custom,
      texts: request?.texts,
      user: request?.user,
    };

    const response = await this.apiClient.sendRequest<AnalyzeResponse>(
      'POST',
      '/api/v2/moderation/analyze',
      undefined,
      undefined,
      body,
    );

    decoders['AnalyzeResponse']?.(response);

    return response;
  }

  async appeal(
    request: AppealRequest,
  ): Promise<StreamResponse<AppealResponse>> {
    const body = {
      appeal_reason: request?.appeal_reason,
      entity_id: request?.entity_id,
      entity_type: request?.entity_type,
      channel_cid: request?.channel_cid,
      review_queue_item_id: request?.review_queue_item_id,
      user_id: request?.user_id,
      attachments: request?.attachments,
      user: request?.user,
    };

    const response = await this.apiClient.sendRequest<AppealResponse>(
      'POST',
      '/api/v2/moderation/appeal',
      undefined,
      undefined,
      body,
    );

    decoders['AppealResponse']?.(response);

    return response;
  }

  async getAppeal(request: {
    id: string;
  }): Promise<StreamResponse<GetAppealResponse>> {
    const pathParams = {
      id: request?.id,
    };

    const response = await this.apiClient.sendRequest<GetAppealResponse>(
      'GET',
      '/api/v2/moderation/appeal/{id}',
      pathParams,
      undefined,
    );

    decoders['GetAppealResponse']?.(response);

    return response;
  }

  async queryAppeals(
    request?: QueryAppealsRequest,
  ): Promise<StreamResponse<QueryAppealsResponse>> {
    const body = {
      include_count: request?.include_count,
      limit: request?.limit,
      next: request?.next,
      prev: request?.prev,
      user_id: request?.user_id,
      sort: request?.sort,
      filter: request?.filter,
      user: request?.user,
    };

    const response = await this.apiClient.sendRequest<QueryAppealsResponse>(
      'POST',
      '/api/v2/moderation/appeals',
      undefined,
      undefined,
      body,
    );

    decoders['QueryAppealsResponse']?.(response);

    return response;
  }

  async bulkActionAppeals(
    request: BulkActionAppealsRequest,
  ): Promise<StreamResponse<BulkActionAppealsResponse>> {
    const body = {
      action_type: request?.action_type,
      appeal_ids: request?.appeal_ids,
      user_id: request?.user_id,
      mark_reviewed: request?.mark_reviewed,
      reject_appeal: request?.reject_appeal,
      restore: request?.restore,
      unban: request?.unban,
      unblock: request?.unblock,
      user: request?.user,
    };

    const response =
      await this.apiClient.sendRequest<BulkActionAppealsResponse>(
        'POST',
        '/api/v2/moderation/appeals/bulk_action',
        undefined,
        undefined,
        body,
      );

    decoders['BulkActionAppealsResponse']?.(response);

    return response;
  }

  async ban(
    request: BanRequest,
  ): Promise<StreamResponse<ModerationBanResponse>> {
    const body = {
      target_user_id: request?.target_user_id,
      ban_from_future_channels: request?.ban_from_future_channels,
      banned_by_id: request?.banned_by_id,
      channel_cid: request?.channel_cid,
      channel_type: request?.channel_type,
      delete_messages: request?.delete_messages,
      delete_reactions: request?.delete_reactions,
      feed_fid: request?.feed_fid,
      ip_ban: request?.ip_ban,
      reason: request?.reason,
      shadow: request?.shadow,
      timeout: request?.timeout,
      banned_by: request?.banned_by,
    };

    const response = await this.apiClient.sendRequest<ModerationBanResponse>(
      'POST',
      '/api/v2/moderation/ban',
      undefined,
      undefined,
      body,
    );

    decoders['ModerationBanResponse']?.(response);

    return response;
  }

  async bulkImageModeration(
    request: BulkImageModerationRequest,
  ): Promise<StreamResponse<BulkImageModerationResponse>> {
    const body = {
      csv_file: request?.csv_file,
    };

    const response =
      await this.apiClient.sendRequest<BulkImageModerationResponse>(
        'POST',
        '/api/v2/moderation/bulk_image_moderation',
        undefined,
        undefined,
        body,
      );

    decoders['BulkImageModerationResponse']?.(response);

    return response;
  }

  async bypass(
    request: BypassRequest,
  ): Promise<StreamResponse<BypassResponse>> {
    const body = {
      enabled: request?.enabled,
      target_user_id: request?.target_user_id,
    };

    const response = await this.apiClient.sendRequest<BypassResponse>(
      'POST',
      '/api/v2/moderation/bypass',
      undefined,
      undefined,
      body,
    );

    decoders['BypassResponse']?.(response);

    return response;
  }

  async check(request: CheckRequest): Promise<StreamResponse<CheckResponse>> {
    const body = {
      entity_creator_id: request?.entity_creator_id,
      entity_id: request?.entity_id,
      entity_type: request?.entity_type,
      config_key: request?.config_key,
      config_team: request?.config_team,
      content_published_at: request?.content_published_at,
      country_code: request?.country_code,
      test_mode: request?.test_mode,
      user_id: request?.user_id,
      country_codes: request?.country_codes,
      config: request?.config,
      moderation_payload: request?.moderation_payload,
      options: request?.options,
      user: request?.user,
    };

    const response = await this.apiClient.sendRequest<CheckResponse>(
      'POST',
      '/api/v2/moderation/check',
      undefined,
      undefined,
      body,
    );

    decoders['CheckResponse']?.(response);

    return response;
  }

  async checkS3Access(
    request?: CheckS3AccessRequest,
  ): Promise<StreamResponse<CheckS3AccessResponse>> {
    const body = {
      s3_url: request?.s3_url,
    };

    const response = await this.apiClient.sendRequest<CheckS3AccessResponse>(
      'POST',
      '/api/v2/moderation/check_s3_access',
      undefined,
      undefined,
      body,
    );

    decoders['CheckS3AccessResponse']?.(response);

    return response;
  }

  async upsertConfig(
    request: UpsertConfigRequest,
  ): Promise<StreamResponse<UpsertConfigResponse>> {
    const body = {
      key: request?.key,
      async: request?.async,
      team: request?.team,
      user_id: request?.user_id,
      ai_audio_config: request?.ai_audio_config,
      ai_image_config: request?.ai_image_config,
      ai_text_config: request?.ai_text_config,
      ai_video_config: request?.ai_video_config,
      automod_platform_circumvention_config:
        request?.automod_platform_circumvention_config,
      automod_semantic_filters_config: request?.automod_semantic_filters_config,
      automod_toxicity_config: request?.automod_toxicity_config,
      aws_rekognition_config: request?.aws_rekognition_config,
      block_list_config: request?.block_list_config,
      bodyguard_config: request?.bodyguard_config,
      engine: request?.engine,
      flood_config: request?.flood_config,
      google_vision_config: request?.google_vision_config,
      intent_config: request?.intent_config,
      llm_config: request?.llm_config,
      rule_builder_config: request?.rule_builder_config,
      user: request?.user,
      velocity_filter_config: request?.velocity_filter_config,
      video_call_rule_config: request?.video_call_rule_config,
    };

    const response = await this.apiClient.sendRequest<UpsertConfigResponse>(
      'POST',
      '/api/v2/moderation/config',
      undefined,
      undefined,
      body,
    );

    decoders['UpsertConfigResponse']?.(response);

    return response;
  }

  async saveConfigVersion(
    request: SaveConfigVersionRequest,
  ): Promise<StreamResponse<SaveConfigVersionResponse>> {
    const body = {
      base_version: request?.base_version,
      key: request?.key,
      async: request?.async,
      team: request?.team,
      user_id: request?.user_id,
      ai_audio_config: request?.ai_audio_config,
      ai_image_config: request?.ai_image_config,
      ai_text_config: request?.ai_text_config,
      ai_video_config: request?.ai_video_config,
      automod_platform_circumvention_config:
        request?.automod_platform_circumvention_config,
      automod_semantic_filters_config: request?.automod_semantic_filters_config,
      automod_toxicity_config: request?.automod_toxicity_config,
      aws_rekognition_config: request?.aws_rekognition_config,
      block_list_config: request?.block_list_config,
      bodyguard_config: request?.bodyguard_config,
      engine: request?.engine,
      flood_config: request?.flood_config,
      google_vision_config: request?.google_vision_config,
      intent_config: request?.intent_config,
      llm_config: request?.llm_config,
      rule_builder_config: request?.rule_builder_config,
      user: request?.user,
      velocity_filter_config: request?.velocity_filter_config,
      video_call_rule_config: request?.video_call_rule_config,
    };

    const response =
      await this.apiClient.sendRequest<SaveConfigVersionResponse>(
        'POST',
        '/api/v2/moderation/config/versions',
        undefined,
        undefined,
        body,
      );

    decoders['SaveConfigVersionResponse']?.(response);

    return response;
  }

  async deleteConfig(request: {
    key: string;
    team?: string;
    user_id?: string;
  }): Promise<StreamResponse<DeleteModerationConfigResponse>> {
    const queryParams = {
      team: request?.team,
      user_id: request?.user_id,
    };
    const pathParams = {
      key: request?.key,
    };

    const response =
      await this.apiClient.sendRequest<DeleteModerationConfigResponse>(
        'DELETE',
        '/api/v2/moderation/config/{key}',
        pathParams,
        queryParams,
      );

    decoders['DeleteModerationConfigResponse']?.(response);

    return response;
  }

  async getConfig(request: {
    key: string;
    team?: string;
  }): Promise<StreamResponse<GetConfigResponse>> {
    const queryParams = {
      team: request?.team,
    };
    const pathParams = {
      key: request?.key,
    };

    const response = await this.apiClient.sendRequest<GetConfigResponse>(
      'GET',
      '/api/v2/moderation/config/{key}',
      pathParams,
      queryParams,
    );

    decoders['GetConfigResponse']?.(response);

    return response;
  }

  async listConfigVersions(request: {
    key: string;
    team?: string;
  }): Promise<StreamResponse<ListConfigVersionsResponse>> {
    const queryParams = {
      team: request?.team,
    };
    const pathParams = {
      key: request?.key,
    };

    const response =
      await this.apiClient.sendRequest<ListConfigVersionsResponse>(
        'GET',
        '/api/v2/moderation/config/{key}/versions',
        pathParams,
        queryParams,
      );

    decoders['ListConfigVersionsResponse']?.(response);

    return response;
  }

  async getConfigVersion(request: {
    key: string;
    version: number;
    team?: string;
  }): Promise<StreamResponse<GetConfigVersionResponse>> {
    const queryParams = {
      team: request?.team,
    };
    const pathParams = {
      key: request?.key,
      version: request?.version,
    };

    const response = await this.apiClient.sendRequest<GetConfigVersionResponse>(
      'GET',
      '/api/v2/moderation/config/{key}/versions/{version}',
      pathParams,
      queryParams,
    );

    decoders['GetConfigVersionResponse']?.(response);

    return response;
  }

  async publishConfigVersion(
    request: PublishConfigVersionRequest & { key: string; version: number },
  ): Promise<StreamResponse<PublishConfigVersionResponse>> {
    const pathParams = {
      key: request?.key,
      version: request?.version,
    };
    const body = {
      team: request?.team,
      user_id: request?.user_id,
      user: request?.user,
    };

    const response =
      await this.apiClient.sendRequest<PublishConfigVersionResponse>(
        'POST',
        '/api/v2/moderation/config/{key}/versions/{version}/publish',
        pathParams,
        undefined,
        body,
      );

    decoders['PublishConfigVersionResponse']?.(response);

    return response;
  }

  async queryModerationConfigs(
    request?: QueryModerationConfigsRequest,
  ): Promise<StreamResponse<QueryModerationConfigsResponse>> {
    const body = {
      limit: request?.limit,
      next: request?.next,
      prev: request?.prev,
      user_id: request?.user_id,
      sort: request?.sort,
      filter: request?.filter,
      user: request?.user,
    };

    const response =
      await this.apiClient.sendRequest<QueryModerationConfigsResponse>(
        'POST',
        '/api/v2/moderation/configs',
        undefined,
        undefined,
        body,
      );

    decoders['QueryModerationConfigsResponse']?.(response);

    return response;
  }

  async customCheck(
    request: CustomCheckRequest,
  ): Promise<StreamResponse<CustomCheckResponse>> {
    const body = {
      entity_id: request?.entity_id,
      entity_type: request?.entity_type,
      flags: request?.flags,
      entity_creator_id: request?.entity_creator_id,
      user_id: request?.user_id,
      moderation_payload: request?.moderation_payload,
      user: request?.user,
    };

    const response = await this.apiClient.sendRequest<CustomCheckResponse>(
      'POST',
      '/api/v2/moderation/custom_check',
      undefined,
      undefined,
      body,
    );

    decoders['CustomCheckResponse']?.(response);

    return response;
  }

  async queryModerationFeedback(
    request?: QueryModerationFeedbackRequest,
  ): Promise<StreamResponse<QueryModerationFeedbackResponse>> {
    const body = {
      item_limit: request?.item_limit,
      limit: request?.limit,
      next: request?.next,
      prev: request?.prev,
      user_id: request?.user_id,
      sort: request?.sort,
      filter: request?.filter,
      user: request?.user,
    };

    const response =
      await this.apiClient.sendRequest<QueryModerationFeedbackResponse>(
        'POST',
        '/api/v2/moderation/feedback_items',
        undefined,
        undefined,
        body,
      );

    decoders['QueryModerationFeedbackResponse']?.(response);

    return response;
  }

  async v2DeleteTemplate(request?: {
    name?: string;
  }): Promise<StreamResponse<DeleteModerationTemplateResponse>> {
    const queryParams = {
      name: request?.name,
    };

    const response =
      await this.apiClient.sendRequest<DeleteModerationTemplateResponse>(
        'DELETE',
        '/api/v2/moderation/feeds_moderation_template',
        undefined,
        queryParams,
      );

    decoders['DeleteModerationTemplateResponse']?.(response);

    return response;
  }

  async v2QueryTemplates(): Promise<
    StreamResponse<QueryFeedModerationTemplatesResponse>
  > {
    const response =
      await this.apiClient.sendRequest<QueryFeedModerationTemplatesResponse>(
        'GET',
        '/api/v2/moderation/feeds_moderation_template',
        undefined,
        undefined,
      );

    decoders['QueryFeedModerationTemplatesResponse']?.(response);

    return response;
  }

  async v2UpsertTemplate(
    request: UpsertModerationTemplateRequest,
  ): Promise<StreamResponse<UpsertModerationTemplateResponse>> {
    const body = {
      name: request?.name,
      config: request?.config,
    };

    const response =
      await this.apiClient.sendRequest<UpsertModerationTemplateResponse>(
        'POST',
        '/api/v2/moderation/feeds_moderation_template',
        undefined,
        undefined,
        body,
      );

    decoders['UpsertModerationTemplateResponse']?.(response);

    return response;
  }

  async flag(request: FlagRequest): Promise<StreamResponse<FlagItemResponse>> {
    const body = {
      entity_id: request?.entity_id,
      entity_type: request?.entity_type,
      entity_creator_id: request?.entity_creator_id,
      reason: request?.reason,
      user_id: request?.user_id,
      custom: request?.custom,
      moderation_payload: request?.moderation_payload,
      user: request?.user,
    };

    const response = await this.apiClient.sendRequest<FlagItemResponse>(
      'POST',
      '/api/v2/moderation/flag',
      undefined,
      undefined,
      body,
    );

    decoders['FlagItemResponse']?.(response);

    return response;
  }

  async getFlagCount(
    request: GetFlagCountRequest,
  ): Promise<StreamResponse<GetFlagCountResponse>> {
    const body = {
      entity_creator_id: request?.entity_creator_id,
      entity_type: request?.entity_type,
    };

    const response = await this.apiClient.sendRequest<GetFlagCountResponse>(
      'POST',
      '/api/v2/moderation/flag_count',
      undefined,
      undefined,
      body,
    );

    decoders['GetFlagCountResponse']?.(response);

    return response;
  }

  async queryModerationFlags(
    request?: QueryModerationFlagsRequest,
  ): Promise<StreamResponse<QueryModerationFlagsResponse>> {
    const body = {
      limit: request?.limit,
      next: request?.next,
      prev: request?.prev,
      sort: request?.sort,
      filter: request?.filter,
    };

    const response =
      await this.apiClient.sendRequest<QueryModerationFlagsResponse>(
        'POST',
        '/api/v2/moderation/flags',
        undefined,
        undefined,
        body,
      );

    decoders['QueryModerationFlagsResponse']?.(response);

    return response;
  }

  async labels(
    request: LabelsRequest,
  ): Promise<StreamResponse<LabelsResponse>> {
    const body = {
      content: request?.content,
      category: request?.category,
      content_id: request?.content_id,
      content_type: request?.content_type,
      dry_run: request?.dry_run,
      policy: request?.policy,
      user_id: request?.user_id,
    };

    const response = await this.apiClient.sendRequest<LabelsResponse>(
      'POST',
      '/api/v2/moderation/labels',
      undefined,
      undefined,
      body,
    );

    decoders['LabelsResponse']?.(response);

    return response;
  }

  async queryLabelResults(
    request?: QueryLabelResultsRequest,
  ): Promise<StreamResponse<QueryLabelResultsResponse>> {
    const body = {
      limit: request?.limit,
      next: request?.next,
      prev: request?.prev,
      user_id: request?.user_id,
      sort: request?.sort,
      filter: request?.filter,
      user: request?.user,
    };

    const response =
      await this.apiClient.sendRequest<QueryLabelResultsResponse>(
        'POST',
        '/api/v2/moderation/labels/results',
        undefined,
        undefined,
        body,
      );

    decoders['QueryLabelResultsResponse']?.(response);

    return response;
  }

  async queryModerationLogs(
    request?: QueryModerationLogsRequest,
  ): Promise<StreamResponse<QueryModerationLogsResponse>> {
    const body = {
      limit: request?.limit,
      next: request?.next,
      prev: request?.prev,
      user_id: request?.user_id,
      sort: request?.sort,
      filter: request?.filter,
      user: request?.user,
    };

    const response =
      await this.apiClient.sendRequest<QueryModerationLogsResponse>(
        'POST',
        '/api/v2/moderation/logs',
        undefined,
        undefined,
        body,
      );

    decoders['QueryModerationLogsResponse']?.(response);

    return response;
  }

  async upsertModerationRule(
    request: UpsertModerationRuleRequest,
  ): Promise<StreamResponse<UpsertModerationRuleResponse>> {
    const body = {
      name: request?.name,
      rule_type: request?.rule_type,
      cooldown_period: request?.cooldown_period,
      description: request?.description,
      enabled: request?.enabled,
      logic: request?.logic,
      team: request?.team,
      user_id: request?.user_id,
      action_sequences: request?.action_sequences,
      conditions: request?.conditions,
      config_keys: request?.config_keys,
      groups: request?.groups,
      action: request?.action,
      user: request?.user,
    };

    const response =
      await this.apiClient.sendRequest<UpsertModerationRuleResponse>(
        'POST',
        '/api/v2/moderation/moderation_rule',
        undefined,
        undefined,
        body,
      );

    decoders['UpsertModerationRuleResponse']?.(response);

    return response;
  }

  async deleteModerationRule(request: {
    id: string;
    user_id?: string;
  }): Promise<StreamResponse<DeleteModerationRuleResponse>> {
    const queryParams = {
      user_id: request?.user_id,
    };
    const pathParams = {
      id: request?.id,
    };

    const response =
      await this.apiClient.sendRequest<DeleteModerationRuleResponse>(
        'DELETE',
        '/api/v2/moderation/moderation_rule/{id}',
        pathParams,
        queryParams,
      );

    decoders['DeleteModerationRuleResponse']?.(response);

    return response;
  }

  async getModerationRule(request: {
    id: string;
  }): Promise<StreamResponse<GetModerationRuleResponse>> {
    const pathParams = {
      id: request?.id,
    };

    const response =
      await this.apiClient.sendRequest<GetModerationRuleResponse>(
        'GET',
        '/api/v2/moderation/moderation_rule/{id}',
        pathParams,
        undefined,
      );

    decoders['GetModerationRuleResponse']?.(response);

    return response;
  }

  async queryModerationRules(
    request?: QueryModerationRulesRequest,
  ): Promise<StreamResponse<QueryModerationRulesResponse>> {
    const body = {
      limit: request?.limit,
      next: request?.next,
      prev: request?.prev,
      user_id: request?.user_id,
      sort: request?.sort,
      filter: request?.filter,
      user: request?.user,
    };

    const response =
      await this.apiClient.sendRequest<QueryModerationRulesResponse>(
        'POST',
        '/api/v2/moderation/moderation_rules',
        undefined,
        undefined,
        body,
      );

    decoders['QueryModerationRulesResponse']?.(response);

    return response;
  }

  async mute(request: MuteRequest): Promise<StreamResponse<MuteResponse>> {
    const body = {
      target_ids: request?.target_ids,
      timeout: request?.timeout,
      user_id: request?.user_id,
      user: request?.user,
    };

    const response = await this.apiClient.sendRequest<MuteResponse>(
      'POST',
      '/api/v2/moderation/mute',
      undefined,
      undefined,
      body,
    );

    decoders['MuteResponse']?.(response);

    return response;
  }

  async queryNoraInsights(
    request?: QueryNoraInsightsRequest,
  ): Promise<StreamResponse<QueryNoraInsightsResponse>> {
    const body = {
      kind: request?.kind,
      limit: request?.limit,
      next: request?.next,
      prev: request?.prev,
      ids: request?.ids,
      kinds: request?.kinds,
      status: request?.status,
    };

    const response =
      await this.apiClient.sendRequest<QueryNoraInsightsResponse>(
        'POST',
        '/api/v2/moderation/nora/insights',
        undefined,
        undefined,
        body,
      );

    decoders['QueryNoraInsightsResponse']?.(response);

    return response;
  }

  async bulkDismissNoraInsights(
    request: BulkDismissNoraInsightsRequest,
  ): Promise<StreamResponse<BulkDismissNoraInsightsResponse>> {
    const body = {
      ids: request?.ids,
      never_again: request?.never_again,
      reason: request?.reason,
    };

    const response =
      await this.apiClient.sendRequest<BulkDismissNoraInsightsResponse>(
        'POST',
        '/api/v2/moderation/nora/insights/dismiss',
        undefined,
        undefined,
        body,
      );

    decoders['BulkDismissNoraInsightsResponse']?.(response);

    return response;
  }

  async markNoraInsightApplied(request: {
    id: string;
  }): Promise<StreamResponse<NoraInsightCardResponse>> {
    const pathParams = {
      id: request?.id,
    };

    const response = await this.apiClient.sendRequest<NoraInsightCardResponse>(
      'POST',
      '/api/v2/moderation/nora/insights/{id}/applied',
      pathParams,
      undefined,
    );

    decoders['NoraInsightCardResponse']?.(response);

    return response;
  }

  async dismissNoraInsight(
    request: DismissNoraInsightRequest & { id: string },
  ): Promise<StreamResponse<NoraInsightCardResponse>> {
    const pathParams = {
      id: request?.id,
    };
    const body = {
      never_again: request?.never_again,
      reason: request?.reason,
    };

    const response = await this.apiClient.sendRequest<NoraInsightCardResponse>(
      'POST',
      '/api/v2/moderation/nora/insights/{id}/dismiss',
      pathParams,
      undefined,
      body,
    );

    decoders['NoraInsightCardResponse']?.(response);

    return response;
  }

  async getPolicyTestRun(request: {
    id: string;
  }): Promise<StreamResponse<PolicyTestRunResponse>> {
    const pathParams = {
      id: request?.id,
    };

    const response = await this.apiClient.sendRequest<PolicyTestRunResponse>(
      'GET',
      '/api/v2/moderation/policy_tests/runs/{id}',
      pathParams,
      undefined,
    );

    decoders['PolicyTestRunResponse']?.(response);

    return response;
  }

  async listPolicyTestSets(request?: {
    limit?: number;
    offset?: number;
  }): Promise<StreamResponse<PolicyTestSetListResponse>> {
    const queryParams = {
      limit: request?.limit,
      offset: request?.offset,
    };

    const response =
      await this.apiClient.sendRequest<PolicyTestSetListResponse>(
        'GET',
        '/api/v2/moderation/policy_tests/sets',
        undefined,
        queryParams,
      );

    decoders['PolicyTestSetListResponse']?.(response);

    return response;
  }

  async createPolicyTestSet(
    request: CreatePolicyTestSetRequest,
  ): Promise<StreamResponse<PolicyTestSetResponse>> {
    const body = {
      name: request?.name,
      config_key: request?.config_key,
      mode: request?.mode,
      team: request?.team,
      rows: request?.rows,
      seed: request?.seed,
    };

    const response = await this.apiClient.sendRequest<PolicyTestSetResponse>(
      'POST',
      '/api/v2/moderation/policy_tests/sets',
      undefined,
      undefined,
      body,
    );

    decoders['PolicyTestSetResponse']?.(response);

    return response;
  }

  async deletePolicyTestSet(request: {
    id: string;
  }): Promise<StreamResponse<Response>> {
    const pathParams = {
      id: request?.id,
    };

    const response = await this.apiClient.sendRequest<Response>(
      'DELETE',
      '/api/v2/moderation/policy_tests/sets/{id}',
      pathParams,
      undefined,
    );

    decoders['Response']?.(response);

    return response;
  }

  async getPolicyTestSet(request: {
    id: string;
  }): Promise<StreamResponse<PolicyTestSetResponse>> {
    const pathParams = {
      id: request?.id,
    };

    const response = await this.apiClient.sendRequest<PolicyTestSetResponse>(
      'GET',
      '/api/v2/moderation/policy_tests/sets/{id}',
      pathParams,
      undefined,
    );

    decoders['PolicyTestSetResponse']?.(response);

    return response;
  }

  async startPolicyTestRun(request: {
    id: string;
  }): Promise<StreamResponse<PolicyTestRunResponse>> {
    const pathParams = {
      id: request?.id,
    };

    const response = await this.apiClient.sendRequest<PolicyTestRunResponse>(
      'POST',
      '/api/v2/moderation/policy_tests/sets/{id}/runs',
      pathParams,
      undefined,
    );

    decoders['PolicyTestRunResponse']?.(response);

    return response;
  }

  async listQueues(request?: {
    user_id?: string;
  }): Promise<StreamResponse<ListQueuesResponse>> {
    const queryParams = {
      user_id: request?.user_id,
    };

    const response = await this.apiClient.sendRequest<ListQueuesResponse>(
      'GET',
      '/api/v2/moderation/queues',
      undefined,
      queryParams,
    );

    decoders['ListQueuesResponse']?.(response);

    return response;
  }

  async createQueue(
    request: CreateQueueRequest,
  ): Promise<StreamResponse<QueueResponse>> {
    const body = {
      name: request?.name,
      type: request?.type,
      description: request?.description,
      user_id: request?.user_id,
      sort: request?.sort,
      filters: request?.filters,
      user: request?.user,
    };

    const response = await this.apiClient.sendRequest<QueueResponse>(
      'POST',
      '/api/v2/moderation/queues',
      undefined,
      undefined,
      body,
    );

    decoders['QueueResponse']?.(response);

    return response;
  }

  async getQueue(request: {
    id: string;
    user_id?: string;
  }): Promise<StreamResponse<QueueResponse>> {
    const queryParams = {
      user_id: request?.user_id,
    };
    const pathParams = {
      id: request?.id,
    };

    const response = await this.apiClient.sendRequest<QueueResponse>(
      'GET',
      '/api/v2/moderation/queues/{id}',
      pathParams,
      queryParams,
    );

    decoders['QueueResponse']?.(response);

    return response;
  }

  async updateQueue(
    request: UpdateQueueRequest & { id: string },
  ): Promise<StreamResponse<QueueResponse>> {
    const pathParams = {
      id: request?.id,
    };
    const body = {
      description: request?.description,
      name: request?.name,
      user_id: request?.user_id,
      sort: request?.sort,
      filters: request?.filters,
      user: request?.user,
    };

    const response = await this.apiClient.sendRequest<QueueResponse>(
      'PATCH',
      '/api/v2/moderation/queues/{id}',
      pathParams,
      undefined,
      body,
    );

    decoders['QueueResponse']?.(response);

    return response;
  }

  async deleteQueue(
    request: DeleteQueueRequest & { id: string },
  ): Promise<StreamResponse<QueueResponse>> {
    const pathParams = {
      id: request?.id,
    };
    const body = {
      user_id: request?.user_id,
      user: request?.user,
    };

    const response = await this.apiClient.sendRequest<QueueResponse>(
      'POST',
      '/api/v2/moderation/queues/{id}/delete',
      pathParams,
      undefined,
      body,
    );

    decoders['QueueResponse']?.(response);

    return response;
  }

  async revealMedia(
    request: RevealMediaRequest,
  ): Promise<StreamResponse<RevealMediaResponse>> {
    const body = {
      item_id: request?.item_id,
      user_id: request?.user_id,
      user: request?.user,
    };

    const response = await this.apiClient.sendRequest<RevealMediaResponse>(
      'POST',
      '/api/v2/moderation/reveal_media',
      undefined,
      undefined,
      body,
    );

    decoders['RevealMediaResponse']?.(response);

    return response;
  }

  async queryReviewQueue(
    request?: QueryReviewQueueRequest,
  ): Promise<StreamResponse<QueryReviewQueueResponse>> {
    const body = {
      exclude_default_action_config: request?.exclude_default_action_config,
      limit: request?.limit,
      lock_count: request?.lock_count,
      lock_duration: request?.lock_duration,
      lock_items: request?.lock_items,
      next: request?.next,
      prev: request?.prev,
      stats_only: request?.stats_only,
      user_id: request?.user_id,
      sort: request?.sort,
      filter: request?.filter,
      user: request?.user,
    };

    const response = await this.apiClient.sendRequest<QueryReviewQueueResponse>(
      'POST',
      '/api/v2/moderation/review_queue',
      undefined,
      undefined,
      body,
    );

    decoders['QueryReviewQueueResponse']?.(response);

    return response;
  }

  async countReviewQueue(
    request?: CountReviewQueueRequest,
  ): Promise<StreamResponse<CountReviewQueueResponse>> {
    const body = {
      user_id: request?.user_id,
      filter: request?.filter,
      user: request?.user,
    };

    const response = await this.apiClient.sendRequest<CountReviewQueueResponse>(
      'POST',
      '/api/v2/moderation/review_queue/count',
      undefined,
      undefined,
      body,
    );

    decoders['CountReviewQueueResponse']?.(response);

    return response;
  }

  async getReviewQueueItem(request: {
    id: string;
  }): Promise<StreamResponse<GetReviewQueueItemResponse>> {
    const pathParams = {
      id: request?.id,
    };

    const response =
      await this.apiClient.sendRequest<GetReviewQueueItemResponse>(
        'GET',
        '/api/v2/moderation/review_queue/{id}',
        pathParams,
        undefined,
      );

    decoders['GetReviewQueueItemResponse']?.(response);

    return response;
  }

  async getSetupSession(): Promise<StreamResponse<GetSetupSessionResponse>> {
    const response = await this.apiClient.sendRequest<GetSetupSessionResponse>(
      'GET',
      '/api/v2/moderation/setup',
      undefined,
      undefined,
    );

    decoders['GetSetupSessionResponse']?.(response);

    return response;
  }

  async upsertSetupSession(
    request: UpsertSetupSessionRequest,
  ): Promise<StreamResponse<UpsertSetupSessionResponse>> {
    const body = {
      current_step: request?.current_step,
      status: request?.status,
      setup_data: request?.setup_data,
    };

    const response =
      await this.apiClient.sendRequest<UpsertSetupSessionResponse>(
        'POST',
        '/api/v2/moderation/setup',
        undefined,
        undefined,
        body,
      );

    decoders['UpsertSetupSessionResponse']?.(response);

    return response;
  }

  async submitAction(
    request: SubmitActionRequest,
  ): Promise<StreamResponse<SubmitActionResponse>> {
    const body = {
      action_type: request?.action_type,
      appeal_id: request?.appeal_id,
      item_id: request?.item_id,
      user_id: request?.user_id,
      agent_recommendation: request?.agent_recommendation,
      ban: request?.ban,
      block: request?.block,
      bypass: request?.bypass,
      custom: request?.custom,
      delete_activity: request?.delete_activity,
      delete_comment: request?.delete_comment,
      delete_message: request?.delete_message,
      delete_poll: request?.delete_poll,
      delete_poll_answer: request?.delete_poll_answer,
      delete_poll_option: request?.delete_poll_option,
      delete_reaction: request?.delete_reaction,
      delete_user: request?.delete_user,
      delete_user_messages: request?.delete_user_messages,
      escalate: request?.escalate,
      flag: request?.flag,
      mark_reviewed: request?.mark_reviewed,
      reject_appeal: request?.reject_appeal,
      restore: request?.restore,
      shadow_block: request?.shadow_block,
      unban: request?.unban,
      unblock: request?.unblock,
      user: request?.user,
    };

    const response = await this.apiClient.sendRequest<SubmitActionResponse>(
      'POST',
      '/api/v2/moderation/submit_action',
      undefined,
      undefined,
      body,
    );

    decoders['SubmitActionResponse']?.(response);

    return response;
  }

  async submitModerationFeedback(
    request?: SubmitModerationFeedbackRequest,
  ): Promise<StreamResponse<SubmitModerationFeedbackResponse>> {
    const body = {
      channel_id: request?.channel_id,
      confidence: request?.confidence,
      current_recommended_action: request?.current_recommended_action,
      description: request?.description,
      entity_creator_id: request?.entity_creator_id,
      entity_id: request?.entity_id,
      entity_type: request?.entity_type,
      expected_recommended_action: request?.expected_recommended_action,
      false_positive: request?.false_positive,
      feedback_type: request?.feedback_type,
      message: request?.message,
      published_at: request?.published_at,
      reference: request?.reference,
      review_queue_item_id: request?.review_queue_item_id,
      user_id: request?.user_id,
      current_labels: request?.current_labels,
      expected_labels: request?.expected_labels,
      items: request?.items,
      user: request?.user,
    };

    const response =
      await this.apiClient.sendRequest<SubmitModerationFeedbackResponse>(
        'POST',
        '/api/v2/moderation/submit_moderation_feedback',
        undefined,
        undefined,
        body,
      );

    decoders['SubmitModerationFeedbackResponse']?.(response);

    return response;
  }

  async unban(
    request: UnbanRequest & {
      target_user_id: string;
      channel_cid?: string;
      created_by?: string;
      remove_future_channels_ban?: boolean;
      channel_type?: string;
      feed_fid?: string;
      reason?: string;
    },
  ): Promise<StreamResponse<UnbanResponse>> {
    const queryParams = {
      target_user_id: request?.target_user_id,
      channel_cid: request?.channel_cid,
      created_by: request?.created_by,
      remove_future_channels_ban: request?.remove_future_channels_ban,
      channel_type: request?.channel_type,
      feed_fid: request?.feed_fid,
      reason: request?.reason,
    };
    const body = {
      unbanned_by_id: request?.unbanned_by_id,
      unbanned_by: request?.unbanned_by,
    };

    const response = await this.apiClient.sendRequest<UnbanResponse>(
      'POST',
      '/api/v2/moderation/unban',
      undefined,
      queryParams,
      body,
    );

    decoders['UnbanResponse']?.(response);

    return response;
  }

  async unmute(
    request: UnmuteRequest,
  ): Promise<StreamResponse<UnmuteResponse>> {
    const body = {
      target_ids: request?.target_ids,
      user_id: request?.user_id,
      user: request?.user,
    };

    const response = await this.apiClient.sendRequest<UnmuteResponse>(
      'POST',
      '/api/v2/moderation/unmute',
      undefined,
      undefined,
      body,
    );

    decoders['UnmuteResponse']?.(response);

    return response;
  }
}
