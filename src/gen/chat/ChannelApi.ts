import type { ChatApi, StreamResponse } from '../../gen-imports';
import type {
  ChannelGetOrCreateRequest,
  ChannelStateResponse,
  CreateDraftRequest,
  CreateDraftResponse,
  DeleteChannelResponse,
  EventResponse,
  ForkChannelRequest,
  ForkChannelResponse,
  ForkMessageIDsRequest,
  ForkMessageIDsResponse,
  GetDraftResponse,
  GetManyMessagesResponse,
  GetPinnedMessagesResponse,
  HideChannelRequest,
  HideChannelResponse,
  MarkReadRequest,
  MarkReadResponse,
  MarkUnreadRequest,
  QueryChannelBansRequest,
  QueryChannelBansResponse,
  Response,
  RewindChannelRequest,
  RewindChannelResponse,
  SendEventRequest,
  SendMessageRequest,
  SendMessageResponse,
  ShowChannelRequest,
  ShowChannelResponse,
  SortParamRequest,
  TruncateChannelRequest,
  TruncateChannelResponse,
  UpdateChannelPartialRequest,
  UpdateChannelPartialResponse,
  UpdateChannelRequest,
  UpdateChannelResponse,
  UpdateMemberPartialRequest,
  UpdateMemberPartialResponse,
  UploadChannelFileRequest,
  UploadChannelFileResponse,
  UploadChannelRequest,
  UploadChannelResponse,
} from '../models';

export class ChannelApi {
  constructor(
    protected chatApi: ChatApi,
    public readonly type: string,
    public id: string | undefined,
  ) {}

  delete(request?: {
    hard_delete?: boolean;
    skip_truncate?: boolean;
  }): Promise<StreamResponse<DeleteChannelResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.deleteChannel({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  get(request?: {
    state?: boolean;
    messages_limit?: number;
    members_limit?: number;
    watchers_limit?: number;
    messages_id_lt?: string;
    messages_id_lte?: string;
    messages_id_gt?: string;
    messages_id_gte?: string;
    messages_id_around?: string;
    include_soft_deleted_channel?: boolean;
    user_id?: string;
  }): Promise<StreamResponse<ChannelStateResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.getChannel({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  updateChannelPartial(
    request?: UpdateChannelPartialRequest,
  ): Promise<StreamResponse<UpdateChannelPartialResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.updateChannelPartial({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  update(
    request?: UpdateChannelRequest,
  ): Promise<StreamResponse<UpdateChannelResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.updateChannel({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  queryChannelBans(
    request?: QueryChannelBansRequest,
  ): Promise<StreamResponse<QueryChannelBansResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.queryChannelBans({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  deleteDraft(request?: {
    parent_id?: string;
    user_id?: string;
  }): Promise<StreamResponse<Response>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.deleteDraft({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  getDraft(request?: {
    parent_id?: string;
    user_id?: string;
  }): Promise<StreamResponse<GetDraftResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.getDraft({ id: this.id, type: this.type, ...request });
  }

  createDraft(
    request: CreateDraftRequest,
  ): Promise<StreamResponse<CreateDraftResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.createDraft({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  sendEvent(request: SendEventRequest): Promise<StreamResponse<EventResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.sendEvent({ id: this.id, type: this.type, ...request });
  }

  deleteChannelFile(request?: {
    url?: string;
  }): Promise<StreamResponse<Response>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.deleteChannelFile({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  uploadChannelFile(
    request?: UploadChannelFileRequest,
  ): Promise<StreamResponse<UploadChannelFileResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.uploadChannelFile({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  fork(
    request: ForkChannelRequest,
  ): Promise<StreamResponse<ForkChannelResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.forkChannel({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  forkMessageIDs(
    request: ForkMessageIDsRequest,
  ): Promise<StreamResponse<ForkMessageIDsResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.forkMessageIDs({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  hide(
    request?: HideChannelRequest,
  ): Promise<StreamResponse<HideChannelResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.hideChannel({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  deleteChannelImage(request?: {
    url?: string;
  }): Promise<StreamResponse<Response>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.deleteChannelImage({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  uploadChannelImage(
    request?: UploadChannelRequest,
  ): Promise<StreamResponse<UploadChannelResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.uploadChannelImage({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  updateMemberPartial(
    request?: UpdateMemberPartialRequest & { user_id?: string },
  ): Promise<StreamResponse<UpdateMemberPartialResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.updateMemberPartial({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  sendMessage(
    request: SendMessageRequest,
  ): Promise<StreamResponse<SendMessageResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.sendMessage({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  getManyMessages(request: {
    ids: Array<string>;
    member_custom_include?: Array<string>;
  }): Promise<StreamResponse<GetManyMessagesResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.getManyMessages({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  getPinnedMessages(request?: {
    limit?: number;
    offset?: number;
    id_gte?: string;
    id_gt?: string;
    id_lte?: string;
    id_lt?: string;
    pinned_at_after_or_equal?: Date | string;
    pinned_at_after?: Date | string;
    pinned_at_before_or_equal?: Date | string;
    pinned_at_before?: Date | string;
    id_around?: string;
    pinned_at_around?: Date | string;
    user_id?: string;
    sort?: Array<SortParamRequest>;
    member_custom_include?: Array<string>;
  }): Promise<StreamResponse<GetPinnedMessagesResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.getPinnedMessages({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  getOrCreate(
    request?: ChannelGetOrCreateRequest,
  ): Promise<StreamResponse<ChannelStateResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.getOrCreateChannel({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  markRead(
    request?: MarkReadRequest,
  ): Promise<StreamResponse<MarkReadResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.markRead({ id: this.id, type: this.type, ...request });
  }

  rewind(
    request: RewindChannelRequest,
  ): Promise<StreamResponse<RewindChannelResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.rewindChannel({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  show(
    request?: ShowChannelRequest,
  ): Promise<StreamResponse<ShowChannelResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.showChannel({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  truncate(
    request?: TruncateChannelRequest,
  ): Promise<StreamResponse<TruncateChannelResponse>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.truncateChannel({
      id: this.id,
      type: this.type,
      ...request,
    });
  }

  markUnread(request?: MarkUnreadRequest): Promise<StreamResponse<Response>> {
    if (!this.id) {
      throw new Error(
        `Channel isn't yet created, call getOrCreateDistinctChannel() before this operation`,
      );
    }

    return this.chatApi.markUnread({
      id: this.id,
      type: this.type,
      ...request,
    });
  }
}
