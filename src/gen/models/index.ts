declare const timestampNsBrand: unique symbol;

/**
 * A unix-nanosecond timestamp, exactly as the server sends it.
 *
 * NOT milliseconds. `new Date(t)` is out of range and yields an Invalid Date, whose
 * `.toISOString()` then throws; `models/timestamp-guard.ts` turns that into a
 * compile error. Comparing or sorting two timestamps is fine -- same unit, plain
 * numbers. Everything else should go through this SDK's time helpers:
 *
 *   nsToDate(t)               a Date
 *   convertTimestampToDate(t) a Date, or undefined when the value is absent or NaN
 *   nsToMs(t)                 epoch ms, for arithmetic against Date.now()
 *   nsToRfc3339(t)            an RFC3339 string keeping sub-millisecond precision
 *   dateToNs(d), msToNs(ms)   back to a wire timestamp
 *   nowNs()                   the local clock, wire-comparable
 *   asTimestampNS(n)          brand a number already in ns (DB rows, fixtures) -- no conversion
 *
 * A request date field is typed `Date | string`, not this -- pass `nsToRfc3339(t)` when
 * handing a server-sent timestamp back to the API, since a `Date` stops at the millisecond.
 *
 * Values above `Number.MAX_SAFE_INTEGER` are quantised to ~256ns, so ordering holds
 * but exact equality after a JSON round-trip does not.
 */
export type TimestampNS = number & { readonly [timestampNsBrand]: true };

export interface AIAudioConfigRequest {
  /**
   * Bodyguard credentials profile to classify transcripts with. Applies to the NLP engine only; ignored when the policy's engine is LLM. Empty falls back to the app-pinned profile, then the organization's top-level credentials
   */
  profile?: string;
  /**
   * Deprecated pre-split rule list. Still the live config while no engine config exists; once one does it is kept as a fallback for whichever engine has none of its own
   */
  rules?: Array<BodyguardRule>;
  ai_text_config?: AITextConfig;
  llm_config?: LLMConfig;
}

export interface AIAudioConfigResponse {
  /**
   * Whether the policy's engine (engine.provider, else the application's LLM configurability flag) has a rule that does something. Derived, not stored
   */
  enabled: boolean;
  /**
   * Bodyguard credentials profile transcripts are classified with. Applies to the NLP engine only
   */
  profile: string;
  /**
   * The active engine's rules, flattened into the pre-split shape for clients that predate the per-engine configs. This is the whole config for a policy that has no per-engine config stored
   */
  rules: Array<BodyguardRule>;
  ai_text_config?: AITextConfig;
  llm_config?: LLMConfig;
}

export interface AIImageConfig {
  async?: boolean;
  enabled?: boolean;
  ocr_rules?: Array<OCRRule>;
  ocr_severity_rules?: Array<BodyguardRule>;
  rules?: Array<AWSRekognitionRule>;
}

export interface AIImageLabelDefinition {
  description: string;
  group: string;
  key: string;
  label: string;
}

export interface AITextConfig {
  async?: boolean;
  enabled?: boolean;
  profile?: string;
  rules?: Array<BodyguardRule>;
  severity_rules?: Array<BodyguardSeverityRule>;
}

export interface AIVideoConfig {
  async?: boolean;
  enabled?: boolean;
  ocr_rules?: Array<OCRRule>;
  ocr_severity_rules?: Array<BodyguardRule>;
  rules?: Array<AWSRekognitionRule>;
}

export interface AIVideoConfigRequest {
  async?: boolean;
  enabled?: boolean;
  ocr_rules?: Array<OCRRule>;
  ocr_severity_rules?: Array<BodyguardRule>;
  rules?: Array<AWSRekognitionRule>;
  audio_config?: AIAudioConfigRequest;
  keyframe_config?: KeyframeConfigRequest;
}

export interface AIVideoConfigResponse {
  enabled: boolean;
  rules: Array<AWSRekognitionRule>;
  async?: boolean;
  ocr_rules?: Array<OCRRule>;
  ocr_severity_rules?: Array<BodyguardRule>;
  audio_config?: AIAudioConfigResponse;
  keyframe_config?: KeyframeConfigResponse;
}

export interface APIError {
  /**
   * API error code
   */
  code: number;
  /**
   * Request duration
   */
  duration: string;
  /**
   * Message describing an error
   */
  message: string;
  /**
   * URL with additional information
   */
  more_info: string;
  /**
   * Response HTTP status code
   */
  status_code: number;
  /**
   * Additional error-specific information
   */
  details: Array<number>;
  /**
   * Milliseconds until the user's slow mode cool down period ends. Only set on code 60 (cool down) errors
   */
  cooldown_remaining_ms?: number;
  /**
   * Flag that indicates if the error is unrecoverable, requests that return unrecoverable errors should not be retried, this error only applies to the request that caused it
   */
  unrecoverable?: boolean;
  /**
   * Additional error info
   */
  exception_fields?: Record<string, string>;
}

export interface APNConfig {
  auth_key?: string;
  auth_type?: 'certificate' | 'token';
  bundle_id?: string;
  development?: boolean;
  disabled?: boolean;
  host?: string;
  key_id?: string;
  notification_template?: string;
  p12_cert?: string;
  team_id?: string;
}

export interface APNConfigFields {
  development: boolean;
  enabled: boolean;
  auth_key?: string;
  auth_type?: string;
  bundle_id?: string;
  host?: string;
  key_id?: string;
  notification_template?: string;
  p12_cert?: string;
  team_id?: string;
}

export interface APNS {
  body: string;
  title: string;
  content_available?: number;
  mutable_content?: number;
  sound?: string;
  data?: Record<string, any>;
}

export interface APNSPayload {
  body?: string;
  content_available?: number;
  mutable_content?: number;
  sound?: string;
  title?: string;
  data?: Record<string, any>;
}

export interface AWSRekognitionRule {
  /**
   * What a moderation rule does when it matches.
   */
  action: ModerationAction;
  label: string;
  min_confidence: number;
  subclassifications?: Record<string, any>;
}

export interface AbsentMetric {
  metric: string;
  reason: string;
}

export interface AcceptFeedMemberInviteRequest {
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface AcceptFeedMemberInviteResponse {
  duration: string;
  member: FeedMemberResponse;
}

export interface AcceptFollowRequest {
  /**
   * Fully qualified ID of the source feed
   */
  source: string;
  /**
   * Fully qualified ID of the target feed
   */
  target: string;
  /**
   * Optional role for the follower in the follow relationship. Server-side only. Either a built-in ('feed_follower' (the default) or 'feed_member_viewer') or any role your app has defined; grants are not inspected.
   */
  follower_role?: string;
}

export interface AcceptFollowResponse {
  duration: string;
  follow: FollowResponse;
}

export interface Action {
  name: string;
  text: string;
  type: string;
  style?: string;
  value?: string;
}

export interface ActionLogResponse {
  /**
   * Timestamp when the action was taken
   */
  created_at: TimestampNS;
  /**
   * Unique identifier of the action log
   */
  id: string;
  /**
   * Reason for the moderation action
   */
  reason: string;
  /**
   * Classification of who triggered the action (e.g. user, moderator, automod, agent_reviewer, api_integration)
   */
  reporter_type: string;
  /**
   * ID of the user who was the target of the action
   */
  target_user_id: string;
  /**
   * Type of moderation action
   */
  type: string;
  /**
   * ID of the user who performed the action
   */
  user_id: string;
  ai_providers: Array<string>;
  /**
   * Additional metadata about the action. An agent_recommendation log keeps the suggested action under recommended_action
   */
  custom: Record<string, any>;
  agent_recommendation?: AgentRecommendationResponse;
  review_queue_item?: ReviewQueueItemResponse;
  /**
   * User response object
   */
  target_user?: UserResponse;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface ActionSequence {
  action?: string;
  blur?: boolean;
  cooldown_period?: number;
  threshold?: number;
  time_window?: number;
  warning?: boolean;
  warning_text?: string;
}

export interface ActiveCallsBitrateStats {
  p10: number;
  p50: number;
}

export interface ActiveCallsFPSStats {
  p05: number;
  p10: number;
  p50: number;
  p90: number;
}

export interface ActiveCallsLatencyStats {
  p50: number;
  p90: number;
}

export interface ActiveCallsMetrics {
  join_call_api?: JoinCallAPIMetrics;
  publishers?: PublishersMetrics;
  subscribers?: SubscribersMetrics;
}

export interface ActiveCallsResolutionStats {
  p10: number;
  p50: number;
}

export interface ActiveCallsSummary {
  active_calls: number;
  active_publishers: number;
  active_subscribers: number;
  participants: number;
}

export interface ActivityAddedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  activity: ActivityResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.activity.added" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface ActivityDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  activity: ActivityResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.activity.deleted" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface ActivityFeedbackEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  activity_feedback: ActivityFeedbackEventPayload;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.activity.feedback" in this case
   */
  type: string;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface ActivityFeedbackEventPayload {
  /**
   * The type of feedback action. One of: hide, show_more, show_less
   */
  action: 'hide' | 'show_more' | 'show_less';
  /**
   * The activity that received feedback
   */
  activity_id: string;
  /**
   * When the feedback was created
   */
  created_at: TimestampNS;
  /**
   * When the feedback was last updated
   */
  updated_at: TimestampNS;
  /**
   * The feedback value (true/false)
   */
  value: string;
  /**
   * User response object
   */
  user: UserResponse;
}

export interface ActivityFeedbackRequest {
  /**
   * Whether to hide this activity
   */
  hide?: boolean;
  /**
   * From the feed response; attributes the hide to the feed's view
   */
  request_id?: string;
  /**
   * Whether to show less content like this
   */
  show_less?: boolean;
  /**
   * Whether to show more content like this
   */
  show_more?: boolean;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface ActivityFeedbackResponse {
  /**
   * The ID of the activity that received feedback
   */
  activity_id: string;
  duration: string;
}

export interface ActivityFilterConfig {
  /**
   * When true, activities authored by the feed owner are excluded from feed reads
   */
  exclude_owner_activities?: boolean;
}

export interface ActivityMarkEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.activity.marked" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  /**
   * Whether all activities were marked as read
   */
  mark_all_read?: boolean;
  /**
   * Whether all activities were marked as seen
   */
  mark_all_seen?: boolean;
  received_at?: TimestampNS;
  /**
   * The IDs of activities marked as read
   */
  mark_read?: Array<string>;
  /**
   * The IDs of activities marked as seen
   */
  mark_seen?: Array<string>;
  /**
   * The IDs of activities marked as watched
   */
  mark_watched?: Array<string>;
  user?: UserResponseCommonFields;
}

export interface ActivityMarksConfig {
  /**
   * Whether to return per-activity read status on content feeds
   */
  track_read?: boolean;
  /**
   * Whether to return per-activity seen status on content feeds
   */
  track_seen?: boolean;
}

export interface ActivityPinResponse {
  /**
   * When the pin was created
   */
  created_at: TimestampNS;
  /**
   * ID of the feed where activity is pinned
   */
  feed: string;
  /**
   * When the pin was last updated
   */
  updated_at: TimestampNS;
  activity: ActivityResponse;
  /**
   * User response object
   */
  user: UserResponse;
}

export interface ActivityPinnedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The ID of the feed
   */
  fid: string;
  custom: Record<string, any>;
  pinned_activity: PinActivityResponse;
  /**
   * The type of event: "feeds.activity.pinned" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface ActivityProcessingConfig {
  /**
   * When true, this feed group's allowed_tags is given to the model as a constrained vocabulary so it maps its own wording onto a configured tag instead of that output being discarded. Improves how often a tag is produced, at the cost of sending the list on every request. Scoped to this group's own list: leaving it false keeps this group's tags out of the request even when another feed group on the same activity sets it true. Requires allowed_tags. Off by default.
   */
  send_allowed_tags_to_ai?: boolean;
  /**
   * When set, the LLM activity processors may only write interest tags from this list. By default the model is not told about the list, so a tag is only written when the model happens to produce that exact word after lower-casing and trimming, which for any vocabulary is often not the case; set send_allowed_tags_to_ai to have the model choose from the list instead. Mutually exclusive with blocked_tags.
   */
  allowed_tags?: Array<string>;
  /**
   * Interest tags the LLM activity processors are never allowed to write. Mutually exclusive with allowed_tags.
   */
  blocked_tags?: Array<string>;
}

export interface ActivityProcessorConfig {
  /**
   * Type of activity processor (required)
   */
  type: string;
  /**
   * Minimum number of characters the activity text must have before this processor runs. 0 (the default) disables the check. Only applies to text_interest_tags.
   */
  min_text_length?: number;
  /**
   * Minimum number of words the activity text must have before this processor runs. 0 (the default) disables the check. Only applies to text_interest_tags. Words are whitespace-separated, so scripts written without word spacing (Chinese, Japanese, Thai) always count as 1 word regardless of length — use min_text_length for those.
   */
  min_word_count?: number;
}

export interface ActivityReactionAddedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  activity: ActivityResponse;
  custom: Record<string, any>;
  reaction: FeedsReactionResponse;
  /**
   * The type of event: "feeds.activity.reaction.added" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface ActivityReactionDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  activity: ActivityResponse;
  custom: Record<string, any>;
  reaction: FeedsReactionResponse;
  /**
   * The type of the reaction that was removed
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface ActivityReactionUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  activity: ActivityResponse;
  custom: Record<string, any>;
  reaction: FeedsReactionResponse;
  /**
   * The type of event: "feeds.activity.reaction.updated" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface ActivityRemovedFromFeedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  activity: ActivityResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.activity.removed_from_feed" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface ActivityRequest {
  /**
   * Type of activity
   */
  type: string;
  /**
   * List of feeds to add the activity to with a default max limit of 25 feeds
   */
  feeds: Array<string>;
  /**
   * @deprecated
   * Whether to copy custom data to the notification activity (only applies when create_notification_activity is true) Deprecated: use notification_context.trigger.custom and notification_context.target.custom instead
   */
  copy_custom_to_notification?: boolean;
  /**
   * Whether to create notification activities for mentioned users
   */
  create_notification_activity?: boolean;
  /**
   * Expiration time for the activity
   */
  expires_at?: string;
  /**
   * Optional ID for the activity
   */
  id?: string;
  /**
   * ID of parent activity for replies/comments
   */
  parent_id?: string;
  /**
   * ID of a poll to attach to activity
   */
  poll_id?: string;
  /**
   * Controls who can add comments/replies to this activity. One of: everyone, people_i_follow, nobody
   */
  restrict_replies?: RestrictReplies;
  /**
   * Whether to skip URL enrichment for the activity
   */
  skip_enrich_url?: boolean;
  /**
   * Whether to skip push notifications
   */
  skip_push?: boolean;
  /**
   * Text content of the activity
   */
  text?: string;
  /**
   * ID of the user creating the activity
   */
  user_id?: string;
  /**
   * Visibility setting for the activity. One of: public, private, tag
   */
  visibility?: ActivityVisibility;
  /**
   * If visibility is 'tag', this is the tag name and is required
   */
  visibility_tag?: string;
  /**
   * List of attachments for the activity
   */
  attachments?: Array<Attachment>;
  /**
   * Collections that this activity references
   */
  collection_refs?: Array<string>;
  /**
   * Collections to create or update as part of this request, so an activity and the collections it references can be written in one call. Their refs (name:id) are added to collection_refs automatically; you do not need to restate them, and they count toward the same per-activity collection-reference limit, which is the effective cap here. A collection that already exists has its custom data updated. Use collection_refs instead when the collection already exists and you are only referencing it, which requires no collection permissions.
   */
  collections?: Array<CollectionRequest>;
  /**
   * Tags for filtering activities
   */
  filter_tags?: Array<string>;
  /**
   * Tags for indicating user interests
   */
  interest_tags?: Array<string>;
  /**
   * List of users mentioned in the activity
   */
  mentioned_user_ids?: Array<string>;
  /**
   * Custom data for the activity
   */
  custom?: Record<string, any>;
  location?: Location;
  /**
   * Additional data for search indexing
   */
  search_data?: Record<string, any>;
}

export interface ActivityResponse {
  /**
   * Number of bookmarks on the activity
   */
  bookmark_count: number;
  /**
   * Number of comments on the activity
   */
  comment_count: number;
  /**
   * When the activity was created
   */
  created_at: TimestampNS;
  /**
   * If this activity is hidden by this user (using activity feedback)
   */
  hidden: boolean;
  /**
   * Unique identifier for the activity
   */
  id: string;
  /**
   * Popularity score of the activity
   */
  popularity: number;
  /**
   * If this activity is obfuscated for this user. For premium content where you want to show a preview
   */
  preview: boolean;
  /**
   * Number of reactions to the activity
   */
  reaction_count: number;
  /**
   * Controls who can add comments/replies to this activity. One of: everyone, people_i_follow, nobody
   */
  restrict_replies: RestrictReplies;
  /**
   * Ranking score for this activity
   */
  score: number;
  /**
   * Number of times the activity was shared
   */
  share_count: number;
  /**
   * Type of activity
   */
  type: string;
  /**
   * When the activity was last updated
   */
  updated_at: TimestampNS;
  /**
   * Visibility setting for the activity. One of: public, private, tag
   */
  visibility: ActivityVisibility;
  /**
   * Media attachments for the activity
   */
  attachments: Array<Attachment>;
  /**
   * Latest 5 comments of this activity (comment replies excluded)
   */
  comments: Array<CommentResponse>;
  /**
   * List of feed IDs containing this activity
   */
  feeds: Array<string>;
  /**
   * Tags for filtering
   */
  filter_tags: Array<string>;
  /**
   * Tags for user interests
   */
  interest_tags: Array<string>;
  /**
   * Recent reactions to the activity
   */
  latest_reactions: Array<FeedsReactionResponse>;
  /**
   * Users mentioned in the activity
   */
  mentioned_users: Array<UserResponse>;
  /**
   * Current user's bookmarks for this activity
   */
  own_bookmarks: Array<BookmarkResponse>;
  /**
   * Current user's reactions to this activity
   */
  own_reactions: Array<FeedsReactionResponse>;
  /**
   * Enriched collection data referenced by this activity
   */
  collections: Record<string, EnrichedCollectionResponse>;
  /**
   * Custom data for the activity
   */
  custom: Record<string, any>;
  /**
   * Grouped reactions by type
   */
  reaction_groups: Record<string, FeedsReactionGroupResponse>;
  /**
   * Data for search indexing
   */
  search_data: Record<string, any>;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * When the activity was deleted
   */
  deleted_at?: TimestampNS;
  /**
   * When the activity was last edited
   */
  edited_at?: TimestampNS;
  /**
   * When the activity will expire
   */
  expires_at?: TimestampNS;
  /**
   * Total count of reactions from friends on this activity
   */
  friend_reaction_count?: number;
  /**
   * Whether this activity has been read. Only set for feed groups with notification config (track_seen/track_read enabled).
   */
  is_read?: boolean;
  /**
   * Whether this activity has been seen. Only set for feed groups with notification config (track_seen/track_read enabled).
   */
  is_seen?: boolean;
  is_watched?: boolean;
  moderation_action?: string;
  /**
   * 1-based position of this activity. On ranked feeds it is the activity's slot in the ranked feed, continuing across pages; activities filtered out for this user leave gaps. Otherwise it is relative to the returned page. Only set on feed reads for paid plans with an authenticated user, when the app uses feed impressions (For You exploration, or a For You ranking that uses impressions_bucket).
   */
  position?: number;
  /**
   * Which activity selector provided this activity (e.g., 'following', 'popular', 'interest'), or 'exploration' for the For You exploration slot. Only set when using multiple activity selectors with ranking.
   */
  selector_source?: string;
  /**
   * Text content of the activity
   */
  text?: string;
  /**
   * Number of top-level comments (comments directly on the activity, excluding replies). Only returned by GetActivity when include_top_level_comment_count=true; never set on feed reads or events. Same status/deletion rules as comment_count; not adjusted per viewer.
   */
  top_level_comment_count?: number;
  /**
   * If visibility is 'tag', this is the tag name
   */
  visibility_tag?: string;
  /**
   * Reactions from users the current user follows or has mutual follows with
   */
  friend_reactions?: Array<FeedsReactionResponse>;
  /**
   * Recent shares of the activity, one entry per share (org-gated)
   */
  latest_shares?: Array<ShareResponse>;
  /**
   * Codes explaining why this activity was shown (e.g. 'following', 'popular', 'interest:nba'). Only included when include_reasons is enabled in enrichment options.
   */
  reasons?: Array<string>;
  current_feed?: FeedResponse;
  i18n?: Record<string, string>;
  location?: Location;
  metrics?: Record<string, number>;
  moderation?: ModerationV2Response;
  notification_context?: NotificationContext;
  parent?: ActivityResponse;
  poll?: PollResponseData;
  /**
   * Variable values used at ranking time. Only included when include_score_vars is enabled in enrichment options.
   */
  score_vars?: Record<string, any>;
}

export interface ActivityRestoredEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  activity: ActivityResponse;
  custom: Record<string, any>;
  /**
   * The type of the event
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface ActivitySelectorConfig {
  /**
   * Type of selector. One of: popular, proximity, following, current_feed, query, interest, follow_suggestion, friends_engaged
   */
  type: ActivitySelectorType;
  /**
   * Time threshold for activity selection (string). Expected RFC3339 format (e.g., 2006-01-02T15:04:05Z07:00). Cannot be used together with cutoff_window
   */
  cutoff_time?: string;
  /**
   * Flexible relative time window for activity selection (e.g., '1h', '3d', '1y'). Activities older than this duration will be filtered out. Cannot be used together with cutoff_time
   */
  cutoff_window?: string;
  /**
   * Who counts as a friend for the friends_engaged selector: 'mutual' (default, users the viewer and they follow each other) or 'following' (users the viewer follows). Only supported on the friends_engaged selector
   */
  friend_type?: 'mutual' | 'following';
  /**
   * Maximum number of close friends the friends_engaged selector reads reactions from (1-50, default 10). Only supported on the friends_engaged selector
   */
  max_friends?: number;
  /**
   * Minimum number of distinct close friends that must have reacted to an activity for friends_engaged to select it (1-10, default 1, not above max_friends). Only supported on the friends_engaged selector
   */
  min_friends?: number;
  /**
   * Minimum popularity threshold. For the 'popular' selector, omit to use the default (5); values below 1 are rejected
   */
  min_popularity?: number;
  /**
   * Maximum number of candidate activities this selector contributes to a ranked feed (1-1000). Omit to use the default ranking buffer. Only supported on the popular, proximity, interest and query selectors, and ignored on feeds without ranking
   */
  ranking_candidate_limit?: number;
  /**
   * Maximum time in milliseconds this selector may take (25-5000). A selector that runs over its budget is dropped from that read instead of failing it, and stays out for the rest of that pagination session. The budget can only tighten the default, never extend it. Omit to use the default. Only supported on the popular, proximity, interest, query and follow_suggestion selectors
   */
  time_budget_ms?: number;
  /**
   * Radius in kilometers the proximity selector searches around the viewer's location (the request's viewer_location, else the user's custom.location) when its filter has no near or within_bounds. Greater than 0 and at most 250. Omit to use the default (10). Only supported on the proximity selector
   */
  viewer_location_radius_km?: number;
  /**
   * Reaction types that count for the friends_engaged selector (at most 10, default all types). Only supported on the friends_engaged selector
   */
  reaction_types?: Array<string>;
  /**
   * Sort parameters for activity selection
   */
  sort?: Array<SortParamRequest>;
  feed_groups?: FeedGroupScope;
  /**
   * Filter for activity selection
   */
  filter?: Record<string, any>;
  params?: Record<string, any>;
}

export interface ActivitySelectorConfigResponse {
  /**
   * Type of selector
   */
  type: ActivitySelectorType;
  /**
   * Time threshold for activity selection (timestamp)
   */
  cutoff_time?: TimestampNS;
  /**
   * Flexible relative time window for activity selection (e.g., '1h', '3d', '1y')
   */
  cutoff_window?: string;
  /**
   * Who counts as a friend for the friends_engaged selector
   */
  friend_type?: 'mutual' | 'following';
  /**
   * Maximum number of close friends the friends_engaged selector reads reactions from
   */
  max_friends?: number;
  /**
   * Minimum number of distinct close friends that must have reacted for friends_engaged to select an activity
   */
  min_friends?: number;
  /**
   * Minimum popularity threshold. For the 'popular' selector, values below 1 are normalized to the default (5) at read time.
   */
  min_popularity?: number;
  /**
   * Maximum number of candidate activities this selector contributes to a ranked feed
   */
  ranking_candidate_limit?: number;
  /**
   * Maximum time in milliseconds this selector may take before it is dropped from the read
   */
  time_budget_ms?: number;
  /**
   * Radius in kilometers the proximity selector searches around the viewer's location
   */
  viewer_location_radius_km?: number;
  /**
   * Reaction types that count for the friends_engaged selector
   */
  reaction_types?: Array<string>;
  /**
   * Sort parameters for activity selection
   */
  sort?: Array<SortParamRequest>;
  feed_groups?: FeedGroupScope;
  /**
   * Filter for activity selection
   */
  filter?: Record<string, any>;
  /**
   * Generic params for selector-specific configuration
   */
  params?: Record<string, any>;
}

export type ActivitySelectorType =
  | 'popular'
  | 'proximity'
  | 'following'
  | 'current_feed'
  | 'query'
  | 'interest'
  | 'follow_suggestion'
  | 'friends_engaged';

export interface ActivityUnpinnedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The ID of the feed
   */
  fid: string;
  custom: Record<string, any>;
  pinned_activity: PinActivityResponse;
  /**
   * The type of event: "feeds.activity.unpinned" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface ActivityUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  activity: ActivityResponse;
  custom: Record<string, any>;
  /**
   * The type of the event
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export type ActivityVisibility = 'public' | 'private' | 'tag';

export interface AddActivityRequest {
  /**
   * Type of activity
   */
  type: string;
  /**
   * List of feeds to add the activity to with a default max limit of 25 feeds
   */
  feeds: Array<string>;
  /**
   * @deprecated
   * Whether to copy custom data to the notification activity (only applies when create_notification_activity is true) Deprecated: use notification_context.trigger.custom and notification_context.target.custom instead
   */
  copy_custom_to_notification?: boolean;
  /**
   * Whether to create notification activities for mentioned users
   */
  create_notification_activity?: boolean;
  create_system_feeds?: boolean;
  create_users?: boolean;
  enrich_own_fields?: boolean;
  /**
   * Expiration time for the activity
   */
  expires_at?: string;
  force_moderation?: boolean;
  /**
   * Optional ID for the activity
   */
  id?: string;
  /**
   * ID of parent activity for replies/comments
   */
  parent_id?: string;
  /**
   * ID of a poll to attach to activity
   */
  poll_id?: string;
  /**
   * Controls who can add comments/replies to this activity. One of: everyone, people_i_follow, nobody
   */
  restrict_replies?: RestrictReplies;
  /**
   * Whether to skip URL enrichment for the activity
   */
  skip_enrich_url?: boolean;
  skip_existing?: boolean;
  /**
   * Whether to skip push notifications
   */
  skip_push?: boolean;
  /**
   * Text content of the activity
   */
  text?: string;
  /**
   * ID of the user creating the activity
   */
  user_id?: string;
  /**
   * Visibility setting for the activity. One of: public, private, tag
   */
  visibility?: ActivityVisibility;
  /**
   * If visibility is 'tag', this is the tag name and is required
   */
  visibility_tag?: string;
  /**
   * List of attachments for the activity
   */
  attachments?: Array<Attachment>;
  /**
   * Collections that this activity references
   */
  collection_refs?: Array<string>;
  /**
   * Collections to create or update as part of this request, so an activity and the collections it references can be written in one call. Their refs (name:id) are added to collection_refs automatically; you do not need to restate them, and they count toward the same per-activity collection-reference limit, which is the effective cap here. A collection that already exists has its custom data updated. Use collection_refs instead when the collection already exists and you are only referencing it, which requires no collection permissions.
   */
  collections?: Array<CollectionRequest>;
  /**
   * Tags for filtering activities
   */
  filter_tags?: Array<string>;
  /**
   * Tags for indicating user interests
   */
  interest_tags?: Array<string>;
  /**
   * List of users mentioned in the activity
   */
  mentioned_user_ids?: Array<string>;
  /**
   * Custom data for the activity
   */
  custom?: Record<string, any>;
  location?: Location;
  /**
   * Additional data for search indexing
   */
  search_data?: Record<string, any>;
}

export interface AddActivityResponse {
  duration: string;
  activity: ActivityResponse;
  /**
   * Number of mention notification activities created for mentioned users
   */
  mention_notifications_created?: number;
  /**
   * Contains the activity ID when skip_existing is true and the activity already existed, so it was left unchanged.
   */
  skipped_existing?: Array<string>;
}

export interface AddBookmarkRequest {
  /**
   * ID of the folder to add the bookmark to
   */
  folder_id?: string;
  user_id?: string;
  /**
   * Custom data for the bookmark
   */
  custom?: Record<string, any>;
  new_folder?: AddFolderRequest;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface AddBookmarkResponse {
  duration: string;
  bookmark: BookmarkResponse;
}

export interface AddCommentBookmarkRequest {
  /**
   * ID of the folder to add the bookmark to
   */
  folder_id?: string;
  user_id?: string;
  /**
   * Custom data for the bookmark
   */
  custom?: Record<string, any>;
  new_folder?: AddFolderRequest;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface AddCommentBookmarkResponse {
  duration: string;
  bookmark: BookmarkResponse;
}

export interface AddCommentReactionRequest {
  /**
   * The type of reaction, eg upvote, like, ...
   */
  type: string;
  /**
   * @deprecated
   * Whether to copy custom data to the notification activity (only applies when create_notification_activity is true) Deprecated: use notification_context.trigger.custom and notification_context.target.custom instead
   */
  copy_custom_to_notification?: boolean;
  /**
   * Whether to create a notification activity for this reaction
   */
  create_notification_activity?: boolean;
  /**
   * Whether to enforce unique reactions per user (remove other reaction types from the user when adding this one)
   */
  enforce_unique?: boolean;
  skip_push?: boolean;
  user_id?: string;
  /**
   * Optional list of feeds to create a reference (share) activity of the commented-on activity in. The reference activity's type mirrors the reaction type.
   */
  target_feeds?: Array<string>;
  /**
   * Optional custom data to add to the reaction
   */
  custom?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface AddCommentReactionResponse {
  /**
   * The change this write made to the number of reactions the user holds on this target: 1 when outcome is 'created', 0 when it is 'replaced' or 'unchanged'. These endpoints never return -1; a successful delete-reaction call is what decrements the count. With enforce_unique this is the delta of the user's reaction on the target; without it, the delta of reactions of this type.
   */
  counter_delta: number;
  /**
   * Duration of the request
   */
  duration: string;
  /**
   * What this write did to the user's reaction on this target. One of: created, replaced, unchanged. 'created' means a new reaction was written and nothing was replaced; 'replaced' means enforce_unique removed one or more of the user's other reaction types; 'unchanged' means the user already held this reaction type (its custom data may still have been updated). Without enforce_unique a user can hold several reaction types on one target, so 'created' then means 'this reaction type was newly added', not 'the user's first reaction on this target'.
   */
  outcome: string;
  comment: CommentResponse;
  reaction: FeedsReactionResponse;
  /**
   * Whether notification creation was accepted for asynchronous processing
   */
  notification_accepted?: boolean;
  /**
   * @deprecated
   * Deprecated. Mirrors notification_accepted; use notification_accepted for async enqueue status Deprecated: use notification_accepted
   */
  notification_created?: boolean;
  /**
   * ID of the async notification-creation task; poll GET /tasks/{id} for its status
   */
  notification_task_id?: string;
  /**
   * The reaction type this write replaced, or null when nothing was replaced. Non-null exactly when outcome is 'replaced'. If enforce_unique removed several reactions — possible only for data created before enforce_unique was adopted — this is the most recently created one.
   */
  previous_reaction_type?: string;
  reference_activity?: ActivityResponse;
}

export interface AddCommentRequest {
  /**
   * Text content of the comment
   */
  comment?: string;
  /**
   * @deprecated
   * Whether to copy custom data to the notification activity (only applies when create_notification_activity is true) Deprecated: use notification_context.trigger.custom and notification_context.target.custom instead
   */
  copy_custom_to_notification?: boolean;
  /**
   * Whether to create a notification activity for this comment
   */
  create_notification_activity?: boolean;
  /**
   * If true, forces moderation to run for server-side requests. By default, server-side requests skip moderation. Client-side requests always run moderation regardless of this field.
   */
  force_moderation?: boolean;
  /**
   * Optional custom ID for the comment (max 255 characters). If not provided, a UUID will be generated.
   */
  id?: string;
  /**
   * ID of the object to comment on. Required for root comments
   */
  object_id?: string;
  /**
   * Type of the object to comment on. Required for root comments
   */
  object_type?: string;
  /**
   * ID of parent comment for replies. When provided, object_id and object_type are automatically inherited from the parent comment.
   */
  parent_id?: string;
  /**
   * Whether to skip URL enrichment for this comment
   */
  skip_enrich_url?: boolean;
  skip_push?: boolean;
  user_id?: string;
  /**
   * Media attachments for the reply
   */
  attachments?: Array<Attachment>;
  /**
   * List of users mentioned in the reply
   */
  mentioned_user_ids?: Array<string>;
  /**
   * Custom data for the comment
   */
  custom?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface AddCommentResponse {
  duration: string;
  comment: CommentResponse;
  /**
   * Number of mention notification activities created for mentioned users
   */
  mention_notifications_created?: number;
  /**
   * Whether a notification activity was successfully created
   */
  notification_created?: boolean;
}

export interface AddCommentsBatchRequest {
  /**
   * List of comments to add (max 100)
   */
  comments: Array<AddCommentRequest>;
}

export interface AddCommentsBatchResponse {
  duration: string;
  /**
   * List of comments added
   */
  comments: Array<CommentResponse>;
}

export interface AddFolderRequest {
  /**
   * Name of the folder
   */
  name: string;
  /**
   * Custom data for the folder
   */
  custom?: Record<string, any>;
}

export interface AddReactionRequest {
  /**
   * Type of reaction
   */
  type: string;
  /**
   * @deprecated
   * Whether to copy custom data to the notification activity (only applies when create_notification_activity is true) Deprecated: use notification_context.trigger.custom and notification_context.target.custom instead
   */
  copy_custom_to_notification?: boolean;
  /**
   * Whether to create a notification activity for this reaction
   */
  create_notification_activity?: boolean;
  /**
   * Server-side only. If true, auto-creates the reacting user identified by user_id when they don't already exist. Default: false.
   */
  create_users?: boolean;
  /**
   * Whether to enforce unique reactions per user (remove other reaction types from the user when adding this one)
   */
  enforce_unique?: boolean;
  skip_push?: boolean;
  user_id?: string;
  /**
   * Optional list of feeds to create a reference (share) activity of the original activity in. The reference activity's type mirrors the reaction type.
   */
  target_feeds?: Array<string>;
  /**
   * Custom data for the reaction
   */
  custom?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface AddReactionResponse {
  /**
   * The change this write made to the number of reactions the user holds on this target: 1 when outcome is 'created', 0 when it is 'replaced' or 'unchanged'. These endpoints never return -1; a successful delete-reaction call is what decrements the count. With enforce_unique this is the delta of the user's reaction on the target; without it, the delta of reactions of this type.
   */
  counter_delta: number;
  duration: string;
  /**
   * What this write did to the user's reaction on this target. One of: created, replaced, unchanged. 'created' means a new reaction was written and nothing was replaced; 'replaced' means enforce_unique removed one or more of the user's other reaction types; 'unchanged' means the user already held this reaction type (its custom data may still have been updated). Without enforce_unique a user can hold several reaction types on one target, so 'created' then means 'this reaction type was newly added', not 'the user's first reaction on this target'.
   */
  outcome: string;
  activity: ActivityResponse;
  reaction: FeedsReactionResponse;
  /**
   * Whether notification creation was accepted for asynchronous processing
   */
  notification_accepted?: boolean;
  /**
   * @deprecated
   * Deprecated. Mirrors notification_accepted; use notification_accepted for async enqueue status Deprecated: use notification_accepted
   */
  notification_created?: boolean;
  /**
   * ID of the async notification-creation task; poll GET /tasks/{id} for its status
   */
  notification_task_id?: string;
  /**
   * The reaction type this write replaced, or null when nothing was replaced. Non-null exactly when outcome is 'replaced'. If enforce_unique removed several reactions — possible only for data created before enforce_unique was adopted — this is the most recently created one.
   */
  previous_reaction_type?: string;
  reference_activity?: ActivityResponse;
}

export interface AddSegmentTargetsRequest {
  /**
   * Target IDs
   */
  target_ids: Array<string>;
}

export interface AddUserGroupMembersRequest {
  /**
   * List of user IDs to add as members
   */
  member_ids: Array<string>;
  /**
   * Whether to add the members as group admins. Defaults to false
   */
  as_admin?: boolean;
  team_id?: string;
}

export interface AddUserGroupMembersResponse {
  duration: string;
  user_group?: UserGroupResponse;
}

export interface AgentFeedbackResponse {
  /**
   * Nora review this correction is about
   */
  agent_review_id: string;
  /**
   * Text of the item when the correction was saved
   */
  content_excerpt: string;
  /**
   * When the correction was first saved
   */
  created_at: TimestampNS;
  /**
   * Moderator who submitted the correction
   */
  created_by: string;
  /**
   * Entity type of the queue item
   */
  entity_type: string;
  /**
   * Feedback row id
   */
  id: string;
  /**
   * How similar cases should be judged
   */
  improvement: string;
  /**
   * Review queue item the correction is about
   */
  item_id: string;
  /**
   * Action the moderator took
   */
  moderator_action: string;
  /**
   * Policy action Nora recommended
   */
  nora_action:
    | 'keep'
    | 'flag'
    | 'mask'
    | 'mask_flag'
    | 'shadow'
    | 'remove'
    | 'bounce'
    | 'bounce_flag'
    | 'bounce_remove';
  /**
   * Why the moderator disagreed
   */
  reason: string;
  /**
   * When the correction was last saved
   */
  updated_at: TimestampNS;
  /**
   * Labels Nora matched on this review
   */
  labels: Array<string>;
  /**
   * What Nora concluded about the item in the corrected review
   */
  nora_verdict?: 'violation' | 'false_positive' | 'uncertain';
}

export interface AgentRecommendationPayload {
  /**
   * Why Nora suggests this action. Stored on the action log, cut to 500 bytes
   */
  reason: string;
  /**
   * Action Nora suggests for the item
   */
  recommended_action:
    | 'keep'
    | 'flag'
    | 'mask'
    | 'mask_flag'
    | 'shadow'
    | 'remove'
    | 'bounce'
    | 'bounce_flag'
    | 'bounce_remove'
    | 'review';
}

export interface AgentRecommendationResponse {
  /**
   * Why Nora suggested this action
   */
  reason: string;
  /**
   * Action Nora suggested for the item
   */
  recommended_action:
    | 'keep'
    | 'flag'
    | 'mask'
    | 'mask_flag'
    | 'shadow'
    | 'remove'
    | 'bounce'
    | 'bounce_flag'
    | 'bounce_remove'
    | 'review';
}

export interface AgentReviewAgreementResponse {
  agreed: number;
  disagreed: number;
  handled: number;
  reversed: number;
  reviewed: number;
}

export interface AgentReviewJudgmentResponse {
  /**
   * Why the agent matched this label
   */
  explanation?: string;
  /**
   * Moderation label this judgment is about
   */
  label?: string;
  /**
   * The agent's verdict for this label
   */
  verdict?: string;
  /**
   * Quotes from the content that support the verdict
   */
  evidence?: Array<string>;
}

export interface AgentReviewResponse {
  /**
   * True when the agent did not have the full context it needed
   */
  context_incomplete: boolean;
  /**
   * When this review was queued
   */
  created_at: TimestampNS;
  /**
   * Lifecycle status of the review
   */
  status: 'done' | 'failed' | 'skipped';
  /**
   * Session id of the agent run that produced this review
   */
  agent_session_id?: string;
  /**
   * The agent's confidence in its recommended action, from 0 to 1
   */
  confidence?: number;
  /**
   * Whether the flag is supported, a likely false positive, or uncertain
   */
  flag_assessment?: 'supported' | 'likely_false_positive' | 'uncertain';
  /**
   * True when Nora saw the full context of the item. Set once the review is done
   */
  full_context?: boolean;
  /**
   * Model route that produced this review
   */
  model_route?: string;
  /**
   * Whether the moderator who acted after the review agreed with Nora. Absent until a moderator acts
   */
  moderator_agreement?: 'agreed' | 'disagreed';
  /**
   * Whether the moderator’s decisive content action agrees with Nora’s verdict
   */
  moderator_verdict_agreement?: 'agreed' | 'disagreed';
  /**
   * What Nora did on the item. closed means Nora marked it reviewed
   */
  outcome?: 'recommended' | 'closed' | 'escalated' | 'stored';
  /**
   * Why Nora chose the recommended action
   */
  reason?: string;
  /**
   * Action the agent recommends for the item
   */
  recommended_action?:
    | 'keep'
    | 'flag'
    | 'mask'
    | 'mask_flag'
    | 'shadow'
    | 'remove'
    | 'bounce'
    | 'bounce_flag'
    | 'bounce_remove'
    | 'review';
  /**
   * Why the review was skipped or failed. Set when status is skipped or failed
   */
  skip_reason?: string;
  /**
   * Short summary of the review
   */
  summary?: string;
  /**
   * What Nora concluded about the item. Set once the review is done
   */
  verdict?: 'violation' | 'false_positive' | 'uncertain';
  /**
   * Per-label judgments, with the evidence the agent quoted
   */
  judgments?: Array<AgentReviewJudgmentResponse>;
  skip_details?: NoraSkipDetailsResponse;
  /**
   * Token usage reported for this review
   */
  usage?: Record<string, any>;
}

export interface AgentReviewSettingsPayload {
  /**
   * Deprecated identifier kept for compatibility; it does not configure or enable Nora.
   */
  agent_config_id?: string;
  /**
   * @deprecated
   * Deprecated: Update App rejects auto_act_min_confidence with HTTP 400. Use min_confidence only on a review_queue task with when_sure set to close.
   */
  auto_act_min_confidence?: number;
  /**
   * Days of the user's moderation history given to the agent. Defaults to 7, at most 30.
   */
  context_days?: number;
  /**
   * Surrounding items given to the agent on each side of the reviewed one: chat messages, Feeds comments, or the author's other Feeds activities. Defaults to 20, at most 100.
   */
  context_messages?: number;
  /**
   * The most reviews per app per UTC day, all tasks together, at most 10000000. Review queue items and call rule fires are reviewed first; label results get an hourly share of what is left. Defaults to 100000.
   */
  daily_limit?: number;
  /**
   * Read-only. Derived from organization access, configuration and enabled tasks. Set individual tasks to pause or resume them.
   */
  enabled?: boolean;
  /**
   * Read only, on effective_agent_review: whether insights are available to the app, so the insights task can be turned on.
   */
  insights_available?: boolean;
  /**
   * Read-only Stream limit on concurrent reviews. Defaults to 10, at most 100.
   */
  max_concurrency?: number;
  /**
   * @deprecated
   * Deprecated: Update App rejects mode with HTTP 400. Configure individual tasks instead.
   */
  mode?: 'approve_first' | 'auto_act' | 'export_only';
  /**
   * Sends the images of the content under review to the agent, so it can judge them alongside the text. The agent config must run on a model that sees images. Defaults to false.
   */
  review_images?: boolean;
  /**
   * @deprecated
   * Deprecated: Update App rejects sample_rate with HTTP 400. Omit it. Stream manages sampling.
   */
  sample_rate?: number;
  /**
   * @deprecated
   * Deprecated: Update App rejects scope with HTTP 400. Use tasks, policies and rule_ids instead.
   */
  scope?: 'flagged' | 'all_checks';
  /**
   * Policy keys whose review queue items, call rule fires and label results are reviewed, at most 50. Empty means every policy.
   */
  policies?: Array<string>;
  /**
   * Moderation rule IDs of the app, of any rule type, whose flagged review queue items and call rule fires are reviewed, at most 100. Empty means every rule. Label results are not filtered by rule.
   */
  rule_ids?: Array<string>;
  /**
   * What the agent reviewer does, at most one task per type. With no enabled review_queue task, review queue review is off.
   */
  tasks?: Array<AgentReviewTaskPayload>;
  config?: NoraGuidancePayload;
}

export interface AgentReviewSummaryResponse {
  /**
   * Verdict confidence from 0 to 1
   */
  confidence: number;
  /**
   * done, failed, or skipped
   */
  status: string;
  /**
   * Whether the flag matches the content. Set once the review is done
   */
  flag_assessment?: string;
  /**
   * True when Nora saw the full context of the item. Set once the review is done
   */
  full_context?: boolean;
  /**
   * Whether the moderator who acted after the review agreed with Nora. Absent until a moderator acts
   */
  moderator_agreement?: 'agreed' | 'disagreed';
  /**
   * Whether the moderator’s decisive content action agrees with Nora’s verdict
   */
  moderator_verdict_agreement?: 'agreed' | 'disagreed';
  /**
   * What Nora did on the item. closed means Nora marked it reviewed
   */
  outcome?: 'recommended' | 'closed' | 'escalated' | 'stored';
  /**
   * The action Nora recommends. Set once the review is done
   */
  recommended_action?: string;
  /**
   * Why the review was skipped or failed. Set when status is skipped or failed
   */
  skip_reason?: string;
  /**
   * What Nora concluded about the item. Set once the review is done
   */
  verdict?: 'violation' | 'false_positive' | 'uncertain';
  skip_details?: NoraSkipDetailsResponse;
}

export interface AgentReviewTaskPayload {
  /**
   * Turns the task on. Defaults to false for find_missed_violations and true for other task entries.
   */
  enabled?: boolean;
  /**
   * Only with when_sure close: the minimum verdict confidence (0-1) to close an item. Defaults to 0.9.
   */
  min_confidence?: number;
  /**
   * review_queue reviews flagged review queue items and call rule fires. find_missed_violations samples allowed Chat messages and flags possible missed violations for moderators. labels reviews stored label results the classifier flagged with an action other than keep, and label snapshot samples. insights finds patterns across Nora's reviews and suggests fixes, where insights are available to the app.
   */
  type?: 'review_queue' | 'find_missed_violations' | 'labels' | 'insights';
  /**
   * review_queue only. leave records each verdict as a recommendation for moderators. close marks an item reviewed at min_confidence or above only when the verdict clears a first-layer flag as a false positive (keep) or confirms a first-layer removal, and records or escalates the rest.
   */
  when_sure?: 'leave' | 'close';
}

export interface AgentReviewTaskStatusResponse {
  /**
   * Clean snapshot keeps in this task
   */
  clean: number;
  /**
   * Wrong first-layer flags in this task
   */
  false_positive: number;
  /**
   * Harmful snapshot keeps in this task
   */
  missed_harm: number;
  /**
   * Reviews of this task that finished in the last 7 days
   */
  reviewed: number;
  /**
   * The agent_review task
   */
  type: 'review_queue' | 'find_missed_violations' | 'labels' | 'insights';
  /**
   * Reviews needing moderator judgment in this task
   */
  uncertain: number;
  /**
   * Confirmed first-layer flags in this task
   */
  violation: number;
}

export interface AggregatedActivityResponse {
  /**
   * Number of activities in this aggregation
   */
  activity_count: number;
  /**
   * When the aggregation was created
   */
  created_at: TimestampNS;
  /**
   * Grouping identifier
   */
  group: string;
  /**
   * Ranking score for this aggregation
   */
  score: number;
  /**
   * When the aggregation was last updated
   */
  updated_at: TimestampNS;
  /**
   * Number of unique users in this aggregation
   */
  user_count: number;
  /**
   * Whether this activity group has been truncated due to exceeding the group size limit
   */
  user_count_truncated: boolean;
  /**
   * List of activities in this aggregation
   */
  activities: Array<ActivityResponse>;
  /**
   * Whether this aggregated group has been read. Only set for feed groups with notification config (track_seen/track_read enabled).
   */
  is_read?: boolean;
  /**
   * Whether this aggregated group has been seen. Only set for feed groups with notification config (track_seen/track_read enabled).
   */
  is_seen?: boolean;
  is_watched?: boolean;
}

export interface AggregationConfig {
  /**
   * Order of member activities inside each aggregated group for non-stories feeds: created_at_desc (newest first, default) or created_at_asc (oldest first). Stories feeds ignore this and always use oldest first.
   */
  activities_sort?: 'created_at_asc' | 'created_at_desc';
  /**
   * Format for activity aggregation
   */
  format?: string;
  /**
   * Maximum number of activities kept in each aggregated group. Omit to use the default: 15 for apps migrated from Feeds v2 or created on or after 2026-10-11, 100 otherwise. Must be between 1 and 100 when set.
   */
  group_size?: number;
  /**
   * Strategy for computing aggregated group scores from member activity scores when ranking is enabled. Valid values: sum, max, avg
   */
  score_strategy?: 'sum' | 'max' | 'avg';
}

export interface AnalyzeImageField {
  /**
   * Per-image action: keep | flag | remove.
   */
  action?: string;
  /**
   * Highest confidence (0–1) across detected classifications + sub-classifications. Convenience aggregate over the nested values in `classifications`.
   */
  confidence?: number;
  /**
   * Set when moderation couldn't be determined for this image — action is absent.
   */
  error?: string;
  /**
   * Echo of `content_ids[label]` when supplied on the request; omitted otherwise.
   */
  id?: string;
  /**
   * Hierarchical list of L1 (parent) classifications. Each entry: `name`, `confidence` (0–1), and nested `subclassifications` (L2 leaves with their own confidence). Resolved against the app's effective taxonomy (custom taxonomy when configured, otherwise the standard Bodyguard catalogue).
   */
  classifications?: Array<Classification>;
  /**
   * URLs found in the image, as `{url, source}` objects: `source` is `qr` (decoded from a QR code) or `ocr` (in text visible in the image). Independent of the action; omitted when none were found.
   */
  detected_urls?: Array<DetectedURLResponse>;
  /**
   * Flat list of Bodyguard OCR text-moderation labels on the image's extracted text (e.g. VULGARITY, PII). Each entry: `name` + `severity`. Populated when BG's OCR pipeline returned non-empty results for this image.
   */
  ocr_classifications?: Array<Classification>;
}

export interface AnalyzeRequest {
  /**
   * When true, the response carries no verdicts (status `pending`) and per-modality results arrive via `moderation.text_analysis.complete` and `moderation.image_analysis.complete` webhooks. Image moderation runs on a background worker; text moderation runs synchronously and is then delivered via webhook.
   */
  async_response?: boolean;
  /**
   * Moderation policy key. Optional in stateful mode, required in stateless mode.
   */
  config_key?: string;
  /**
   * Original timestamp when the content was produced. Used as the `published_at` timestamp on per-content log entries that surface in `matched_contents` on aggregation-rule webhooks.
   */
  content_published_at?: Date | string;
  /**
   * @deprecated
   * ISO 3166-1 alpha-2 country the content is aimed at (e.g. US, DE). Ignored when country_codes is set, but an invalid value is still rejected with 400.
   */
  country_code?: string;
  /**
   * ID of the user who created the content. Required with entity_type + entity_id; omit all three for stateless mode.
   */
  entity_creator_id?: string;
  /**
   * Caller-supplied content identifier. Required with entity_type + entity_creator_id; omit all three for stateless mode.
   */
  entity_id?: string;
  /**
   * Caller-defined entity type. Required with entity_id + entity_creator_id; omit all three for stateless mode.
   */
  entity_type?: string;
  user_id?: string;
  /**
   * ISO 3166-1 alpha-2 countries the content is aimed at (e.g. US, DE), up to 300. The first is the primary country. Every country is sent to the AI text and image harm detection engines as country context. Takes precedence over country_code.
   */
  country_codes?: Array<string>;
  /**
   * Optional map from a content label (either a `texts` key or an `image:<key>` multipart label) to a caller-supplied per-instance identifier. Echoed on per-field verdicts and surfaced in `matched_contents` when an aggregation rule fires.
   */
  content_ids?: Record<string, string>;
  /**
   * Arbitrary metadata surfaced in the dashboard.
   */
  custom?: Record<string, any>;
  /**
   * Named text fields to moderate, keyed by caller label (e.g. title, description).
   */
  texts?: Record<string, string>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface AnalyzeResponse {
  duration: string;
  /**
   * `complete` (all fields screened), `partial` (mix of verdicts and per-field errors), or `pending` (async).
   */
  status: string;
  /**
   * ID of the LLM model that scored the content (e.g. gpt-4o-mini). Omitted when no LLM verdict was used (e.g. Bodyguard-only, or `pending`).
   */
  llm_model?: string;
  /**
   * reasoning_effort sent with the LLM request. Omitted when the request did not send one.
   */
  llm_reasoning_effort?: string;
  /**
   * Per-image moderation verdicts keyed by caller label.
   */
  images?: Record<string, AnalyzeImageField>;
  /**
   * Per-text-field moderation verdicts keyed by caller label.
   */
  texts?: Record<string, AnalyzeTextField>;
}

export interface AnalyzeTextField {
  /**
   * Per-field action: keep | flag | remove.
   */
  action?: string;
  /**
   * Set when moderation couldn't be determined for this field — action is absent.
   */
  error?: string;
  /**
   * Echo of `content_ids[label]` when supplied on the request; omitted otherwise.
   */
  id?: string;
  /**
   * Detected language code.
   */
  language?: string;
  /**
   * Aggregate severity across the field: LOW | MEDIUM | HIGH | CRITICAL.
   */
  severity?: string;
  /**
   * Flat list of detected Bodyguard text labels (e.g. INSULT, VULGARITY). Each entry carries `name` and `severity`.
   */
  classifications?: Array<Classification>;
  /**
   * URLs found in the text, as `{url, source}` objects with `source` = `text`. Independent of the action; omitted when none were found.
   */
  detected_urls?: Array<DetectedURLResponse>;
}

export interface AppChannelCountParameters {
  threshold?: number;
  time_window?: string;
}

export interface AppCountInfo {
  /**
   * The app-wide count condition that fired: `app_channel_count` or `app_message_count`.
   */
  condition_type: string;
  /**
   * Channels created or messages sent in the app within the window when the rule fired, the triggering event included.
   */
  count: number;
  /**
   * The configured threshold. The rule fires when the count reaches it.
   */
  threshold: number;
  /**
   * The configured time window, e.g. `5m`.
   */
  time_window: string;
}

export interface AppDefaults {
  /**
   * Defaults applied by the get-or-create channel endpoint.
   */
  get_or_create_channel: GetOrCreateChannelDefaults;
  /**
   * Defaults applied by the query channels endpoint.
   */
  query_channels: QueryChannelsDefaults;
}

export interface AppMessageCountParameters {
  threshold?: number;
  time_window?: string;
}

export interface AppResponseFields {
  allow_multi_user_devices: boolean;
  /**
   * A boolean value determining if async url enrichment is enabled.
   */
  async_url_enrich_enabled: boolean;
  /**
   * A boolean value determining if auto translation is enabled.
   */
  auto_translation_enabled: boolean;
  before_message_send_hook_system_messages: boolean;
  campaign_enabled: boolean;
  cdn_expiration_seconds: number;
  custom_action_handler_url: string;
  disable_auth_checks: boolean;
  disable_permissions_checks: boolean;
  /**
   * Whether outbound webhook payloads (HTTP, SQS, SNS and Pub/Sub) are gzip-compressed.
   */
  enable_hook_payload_compression: boolean;
  enforce_unique_usernames: string;
  feed_audit_logs_enabled: boolean;
  guest_user_creation_disabled: boolean;
  id: number;
  image_moderation_enabled: boolean;
  max_aggregated_activities_length: number;
  member_custom_on_mentioned_users_enabled: boolean;
  member_custom_on_messages_enabled: boolean;
  member_custom_on_typing_events_enabled: boolean;
  moderation_audio_call_moderation_enabled: boolean;
  moderation_enabled: boolean;
  /**
   * @deprecated
   * The app's stored keyframe video moderation setting. Deprecated: no longer affects video moderation; keyframe runs wherever the shard has a keyframe worker, AWS Rekognition elsewhere
   */
  moderation_keyframe_video_enabled: boolean;
  moderation_llm_configurability_enabled: boolean;
  moderation_multitenant_blocklist_enabled: boolean;
  moderation_video_call_moderation_enabled: boolean;
  moderation_webhook_url: string;
  multi_tenant_enabled: boolean;
  /**
   * The name of the app.
   */
  name: string;
  organization: string;
  permission_version: string;
  placement: string;
  reminders_interval: number;
  sns_key: string;
  sns_secret: string;
  sns_topic_arn: string;
  sqs_key: string;
  sqs_secret: string;
  sqs_url: string;
  suspended: boolean;
  suspended_explanation: string;
  two_way_block_effect_enabled: boolean;
  use_hook_v2: boolean;
  user_response_time_enabled: boolean;
  webhook_url: string;
  event_hooks: Array<EventHook>;
  user_search_disallowed_roles: Array<string>;
  webhook_events: Array<string>;
  call_types: Record<string, CallType>;
  channel_configs: Record<string, ChannelConfig>;
  /**
   * Request limit defaults applied by the server when the corresponding field is omitted.
   */
  defaults: AppDefaults;
  file_upload_config: FileUploadConfig;
  grants: Record<string, Array<string>>;
  image_upload_config: FileUploadConfig;
  policies: Record<string, Array<Policy>>;
  push_notifications: PushNotificationFields;
  before_message_send_hook_attempt_timeout_ms?: number;
  before_message_send_hook_url?: string;
  chat_primary_use_case?: string;
  moderation_onboarding_complete?: boolean;
  moderation_s3_image_access_role_arn?: string;
  revoke_tokens_issued_before?: TimestampNS;
  video_primary_use_case?: string;
  allowed_flag_reasons?: Array<string>;
  geofences?: Array<GeofenceResponse>;
  image_moderation_labels?: Array<string>;
  activity_metrics_config?: Record<string, number>;
  /**
   * Settings for the moderation agent reviewer, which reviews moderation outcomes and proposes or applies an action.
   */
  agent_review?: AgentReviewSettingsPayload;
  datadog_info?: DataDogInfo;
  /**
   * Settings for the moderation agent reviewer, which reviews moderation outcomes and proposes or applies an action.
   */
  effective_agent_review?: AgentReviewSettingsPayload;
  /**
   * The app's message marks policy: the mark types it defines or overrides, and the privacy switch. The channel type's mark_types says which of them are on in its channels.
   */
  message_marks?: MessageMarksConfig;
  /**
   * The app's message schema settings: how strictly messages and reactions are checked, and the JSON Schemas they are checked against.
   */
  message_schema?: MessageSchemaSettings;
  moderation_dashboard_preferences?: ModerationDashboardPreferences;
}

export interface AppealAcceptedEvent {
  created_at: TimestampNS;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
  appeal?: AppealItemResponse;
}

export interface AppealCreatedEvent {
  created_at: TimestampNS;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
  appeal?: AppealItemResponse;
}

export interface AppealItemResponse {
  /**
   * Reason Text of the Appeal Item
   */
  appeal_reason: string;
  /**
   * When the flag was created
   */
  created_at: TimestampNS;
  /**
   * ID of the entity
   */
  entity_id: string;
  /**
   * Type of entity
   */
  entity_type: string;
  id: string;
  /**
   * Status of the Appeal Item
   */
  status: string;
  /**
   * When the flag was last updated
   */
  updated_at: TimestampNS;
  /**
   * Text severity level assigned by the AI provider
   */
  ai_text_severity?: string;
  /**
   * Detected language of the appeal_reason text itself
   */
  appeal_reason_language?: string;
  /**
   * CID of the channel the entity belongs to (content appeals), or of the channel ban being appealed (stream:user appeals). Empty for a global ban appeal.
   */
  channel_cid?: string;
  /**
   * Moderation policy key that was applied
   */
  config_key?: string;
  /**
   * Decision Reason of the Appeal Item
   */
  decision_reason?: string;
  /**
   * Action recommended by the automated moderation system (e.g. flag, remove, shadow)
   */
  recommended_action?: string;
  /**
   * ID of the review queue item linked to this appeal, if the appeal was submitted with one
   */
  review_queue_item_id?: string;
  /**
   * Overall content severity score (1–100)
   */
  severity?: number;
  /**
   * Full chronological history of all moderation actions on the review queue item
   */
  actions?: Array<ActionLogResponse>;
  /**
   * Attachments(e.g. Images) of the Appeal Item
   */
  attachments?: Array<string>;
  /**
   * Classification labels from automated and manual review
   */
  flag_labels?: Array<string>;
  /**
   * Types of flags applied to the entity (e.g. user_report, bodyguard)
   */
  flag_types?: Array<string>;
  /**
   * Per-provider flag records explaining why the action was taken
   */
  flags?: Array<ModerationFlagResponse>;
  /**
   * Detected languages in the content
   */
  languages?: Array<string>;
  entity_content?: ModerationPayload;
  moderation_action?: ActionLogResponse;
  original_moderation_action?: ActionLogResponse;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface AppealRejectedEvent {
  created_at: TimestampNS;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
  appeal?: AppealItemResponse;
}

export interface AppealRequest {
  /**
   * Explanation for why the content is being appealed
   */
  appeal_reason: string;
  /**
   * Unique identifier of the entity being appealed
   */
  entity_id: string;
  /**
   * Type of entity being appealed (e.g., message, user)
   */
  entity_type: string;
  /**
   * CID of the channel ban being appealed. Only used when entity_type is stream:user; omit to appeal the global ban.
   */
  channel_cid?: string;
  /**
   * ID of the review queue item (flagged message) that triggered the ban. Applicable only for user ban appeals.
   */
  review_queue_item_id?: string;
  user_id?: string;
  /**
   * Array of Attachment URLs(e.g., images)
   */
  attachments?: Array<string>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface AppealResponse {
  /**
   * Unique identifier of the created Appeal item
   */
  appeal_id: string;
  duration: string;
}

export interface ArrangeConfig {
  /**
   * Activity field that defines a source. One of: type, user_id
   */
  key?: string;
  /**
   * Arrangement mode. 'blend' and 'diversify' are supported; 'slot' is reserved
   */
  mode?: string;
  /**
   * Activities scoring strictly below this value are moved to the end of the feed, in score order, before the mode runs. 0 is a valid value. Must be greater than exclude_below when both are set
   */
  tail_below?: number;
  blend?: BlendArrangeConfig;
  diversify?: DiversifyArrangeConfig;
}

export interface Assessment {
  claim: string;
  next_step: string;
  outcome: string;
  uncertainty: string;
  evidence_ids: Array<string>;
  urgency_basis?: string;
  counterevidence_ids?: Array<string>;
}

export interface AsyncBulkImageModerationEvent {
  created_at: TimestampNS;
  finished_at: TimestampNS;
  started_at: TimestampNS;
  task_id: string;
  url: string;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
}

export interface AsyncExportChannelsEvent {
  created_at: TimestampNS;
  finished_at: TimestampNS;
  started_at: TimestampNS;
  task_id: string;
  url: string;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
}

export interface AsyncExportErrorEvent {
  created_at: TimestampNS;
  error: string;
  finished_at: TimestampNS;
  started_at: TimestampNS;
  task_id: string;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
}

export interface AsyncExportFeedsSuccessEvent {
  created_at: TimestampNS;
  finished_at: TimestampNS;
  manifest_path: string;
  started_at: TimestampNS;
  task_id: string;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
}

export interface AsyncExportLabelResultsEvent {
  created_at: TimestampNS;
  finished_at: TimestampNS;
  started_at: TimestampNS;
  task_id: string;
  url: string;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
}

export interface AsyncExportMessagesSuccessEvent {
  created_at: TimestampNS;
  finished_at: TimestampNS;
  parts: number;
  started_at: TimestampNS;
  task_id: string;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
}

export interface AsyncExportModerationLogsEvent {
  created_at: TimestampNS;
  finished_at: TimestampNS;
  started_at: TimestampNS;
  task_id: string;
  url: string;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
}

export interface AsyncExportReviewQueueEvent {
  created_at: TimestampNS;
  finished_at: TimestampNS;
  started_at: TimestampNS;
  task_id: string;
  url: string;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
}

export interface AsyncExportUsersEvent {
  created_at: TimestampNS;
  finished_at: TimestampNS;
  started_at: TimestampNS;
  task_id: string;
  url: string;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
}

export interface AsyncImportErrorEvent {
  created_at: TimestampNS;
  error: string;
  error_code: string;
  finished_at: TimestampNS;
  product: string;
  state: string;
  task_id: string;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
  started_at?: TimestampNS;
}

export interface AsyncImportSuccessEvent {
  created_at: TimestampNS;
  finished_at: TimestampNS;
  product: string;
  state: string;
  task_id: string;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
  started_at?: TimestampNS;
}

export interface AsyncModerationCallbackConfig {
  mode?: 'CALLBACK_MODE_NONE' | 'CALLBACK_MODE_REST' | 'CALLBACK_MODE_TWIRP';
  server_url?: string;
}

export interface AsyncModerationConfiguration {
  timeout_ms?: number;
  callback?: AsyncModerationCallbackConfig;
}

export interface Attachment {
  custom: Record<string, any>;
  asset_url?: string;
  author_icon?: string;
  author_link?: string;
  author_name?: string;
  color?: string;
  fallback?: string;
  footer?: string;
  footer_icon?: string;
  image_url?: string;
  og_scrape_url?: string;
  original_height?: number;
  original_width?: number;
  pretext?: string;
  text?: string;
  thumb_url?: string;
  title?: string;
  title_link?: string;
  /**
   * Attachment type (e.g. image, video, url)
   */
  type?: string;
  actions?: Array<Action>;
  fields?: Array<Field>;
  giphy?: Images;
  voice_transcript?: AttachmentTranscriptResponse;
}

export interface AttachmentTranscriptResponse {
  /**
   * Why the recording could not be transcribed: too_large, unsupported_format or unavailable. Treat unknown values as unavailable
   */
  error?: string;
  /**
   * pending while the recording is queued for transcription, then completed (with text) or failed (with error). Transcripts stored before the status existed have none
   */
  status?: string;
  /**
   * Transcribed text of the recording
   */
  text?: string;
  /**
   * Languages detected in the recording
   */
  languages?: Array<TranscriptLanguageResponse>;
}

export interface Audience {
  avg_concurrent_viewers: number;
  hours_watched: number;
  peak_concurrent_viewers: number;
  unique_viewers: number;
  viewer_connections: number;
  concurrency_by_minute: Array<ConcurrencyMinute>;
  peak_at?: string;
  ramp_up_min_to_90pct_peak?: number;
  retention_at_90pct_mark?: number;
  retention_at_midpoint?: number;
  shape?: string;
  concurrency_max_by_5min?: ConcurrencyBuckets;
}

export type AudioDefaultDevice = 'speaker' | 'earpiece';

export interface AudioSettings {
  access_request_enabled: boolean;
  /**
   * The device a call routes audio to by default.
   */
  default_device: AudioDefaultDevice;
  hifi_audio_enabled: boolean;
  mic_default_on: boolean;
  opus_dtx_enabled: boolean;
  redundant_coding_enabled: boolean;
  speaker_default_on: boolean;
  noise_cancellation?: NoiseCancellationSettings;
}

export interface AudioSettingsRequest {
  /**
   * The device a call routes audio to by default.
   */
  default_device: AudioDefaultDevice;
  access_request_enabled?: boolean;
  hifi_audio_enabled?: boolean;
  mic_default_on?: boolean;
  opus_dtx_enabled?: boolean;
  redundant_coding_enabled?: boolean;
  speaker_default_on?: boolean;
  noise_cancellation?: NoiseCancellationSettings;
}

export interface AudioSettingsResponse {
  access_request_enabled: boolean;
  /**
   * The device a call routes audio to by default.
   */
  default_device: AudioDefaultDevice;
  hifi_audio_enabled: boolean;
  mic_default_on: boolean;
  opus_dtx_enabled: boolean;
  redundant_coding_enabled: boolean;
  speaker_default_on: boolean;
  noise_cancellation?: NoiseCancellationSettings;
}

export interface AutoTranslationConfig {
  /**
   * How auto translation picks target languages from the languages of the channel's members
   */
  detect_member_languages?: DetectMemberLanguagesConfig;
}

export interface AutomodDetailsResponse {
  action?: string;
  original_message_type?: string;
  image_labels?: Array<string>;
  message_details?: FlagMessageDetailsResponse;
  /**
   * Result of the message moderation
   */
  result?: MessageModerationResult;
}

export type AutomodMode = 'disabled' | 'simple' | 'AI';

export interface AutomodPlatformCircumventionConfig {
  async?: boolean;
  enabled?: boolean;
  rules?: Array<AutomodRule>;
}

export interface AutomodRule {
  /**
   * What a moderation rule does when it matches.
   */
  action: ModerationAction;
  label: string;
  threshold: number;
}

export interface AutomodSemanticFiltersConfig {
  async?: boolean;
  enabled?: boolean;
  rules?: Array<AutomodSemanticFiltersRule>;
}

export interface AutomodSemanticFiltersRule {
  /**
   * What a moderation rule does when it matches.
   */
  action: ModerationAction;
  name: string;
  threshold: number;
}

export interface AutomodToxicityConfig {
  async?: boolean;
  enabled?: boolean;
  rules?: Array<AutomodRule>;
}

export interface AzureRequest {
  /**
   * The account name
   */
  abs_account_name: string;
  /**
   * The client id
   */
  abs_client_id: string;
  /**
   * The client secret
   */
  abs_client_secret: string;
  /**
   * The tenant id
   */
  abs_tenant_id: string;
}

export interface BackstageSettings {
  enabled: boolean;
  join_ahead_time_seconds?: number;
}

export interface BackstageSettingsRequest {
  enabled?: boolean;
  join_ahead_time_seconds?: number;
}

export interface BackstageSettingsResponse {
  enabled: boolean;
  join_ahead_time_seconds?: number;
}

export interface BanActionRequestPayload {
  /**
   * Also ban user from all channels this moderator creates in the future
   */
  ban_from_future_channels?: boolean;
  /**
   * Ban only from specific channel
   */
  channel_ban_only?: boolean;
  channel_cid?: string;
  /**
   * Message deletion mode: soft, pruning, or hard
   */
  delete_messages?: DeleteMessages;
  /**
   * Whether to ban by IP address
   */
  ip_ban?: boolean;
  /**
   * Reason for the ban
   */
  reason?: string;
  /**
   * Whether this is a shadow ban
   */
  shadow?: boolean;
  /**
   * Optional: ban user directly without review item
   */
  target_user_id?: string;
  /**
   * Duration of ban in minutes
   */
  timeout?: number;
}

export interface BanInfoResponse {
  /**
   * When the ban was created
   */
  created_at: TimestampNS;
  /**
   * The channel this ban applies to. Empty if this is an app-wide (global) ban rather than a per-channel ban.
   */
  channel_cid?: string;
  /**
   * When the ban expires
   */
  expires?: TimestampNS;
  /**
   * Reason for the ban
   */
  reason?: string;
  /**
   * Whether this is a shadow ban
   */
  shadow?: boolean;
  channel?: ChannelMetadata;
  /**
   * User response object
   */
  created_by?: UserResponse;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface BanOptions {
  /**
   * How a ban or user deletion treats the user's messages.
   */
  delete_messages?: DeleteMessages;
  duration?: number;
  ip_ban?: boolean;
  reason?: string;
  shadow_ban?: boolean;
}

export interface BanRequest {
  /**
   * ID of the user to ban
   */
  target_user_id: string;
  /**
   * Whether to also ban the user from future channels created by the banner
   */
  ban_from_future_channels?: boolean;
  /**
   * ID of the user performing the ban
   */
  banned_by_id?: string;
  /**
   * Channel where the ban applies
   */
  channel_cid?: string;
  /**
   * Ban the user from every channel of this type, including channels they join later. Cannot be combined with channel_cid, ip_ban, ban_from_future_channels, delete_messages or delete_reactions
   */
  channel_type?: string;
  /**
   * How a ban or user deletion treats the user's messages.
   */
  delete_messages?: DeleteMessages;
  /**
   * Whether to delete reactions by the banned user on other users' messages
   */
  delete_reactions?: boolean;
  /**
   * Feed where the ban applies, in group:id format. Cannot be combined with channel scope, shadow, IP bans or message/reaction deletion.
   */
  feed_fid?: string;
  /**
   * Whether to ban the user's IP address
   */
  ip_ban?: boolean;
  /**
   * Optional explanation for the ban
   */
  reason?: string;
  /**
   * Whether this is a shadow ban
   */
  shadow?: boolean;
  /**
   * Duration of the ban in minutes
   */
  timeout?: number;
  /**
   * User request object
   */
  banned_by?: UserRequest;
}

export interface BanResponse {
  created_at: TimestampNS;
  expires?: TimestampNS;
  reason?: string;
  shadow?: boolean;
  /**
   * User response object
   */
  banned_by?: UserResponse;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface BatchQueryActivityReactionsRequest {
  /**
   * Activity IDs to fetch the user's reactions for (max 100)
   */
  activity_ids: Array<string>;
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Server-side only. The user whose reactions to fetch; defaults to the authenticated user for client-side requests
   */
  user_id?: string;
  sort?: Array<SortParamRequest>;
  /**
   * Optional filter on reaction_type or created_at
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface BatchQueryActivityReactionsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  reactions: Array<FeedsReactionResponse>;
  next?: string;
  prev?: string;
}

export interface BatchQueryCommentReactionsRequest {
  /**
   * Comment IDs to fetch the user's reactions for (max 100)
   */
  comment_ids: Array<string>;
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Server-side only. The user whose reactions to fetch; defaults to the authenticated user for client-side requests
   */
  user_id?: string;
  sort?: Array<SortParamRequest>;
  /**
   * Optional filter on reaction_type or created_at
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface BatchQueryCommentReactionsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  reactions: Array<FeedsReactionResponse>;
  next?: string;
  prev?: string;
}

export interface BindIngressStreamKeyRequest {
  /**
   * ID of the call
   */
  call_id: string;
  /**
   * Type of the call
   */
  call_type: string;
}

export interface BindIngressStreamKeyResponse {
  duration: string;
}

export interface BlendArrangeConfig {
  /**
   * Minimum gap, 0 to 50, for every source without a min_gap entry
   */
  default_min_gap?: number;
  /**
   * Minimum number of slots between two items of a source, per key value, 0 to 50. The key '*' requires weights['*']. Combinations of weights and gaps that cannot be satisfied are rejected
   */
  min_gap?: Record<string, number>;
  /**
   * Relative weight per key value, greater than 0, at most 8 entries. Weights are normalized, so 80/20 equals 4/1. The key '*' is the catch-all source for key values without their own weight; unweighted values are otherwise placed after the blended section
   */
  weights?: Record<string, number>;
}

export interface BlockActionRequestPayload {
  /**
   * Reason for blocking
   */
  reason?: string;
}

export interface BlockListConfig {
  async?: boolean;
  enabled?: boolean;
  explicit_urls_only?: boolean;
  match_substring?: boolean;
  rules?: Array<BlockListRule>;
}

export interface BlockListOptions {
  /**
   * Blocklist behavior. One of: flag, block, shadow_block
   */
  behavior: ChannelModerationBehavior;
  /**
   * Blocklist name
   */
  blocklist: string;
}

export interface BlockListResponse {
  is_confusable_folding_enabled: boolean;
  is_leet_check_enabled: boolean;
  is_plural_check_enabled: boolean;
  is_substring_matching_enabled: boolean;
  /**
   * Block list name
   */
  name: string;
  /**
   * Block list type. One of: regex, domain, domain_allowlist, email, email_allowlist, word, word_allowlist
   */
  type: string;
  /**
   * List of words to block
   */
  words: Array<string>;
  /**
   * Date/time of creation
   */
  created_at?: TimestampNS;
  id?: string;
  owner_user_id?: string;
  team?: string;
  /**
   * Date/time of the last update
   */
  updated_at?: TimestampNS;
}

export interface BlockListRule {
  action:
    | 'flag'
    | 'mask'
    | 'mask_flag'
    | 'shadow'
    | 'remove'
    | 'bounce'
    | 'bounce_flag'
    | 'bounce_remove';
  name?: string;
  team?: string;
}

export interface BlockUserRequest {
  /**
   * the user to block
   */
  user_id: string;
}

export interface BlockUserResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface BlockUsersRequest {
  /**
   * User id to block
   */
  blocked_user_id: string;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface BlockUsersResponse {
  /**
   * User id who blocked another user
   */
  blocked_by_user_id: string;
  /**
   * User id who got blocked
   */
  blocked_user_id: string;
  /**
   * Timestamp when the user was blocked
   */
  created_at: TimestampNS;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface BlockedUserEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * The type of event: "call.blocked_user" in this case
   */
  type: string;
  /**
   * User response object
   */
  blocked_by_user?: UserResponse;
}

export interface BlockedUserResponse {
  /**
   * ID of the user who got blocked
   */
  blocked_user_id: string;
  created_at: TimestampNS;
  /**
   * ID of the user who blocked another user
   */
  user_id: string;
  /**
   * User response object
   */
  blocked_user: UserResponse;
  /**
   * User response object
   */
  user: UserResponse;
}

export type BlocklistBehavior = 'flag' | 'block';

export interface BodyguardImageAnalysisConfig {
  rules?: Array<BodyguardRule>;
}

export interface BodyguardProfileSummary {
  name: string;
  display_name?: string;
  text_type?: string;
}

export interface BodyguardRule {
  label: string;
  action?:
    | 'keep'
    | 'flag'
    | 'mask'
    | 'mask_flag'
    | 'shadow'
    | 'remove'
    | 'bounce'
    | 'bounce_flag'
    | 'bounce_remove';
  severity_rules?: Array<BodyguardSeverityRule>;
}

export interface BodyguardSeverityRule {
  action:
    | 'keep'
    | 'flag'
    | 'mask'
    | 'shadow'
    | 'remove'
    | 'bounce'
    | 'bounce_flag'
    | 'bounce_remove';
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface BookmarkAddedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  bookmark: BookmarkResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.bookmark.added" in this case
   */
  type: string;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface BookmarkDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  bookmark: BookmarkResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.bookmark.deleted" in this case
   */
  type: string;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface BookmarkFolderDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  bookmark_folder: BookmarkFolderResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.bookmark_folder.deleted" in this case
   */
  type: string;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface BookmarkFolderResponse {
  /**
   * When the folder was created
   */
  created_at: TimestampNS;
  /**
   * Unique identifier for the folder
   */
  id: string;
  /**
   * Name of the folder
   */
  name: string;
  /**
   * When the folder was last updated
   */
  updated_at: TimestampNS;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * Custom data for the folder
   */
  custom?: Record<string, any>;
}

export interface BookmarkFolderUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  bookmark_folder: BookmarkFolderResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.bookmark_folder.updated" in this case
   */
  type: string;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface BookmarkResponse {
  /**
   * When the bookmark was created
   */
  created_at: TimestampNS;
  /**
   * ID of the bookmarked object
   */
  object_id: string;
  /**
   * Type of the bookmarked object (activity or comment)
   */
  object_type: string;
  /**
   * When the bookmark was last updated
   */
  updated_at: TimestampNS;
  activity: ActivityResponse;
  /**
   * User response object
   */
  user: UserResponse;
  activity_id?: string;
  comment?: CommentResponse;
  /**
   * Custom data for the bookmark
   */
  custom?: Record<string, any>;
  folder?: BookmarkFolderResponse;
}

export interface BookmarkUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  bookmark: BookmarkResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.bookmark.updated" in this case
   */
  type: string;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface Bound {
  inclusive: boolean;
  value: number;
}

export interface BroadcastDailyRollup {
  broadcasts: number;
  day: string;
  dead_air_s: number;
  hours_watched: number;
  /**
   * @deprecated
   * Number of the day's interruption incidents, host-side restarts included. Deprecated: Use delivery_incident_windows and source_incident_windows, which split this count in two.
   */
  incident_windows: number;
  max_peak_concurrent_viewers: number;
  note: string;
  schema_version: string;
  source_drops: number;
  unique_viewers_sum: number;
  top_broadcasts: Array<TopBroadcast>;
  /**
   * @deprecated
   */
  poor_viewers_by_cause: PoorByCause;
  broadcasts_with_screenshare?: number;
  /**
   * Number of the day's quality.delivery_incidents.
   */
  delivery_incident_windows?: number;
  /**
   * Number of the day's quality.source_incidents.
   */
  source_incident_windows?: number;
  received_resolution?: RollupReceivedResolution;
  unstable_viewers_by_cause?: UnstableByCause;
}

export interface BroadcastDigest {
  schema_version: string;
  audience: Audience;
  broadcast: BroadcastInfo;
  coverage: Coverage;
  joins: Joins;
  /**
   * @deprecated
   */
  poor_tail: PoorTail;
  quality: Quality;
  segments: Segments;
  source: SourceHealth;
  viewers: ViewerBehavior;
  received_resolution?: ReceivedResolution;
  unstable_tail?: UnstableTail;
}

export interface BroadcastInfo {
  app_id: number;
  call_cid: string;
  call_session_id: string;
  call_type: string;
  duration_min: number;
  ended_at: string;
  started_at: string;
  creators: Array<string>;
  source_mode?: string;
}

export interface BroadcastSegment {
  key: string;
  sessions: number;
  avg_quality_score?: number;
  p5_quality_score?: number;
  /**
   * @deprecated
   * Share of the bucket's scored connections under 70. Deprecated: Use unstable_pct, the same value.
   */
  poor_pct?: number;
  share_pct?: number;
  /**
   * Share of the bucket's scored connections under 70 (below grade B).
   */
  unstable_pct?: number;
  watch_share_pct?: number;
}

export interface BroadcastSettings {
  enabled: boolean;
  hls?: HLSSettings;
  rtmp?: RTMPSettings;
}

export interface BroadcastSettingsRequest {
  enabled?: boolean;
  hls?: HLSSettingsRequest;
  rtmp?: RTMPSettingsRequest;
}

export interface BroadcastSettingsResponse {
  enabled: boolean;
  /**
   * HLSSettings is the payload for HLS settings
   */
  hls: HLSSettingsResponse;
  /**
   * RTMPSettingsResponse is the payload for RTMP settings
   */
  rtmp: RTMPSettingsResponse;
}

export interface BrowserDataResponse {
  name?: string;
  version?: string;
}

export interface BudgetStatusResponse {
  /**
   * Whether exhausting the budget rejects requests with HTTP 429. False when the budget is only measured, or while enforcement is temporarily suspended
   */
  enforced: boolean;
  /**
   * Database time in milliseconds the endpoint may use per sliding window
   */
  limit_ms: number;
  /**
   * Database time in milliseconds left in the current sliding window, never negative
   */
  remaining_ms: number;
  /**
   * The Unix timestamp at which all usage currently in the window will have expired, if no new usage is added. The current time when no usage is recorded in the window. Can be in the future while used_ms is 0, when earlier usage was refunded
   */
  reset: number;
  /**
   * Database time in milliseconds used in the current sliding window, including requests still in flight
   */
  used_ms: number;
  /**
   * Length of the sliding window in seconds
   */
  window_seconds: number;
}

export interface BudgetsResponse {
  /**
   * Map of endpoint budgets shared by all platforms. Set when budgets are not tracked per platform
   */
  all?: Record<string, BudgetStatusResponse>;
  /**
   * Map of endpoint budgets for the Android platform
   */
  android?: Record<string, BudgetStatusResponse>;
  /**
   * Map of endpoint budgets for the iOS platform
   */
  ios?: Record<string, BudgetStatusResponse>;
  /**
   * Map of endpoint budgets for the server-side platform
   */
  server_side?: Record<string, BudgetStatusResponse>;
  /**
   * Map of endpoint budgets for the Unity platform
   */
  unity?: Record<string, BudgetStatusResponse>;
  /**
   * Map of endpoint budgets for the Unity console platform
   */
  unity_console?: Record<string, BudgetStatusResponse>;
  /**
   * Map of endpoint budgets for the Unity desktop platform
   */
  unity_desktop?: Record<string, BudgetStatusResponse>;
  /**
   * Map of endpoint budgets for the web platform
   */
  web?: Record<string, BudgetStatusResponse>;
}

export interface BulkActionAppealsRequest {
  /**
   * Action to apply: unban, restore, unblock, mark_reviewed, or reject_appeal
   */
  action_type:
    'unban' | 'restore' | 'unblock' | 'mark_reviewed' | 'reject_appeal';
  /**
   * List of appeal UUIDs to process
   */
  appeal_ids: Array<string>;
  user_id?: string;
  /**
   * Configuration for mark reviewed action
   */
  mark_reviewed?: MarkReviewedRequestPayload;
  /**
   * Configuration for rejecting an appeal
   */
  reject_appeal?: RejectAppealRequestPayload;
  /**
   * Configuration for restore action. State-aware: reverses whichever of a delete, a block, or a shadow block currently applies to the content (including both a delete and a block/shadow block at once).
   */
  restore?: RestoreActionRequestPayload;
  /**
   * Configuration for unban moderation action
   */
  unban?: UnbanActionRequestPayload;
  /**
   * @deprecated
   * Deprecated: Use restore instead, which now also reverses a block or shadow block. Configuration for unblock action.
   */
  unblock?: UnblockActionRequestPayload;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface BulkActionAppealsResponse {
  duration: string;
  /**
   * Appeals that could not be processed, with per-item error messages
   */
  errors: Array<BulkAppealError>;
  /**
   * Successfully processed appeals
   */
  results: Array<BulkAppealResult>;
}

export interface BulkAppealError {
  appeal_id: string;
  error: string;
}

export interface BulkAppealResult {
  appeal_id: string;
  appeal_item?: AppealItemResponse;
}

export interface BulkDeleteActionConfigRequest {
  /**
   * UUIDs of the action configs to delete
   */
  ids: Array<string>;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface BulkDeleteActionConfigResponse {
  /**
   * Number of action configs deleted
   */
  deleted: number;
  duration: string;
}

export interface BulkDismissNoraInsightsRequest {
  /**
   * Insight card ids, at most 100
   */
  ids: Array<string>;
  /**
   * Never reopen these cards
   */
  never_again?: boolean;
  /**
   * Why the cards were dismissed, up to 500 characters. Nora reads it before writing a similar card
   */
  reason?: string;
}

export interface BulkDismissNoraInsightsResponse {
  /**
   * Open cards dismissed by this request
   */
  dismissed: number;
  duration: string;
}

export interface BulkImageModerationRequest {
  /**
   * URL to CSV file containing image URLs to moderate
   */
  csv_file: string;
}

export interface BulkImageModerationResponse {
  duration: string;
  /**
   * ID of the task for processing the bulk image moderation
   */
  task_id: string;
}

export interface BulkUpsertActionConfigRequest {
  /**
   * List of action configs to create or update
   */
  action_configs: Array<UpsertActionConfigItem>;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface BulkUpsertActionConfigResponse {
  duration: string;
  /**
   * The created or updated action configs in the same order as the request
   */
  action_configs: Array<ModerationActionConfigResponse>;
}

export interface BypassActionRequest {
  enabled?: boolean;
}

export interface BypassRequest {
  /**
   * Whether to enable moderation bypass for this user
   */
  enabled: boolean;
  /**
   * ID of the user to update
   */
  target_user_id: string;
}

export interface BypassResponse {
  duration: string;
}

export interface CallAcceptedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * The type of event: "call.accepted" in this case
   */
  type: string;
}

export interface CallActionOptions {
  duration?: number;
  flag_reason?: string;
  kick_reason?: string;
  mute_audio?: boolean;
  mute_video?: boolean;
  reason?: string;
  warning_text?: string;
}

export interface CallClosedCaption {
  end_time: TimestampNS;
  id: string;
  language: string;
  speaker_id: string;
  start_time: TimestampNS;
  text: string;
  translated: boolean;
  /**
   * User response object
   */
  user: UserResponse;
  service?: string;
}

export interface CallClosedCaptionsFailedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * The type of event: "call.closed_captions_failed" in this case
   */
  type: string;
}

export interface CallClosedCaptionsStartedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * The type of event: "call.closed_captions_started" in this case
   */
  type: string;
}

export interface CallClosedCaptionsStoppedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * The type of event: "call.transcription_stopped" in this case
   */
  type: string;
}

export interface CallCreatedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * the members added to this call
   */
  members: Array<MemberResponse>;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * The type of event: "call.created" in this case
   */
  type: string;
}

export interface CallCustomPropertyParameters {
  expected_value?: any;
  operator?: string;
  property_key?: string;
}

export interface CallDTMFEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * The DTMF digit (0-9, *, #, A-D)
   */
  digit: string;
  /**
   * Duration of the digit press in milliseconds
   */
  duration_ms: number;
  /**
   * Monotonically increasing sequence number for ordering DTMF events within a session
   */
  seq_number: number;
  /**
   * When the digit press ended and was detected
   */
  timestamp: TimestampNS;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * The type of event: "call.dtmf" in this case
   */
  type: string;
}

export interface CallDeletedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * The type of event: "call.deleted" in this case
   */
  type: string;
}

export interface CallDurationReport {
  histogram: Array<ReportByHistogramBucket>;
}

export interface CallDurationReportResponse {
  daily: Array<DailyAggregateCallDurationReportResponse>;
}

export interface CallEndedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * The type of event: "call.ended" in this case
   */
  type: string;
  /**
   * The reason why the call ended, if available
   */
  reason?: string;
  /**
   * The list of members in the call
   */
  members?: Array<MemberResponse>;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface CallFrameRecordingFailedEvent {
  call_cid: string;
  created_at: TimestampNS;
  egress_id: string;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * The type of event: "call.frame_recording_failed" in this case
   */
  type: string;
}

export interface CallFrameRecordingFrameReadyEvent {
  call_cid: string;
  /**
   * The time the frame was captured
   */
  captured_at: TimestampNS;
  created_at: TimestampNS;
  egress_id: string;
  /**
   * Call session ID
   */
  session_id: string;
  /**
   * The type of the track frame was captured from (TRACK_TYPE_VIDEO|TRACK_TYPE_SCREEN_SHARE)
   */
  track_type: string;
  /**
   * The URL of the frame
   */
  url: string;
  /**
   * The users in the frame
   */
  users: Record<string, UserResponse>;
  /**
   * The type of event: "call.frame_recording_ready" in this case
   */
  type: string;
}

export interface CallFrameRecordingStartedEvent {
  call_cid: string;
  created_at: TimestampNS;
  egress_id: string;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * The type of event: "call.frame_recording_started" in this case
   */
  type: string;
}

export interface CallFrameRecordingStoppedEvent {
  call_cid: string;
  created_at: TimestampNS;
  egress_id: string;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * The type of event: "call.frame_recording_stopped" in this case
   */
  type: string;
}

export interface CallHLSBroadcastingFailedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * The type of event: "call.hls_broadcasting_failed" in this case
   */
  type: string;
}

export interface CallHLSBroadcastingStartedEvent {
  call_cid: string;
  created_at: TimestampNS;
  hls_playlist_url: string;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * The type of event: "call.hls_broadcasting_started" in this case
   */
  type: string;
}

export interface CallHLSBroadcastingStoppedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * The type of event: "call.hls_broadcasting_stopped" in this case
   */
  type: string;
}

export interface CallIngressResponse {
  /**
   * RTMP input settings
   */
  rtmp: RTMPIngress;
  srt: SRTIngress;
  whip: WHIPIngress;
}

export interface CallLevelEventPayload {
  event_type: string;
  timestamp: number;
  user_id: string;
  payload?: Record<string, any>;
}

export type CallLifecycleMode = 'reusable' | 'single_use';

export interface CallLiveStartedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * The type of event: "call.live_started" in this case
   */
  type: string;
}

export interface CallMemberAddedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * the members added to this call
   */
  members: Array<MemberResponse>;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * The type of event: "call.member_added" in this case
   */
  type: string;
}

export interface CallMemberRemovedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * the list of member IDs removed from the call
   */
  members: Array<string>;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * The type of event: "call.member_removed" in this case
   */
  type: string;
}

export interface CallMemberUpdatedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * The list of members that were updated
   */
  members: Array<MemberResponse>;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * The type of event: "call.member_updated" in this case
   */
  type: string;
}

export interface CallMemberUpdatedPermissionEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * The list of members that were updated
   */
  members: Array<MemberResponse>;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * The capabilities by role for this call
   */
  capabilities_by_role: Record<string, Array<string>>;
  /**
   * The type of event: "call.member_added" in this case
   */
  type: string;
}

export interface CallMissedEvent {
  call_cid: string;
  created_at: TimestampNS;
  notify_user: boolean;
  /**
   * Call session ID
   */
  session_id: string;
  /**
   * List of members who missed the call
   */
  members: Array<MemberResponse>;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * The type of event: "call.notification" in this case
   */
  type: string;
}

export interface CallModerationBlurEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * The user ID whose video stream is being blurred
   */
  user_id: string;
  /**
   * Custom data associated with the moderation action
   */
  custom: Record<string, any>;
  /**
   * The type of event: "call.moderation_blur" in this case
   */
  type: string;
}

export interface CallModerationWarningEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * The warning message
   */
  message: string;
  /**
   * The user ID who is receiving the warning
   */
  user_id: string;
  /**
   * Custom data associated with the moderation action
   */
  custom: Record<string, any>;
  /**
   * The type of event: "call.moderation_warning" in this case
   */
  type: string;
}

export interface CallNotificationEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Call session ID
   */
  session_id: string;
  /**
   * Call members
   */
  members: Array<MemberResponse>;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * The type of event: "call.notification" in this case
   */
  type: string;
}

export interface CallParticipantCountReport {
  histogram: Array<ReportByHistogramBucket>;
}

export interface CallParticipantCountReportResponse {
  daily: Array<DailyAggregateCallParticipantCountReportResponse>;
}

export interface CallParticipantResponse {
  joined_at: TimestampNS;
  role: string;
  user_session_id: string;
  /**
   * User response object
   */
  user: UserResponse;
}

export interface CallParticipantTimeline {
  severity: string;
  timestamp: TimestampNS;
  type: string;
  data: Record<string, any>;
}

export interface CallReactionEvent {
  call_cid: string;
  created_at: TimestampNS;
  reaction: VideoReactionResponse;
  /**
   * The type of event: "call.reaction_new" in this case
   */
  type: string;
}

export interface CallRecording {
  end_time: TimestampNS;
  filename: string;
  /**
   * The layout a call recording is produced in.
   */
  recording_type: RecordingType;
  session_id: string;
  start_time: TimestampNS;
  url: string;
}

export interface CallRecordingFailedEvent {
  call_cid: string;
  created_at: TimestampNS;
  egress_id: string;
  /**
   * The type of recording
   */
  recording_type: RecordingType;
  /**
   * The type of event: "call.recording_failed" in this case
   */
  type: string;
}

export interface CallRecordingReadyEvent {
  call_cid: string;
  created_at: TimestampNS;
  egress_id: string;
  /**
   * The type of recording
   */
  recording_type: RecordingType;
  /**
   * CallRecording represents a recording of a call.
   */
  call_recording: CallRecording;
  /**
   * The type of event: "call.recording_ready" in this case
   */
  type: string;
}

export interface CallRecordingStartedEvent {
  call_cid: string;
  created_at: TimestampNS;
  egress_id: string;
  /**
   * The type of recording
   */
  recording_type: RecordingType;
  /**
   * The type of event: "call.recording_started" in this case
   */
  type: string;
}

export interface CallRecordingStoppedEvent {
  call_cid: string;
  created_at: TimestampNS;
  egress_id: string;
  /**
   * The type of recording
   */
  recording_type: RecordingType;
  /**
   * The type of event: "call.recording_stopped" in this case
   */
  type: string;
}

export interface CallRejectedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * The type of event: "call.rejected" in this case
   */
  type: string;
  /**
   * Provides information about why the call was rejected. You can provide any value, but the Stream API and SDKs use these default values: decline, cancel, timeout and busy
   */
  reason?: string;
}

export interface CallReportResponse {
  score: number;
  ended_at?: TimestampNS;
  started_at?: TimestampNS;
}

export interface CallRequest {
  channel_cid?: string;
  created_by_id?: string;
  starts_at?: Date | string;
  team?: string;
  video?: boolean;
  members?: Array<MemberRequest>;
  /**
   * User request object
   */
  created_by?: UserRequest;
  custom?: Record<string, any>;
  settings_override?: CallSettingsRequest;
}

export interface CallResponse {
  backstage: boolean;
  captioning: boolean;
  /**
   * The unique identifier for a call (<type>:<id>)
   */
  cid: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  current_session_id: string;
  /**
   * Call ID
   */
  id: string;
  recording: boolean;
  transcribing: boolean;
  translating: boolean;
  /**
   * The type of call
   */
  type: string;
  /**
   * Date/time of the last update
   */
  updated_at: TimestampNS;
  blocked_user_ids: Array<string>;
  /**
   * User response object
   */
  created_by: UserResponse;
  /**
   * Custom data for this object
   */
  custom: Record<string, any>;
  egress: EgressResponse;
  /**
   * CallIngressResponse is the payload for ingress settings
   */
  ingress: CallIngressResponse;
  settings: CallSettingsResponse;
  channel_cid?: string;
  /**
   * Date/time when the call ended
   */
  ended_at?: TimestampNS;
  join_ahead_time_seconds?: number;
  /**
   * 10-digit routing number for SIP routing
   */
  routing_number?: string;
  /**
   * Date/time when the call will start
   */
  starts_at?: TimestampNS;
  team?: string;
  session?: CallSessionResponse;
  thumbnails?: ThumbnailResponse;
}

export interface CallRingEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Call session ID
   */
  session_id: string;
  video: boolean;
  /**
   * Call members
   */
  members: Array<MemberResponse>;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * The type of event: "call.notification" in this case
   */
  type: string;
  /**
   * Identifies this ring of the call session
   */
  ring_id?: string;
}

export interface CallRingSettledEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * ID of the user who rang
   */
  initiated_by: string;
  /**
   * Final outcome of the ring: answered_all, answered_some, rejected_all, missed_all, cancelled or mixed
   */
  outcome: string;
  /**
   * When the ring was sent
   */
  rang_at: TimestampNS;
  /**
   * Identifies this ring of the call session, as carried on call.ring
   */
  ring_id: string;
  /**
   * Call session ID
   */
  session_id: string;
  /**
   * Why the ring closed: answered, rejected, cancel, timeout, ended or auto_end
   */
  settle_reason: string;
  /**
   * When the outcome left ringing
   */
  settled_at: TimestampNS;
  /**
   * ID of the user whose action closed the ring, or 'server' for the missed-call deadline and automatic ends
   */
  settled_by: string;
  /**
   * Final state of every rung user, keyed by user ID
   */
  targets: Record<string, RingSettledTarget>;
  /**
   * The type of event: "call.ring_settled" in this case
   */
  type: string;
}

export interface CallRtmpBroadcastFailedEvent {
  /**
   * The unique identifier for a call (<type>:<id>)
   */
  call_cid: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Name of the given RTMP broadcast
   */
  name: string;
  /**
   * The type of event: "call.rtmp_broadcast_failed" in this case
   */
  type: string;
}

export interface CallRtmpBroadcastStartedEvent {
  /**
   * The unique identifier for a call (<type>:<id>)
   */
  call_cid: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Name of the given RTMP broadcast
   */
  name: string;
  /**
   * The type of event: "call.rtmp_broadcast_started" in this case
   */
  type: string;
}

export interface CallRtmpBroadcastStoppedEvent {
  /**
   * The unique identifier for a call (<type>:<id>)
   */
  call_cid: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Name of the given RTMP broadcast
   */
  name: string;
  /**
   * The type of event: "call.rtmp_broadcast_stopped" in this case
   */
  type: string;
}

export interface CallRuleActionSequence {
  violation_number?: number;
  actions?: Array<string>;
  call_options?: CallActionOptions;
}

export interface CallSessionEndedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Call session ID
   */
  session_id: string;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * The type of event: "call.session_ended" in this case
   */
  type: string;
}

export interface CallSessionParticipantCountsUpdatedEvent {
  anonymous_participant_count: number;
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Call session ID
   */
  session_id: string;
  participants_count_by_role: Record<string, number>;
  /**
   * The type of event: "call.session_participant_count_updated" in this case
   */
  type: string;
}

export interface CallSessionParticipantJoinedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Call session ID
   */
  session_id: string;
  participant: CallParticipantResponse;
  /**
   * The type of event: "call.session_participant_joined" in this case
   */
  type: string;
}

export interface CallSessionParticipantLeftEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * The duration participant was in the session in seconds
   */
  duration_seconds: number;
  /**
   * Call session ID
   */
  session_id: string;
  participant: CallParticipantResponse;
  /**
   * The type of event: "call.session_participant_left" in this case
   */
  type: string;
  /**
   * The reason why the participant left the session
   */
  reason?: string;
}

export interface CallSessionResponse {
  anonymous_participant_count: number;
  id: string;
  participants: Array<CallParticipantResponse>;
  accepted_by: Record<string, TimestampNS>;
  missed_by: Record<string, TimestampNS>;
  participants_count_by_role: Record<string, number>;
  rejected_by: Record<string, TimestampNS>;
  ended_at?: TimestampNS;
  live_ended_at?: TimestampNS;
  live_started_at?: TimestampNS;
  started_at?: TimestampNS;
  timer_ends_at?: TimestampNS;
}

export interface CallSessionStartedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Call session ID
   */
  session_id: string;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * The type of event: "call.session_started" in this case
   */
  type: string;
}

export interface CallSettings {
  audio?: AudioSettings;
  backstage?: BackstageSettings;
  broadcasting?: BroadcastSettings;
  frame_recording?: FrameRecordSettings;
  geofencing?: GeofenceSettings;
  individual_recording?: IndividualRecordSettings;
  ingress?: IngressSettings;
  limits?: LimitsSettings;
  raw_recording?: RawRecordSettings;
  recording?: RecordSettings;
  ring?: RingSettings;
  screensharing?: ScreensharingSettings;
  session?: SessionSettings;
  thumbnails?: ThumbnailsSettings;
  transcription?: TranscriptionSettings;
  video?: VideoSettings;
}

export interface CallSettingsRequest {
  audio?: AudioSettingsRequest;
  backstage?: BackstageSettingsRequest;
  broadcasting?: BroadcastSettingsRequest;
  encryption?: EncryptionSettingsRequest;
  frame_recording?: FrameRecordingSettingsRequest;
  geofencing?: GeofenceSettingsRequest;
  individual_recording?: IndividualRecordingSettingsRequest;
  ingress?: IngressSettingsRequest;
  lifecycle?: LifecycleSettingsRequest;
  limits?: LimitsSettingsRequest;
  raw_recording?: RawRecordingSettingsRequest;
  recording?: RecordSettingsRequest;
  ring?: RingSettingsRequest;
  screensharing?: ScreensharingSettingsRequest;
  session?: SessionSettingsRequest;
  thumbnails?: ThumbnailsSettingsRequest;
  transcoding?: TranscodingSettingsRequest;
  transcription?: TranscriptionSettingsRequest;
  video?: VideoSettingsRequest;
}

export interface CallSettingsResponse {
  audio: AudioSettingsResponse;
  backstage: BackstageSettingsResponse;
  /**
   * BroadcastSettingsResponse is the payload for broadcasting settings
   */
  broadcasting: BroadcastSettingsResponse;
  /**
   * EncryptionSettings is the payload for end-to-end encryption settings
   */
  encryption: EncryptionSettingsResponse;
  frame_recording: FrameRecordingSettingsResponse;
  geofencing: GeofenceSettingsResponse;
  individual_recording: IndividualRecordingSettingsResponse;
  /**
   * LifecycleSettings is the payload for call lifecycle settings
   */
  lifecycle: LifecycleSettingsResponse;
  limits: LimitsSettingsResponse;
  raw_recording: RawRecordingSettingsResponse;
  /**
   * RecordSettings is the payload for recording settings
   */
  recording: RecordSettingsResponse;
  ring: RingSettingsResponse;
  screensharing: ScreensharingSettingsResponse;
  session: SessionSettingsResponse;
  thumbnails: ThumbnailsSettingsResponse;
  /**
   * TranscodingSettings is the payload for server-side WebRTC transcoding settings
   */
  transcoding: TranscodingSettingsResponse;
  transcription: TranscriptionSettingsResponse;
  video: VideoSettingsResponse;
  extra_opts?: Record<string, any>;
  ingress?: IngressSettingsResponse;
}

export interface CallStateResponseFields {
  /**
   * List of call members
   */
  members: Array<MemberResponse>;
  own_capabilities: Array<OwnCapability>;
  /**
   * Represents a call
   */
  call: CallResponse;
}

export interface CallStatsListeningStream {
  ssrc: number;
  /**
   * Estimated listening quality of this stream alone, 1-5. It covers the network and the receiver's jitter buffer only, not echo, noise, the microphone, the device or the delay.
   */
  estimated_listening_quality?: number;
  /**
   * Estimated mouth-to-ear delay of this stream in milliseconds, when the publisher's round trip time is known.
   */
  estimated_mouth_to_ear_ms?: number;
  /**
   * The session that published the stream, when known.
   */
  publisher_user_session_id?: string;
}

export interface CallStatsLocation {
  accuracy_radius_meters?: number;
  city?: string;
  continent?: string;
  country?: string;
  country_iso_code?: string;
  latitude?: number;
  longitude?: number;
  subdivision?: string;
}

export interface CallStatsMapLocation {
  count: number;
  live_count: number;
  location?: CallStatsLocation;
}

export interface CallStatsMapPublisher {
  is_live: boolean;
  user_id: string;
  user_session_id: string;
  published_tracks: PublishedTrackFlags;
  name?: string;
  publisher_type?: string;
  location?: CallStatsLocation;
}

export interface CallStatsMapPublishers {
  publishers: Array<CallStatsMapPublisher>;
}

export interface CallStatsMapSFUs {
  locations: Array<SFULocationResponse>;
}

export interface CallStatsMapSubscriber {
  is_live: boolean;
  user_id: string;
  user_session_id: string;
  name?: string;
  location?: CallStatsLocation;
}

export interface CallStatsMapSubscribers {
  locations: Array<CallStatsMapLocation>;
  participants?: Array<CallStatsMapSubscriber>;
}

export interface CallStatsParticipant {
  user_id: string;
  sessions: Array<CallStatsParticipantSession>;
  latest_activity_at?: TimestampNS;
  name?: string;
  roles?: Array<string>;
}

export interface CallStatsParticipantCounts {
  live_sessions: number;
  participants: number;
  peak_concurrent_sessions: number;
  peak_concurrent_users: number;
  publishers: number;
  sessions: number;
  sfus_used: number;
  average_jitter_ms?: number;
  average_latency_ms?: number;
  avg_user_rating?: number;
  call_event_count?: number;
  cq_grade?: string;
  cq_network_score?: number;
  cq_score?: number;
  cq_stable_pct?: number;
  /**
   * Listening-time-weighted mean of the users' estimated listening quality, 1-5. It covers the network and the receiver's jitter buffer only, not echo, noise, the microphone, the device or the delay.
   */
  estimated_listening_quality?: number;
  failed_join_attempts?: number;
  /**
   * Share (0-100) of the scored listening time made of time without audio, plus the received audio of users whose received audio as a whole was estimated below fair (3.6). It is not the share of time in which audio was below fair: a user whose audio was estimated fair or better overall adds only their time without audio.
   */
  listening_quality_below_fair_pct?: number;
  /**
   * Number of users whose estimated listening quality was below fair (3.6).
   */
  listening_quality_below_fair_users?: number;
  /**
   * Number of users with an estimated listening quality.
   */
  listening_quality_users?: number;
  max_freezes_duration_ms?: number;
  min_user_rating?: number;
  total_participant_duration?: number;
  users_failed_to_join?: number;
  cq_affected_by?: Array<string>;
}

export interface CallStatsParticipantSession {
  is_live: boolean;
  user_session_id: string;
  published_tracks: PublishedTrackFlags;
  browser?: string;
  browser_version?: string;
  cq_grade?: string;
  cq_network_score?: number;
  cq_score?: number;
  current_ip?: string;
  current_sfu?: string;
  distance_to_sfu_kilometers?: number;
  ended_at?: TimestampNS;
  /**
   * Estimated listening quality of the audio this session received, on the 1-5 MOS scale. An estimate from the client's received-audio statistics (concealment and jitter-buffer delay), calibrated against a perceptual reference; time in which the session should have received audio and got none scores 1. It covers the network and the receiver's jitter buffer only, not echo, noise, the microphone, the device or the delay. Missing with less than 10 s of received audio.
   */
  estimated_listening_quality?: number;
  /**
   * Estimated delay from the publisher's microphone to this session's speaker, in milliseconds: half of each side's round trip to its SFU, the receiver's jitter-buffer delay and a fixed 30 ms. A lower bound: it leaves out the link between SFUs and the devices' own audio buffers.
   */
  estimated_mouth_to_ear_ms?: number;
  freezes_duration_ms?: number;
  ingress?: string;
  jitter_ms?: number;
  latency_ms?: number;
  /**
   * Seconds in which the session should have received audio and got none, scored as 1 in estimated_listening_quality.
   */
  listening_no_audio_seconds?: number;
  os?: string;
  publisher_type?: string;
  sdk?: string;
  sdk_version?: string;
  started_at?: TimestampNS;
  unified_session_id?: string;
  webrtc_version?: string;
  cq_affected_by?: Array<string>;
  /**
   * Estimated listening quality per received audio stream, after the session has left.
   */
  listening_streams?: Array<CallStatsListeningStream>;
  location?: CallStatsLocation;
}

export interface CallStatsReportReadyEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Call session ID
   */
  session_id: string;
  counts: CallStatsParticipantCounts;
  /**
   * The type of event, "call.stats_report_ready" in this case
   */
  type: string;
  /**
   * Whether participants_overview is truncated by the server-side limit
   */
  is_trimmed?: boolean;
  /**
   * Top participant sessions overview
   */
  participants_overview?: Array<CallStatsParticipant>;
}

export interface CallStatsReportSummaryResponse {
  call_cid: string;
  call_duration_seconds: number;
  call_session_id: string;
  call_status: string;
  first_stats_time: TimestampNS;
  created_at?: TimestampNS;
  min_user_rating?: number;
  quality_grade?: string;
  quality_score?: number;
}

export interface CallStatsSessionResponse {
  call_id: string;
  call_session_id: string;
  call_type: string;
  generated_at: TimestampNS;
  counts: CallStatsParticipantCounts;
  call_ended_at?: TimestampNS;
  call_started_at?: TimestampNS;
}

export interface CallTranscription {
  end_time: TimestampNS;
  filename: string;
  session_id: string;
  start_time: TimestampNS;
  url: string;
  language?: string;
  translated?: boolean;
}

export interface CallTranscriptionFailedEvent {
  call_cid: string;
  created_at: TimestampNS;
  egress_id: string;
  /**
   * The type of event: "call.transcription_failed" in this case
   */
  type: string;
  /**
   * The error message detailing why transcription failed.
   */
  error?: string;
}

export interface CallTranscriptionReadyEvent {
  call_cid: string;
  created_at: TimestampNS;
  egress_id: string;
  /**
   * CallTranscription represents a transcription of a call.
   */
  call_transcription: CallTranscription;
  /**
   * The type of event: "call.transcription_ready" in this case
   */
  type: string;
}

export interface CallTranscriptionStartedEvent {
  call_cid: string;
  created_at: TimestampNS;
  egress_id: string;
  /**
   * The type of event: "call.transcription_started" in this case
   */
  type: string;
}

export interface CallTranscriptionStoppedEvent {
  call_cid: string;
  created_at: TimestampNS;
  egress_id: string;
  /**
   * The type of event: "call.transcription_stopped" in this case
   */
  type: string;
}

export interface CallType {
  app: number;
  created_at: TimestampNS;
  id: number;
  name: string;
  recording_external_storage: string;
  updated_at: TimestampNS;
  notification_settings?: NotificationSettings;
  settings?: CallSettings;
}

export interface CallTypeResponse {
  /**
   * the time the call type was created
   */
  created_at: TimestampNS;
  /**
   * the name of the call type
   */
  name: string;
  /**
   * the time the call type was last updated
   */
  updated_at: TimestampNS;
  /**
   * the permissions granted to each role
   */
  grants: Record<string, Array<string>>;
  notification_settings: NotificationSettingsResponse;
  settings: CallSettingsResponse;
  /**
   * the external storage for the call type
   */
  external_storage?: string;
}

export interface CallTypeRuleParameters {
  call_type?: string;
}

export interface CallUpdatedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * The capabilities by role for this call
   */
  capabilities_by_role: Record<string, Array<string>>;
  /**
   * The type of event: "call.updated" in this case
   */
  type: string;
}

export interface CallUserFeedbackSubmittedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * The rating given by the user (1-5)
   */
  rating: number;
  /**
   * Call session ID
   */
  session_id: string;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * The type of event, "call.user_feedback" in this case
   */
  type: string;
  /**
   * The reason provided by the user for the rating
   */
  reason?: string;
  sdk?: string;
  sdk_version?: string;
  /**
   * Custom data provided by the user
   */
  custom?: Record<string, any>;
}

export interface CallUserMutedEvent {
  call_cid: string;
  created_at: TimestampNS;
  from_user_id: string;
  reason: string;
  muted_user_ids: Array<string>;
  /**
   * The type of event: "call.user_muted" in this case
   */
  type: string;
}

export interface CallViolationCountParameters {
  threshold?: number;
  time_window?: string;
}

export interface CallsPerDayReport {
  count: number;
}

export interface CallsPerDayReportResponse {
  daily: Array<DailyAggregateCallsPerDayReportResponse>;
}

export type CameraFacing = 'front' | 'back' | 'external';

export interface CampaignChannelMember {
  user_id: string;
  channel_role?: string;
  custom?: Record<string, any>;
}

export interface CampaignChannelTemplate {
  type: string;
  id?: string;
  team?: string;
  members?: Array<string>;
  members_template?: Array<CampaignChannelMember>;
  custom?: Record<string, any>;
}

export interface CampaignCompletedEvent {
  created_at: TimestampNS;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
  campaign?: CampaignResponse;
}

export interface CampaignMessageTemplate {
  text: string;
  poll_id?: string;
  searchable?: boolean;
  attachments?: Array<Attachment>;
  custom?: Record<string, any>;
}

export interface CampaignResponse {
  create_channels: boolean;
  created_at: TimestampNS;
  description: string;
  id: string;
  name: string;
  sender_id: string;
  show_channels: boolean;
  skip_push: boolean;
  skip_webhook: boolean;
  status: string;
  updated_at: TimestampNS;
  segment_ids: Array<string>;
  segments: Array<Segment>;
  user_ids: Array<string>;
  users: Array<UserResponse>;
  stats: CampaignStatsResponse;
  scheduled_for?: TimestampNS;
  /**
   * Whether a campaign includes or excludes its sender.
   */
  sender_mode?: CampaignSenderMode;
  /**
   * How a campaign appears to its sender.
   */
  sender_visibility?: CampaignSenderVisibility;
  stop_at?: TimestampNS;
  channel_template?: CampaignChannelTemplate;
  message_template?: CampaignMessageTemplate;
  /**
   * User response object
   */
  sender?: UserResponse;
}

export type CampaignSenderMode = 'exclude' | 'include';

export type CampaignSenderVisibility = 'hidden' | 'archived';

export interface CampaignStartedEvent {
  created_at: TimestampNS;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
  campaign?: CampaignResponse;
}

export interface CampaignStatsResponse {
  progress: number;
  stats_channels_created: number;
  stats_completed_at: TimestampNS;
  stats_messages_sent: number;
  stats_started_at: TimestampNS;
  stats_users_read: number;
  stats_users_sent: number;
}

export interface CancelExportFeedsResponse {
  duration: string;
}

export interface CancelImportV2TaskResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface CastPollVoteRequest {
  /**
   * Key of the moderation configuration to use. Server-side only.
   */
  config_key?: string;
  /**
   * Team associated with the configuration. Server-side only.
   */
  config_team?: string;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
  vote?: VoteData;
}

export interface ChangeFeedVisibilityRequest {
  /**
   * Feed visibility level: public, visible, followers, members, or private
   */
  visibility: FeedVisibility;
  /**
   * What to do with existing pending follows when loosening visibility from 'followers': auto_approve (default) or reject
   */
  pending_follows_action?: 'auto_approve' | 'reject';
}

export interface ChangeFeedVisibilityResponse {
  duration: string;
  feed: FeedResponse;
}

export interface ChannelBanResponse {
  created_at: TimestampNS;
  scopes: Array<string>;
  channel_ban?: ChannelBanScopeResponse;
  future_channel_ban?: ChannelBanScopeResponse;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface ChannelBanScopeResponse {
  created_at: TimestampNS;
  shadow: boolean;
  expires?: TimestampNS;
  reason?: string;
  /**
   * User response object
   */
  banned_by?: UserResponse;
}

export interface ChannelBansScopeTotals {
  channel: number;
  future_channel: number;
}

export interface ChannelBatchCompletedEvent {
  batch_created_at: TimestampNS;
  created_at: TimestampNS;
  finished_at: TimestampNS;
  operation: string;
  status: string;
  success_channels_count: number;
  task_id: string;
  failed_channels: Array<FailedChannelUpdates>;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
}

export interface ChannelBatchMemberRequest {
  user_id: string;
  channel_role?: string;
}

export interface ChannelBatchStartedEvent {
  batch_created_at: TimestampNS;
  created_at: TimestampNS;
  finished_at: TimestampNS;
  operation: string;
  status: string;
  success_channels_count: number;
  task_id: string;
  failed_channels: Array<FailedChannelUpdates>;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
}

export interface ChannelBatchUpdateRequest {
  operation:
    | 'addMembers'
    | 'addMembersHideHistory'
    | 'removeMembers'
    | 'inviteMembers'
    | 'invites'
    | 'assignRoles'
    | 'addModerators'
    | 'demoteModerators'
    | 'hide'
    | 'show'
    | 'archive'
    | 'unarchive'
    | 'updateData';
  /**
   * Filter to apply to the query
   */
  filter: Record<string, any>;
  /**
   * Required with the `addMembersHideHistory` operation, and rejected with every other operation including `addMembers`. Hides each matched channel's history before this time from the members the operation adds. Members that already belong to a matched channel are never affected. Must be in RFC3339 format (e.g., "2024-01-01T10:00:00Z") and in the past.
   */
  hide_history_before?: Date | string;
  /**
   * For updateData and hide only. Requires a root cids $eq or $in filter with at most 100 CIDs and no root $or/$and. A synchronous hide also requires 1 to 10 distinct member user IDs. Split larger selections into requests of at most 100 CIDs. A success_channels_count response means the database update completed; a task_id response means it was queued and must be polled, including on older API nodes.
   */
  synchronous?: boolean;
  /**
   * `updateData` only. Deletes these keys from each channel's existing custom object, leaving every other custom key untouched. Keys are dot-paths; deleting a key that does not exist is a no-op. Cannot be combined with `data.custom`
   */
  custom_unset?: Array<string>;
  members?: Array<ChannelBatchMemberRequest>;
  /**
   * `updateData` only. Merges these keys into each channel's existing custom object, leaving every other custom key untouched. Keys are dot-paths, so `a.b` sets key `b` inside object `a` (the parent object must already exist). Cannot be combined with `data.custom`
   */
  custom_set?: Record<string, any>;
  data?: ChannelDataUpdate;
}

export interface ChannelBatchUpdateResponse {
  duration: string;
  /**
   * Count of channels selected for a completed synchronous database update, not an affected-row count. Concurrent deletion may reduce the rows written. Omitted when the count is 0, which happens for a synchronous hide where none of the member users exist. task_id is absent.
   */
  success_channels_count?: number;
  /**
   * Present for asynchronous updates. Poll this task even if synchronous was requested: an older API node may have queued the update.
   */
  task_id?: string;
}

export interface ChannelConfig {
  /**
   * Automod level applied to a channel type.
   */
  automod: AutomodMode;
  /**
   * What automod or a blocklist does when it matches.
   */
  automod_behavior: ChannelModerationBehavior;
  connect_events: boolean;
  count_messages: boolean;
  created_at: TimestampNS;
  custom_events: boolean;
  delivery_events: boolean;
  mark_messages_pending: boolean;
  max_message_length: number;
  message_delete_window: number;
  message_edit_window: number;
  message_retention: string;
  mutes: boolean;
  name: string;
  polls: boolean;
  push_notifications: boolean;
  quotes: boolean;
  reactions: boolean;
  read_events: boolean;
  reminders: boolean;
  replies: boolean;
  search: boolean;
  shared_locations: boolean;
  skip_last_msg_update_for_system_msgs: boolean;
  typing_events: boolean;
  updated_at: TimestampNS;
  uploads: boolean;
  url_enrichment: boolean;
  user_message_reminders: boolean;
  voice_transcription: boolean;
  /**
   * List of commands that channel supports
   */
  commands: Array<string>;
  blocklist?: string;
  /**
   * What automod or a blocklist does when it matches.
   */
  blocklist_behavior?: ChannelModerationBehavior;
  partition_size?: number;
  partition_ttl?: string;
  /**
   * Sets the push notification level for a channel type
   */
  push_level?: PushLevel;
  allowed_flag_reasons?: Array<string>;
  blocklists?: Array<BlockListOptions>;
  mark_types?: Array<string>;
  /**
   * Auto translation settings. Unset fields take the default on a channel type and keep the channel type's value in config overrides.
   */
  auto_translation?: AutoTranslationConfig;
  /**
   * Sets thresholds for AI moderation
   */
  automod_thresholds?: Thresholds;
  chat_preferences?: ChatPreferences;
}

export interface ChannelConfigOverrides {
  blocklist?: string;
  /**
   * What a blocklist does when it matches. shadow_block is not accepted on a channel override.
   */
  blocklist_behavior?: BlocklistBehavior;
  /**
   * Enable/disable message counting
   */
  count_messages?: boolean;
  /**
   * Overrides max message length
   */
  max_message_length?: number;
  /**
   * Overrides the push notification level for this channel
   */
  push_level?: PushLevel;
  /**
   * Enables message quotes
   */
  quotes?: boolean;
  /**
   * Enables or disables reactions
   */
  reactions?: boolean;
  /**
   * Enables message replies (threads)
   */
  replies?: boolean;
  /**
   * Enable/disable shared locations
   */
  shared_locations?: boolean;
  /**
   * Enables or disables typing events
   */
  typing_events?: boolean;
  /**
   * Enables or disables file uploads
   */
  uploads?: boolean;
  /**
   * Enables or disables URL enrichment
   */
  url_enrichment?: boolean;
  /**
   * Enable/disable user message reminders
   */
  user_message_reminders?: boolean;
  /**
   * Enables or disables transcription of voice recordings
   */
  voice_transcription?: boolean;
  /**
   * List of commands that channel supports
   */
  commands?: Array<string>;
  /**
   * Auto translation settings. Unset fields take the default on a channel type and keep the channel type's value in config overrides.
   */
  auto_translation?: AutoTranslationConfig;
  chat_preferences?: ChatPreferences;
  grants?: Record<string, Array<string>>;
}

export interface ChannelConfigWithInfo {
  /**
   * Automod level applied to a channel type.
   */
  automod: AutomodMode;
  /**
   * What automod or a blocklist does when it matches.
   */
  automod_behavior: ChannelModerationBehavior;
  connect_events: boolean;
  count_messages: boolean;
  created_at: TimestampNS;
  custom_events: boolean;
  delivery_events: boolean;
  mark_messages_pending: boolean;
  max_message_length: number;
  message_delete_window: number;
  message_edit_window: number;
  message_retention: string;
  mutes: boolean;
  name: string;
  polls: boolean;
  push_notifications: boolean;
  quotes: boolean;
  reactions: boolean;
  read_events: boolean;
  reminders: boolean;
  replies: boolean;
  search: boolean;
  shared_locations: boolean;
  skip_last_msg_update_for_system_msgs: boolean;
  typing_events: boolean;
  updated_at: TimestampNS;
  uploads: boolean;
  url_enrichment: boolean;
  user_message_reminders: boolean;
  voice_transcription: boolean;
  commands: Array<Command>;
  blocklist?: string;
  /**
   * What automod or a blocklist does when it matches.
   */
  blocklist_behavior?: ChannelModerationBehavior;
  partition_size?: number;
  partition_ttl?: string;
  /**
   * Sets the push notification level for a channel type
   */
  push_level?: PushLevel;
  /**
   * How far ahead, in seconds, a message can be scheduled. Present only when scheduled messages are enabled for the app. A later scheduled_at returns error code 116 (scheduled_at_too_far), whose max_lead_time_seconds carries the same value
   */
  scheduled_messages_max_lead_time_seconds?: number;
  /**
   * Maximum number of scheduled messages (scheduled or sending) a user can have in this channel. Present only when scheduled messages are enabled for the app. Scheduling more returns error code 117 (scheduled_limit_channel)
   */
  scheduled_messages_max_per_channel?: number;
  /**
   * Maximum number of scheduled messages (scheduled or sending) a user can have across all channels. Present only when scheduled messages are enabled for the app. Scheduling more returns error code 118 (scheduled_limit_user)
   */
  scheduled_messages_max_per_user?: number;
  /**
   * Minimum time ahead, in seconds, a message is scheduled for. Present only when scheduled messages are enabled for the app. A future scheduled_at closer than this is moved later, to the first whole minute at least this far ahead; it is never rejected
   */
  scheduled_messages_min_lead_time_seconds?: number;
  allowed_flag_reasons?: Array<string>;
  blocklists?: Array<BlockListOptions>;
  mark_types?: Array<string>;
  /**
   * Auto translation settings. Unset fields take the default on a channel type and keep the channel type's value in config overrides.
   */
  auto_translation?: AutoTranslationConfig;
  /**
   * Sets thresholds for AI moderation
   */
  automod_thresholds?: Thresholds;
  chat_preferences?: ChatPreferences;
  grants?: Record<string, Array<string>>;
}

export interface ChannelContextResponse {
  /**
   * Channel CID (<type>:<id>)
   */
  cid: string;
  /**
   * Channel ID
   */
  id: string;
  /**
   * Channel type
   */
  type: string;
  /**
   * User response object
   */
  created_by?: UserResponse;
}

export interface ChannelCreatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "channel.created" in this case
   */
  type: string;
  /**
   * The ID of the channel which was created
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  channel_message_count?: number;
  /**
   * The type of the channel which was created
   */
  channel_type?: string;
  /**
   * The CID of the channel which was created
   */
  cid?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  channel_custom?: Record<string, any>;
  user?: UserResponseCommonFields;
}

export interface ChannelDataUpdate {
  auto_translation_enabled?: boolean;
  auto_translation_language?: string;
  disabled?: boolean;
  frozen?: boolean;
  team?: string;
  /**
   * Channel configuration overrides
   */
  config_overrides?: ChannelConfigOverrides;
  custom?: Record<string, any>;
}

export interface ChannelDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "channel.deleted" in this case
   */
  type: string;
  /**
   * The ID of the channel which was deleted
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  channel_message_count?: number;
  /**
   * The type of the channel which was deleted
   */
  channel_type?: string;
  /**
   * The CID of the channel which was deleted
   */
  cid?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  channel_custom?: Record<string, any>;
  user?: UserResponseCommonFields;
}

export interface ChannelExport {
  cid?: string;
  /**
   * Channel ID
   */
  id?: string;
  /**
   * Date to export messages since
   */
  messages_since?: Date | string;
  /**
   * Date to export messages until
   */
  messages_until?: Date | string;
  /**
   * Channel type
   */
  type?: string;
}

export interface ChannelForkResponse {
  /**
   * CID of the fork
   */
  channel_cid: string;
  /**
   * Number of messages copied into the fork, once completed. On a failed fork, the number of messages of its history, newest first, copied before the copy failed; the fork can hold a few more
   */
  copied_message_count: number;
  /**
   * Date/time of the fork
   */
  created_at: TimestampNS;
  /**
   * CID of the channel the fork was copied from
   */
  source_channel_cid: string;
  /**
   * ID of the message of the source channel the fork was made at
   */
  source_message_id: string;
  /**
   * `completed` once every message is copied. `backfilling` while a background task copies the history older than the newest page; the fork is usable meanwhile, and the newest messages, which an agent reads, are normally already there. The request reads at most 1,000 source messages: when those are mostly deleted, shadowed or replies shown in the channel, it copies fewer, at least the message the fork is made at, and the task copies the rest. `failed` when the copy failed for good (see `failed_reason`): nothing more is copied, the fork keeps what it holds and is usable, and it no longer counts toward the source's fork limit
   */
  status: string;
  /**
   * Maps the ID of each message the request copied, the newest page, to its ID in the fork; short when the request copied less than a page (see `status`). A fork message ID is a UUIDv5 of the fork CID and the source message ID; the fork message IDs endpoint maps any others
   */
  message_id_map: Record<string, string>;
  /**
   * Why the copy of a failed fork failed: `fork_message_id_taken` (the ID a message is copied under is held by another message; fork into another channel ID) or `message_too_large` (a source message is over a size limit of agent channels: its text, custom data or attachments)
   */
  failed_reason?: string;
  /**
   * ID, in the source channel, of the oldest message a truncated fork copied. The fork holds no older source message; replies of the oldest copied messages may also have been left out
   */
  oldest_source_message_id?: string;
  /**
   * ID of the task copying the older history of a backfilling fork
   */
  task_id?: string;
  /**
   * True, once completed, when the source held more than 10,000 messages up to the fork point: the fork holds the newest 10,000 of them
   */
  truncated?: boolean;
}

export interface ChannelForkSummary {
  /**
   * CID of the fork
   */
  channel_cid: string;
  /**
   * Number of messages copied into the fork, once completed. On a failed fork, the number of messages of its history, newest first, copied before the copy failed; the fork can hold a few more
   */
  copied_message_count: number;
  /**
   * Date/time of the fork
   */
  created_at: TimestampNS;
  /**
   * CID of the channel the fork was copied from
   */
  source_channel_cid: string;
  /**
   * ID of the message of the source channel the fork was made at
   */
  source_message_id: string;
  /**
   * `completed` once every message is copied. `backfilling` while a background task copies the history older than the newest page; the fork is usable meanwhile, and the newest messages, which an agent reads, are normally already there. The request reads at most 1,000 source messages: when those are mostly deleted, shadowed or replies shown in the channel, it copies fewer, at least the message the fork is made at, and the task copies the rest. `failed` when the copy failed for good (see `failed_reason`): nothing more is copied, the fork keeps what it holds and is usable, and it no longer counts toward the source's fork limit
   */
  status: string;
  /**
   * Why the copy of a failed fork failed: `fork_message_id_taken` (the ID a message is copied under is held by another message; fork into another channel ID) or `message_too_large` (a source message is over a size limit of agent channels: its text, custom data or attachments)
   */
  failed_reason?: string;
  /**
   * ID, in the source channel, of the oldest message a truncated fork copied. The fork holds no older source message; replies of the oldest copied messages may also have been left out
   */
  oldest_source_message_id?: string;
  /**
   * ID of the task copying the older history of a backfilling fork
   */
  task_id?: string;
  /**
   * True, once completed, when the source held more than 10,000 messages up to the fork point: the fork holds the newest 10,000 of them
   */
  truncated?: boolean;
}

export interface ChannelForkedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
  custom: Record<string, any>;
  /**
   * A fork of an agent channel
   */
  fork: ChannelForkSummary;
  /**
   * The type of event: "channel.forked" in this case
   */
  type: string;
  /**
   * The ID of the channel the event is sent on
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  channel_message_count?: number;
  /**
   * The type of the channel the event is sent on
   */
  channel_type?: string;
  /**
   * The CID of the channel the event is sent on: the source, or the fork
   */
  cid?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  channel_custom?: Record<string, any>;
  user?: UserResponseCommonFields;
}

export interface ChannelFrozenEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  /**
   * The type of event: "channel.frozen" in this case
   */
  type: string;
  /**
   * The ID of the channel which was frozen
   */
  channel_id?: string;
  /**
   * The type of the channel which was frozen
   */
  channel_type?: string;
  /**
   * The CID of the channel which was frozen
   */
  cid?: string;
  received_at?: TimestampNS;
}

export interface ChannelGetOrCreateRequest {
  /**
   * Whether this channel will be hidden for the user who created the channel or not
   */
  hide_for_creator?: boolean;
  /**
   * Adds scheduled_messages to the response: the acting user's own scheduled, sending and failed messages in this channel (server-side requests name the user with data.created_by_id or data.created_by; without one the field is omitted). Absent from the response when there are more than 100 or they could not be loaded; use the scheduled messages query then
   */
  include_scheduled_messages?: boolean;
  /**
   * Refresh channel state
   */
  state?: boolean;
  thread_unread_counts?: boolean;
  /**
   * Top-level keys of the message sender's channel-member custom data to include under member.custom (max 8 keys, 64 chars each)
   */
  member_custom_include?: Array<string>;
  data?: ChannelInput;
  members?: PaginationParams;
  messages?: MessagePaginationParams;
  watchers?: PaginationParams;
}

export interface ChannelHiddenEvent {
  /**
   * Whether the history was cleared
   */
  clear_history: boolean;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "channel.hidden" in this case
   */
  type: string;
  /**
   * The ID of the channel which was hidden
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  channel_message_count?: number;
  /**
   * The type of the channel which was hidden
   */
  channel_type?: string;
  /**
   * The CID of the channel which was hidden
   */
  cid?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  channel_custom?: Record<string, any>;
  user?: UserResponseCommonFields;
}

export interface ChannelInput {
  /**
   * Enable or disable auto translation
   */
  auto_translation_enabled?: boolean;
  /**
   * Language (or comma-separated list of languages) to translate to when auto translation is active
   */
  auto_translation_language?: string;
  created_by_id?: string;
  disabled?: boolean;
  /**
   * Freeze or unfreeze the channel
   */
  frozen?: boolean;
  /**
   * Team the channel belongs to (if multi-tenant mode is enabled)
   */
  team?: string;
  truncated_by_id?: string;
  filter_tags?: Array<string>;
  invites?: Array<ChannelMemberRequest>;
  members?: Array<ChannelMemberRequest>;
  /**
   * Channel configuration overrides
   */
  config_overrides?: ChannelConfigOverrides;
  /**
   * User request object
   */
  created_by?: UserRequest;
  custom?: Record<string, any>;
}

export interface ChannelInputRequest {
  auto_translation_enabled?: boolean;
  auto_translation_language?: string;
  disabled?: boolean;
  frozen?: boolean;
  team?: string;
  invites?: Array<ChannelMemberRequest>;
  members?: Array<ChannelMemberRequest>;
  /**
   * Channel configuration overrides
   */
  config_overrides?: ConfigOverridesRequest;
  /**
   * User request object
   */
  created_by?: UserRequest;
  custom?: Record<string, any>;
}

export interface ChannelMemberPartialResponse {
  /**
   * Role of the member in the channel
   */
  channel_role: string;
  /**
   * Whether the user muted notifications for this channel
   */
  notifications_muted: boolean;
  /**
   * Channel-member custom fields projected via `member_custom_include`
   */
  custom?: Record<string, any>;
}

export interface ChannelMemberRequest {
  /**
   * Role of the member in the channel
   */
  channel_role?: string;
  user_id?: string;
  custom?: Record<string, any>;
  user?: MemberUserRequest;
}

export interface ChannelMemberResponse {
  /**
   * Whether member is banned this channel or not
   */
  banned: boolean;
  /**
   * Role of the member in the channel
   */
  channel_role: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  notifications_muted: boolean;
  /**
   * Whether member is shadow banned in this channel or not
   */
  shadow_banned: boolean;
  /**
   * Date/time of the last update
   */
  updated_at: TimestampNS;
  user_id: string;
  custom: Record<string, any>;
  archived_at?: TimestampNS;
  /**
   * Expiration date of the ban
   */
  ban_expires?: TimestampNS;
  /**
   * Whether the member's ban also applies to channels the channel's creator will create in the future (an active future channel ban by the creator targets this member)
   */
  ban_from_future_channels?: boolean;
  deleted_at?: TimestampNS;
  /**
   * Expiration date of the future channel ban; absent when the future channel ban is permanent
   */
  future_channel_ban_expires?: TimestampNS;
  /**
   * Date when invite was accepted
   */
  invite_accepted_at?: TimestampNS;
  /**
   * Date when invite was rejected
   */
  invite_rejected_at?: TimestampNS;
  /**
   * Whether member was invited or not
   */
  invited?: boolean;
  /**
   * Whether member is channel moderator or not
   */
  is_moderator?: boolean;
  pinned_at?: TimestampNS;
  /**
   * Permission level of the member in the channel (DEPRECATED: use channel_role instead). One of: member, moderator, admin, owner
   */
  role?: string;
  status?: string;
  deleted_messages?: Array<string>;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface ChannelMessageCountRuleParameters {
  operator?: string;
  threshold?: number;
}

export interface ChannelMessagesResponse {
  /**
   * List of messages
   */
  messages: Array<MessageResponse>;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
}

export interface ChannelMetadata {
  cid: string;
  id: string;
  type: string;
  custom: Record<string, any>;
  last_message_at?: TimestampNS;
  member_count?: number;
  message_count?: number;
  /**
   * How much a channel notifies its members.
   */
  push_level?: PushLevel;
  team?: string;
}

export type ChannelModerationBehavior = 'flag' | 'block' | 'shadow_block';

export interface ChannelMute {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Date/time of the last update
   */
  updated_at: TimestampNS;
  /**
   * Date/time of mute expiration
   */
  expires?: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface ChannelMutedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  /**
   * The type of event: "channel.muted" in this case
   */
  type: string;
  received_at?: TimestampNS;
  /**
   * The mute objects
   */
  mutes?: Array<ChannelMute>;
  mute?: ChannelMute;
  user?: UserResponseCommonFields;
}

export const ChannelOwnCapability = {
  BAN_CHANNEL_MEMBERS: 'ban-channel-members',
  CAST_POLL_VOTE: 'cast-poll-vote',
  CONNECT_EVENTS: 'connect-events',
  CREATE_ATTACHMENT: 'create-attachment',
  CREATE_MENTION: 'create-mention',
  DELETE_ANY_MESSAGE: 'delete-any-message',
  DELETE_CHANNEL: 'delete-channel',
  DELETE_OWN_MESSAGE: 'delete-own-message',
  DELIVERY_EVENTS: 'delivery-events',
  FLAG_MESSAGE: 'flag-message',
  FREEZE_CHANNEL: 'freeze-channel',
  JOIN_CHANNEL: 'join-channel',
  LEAVE_CHANNEL: 'leave-channel',
  MARK_READ: 'mark-read',
  MUTE_CHANNEL: 'mute-channel',
  NOTIFY_CHANNEL: 'notify-channel',
  NOTIFY_GROUP: 'notify-group',
  NOTIFY_HERE: 'notify-here',
  NOTIFY_ROLE: 'notify-role',
  PIN_MESSAGE: 'pin-message',
  QUERY_POLL_VOTES: 'query-poll-votes',
  QUOTE_MESSAGE: 'quote-message',
  READ_EVENTS: 'read-events',
  SCHEDULE_MESSAGE: 'schedule-message',
  SEARCH_MESSAGES: 'search-messages',
  SEND_CUSTOM_EVENTS: 'send-custom-events',
  SEND_LINKS: 'send-links',
  SEND_MESSAGE: 'send-message',
  SEND_MESSAGE_MARK: 'send-message-mark',
  SEND_POLL: 'send-poll',
  SEND_REACTION: 'send-reaction',
  SEND_REPLY: 'send-reply',
  SEND_RESTRICTED_VISIBILITY_MESSAGE: 'send-restricted-visibility-message',
  SEND_TYPING_EVENTS: 'send-typing-events',
  SET_CHANNEL_COOLDOWN: 'set-channel-cooldown',
  SHARE_LOCATION: 'share-location',
  SKIP_SLOW_MODE: 'skip-slow-mode',
  SLOW_MODE: 'slow-mode',
  TRANSCRIBE_VOICE_MESSAGE: 'transcribe-voice-message',
  TYPING_EVENTS: 'typing-events',
  UPDATE_ANY_MESSAGE: 'update-any-message',
  UPDATE_CHANNEL: 'update-channel',
  UPDATE_CHANNEL_MEMBERS: 'update-channel-members',
  UPDATE_OWN_MESSAGE: 'update-own-message',
  UPDATE_THREAD: 'update-thread',
  UPLOAD_FILE: 'upload-file',
} as const;

export type ChannelOwnCapability =
  (typeof ChannelOwnCapability)[keyof typeof ChannelOwnCapability];

export interface ChannelPushPreferencesResponse {
  /**
   * The scope level of the push notifications.
   */
  chat_level?: string;
  /**
   * If provided the notifications will be disabled until the set date.
   */
  disabled_until?: TimestampNS;
  chat_preferences?: ChatPreferencesResponse;
}

export interface ChannelResponse {
  /**
   * Channel CID (<type>:<id>)
   */
  cid: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  disabled: boolean;
  /**
   * Whether channel is frozen or not
   */
  frozen: boolean;
  /**
   * Channel unique ID
   */
  id: string;
  /**
   * Type of the channel
   */
  type: string;
  /**
   * Date/time of the last update
   */
  updated_at: TimestampNS;
  /**
   * Custom data for this object
   */
  custom: Record<string, any>;
  /**
   * Number of members who are not deactivated or deleted
   */
  active_member_count?: number;
  /**
   * Whether auto translation is enabled or not
   */
  auto_translation_enabled?: boolean;
  /**
   * Language (or comma-separated list of languages) to translate to when auto translation is active
   */
  auto_translation_language?: string;
  /**
   * Whether this channel is blocked by current user or not
   */
  blocked?: boolean;
  /**
   * Cooldown period after sending each message
   */
  cooldown?: number;
  /**
   * Date/time of deletion
   */
  deleted_at?: TimestampNS;
  /**
   * Whether this channel is hidden by current user or not
   */
  hidden?: boolean;
  /**
   * Date since when the message history is accessible
   */
  hide_messages_before?: TimestampNS;
  /**
   * Date of the last message sent
   */
  last_message_at?: TimestampNS;
  /**
   * Number of members in the channel
   */
  member_count?: number;
  /**
   * Number of messages in the channel
   */
  message_count?: number;
  /**
   * Date of mute expiration
   */
  mute_expires_at?: TimestampNS;
  /**
   * Whether this channel is muted or not
   */
  muted?: boolean;
  /**
   * Team the channel belongs to (multi-tenant only)
   */
  team?: string;
  /**
   * Date of the latest truncation of the channel
   */
  truncated_at?: TimestampNS;
  /**
   * List of filter tags associated with the channel
   */
  filter_tags?: Array<string>;
  /**
   * List of channel members (max 100)
   */
  members?: Array<ChannelMemberResponse>;
  /**
   * List of channel capabilities of authenticated user
   */
  own_capabilities?: Array<ChannelOwnCapability>;
  config?: ChannelConfigWithInfo;
  /**
   * User response object
   */
  created_by?: UserResponse;
  /**
   * A fork of an agent channel
   */
  fork?: ChannelForkSummary;
  /**
   * User response object
   */
  truncated_by?: UserResponse;
}

export interface ChannelRewindResponse {
  /**
   * Date/time of the rewind
   */
  created_at: TimestampNS;
  /**
   * Number of messages the rewind hid that were not hidden already
   */
  hidden_count_at_rewind: number;
  /**
   * ID of the rewind
   */
  id: string;
  /**
   * Whether `message_id` was hidden too
   */
  inclusive: boolean;
  /**
   * ID of the message the channel was rewound to
   */
  message_id: string;
}

export interface ChannelRewoundEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
  custom: Record<string, any>;
  /**
   * A rewind of an agent channel
   */
  rewind: ChannelRewindResponse;
  /**
   * The type of event: "channel.rewound" in this case
   */
  type: string;
  /**
   * The ID of the channel which was rewound
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  channel_message_count?: number;
  /**
   * The type of the channel which was rewound
   */
  channel_type?: string;
  /**
   * The CID of the channel which was rewound
   */
  cid?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  /**
   * The channel's merged hidden created_at ranges after the rewind, every earlier rewind's included, sorted by `from`, at most 100. `to` is always hidden, `from` only when `from_inclusive` is true. Ranges only grow and events can arrive out of order, so union them with the ranges already held
   */
  hidden_ranges?: Array<HiddenRangeResponse>;
  channel_custom?: Record<string, any>;
  user?: UserResponseCommonFields;
}

export interface ChannelStateResponse {
  duration: string;
  /**
   * List of channel members
   */
  members: Array<ChannelMemberResponse>;
  /**
   * List of channel messages
   */
  messages: Array<MessageResponse>;
  /**
   * List of pinned messages in the channel
   */
  pinned_messages: Array<MessageResponse>;
  threads: Array<ThreadStateResponse>;
  /**
   * Milliseconds until the current user's slow mode cool down period ends. Only set on client-side get or create channel and get channel requests while the user is under cool down
   */
  cooldown_remaining_ms?: number;
  /**
   * Whether this channel is hidden or not
   */
  hidden?: boolean;
  /**
   * Messages before this date are hidden from the user
   */
  hide_messages_before?: TimestampNS;
  /**
   * Number of channel watchers
   */
  watcher_count?: number;
  /**
   * Active live locations in the channel
   */
  active_live_locations?: Array<SharedLocationResponseData>;
  /**
   * Pending messages that this user has sent
   */
  pending_messages?: Array<PendingMessageResponse>;
  /**
   * List of read states
   */
  read?: Array<ReadStateResponse>;
  /**
   * The caller's own scheduled, sending and failed messages in this channel. Set only by a client-side GetOrCreateChannel or QueryChannels with include_scheduled_messages; absent when not requested or not known, in which case use the scheduled messages query
   */
  scheduled_messages?: Array<ScheduledMessageResponse>;
  /**
   * List of user who is watching the channel
   */
  watchers?: Array<UserResponse>;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  draft?: DraftResponse;
  membership?: ChannelMemberResponse;
  /**
   * The push preference details.
   */
  push_preferences?: ChannelPushPreferencesResponse;
}

export interface ChannelStateResponseFields {
  /**
   * List of channel members
   */
  members: Array<ChannelMemberResponse>;
  /**
   * List of channel messages
   */
  messages: Array<MessageResponse>;
  /**
   * List of pinned messages in the channel
   */
  pinned_messages: Array<MessageResponse>;
  threads: Array<ThreadStateResponse>;
  /**
   * Milliseconds until the current user's slow mode cool down period ends. Only set on client-side get or create channel and get channel requests while the user is under cool down
   */
  cooldown_remaining_ms?: number;
  /**
   * Whether this channel is hidden or not
   */
  hidden?: boolean;
  /**
   * Messages before this date are hidden from the user
   */
  hide_messages_before?: TimestampNS;
  /**
   * Number of channel watchers
   */
  watcher_count?: number;
  /**
   * Active live locations in the channel
   */
  active_live_locations?: Array<SharedLocationResponseData>;
  /**
   * Pending messages that this user has sent
   */
  pending_messages?: Array<PendingMessageResponse>;
  /**
   * List of read states
   */
  read?: Array<ReadStateResponse>;
  /**
   * The caller's own scheduled, sending and failed messages in this channel. Set only by a client-side GetOrCreateChannel or QueryChannels with include_scheduled_messages; absent when not requested or not known, in which case use the scheduled messages query
   */
  scheduled_messages?: Array<ScheduledMessageResponse>;
  /**
   * List of user who is watching the channel
   */
  watchers?: Array<UserResponse>;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  draft?: DraftResponse;
  membership?: ChannelMemberResponse;
  /**
   * The push preference details.
   */
  push_preferences?: ChannelPushPreferencesResponse;
}

export interface ChannelTruncatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "channel.truncated" in this case
   */
  type: string;
  /**
   * The ID of the channel which was truncated
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  channel_message_count?: number;
  /**
   * The type of the channel which was truncated
   */
  channel_type?: string;
  /**
   * The CID of the channel which was truncated
   */
  cid?: string;
  message_id?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  channel_custom?: Record<string, any>;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
  user?: UserResponseCommonFields;
}

export interface ChannelTypeConfig {
  /**
   * Automod level applied to a channel type.
   */
  automod: AutomodMode;
  /**
   * What automod or a blocklist does when it matches.
   */
  automod_behavior: ChannelModerationBehavior;
  connect_events: boolean;
  count_messages: boolean;
  created_at: TimestampNS;
  custom_events: boolean;
  delivery_events: boolean;
  mark_messages_pending: boolean;
  max_message_length: number;
  message_delete_window: number;
  message_edit_window: number;
  message_retention: string;
  mutes: boolean;
  name: string;
  polls: boolean;
  push_notifications: boolean;
  quotes: boolean;
  reactions: boolean;
  read_events: boolean;
  reminders: boolean;
  replies: boolean;
  search: boolean;
  shared_locations: boolean;
  skip_last_msg_update_for_system_msgs: boolean;
  typing_events: boolean;
  updated_at: TimestampNS;
  uploads: boolean;
  url_enrichment: boolean;
  user_message_reminders: boolean;
  voice_transcription: boolean;
  commands: Array<Command>;
  permissions: Array<PolicyRequest>;
  grants: Record<string, Array<string>>;
  blocklist?: string;
  /**
   * What automod or a blocklist does when it matches.
   */
  blocklist_behavior?: ChannelModerationBehavior;
  partition_size?: number;
  partition_ttl?: string;
  /**
   * Sets the push notification level for a channel type
   */
  push_level?: PushLevel;
  allowed_flag_reasons?: Array<string>;
  blocklists?: Array<BlockListOptions>;
  mark_types?: Array<string>;
  /**
   * Auto translation settings. Unset fields take the default on a channel type and keep the channel type's value in config overrides.
   */
  auto_translation?: AutoTranslationConfig;
  /**
   * Sets thresholds for AI moderation
   */
  automod_thresholds?: Thresholds;
  chat_preferences?: ChatPreferences;
}

export interface ChannelTypeRuleResponse {
  channel_type: string;
  enabled_at: TimestampNS;
  max_age_hours: number;
}

export interface ChannelUnFrozenEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  /**
   * The type of event: "channel.unfrozen" in this case
   */
  type: string;
  /**
   * The ID of the channel which was unfrozen
   */
  channel_id?: string;
  /**
   * The type of the channel which was unfrozen
   */
  channel_type?: string;
  /**
   * The CID of the channel which was unfrozen
   */
  cid?: string;
  received_at?: TimestampNS;
}

export interface ChannelUnmutedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  /**
   * The type of event: "channel.unmuted" in this case
   */
  type: string;
  received_at?: TimestampNS;
  /**
   * The mute objects
   */
  mutes?: Array<ChannelMute>;
  mute?: ChannelMute;
  user?: UserResponseCommonFields;
}

export interface ChannelUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "channel.updated" in this case
   */
  type: string;
  /**
   * The ID of the channel which was updated
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  channel_message_count?: number;
  /**
   * The type of the channel which was updated
   */
  channel_type?: string;
  /**
   * The CID of the channel which was updated
   */
  cid?: string;
  message_id?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  channel_custom?: Record<string, any>;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
  user?: UserResponseCommonFields;
}

export interface ChannelVisibleEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "channel.visible" in this case
   */
  type: string;
  /**
   * The ID of the channel which was shown
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  channel_message_count?: number;
  /**
   * The type of the channel which was shown
   */
  channel_type?: string;
  /**
   * The CID of the channel which was shown
   */
  cid?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  channel_custom?: Record<string, any>;
  user?: UserResponseCommonFields;
}

export interface ChatActivityStatsResponse {
  messages?: MessageStatsResponse;
}

export interface ChatDraftPayloadResponse {
  id: string;
  text: string;
  custom: Record<string, any>;
  html?: string;
  mml?: string;
  parent_id?: string;
  poll_id?: string;
  quoted_message_id?: string;
  show_in_channel?: boolean;
  silent?: boolean;
  type?: string;
  attachments?: Array<Attachment>;
  mentioned_users?: Array<UserResponse>;
}

export interface ChatDraftResponse {
  channel_cid: string;
  created_at: TimestampNS;
  message: ChatDraftPayloadResponse;
  parent_id?: string;
  parent_message?: ChatMessageResponse;
  quoted_message?: ChatMessageResponse;
}

export interface ChatMarkGroupResponse {
  count: number;
  latest_by: Array<ChatMessageMarkerResponse>;
}

export interface ChatMessageMarkerResponse {
  created_at: TimestampNS;
  user_id: string;
}

export interface ChatMessageResponse {
  cid: string;
  created_at: TimestampNS;
  deleted_reply_count: number;
  html: string;
  id: string;
  mentioned_channel: boolean;
  mentioned_here: boolean;
  pinned: boolean;
  reply_count: number;
  shadowed: boolean;
  silent: boolean;
  text: string;
  type: string;
  updated_at: TimestampNS;
  attachments: Array<Attachment>;
  latest_reactions: Array<ChatReactionResponse>;
  mentioned_users: Array<UserResponse>;
  own_reactions: Array<ChatReactionResponse>;
  restricted_visibility: Array<string>;
  custom: Record<string, any>;
  reaction_counts: Record<string, number>;
  reaction_scores: Record<string, number>;
  /**
   * User response object
   */
  user: UserResponse;
  command?: string;
  deleted_at?: TimestampNS;
  deleted_for_me?: boolean;
  message_text_updated_at?: TimestampNS;
  mml?: string;
  parent_id?: string;
  pin_expires?: TimestampNS;
  pinned_at?: TimestampNS;
  poll_id?: string;
  quoted_message_id?: string;
  show_in_channel?: boolean;
  collection_refs?: Array<string>;
  mentioned_group_ids?: Array<string>;
  mentioned_groups?: Array<UserGroupResponse>;
  mentioned_roles?: Array<string>;
  own_marks?: Array<ChatOwnMarkResponse>;
  thread_participants?: Array<UserResponse>;
  collections?: Record<string, EnrichedCollectionResponse>;
  /**
   * User response object
   */
  deleted_by?: UserResponse;
  draft?: ChatDraftResponse;
  i18n?: Record<string, string>;
  image_labels?: Record<string, Array<string>>;
  mark_groups?: Record<string, ChatMarkGroupResponse>;
  member?: ChannelMemberPartialResponse;
  moderation?: ChatModerationV2Response;
  /**
   * User response object
   */
  pinned_by?: UserResponse;
  poll?: PollResponseData;
  quoted_message?: ChatMessageResponse;
  reaction_groups?: Record<string, ChatReactionGroupResponse>;
  reminder?: ChatReminderResponseData;
  shared_location?: ChatSharedLocationResponseData;
}

export interface ChatModerationV2Response {
  action: string;
  original_text: string;
  blocklist_matched?: string;
  platform_circumvented?: boolean;
  semantic_filter_matched?: string;
  blocklists_matched?: Array<string>;
  image_harms?: Array<string>;
  text_harms?: Array<string>;
}

export interface ChatOwnMarkResponse {
  created_at: TimestampNS;
  type: string;
}

export interface ChatPreferences {
  channel_mentions?: string;
  default_preference?: string;
  direct_mentions?: string;
  distinct_channel_messages?: string;
  group_mentions?: string;
  here_mentions?: string;
  role_mentions?: string;
  thread_replies?: string;
}

export interface ChatPreferencesInput {
  channel_mentions?: 'all' | 'none';
  default_preference?: 'all' | 'none';
  direct_mentions?: 'all' | 'none';
  group_mentions?: 'all' | 'none';
  here_mentions?: 'all' | 'none';
  role_mentions?: 'all' | 'none';
  thread_replies?: 'all' | 'none';
}

export interface ChatPreferencesResponse {
  channel_mentions?: string;
  default_preference?: string;
  direct_mentions?: string;
  group_mentions?: string;
  here_mentions?: string;
  role_mentions?: string;
  thread_replies?: string;
}

export interface ChatReactionGroupResponse {
  count: number;
  first_reaction_at: TimestampNS;
  last_reaction_at: TimestampNS;
  sum_scores: number;
  latest_reactions_by: Array<ChatReactionGroupUserResponse>;
}

export interface ChatReactionGroupUserResponse {
  created_at: TimestampNS;
  user_id: string;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface ChatReactionResponse {
  created_at: TimestampNS;
  message_id: string;
  score: number;
  type: string;
  updated_at: TimestampNS;
  user_id: string;
  custom: Record<string, any>;
  /**
   * User response object
   */
  user: UserResponse;
}

export interface ChatReminderResponseData {
  channel_cid: string;
  created_at: TimestampNS;
  message_id: string;
  updated_at: TimestampNS;
  user_id: string;
  remind_at?: TimestampNS;
  message?: ChatMessageResponse;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface ChatSharedLocationResponseData {
  channel_cid: string;
  created_at: TimestampNS;
  created_by_device_id: string;
  latitude: number;
  longitude: number;
  message_id: string;
  updated_at: TimestampNS;
  user_id: string;
  end_at?: TimestampNS;
  message?: ChatMessageResponse;
}

export interface CheckExternalStorageResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  file_url: string;
}

export interface CheckGCPPubSubRequest {
  /**
   * Publish the test message with an ordering key through the regional endpoint, as a hook with ordering enabled would; requires gcp_pubsub_region
   */
  gcp_pubsub_event_based_ordering_key_enabled?: boolean;
  /**
   * GCP region used for the regional Pub/Sub endpoint when ordering is enabled
   */
  gcp_pubsub_region?: string;
  /**
   * Fully qualified GCP Pub/Sub topic name (projects/{project}/topics/{topic})
   */
  gcp_pubsub_topic?: string;
}

export interface CheckGCPPubSubResponse {
  duration: string;
  /**
   * Validation result. One of: ok, error
   */
  status: string;
  /**
   * Error text
   */
  error?: string;
  /**
   * Error data
   */
  data?: Record<string, any>;
}

export interface CheckPushRequest {
  /**
   * Push message template for APN
   */
  apn_template?: string;
  /**
   * Type of event for push templates (default: message.new). One of: message.new, message.updated, reaction.new, reaction.updated, notification.reminder_due, feeds.activity.added, feeds.comment.added, feeds.activity.reaction.added, feeds.comment.reaction.added, feeds.follow.created, feeds.notification_feed.updated
   */
  event_type?:
    | 'message.new'
    | 'message.updated'
    | 'reaction.new'
    | 'reaction.updated'
    | 'notification.reminder_due'
    | 'feeds.activity.added'
    | 'feeds.comment.added'
    | 'feeds.activity.reaction.added'
    | 'feeds.comment.reaction.added'
    | 'feeds.follow.created'
    | 'feeds.notification_feed.updated';
  /**
   * Push message data template for Firebase
   */
  firebase_data_template?: string;
  /**
   * Push message template for Firebase
   */
  firebase_template?: string;
  /**
   * Message ID to send push notification for
   */
  message_id?: string;
  /**
   * Name of push provider
   */
  push_provider_name?: string;
  /**
   * Push provider type. One of: firebase, apn, huawei, xiaomi
   */
  push_provider_type?: PushProviderName;
  /**
   * Don't require existing devices to render templates
   */
  skip_devices?: boolean;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface CheckPushResponse {
  duration: string;
  /**
   * The event type that was tested
   */
  event_type?: string;
  rendered_apn_template?: string;
  rendered_firebase_template?: string;
  /**
   * Don't require existing devices to render templates
   */
  skip_devices?: boolean;
  /**
   * List of general errors
   */
  general_errors?: Array<string>;
  /**
   * Object with device errors
   */
  device_errors?: Record<string, DeviceErrorInfo>;
  rendered_message?: Record<string, string>;
}

export interface CheckRequest {
  /**
   * ID of the user who created the entity
   */
  entity_creator_id: string;
  /**
   * Unique identifier of the entity to moderate
   */
  entity_id: string;
  /**
   * Type of entity to moderate
   */
  entity_type: string;
  /**
   * Key of the moderation configuration to use
   */
  config_key?: string;
  /**
   * Team associated with the configuration
   */
  config_team?: string;
  /**
   * Original timestamp when the content was produced (for correlating flagged content with source video timeline)
   */
  content_published_at?: Date | string;
  /**
   * @deprecated
   * ISO 3166-1 alpha-2 country the content is aimed at (e.g. US, DE). Ignored when country_codes is set, but an invalid value is still rejected with 400.
   */
  country_code?: string;
  /**
   * Whether to run moderation in test mode
   */
  test_mode?: boolean;
  user_id?: string;
  /**
   * ISO 3166-1 alpha-2 countries the content is aimed at (e.g. US, DE), up to 300. The first is the primary country. Every country is sent to the AI text and image harm detection engines as country context. Takes precedence over country_code.
   */
  country_codes?: Array<string>;
  config?: ModerationConfig;
  moderation_payload?: ModerationPayload;
  /**
   * Additional moderation configuration options
   */
  options?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface CheckResponse {
  duration: string;
  /**
   * Suggested action based on moderation results
   */
  recommended_action: string;
  /**
   * Status of the moderation check (completed or pending)
   */
  status: string;
  /**
   * ID of the LLM model that produced the verdict (e.g. gpt-4o-mini). Omitted when no LLM ran synchronously (e.g. Bodyguard-only checks or async moderation)
   */
  llm_model?: string;
  /**
   * reasoning_effort sent with the LLM request that produced the verdict. Omitted when the request did not send one
   */
  llm_reasoning_effort?: string;
  /**
   * ID of the running moderation task
   */
  task_id?: string;
  /**
   * Score (0-100) of each policy intent topic against this request's text, in policy order (test mode only; omitted when the policy has no topics or scoring failed)
   */
  intent_scores?: Array<IntentScoreResponse>;
  /**
   * All moderation rules triggered by this check (content, user, and call rules), with their resolved actions
   */
  triggered_rules?: Array<TriggeredRuleResponse>;
  item?: ReviewQueueItemResponse;
  /**
   * @deprecated
   */
  triggered_rule?: TriggeredRuleResponse;
}

export interface CheckS3AccessRequest {
  /**
   * Optional stream+s3:// reference to test access against
   */
  s3_url?: string;
}

export interface CheckS3AccessResponse {
  duration: string;
  /**
   * Whether the S3 access check succeeded
   */
  success: boolean;
  /**
   * Descriptive message about the check result
   */
  message?: string;
}

export interface CheckSNSRequest {
  /**
   * AWS SNS access key
   */
  sns_key?: string;
  /**
   * AWS SNS key secret
   */
  sns_secret?: string;
  /**
   * AWS SNS topic ARN
   */
  sns_topic_arn?: string;
}

export interface CheckSNSResponse {
  duration: string;
  /**
   * Validation result. One of: ok, error
   */
  status: string;
  /**
   * Error text
   */
  error?: string;
  /**
   * Error data
   */
  data?: Record<string, any>;
}

export interface CheckSQSRequest {
  /**
   * AWS SQS access key
   */
  sqs_key?: string;
  /**
   * AWS SQS key secret
   */
  sqs_secret?: string;
  /**
   * AWS SQS endpoint URL
   */
  sqs_url?: string;
}

export interface CheckSQSResponse {
  duration: string;
  /**
   * Validation result. One of: ok, error
   */
  status: string;
  /**
   * Error text
   */
  error?: string;
  /**
   * Error data
   */
  data?: Record<string, any>;
}

export interface ClaimGuestUserRequest {
  /**
   * ID of the guest user to claim
   */
  guest_user_id: string;
  /**
   * ID of the regular user that claims the guest and receives its channels, messages and reactions
   */
  user_id: string;
}

export interface ClaimGuestUserResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * ID of the task that moves the guest's channels, messages and reactions to the claiming user
   */
  task_id: string;
}

export interface Classification {
  name: string;
  confidence?: number;
  severity?: string;
  matched_contributors?: Array<string>;
  subclassifications?: Array<Classification>;
}

export interface ClientEvent {
  /**
   * Call session ID associated with the attempt. Required on every event except CoordinatorJoin initiation and CoordinatorJoin failure (where the call session is not yet established); optional on MediaDevicePermission.
   */
  call_session_id?: string;
  /**
   * Camera permission status: INITIATED, FAILED, GRANTED, or NOT_INITIATED. Required on every MediaDevicePermission event.
   */
  camera_permission_status?: string;
  /**
   * UUID generated by the client and shared across every event of the same coordinator connection. Required on every event except JoinInitiated, which is reported before a coordinator connection exists.
   */
  coordinator_connect_id?: string;
  /**
   * Milliseconds elapsed between the stage attempt's initiation and this event.
   */
  elapsed_time?: number;
  /**
   * Whether the event marks the start (initiated) or resolution (completed) of a stage attempt, or another event-specific value
   */
  event_type?: string;
  /**
   * Terminal state of the peer connection. Required on PeerConnectionConnect failure.
   */
  ice_state?: string;
  /**
   * Call ID associated with the event. Required on every stage except CoordinatorWS, where it is optional.
   */
  id?: string;
  /**
   * UUID generated by the client and shared across JoinInitiated and the join-lifecycle events (CoordinatorJoin, WSJoin, PeerConnectionConnect) of the same overall join attempt. Required on every join event except CoordinatorWS, which is reported before a join attempt is established.
   */
  join_attempt_id?: string;
  /**
   * Reason the client initiated the join. Optional on CoordinatorJoin events; empty when not provided.
   */
  join_reason?: string;
  /**
   * Source of the leave that aborted a join: user, app, callkit, remote_event, sdk_error, or unknown. Not validated against this set, so SDKs may report new values. Optional; sent on failure events. Maximum 32 characters.
   */
  leave_initiator?: string;
  /**
   * Internal reason or triggering event for the leave that aborted a join. Optional; sent on failure events. Maximum 200 characters.
   */
  leave_reason?: string;
  /**
   * Microphone permission status: INITIATED, FAILED, GRANTED, or NOT_INITIATED. Required on every MediaDevicePermission event.
   */
  microphone_permission_status?: string;
  /**
   * Resolution of a completed event: success or failure. Required on completed join events; forbidden on initiated join events.
   */
  outcome?: string;
  /**
   * Which peer connection a PeerConnectionConnect event reports on: publish or subscribe. Required on every PeerConnectionConnect event.
   */
  peer_connection?: string;
  /**
   * UTC timestamp at which the ICE connection was established earlier in the session, when applicable
   */
  previously_connected_timestamp?: Date | string;
  /**
   * Total in-stage retries the client made before resolving (0–1000). Required on completed join events.
   */
  retry_count_attempt?: number;
  /**
   * Failure code string. Required on CoordinatorJoin, CoordinatorWS, WSJoin, and PeerConnectionConnect failure.
   */
  retry_failure_code?: string;
  /**
   * Failure reason string. Required on CoordinatorJoin, CoordinatorWS, WSJoin, and PeerConnectionConnect failure.
   */
  retry_failure_reason?: string;
  /**
   * Screen-share permission status: INITIATED, FAILED, GRANTED, or NOT_INITIATED. Optional on MediaDevicePermission events.
   */
  screen_share_status?: string;
  /**
   * Version of the client SDK
   */
  sdk_version?: string;
  /**
   * Identifier of the SFU the client was attempting to connect to. Required on WSJoin and PeerConnectionConnect failure, and on FirstAudioFrame and FirstVideoFrame.
   */
  sfu_id?: string;
  /**
   * Source of the coordinator join. Optional on CoordinatorJoin events; omitted when not provided.
   */
  source?: string;
  /**
   * Discriminator identifying the event kind. JoinInitiated marks the start of a join attempt; join-lifecycle events use CoordinatorJoin, CoordinatorWS, WSJoin, or PeerConnectionConnect; media-readiness events use FirstAudioFrame or FirstVideoFrame; MediaDevicePermission reports device permission results; other values denote generic client events.
   */
  stage?: string;
  /**
   * UUID generated by the client at initiation. Identical on the matching completion event. Absent on JoinInitiated.
   */
  stage_id?: string;
  /**
   * UTC timestamp at which the event was recorded
   */
  timestamp?: Date | string;
  /**
   * Identifier of the media track the frame belongs to. Required on FirstVideoFrame; optional on FirstAudioFrame.
   */
  track_id?: string;
  /**
   * Call type associated with the event. Required on every stage except CoordinatorWS, where it is optional.
   */
  type?: string;
  /**
   * User agent string of the client SDK
   */
  user_agent?: string;
  /**
   * ID of the user the event was recorded for
   */
  user_id?: string;
  /**
   * Whether the ICE connection had been established earlier in the same session. Required on every PeerConnectionConnect event so reconnects can be distinguished from fresh connects.
   */
  was_previously_connected?: boolean;
}

export interface ClientOSDataResponse {
  architecture?: string;
  name?: string;
  version?: string;
}

export interface ClosedCaptionEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * CallClosedCaption represents a closed caption of a call.
   */
  closed_caption: CallClosedCaption;
  /**
   * The type of event: "call.closed_caption" in this case
   */
  type: string;
}

export interface ClosedCaptionRuleParameters {
  severity?: string;
  threshold?: number;
  time_window?: string;
  harm_labels?: Array<string>;
  severities?: Array<string>;
  llm_harm_labels?: Record<string, string>;
}

export interface CollectUserFeedbackRequest {
  rating: number;
  sdk: string;
  sdk_version: string;
  reason?: string;
  user_session_id?: string;
  custom?: Record<string, any>;
}

export interface CollectUserFeedbackResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface CollectionRequest {
  /**
   * Name/type of the collection
   */
  name: string;
  /**
   * Custom data for the collection (required, must contain at least one key)
   */
  custom: Record<string, any>;
  /**
   * Unique identifier for the collection within its name (optional, will be auto-generated if not provided)
   */
  id?: string;
  /**
   * ID of the user who owns this collection
   */
  user_id?: string;
}

export interface CollectionResponse {
  /**
   * Unique identifier for the collection within its name
   */
  id: string;
  /**
   * Name/type of the collection
   */
  name: string;
  /**
   * When the collection was created
   */
  created_at?: TimestampNS;
  /**
   * When the collection was last updated
   */
  updated_at?: TimestampNS;
  /**
   * ID of the user who owns this collection
   */
  user_id?: string;
  /**
   * Custom data for the collection
   */
  custom?: Record<string, any>;
}

export type CollectionStatus = 'ok' | 'notfound';

export interface Command {
  /**
   * Arguments help text, shown in commands auto-completion
   */
  args: string;
  /**
   * Description, shown in commands auto-completion
   */
  description: string;
  /**
   * Unique command name
   */
  name: string;
  /**
   * Set name used for grouping commands
   */
  set: string;
  /**
   * Date/time of creation
   */
  created_at?: TimestampNS;
  /**
   * Date/time of the last update
   */
  updated_at?: TimestampNS;
}

export interface CommentAddedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  activity: ActivityResponse;
  comment: CommentResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.comment.added" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface CommentDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  comment: CommentResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.comment.deleted" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface CommentFeedbackEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  comment_feedback: CommentFeedbackEventPayload;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.comment.feedback" in this case
   */
  type: string;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface CommentFeedbackEventPayload {
  /**
   * The comment that received feedback
   */
  comment_id: string;
  /**
   * When the feedback was created
   */
  created_at: TimestampNS;
  /**
   * Whether the comment is hidden for the user
   */
  hide: boolean;
  /**
   * When the feedback was last updated
   */
  updated_at: TimestampNS;
  /**
   * User response object
   */
  user: UserResponse;
}

export interface CommentFeedbackRequest {
  /**
   * Whether to hide this comment for the user
   */
  hide?: boolean;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface CommentFeedbackResponse {
  /**
   * The ID of the comment that received feedback
   */
  comment_id: string;
  duration: string;
  /**
   * Whether the comment is hidden for the user
   */
  hide: boolean;
}

export interface CommentReactionAddedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  activity: ActivityResponse;
  comment: CommentResponse;
  custom: Record<string, any>;
  reaction: FeedsReactionResponse;
  /**
   * The type of event: "feeds.comment.reaction.added" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface CommentReactionDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  comment: CommentResponse;
  custom: Record<string, any>;
  reaction: FeedsReactionResponse;
  /**
   * The type of reaction that was removed
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
}

export interface CommentReactionUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  activity: ActivityResponse;
  comment: CommentResponse;
  custom: Record<string, any>;
  reaction: FeedsReactionResponse;
  /**
   * The type of event: "feeds.comment.reaction.updated" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface CommentResponse {
  bookmark_count: number;
  /**
   * Confidence score of the comment
   */
  confidence_score: number;
  /**
   * When the comment was created
   */
  created_at: TimestampNS;
  /**
   * Number of downvotes for this comment
   */
  downvote_count: number;
  /**
   * Only true in QueryComments results filtered with hidden: true
   */
  hidden: boolean;
  /**
   * Unique identifier for the comment
   */
  id: string;
  /**
   * ID of the object this comment is associated with
   */
  object_id: string;
  /**
   * Type of the object this comment is associated with
   */
  object_type: string;
  /**
   * Number of reactions to this comment
   */
  reaction_count: number;
  /**
   * Number of replies to this comment
   */
  reply_count: number;
  /**
   * Score of the comment based on reactions
   */
  score: number;
  /**
   * Status of the comment. One of: active, deleted, removed, hidden
   */
  status: CommentStatus;
  /**
   * When the comment was last updated
   */
  updated_at: TimestampNS;
  /**
   * Number of upvotes for this comment
   */
  upvote_count: number;
  /**
   * Users mentioned in the comment
   */
  mentioned_users: Array<UserResponse>;
  /**
   * Current user's reactions to this activity
   */
  own_reactions: Array<FeedsReactionResponse>;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * Controversy score of the comment
   */
  controversy_score?: number;
  /**
   * When the comment was deleted
   */
  deleted_at?: TimestampNS;
  /**
   * When the comment was last edited
   */
  edited_at?: TimestampNS;
  /**
   * ID of parent comment for nested replies
   */
  parent_id?: string;
  /**
   * Text content of the comment
   */
  text?: string;
  /**
   * Attachments associated with the comment
   */
  attachments?: Array<Attachment>;
  /**
   * Recent reactions to the comment
   */
  latest_reactions?: Array<FeedsReactionResponse>;
  /**
   * Custom data for the comment
   */
  custom?: Record<string, any>;
  i18n?: Record<string, string>;
  moderation?: ModerationV2Response;
  /**
   * Grouped reactions by type
   */
  reaction_groups?: Record<string, FeedsReactionGroupResponse>;
}

export interface CommentRestoredEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  comment: CommentResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.comment.restored" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export type CommentStatus =
  'active' | 'deleted' | 'removed' | 'hidden' | 'shadow_blocked';

export interface CommentUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  comment: CommentResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.comment.updated" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface CompositeRecordingResponse {
  status: string;
}

export interface ConcurrencyBuckets {
  bucket_minutes: number;
  start: string;
  max: Array<number>;
}

export interface ConcurrencyMinute {
  joins: number;
  leaves: number;
  max: number;
  min: number;
  minute: string;
}

export interface ConfigOverridesRequest {
  /**
   * Blocklist name
   */
  blocklist?: string;
  /**
   * Blocklist behavior. One of: flag, block
   */
  blocklist_behavior?: BlocklistBehavior;
  /**
   * Enable/disable message counting
   */
  count_messages?: boolean;
  /**
   * Maximum message length
   */
  max_message_length?: number;
  /**
   * Overrides the push notification level for this channel
   */
  push_level?: PushLevel;
  /**
   * Enable/disable quotes
   */
  quotes?: boolean;
  /**
   * Enable/disable reactions
   */
  reactions?: boolean;
  /**
   * Enable/disable replies
   */
  replies?: boolean;
  /**
   * Enable/disable shared locations
   */
  shared_locations?: boolean;
  /**
   * Enable/disable typing events
   */
  typing_events?: boolean;
  /**
   * Enable/disable uploads
   */
  uploads?: boolean;
  /**
   * Enable/disable URL enrichment
   */
  url_enrichment?: boolean;
  /**
   * Enable/disable user message reminders
   */
  user_message_reminders?: boolean;
  /**
   * Enable/disable transcription of voice recordings in this channel
   */
  voice_transcription?: boolean;
  /**
   * List of available commands
   */
  commands?: Array<string>;
  /**
   * Auto translation settings. Unset fields take the default on a channel type and keep the channel type's value in config overrides.
   */
  auto_translation?: AutoTranslationConfig;
  chat_preferences?: ChatPreferences;
  /**
   * Permission grants modifiers
   */
  grants?: Record<string, Array<string>>;
}

export interface ConfigResponse {
  /**
   * Whether moderation should be performed asynchronously
   */
  async: boolean;
  /**
   * When the configuration was created
   */
  created_at: TimestampNS;
  /**
   * Unique identifier for the moderation configuration
   */
  key: string;
  /**
   * Team associated with the configuration
   */
  team: string;
  /**
   * When the configuration was last updated
   */
  updated_at: TimestampNS;
  supported_video_call_harm_types: Array<string>;
  /**
   * The version of this configuration moderation currently runs
   */
  published_version?: number;
  /**
   * Configurable image moderation label definitions for dashboard rendering
   */
  ai_image_label_definitions?: Array<AIImageLabelDefinition>;
  /**
   * Names of Bodyguard credential profiles registered on this app. The dashboard uses this list to render the profile picker on the AI Text section.
   */
  available_bodyguard_profiles?: Array<BodyguardProfileSummary>;
  ai_audio_config?: AIAudioConfigResponse;
  ai_image_config?: AIImageConfig;
  /**
   * Available L2 subclassifications per L1 image moderation label, based on the active provider
   */
  ai_image_subclassifications?: Record<string, Array<string>>;
  ai_text_config?: AITextConfig;
  ai_video_config?: AIVideoConfigResponse;
  /**
   * @deprecated
   */
  automod_platform_circumvention_config?: AutomodPlatformCircumventionConfig;
  /**
   * @deprecated
   */
  automod_semantic_filters_config?: AutomodSemanticFiltersConfig;
  /**
   * @deprecated
   */
  automod_toxicity_config?: AutomodToxicityConfig;
  block_list_config?: BlockListConfig;
  engine?: ModerationEngineConfigResponse;
  flood_config?: FloodConfig;
  intent_config?: IntentConfigResponse;
  llm_config?: LLMConfig;
  velocity_filter_config?: VelocityFilterConfig;
  video_call_rule_config?: VideoCallRuleConfig;
}

export interface ConfigVersionResponse {
  /**
   * When this version was saved
   */
  created_at: TimestampNS;
  /**
   * ID of the user who saved this version, empty when saved without a user
   */
  created_by: string;
  /**
   * Whether this is the version moderation currently runs
   */
  published: boolean;
  /**
   * Sequential version number, per key and team
   */
  version: number;
}

export interface ContentCountRuleParameters {
  threshold?: number;
  time_window?: string;
}

export interface ContentCountryCodeParameters {
  operator?: string;
  country_codes?: Array<string>;
}

export interface ContentCustomPropertyCountParameters {
  expected_value?: any;
  operator?: string;
  property_key?: string;
  threshold?: number;
  time_window?: string;
}

export interface ContentCustomPropertyParameters {
  expected_value?: any;
  operator?: string;
  property_key?: string;
}

export interface CoordinatesResponse {
  /**
   * Latitude coordinate
   */
  latitude: number;
  /**
   * Longitude coordinate
   */
  longitude: number;
}

export interface CountByMinuteResponse {
  count: number;
  start_ts: TimestampNS;
}

export interface CountReviewQueueRequest {
  user_id?: string;
  /**
   * Filter conditions for review queue items, the same filter Query Review Queue takes. The count covers exactly the items that query lists for this filter, ignoring sort, paging and item locks.
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface CountReviewQueueResponse {
  /**
   * Whether more items match than are counted exactly (50,000), so total is a lower bound
   */
  capped: boolean;
  duration: string;
  /**
   * Whether the count is missing or out of date because the queue changed since it was computed. A later request may return a fresher count.
   */
  pending: boolean;
  /**
   * Number of review queue items matching the filter. When capped is true, at least this many items match.
   */
  total: number;
  /**
   * When the count was computed. Counts are refreshed in the background as the review queue changes.
   */
  computed_at?: TimestampNS;
}

export interface Coverage {
  publisher_encoding_profiles: number;
  absent: Array<AbsentMetric>;
  metrics_pct: MetricsPct;
}

export interface CreateBlockListRequest {
  /**
   * Block list name
   */
  name: string;
  /**
   * List of words to block
   */
  words: Array<string>;
  is_confusable_folding_enabled?: boolean;
  is_leet_check_enabled?: boolean;
  is_plural_check_enabled?: boolean;
  is_substring_matching_enabled?: boolean;
  team?: string;
  /**
   * Block list type. One of: regex, domain, domain_allowlist, email, email_allowlist, word, word_allowlist
   */
  type?:
    | 'regex'
    | 'domain'
    | 'domain_allowlist'
    | 'email'
    | 'email_allowlist'
    | 'word'
    | 'word_allowlist';
  user_id?: string;
  /**
   * For regex block lists, reject any rule that matches 50% or more of a built-in sample dataset as too broad
   */
  validate?: boolean;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface CreateBlockListResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Block list contains restricted words
   */
  blocklist?: BlockListResponse;
}

export interface CreateCallTypeRequest {
  name: string;
  /**
   * the external storage for the call type
   */
  external_storage?: string;
  /**
   * the permissions granted to each role
   */
  grants?: Record<string, Array<string>>;
  notification_settings?: NotificationSettingsRequest;
  settings?: CallSettingsRequest;
}

export interface CreateCallTypeResponse {
  /**
   * the time the call type was created
   */
  created_at: TimestampNS;
  duration: string;
  /**
   * the name of the call type
   */
  name: string;
  /**
   * the time the call type was last updated
   */
  updated_at: TimestampNS;
  /**
   * the permissions granted to each role
   */
  grants: Record<string, Array<string>>;
  notification_settings: NotificationSettingsResponse;
  settings: CallSettingsResponse;
  /**
   * the external storage for the call type
   */
  external_storage?: string;
}

export interface CreateCampaignRequest {
  /**
   * The user ID of the sender
   */
  sender_id: string;
  message_template: CampaignMessageTemplate;
  /**
   * Whether to create channels for the campaign, if they don't exist
   */
  create_channels?: boolean;
  /**
   * The description of the campaign
   */
  description?: string;
  id?: string;
  /**
   * The name of the campaign
   */
  name?: string;
  /**
   * The sender mode of the campaign
   */
  sender_mode?: CampaignSenderMode;
  /**
   * The visibility of the created channels for the sender
   */
  sender_visibility?: CampaignSenderVisibility;
  /**
   * Whether the campaign should show channels, if they are hidden
   */
  show_channels?: boolean;
  /**
   * Whether to skip push notifications
   */
  skip_push?: boolean;
  /**
   * Whether to skip webhooks
   */
  skip_webhook?: boolean;
  /**
   * The IDs of the segments to send the campaign to. Duplicate user IDs are removed. Use either user_ids or segment_ids, not both
   */
  segment_ids?: Array<string>;
  /**
   * The userIDs to send the campaign to. Use either segment ids or user ids not both
   */
  user_ids?: Array<string>;
  channel_template?: CampaignChannelTemplate;
}

export interface CreateCampaignResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  campaign?: CampaignResponse;
  users?: PagerResponse;
}

export interface CreateChannelTypeRequest {
  /**
   * Automod. One of: disabled, simple, AI
   */
  automod: AutomodMode;
  /**
   * Automod behavior. One of: flag, block
   */
  automod_behavior: BlocklistBehavior;
  /**
   * Max message length
   */
  max_message_length: number;
  /**
   * Channel type name
   */
  name: string;
  /**
   * Blocklist
   */
  blocklist?: string;
  /**
   * Blocklist behavior. One of: flag, block, shadow_block
   */
  blocklist_behavior?: ChannelModerationBehavior;
  /**
   * Connect events
   */
  connect_events?: boolean;
  /**
   * Count messages in channel.
   */
  count_messages?: boolean;
  /**
   * Custom events
   */
  custom_events?: boolean;
  delivery_events?: boolean;
  /**
   * Mark messages pending
   */
  mark_messages_pending?: boolean;
  /**
   * Seconds after creation during which the author can delete their own message, 0 means no limit
   */
  message_delete_window?: number;
  /**
   * Seconds after creation during which the author can edit their own message, 0 means no limit
   */
  message_edit_window?: number;
  /**
   * Message retention. One of: infinite, numeric
   */
  message_retention?: string;
  /**
   * Mutes
   */
  mutes?: boolean;
  /**
   * Partition size
   */
  partition_size?: number;
  /**
   * Partition TTL
   */
  partition_ttl?: string | null;
  /**
   * Polls
   */
  polls?: boolean;
  /**
   * Default push notification level for the channel type. One of: all, all_mentions, mentions, direct_mentions, none
   */
  push_level?: PushLevel;
  /**
   * Push notifications
   */
  push_notifications?: boolean;
  /**
   * Enables message quotes
   */
  quotes?: boolean;
  /**
   * Reactions
   */
  reactions?: boolean;
  /**
   * Read events
   */
  read_events?: boolean;
  /**
   * Enables message reminders
   */
  reminders?: boolean;
  /**
   * Replies
   */
  replies?: boolean;
  /**
   * Search
   */
  search?: boolean;
  /**
   * Enables shared location messages
   */
  shared_locations?: boolean;
  skip_last_msg_update_for_system_msgs?: boolean;
  /**
   * Typing events
   */
  typing_events?: boolean;
  /**
   * Uploads
   */
  uploads?: boolean;
  /**
   * URL enrichment
   */
  url_enrichment?: boolean;
  user_message_reminders?: boolean;
  /**
   * Transcribe voice recording attachments.
   */
  voice_transcription?: boolean;
  /**
   * Blocklists
   */
  blocklists?: Array<BlockListOptions>;
  /**
   * List of commands that channel supports
   */
  commands?: Array<string>;
  /**
   * Message mark types members can send in channels of this type, for example played
   */
  mark_types?: Array<string>;
  /**
   * List of permissions for the channel type
   */
  permissions?: Array<PolicyRequest>;
  /**
   * Auto translation settings. Unset fields take the default on a channel type and keep the channel type's value in config overrides.
   */
  auto_translation?: AutoTranslationConfig;
  /**
   * Sets thresholds for AI moderation
   */
  automod_thresholds?: Thresholds;
  chat_preferences?: ChatPreferences;
  /**
   * List of grants for the channel type
   */
  grants?: Record<string, Array<string>> | null;
}

export interface CreateChannelTypeResponse {
  /**
   * Automod level applied to a channel type.
   */
  automod: AutomodMode;
  /**
   * What automod or a blocklist does when it matches.
   */
  automod_behavior: ChannelModerationBehavior;
  connect_events: boolean;
  count_messages: boolean;
  created_at: TimestampNS;
  custom_events: boolean;
  delivery_events: boolean;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  mark_messages_pending: boolean;
  max_message_length: number;
  message_delete_window: number;
  message_edit_window: number;
  message_retention: string;
  mutes: boolean;
  name: string;
  polls: boolean;
  push_notifications: boolean;
  quotes: boolean;
  reactions: boolean;
  read_events: boolean;
  reminders: boolean;
  replies: boolean;
  search: boolean;
  shared_locations: boolean;
  skip_last_msg_update_for_system_msgs: boolean;
  typing_events: boolean;
  updated_at: TimestampNS;
  uploads: boolean;
  url_enrichment: boolean;
  user_message_reminders: boolean;
  voice_transcription: boolean;
  commands: Array<string>;
  permissions: Array<PolicyRequest>;
  grants: Record<string, Array<string>>;
  blocklist?: string;
  /**
   * What automod or a blocklist does when it matches.
   */
  blocklist_behavior?: ChannelModerationBehavior;
  partition_size?: number;
  partition_ttl?: string;
  /**
   * Sets the push notification level for a channel type
   */
  push_level?: PushLevel;
  allowed_flag_reasons?: Array<string>;
  blocklists?: Array<BlockListOptions>;
  mark_types?: Array<string>;
  /**
   * Auto translation settings. Unset fields take the default on a channel type and keep the channel type's value in config overrides.
   */
  auto_translation?: AutoTranslationConfig;
  /**
   * Sets thresholds for AI moderation
   */
  automod_thresholds?: Thresholds;
  chat_preferences?: ChatPreferences;
}

export interface CreateCollectionsRequest {
  /**
   * List of collections to create
   */
  collections: Array<CollectionRequest>;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface CreateCollectionsResponse {
  duration: string;
  /**
   * List of created collections
   */
  collections: Array<CollectionResponse>;
}

export interface CreateCommandRequest {
  /**
   * Description, shown in commands auto-completion
   */
  description: string;
  /**
   * Unique command name
   */
  name: string;
  /**
   * Arguments help text, shown in commands auto-completion
   */
  args?: string;
  /**
   * Set name used for grouping commands
   */
  set?: string;
}

export interface CreateCommandResponse {
  duration: string;
  /**
   * Represents custom chat command
   */
  command?: Command;
}

export interface CreateDeviceRequest {
  /**
   * Device ID
   */
  id: string;
  /**
   * Push provider
   */
  push_provider: PushProviderName;
  /**
   * Stable physical device identifier used to deduplicate pushes across push providers (e.g. APNs VoIP and Firebase on the same iOS device). Distinct from 'id', which is the push token.
   */
  hardware_id?: string;
  /**
   * What 'id' holds for a firebase device: 'token' (an FCM registration token, the default) or 'fid' (a Firebase Installation ID). Only firebase push providers accept 'fid'. When omitted on re-registration, the stored value is kept.
   */
  id_type?: 'token' | 'fid';
  /**
   * Push provider name
   */
  push_provider_name?: string;
  /**
   * **Server-side only**. User ID which server acts upon
   */
  user_id?: string;
  /**
   * When true the token is for Apple VoIP push notifications
   */
  voip_token?: boolean;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface CreateDraftRequest {
  /**
   * Message data for creating or updating a message
   */
  message: MessageRequest;
}

export interface CreateDraftResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  draft: DraftResponse;
}

export interface CreateExternalStorageRequest {
  /**
   * The name of the bucket on the service provider
   */
  bucket: string;
  /**
   * The name of the provider, this must be unique
   */
  name: string;
  /**
   * The type of storage to use
   */
  storage_type: 's3' | 'gcs' | 'abs';
  gcs_credentials?: string;
  /**
   * The path prefix to use for storing files
   */
  path?: string;
  /**
   * Config for creating Amazon S3 storage.
   */
  aws_s3?: S3Request;
  /**
   * Config for creating Azure Blob Storage storage
   */
  azure_blob?: AzureRequest;
}

export interface CreateExternalStorageResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface CreateFeedGroupRequest {
  /**
   * Unique identifier for the feed group
   */
  id: string;
  /**
   * Role new followers of feeds in this group are given. Either a built-in (feed_follower, feed_member_viewer) or any role your app has defined. Empty means feed_follower. Applied when the follow is accepted, so a follow that starts pending picks it up on approval
   */
  default_follower_role?: string;
  /**
   * Default visibility for the feed group, can be 'public', 'visible', 'followers', 'members', or 'private'. Defaults to 'visible' if not provided.
   */
  default_visibility?: FeedVisibility;
  /**
   * Configuration for activity processors
   */
  activity_processors?: Array<ActivityProcessorConfig>;
  /**
   * Configuration for activity selectors
   */
  activity_selectors?: Array<ActivitySelectorConfig>;
  activity_filter?: ActivityFilterConfig;
  activity_marks?: ActivityMarksConfig;
  activity_processing?: ActivityProcessingConfig;
  aggregation?: AggregationConfig;
  /**
   * Custom data for the feed group
   */
  custom?: Record<string, any>;
  notification?: NotificationConfig;
  push_notification?: PushNotificationConfig;
  ranking?: RankingConfig;
  stories?: StoriesConfig;
}

export interface CreateFeedGroupResponse {
  duration: string;
  feed_group: FeedGroupResponse;
}

export interface CreateFeedViewRequest {
  /**
   * Unique identifier for the feed view
   */
  id: string;
  /**
   * Configuration for selecting activities
   */
  activity_selectors?: Array<ActivitySelectorConfig>;
  aggregation?: AggregationConfig;
  ranking?: RankingConfig;
}

export interface CreateFeedViewResponse {
  duration: string;
  feed_view: FeedViewResponse;
}

export interface CreateFeedsBatchRequest {
  /**
   * List of feeds to create
   */
  feeds: Array<FeedRequest>;
  /**
   * Server-side only. If true, auto-creates users referenced by feeds[].created_by_id that don't already exist. Default: false.
   */
  create_users?: boolean;
  /**
   * If true, enriches the created feeds with own_* fields (own_follows, own_followings, own_capabilities, own_membership). Defaults to false for performance.
   */
  enrich_own_fields?: boolean;
}

export interface CreateFeedsBatchResponse {
  duration: string;
  /**
   * List of created feeds
   */
  feeds: Array<FeedResponse>;
}

export interface CreateGuestRequest {
  /**
   * User request object
   */
  user: UserRequest;
}

export interface CreateGuestResponse {
  /**
   * the access token to authenticate the user
   */
  access_token: string;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * User response object
   */
  user: UserResponse;
}

export interface CreateImportRequest {
  mode: 'insert' | 'upsert';
  path: string;
  merge_custom?: boolean;
}

export interface CreateImportResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  import_task?: ImportTask;
}

export interface CreateImportURLRequest {
  filename?: string;
}

export interface CreateImportURLResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  path: string;
  upload_url: string;
}

export interface CreateImportV2TaskRequest {
  product: 'chat' | 'feeds';
  settings: ImportV2TaskSettings;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface CreateImportV2TaskResponse {
  app_pk: number;
  created_at: TimestampNS;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  id: string;
  product: string;
  state: number;
  updated_at: TimestampNS;
  settings: ImportV2TaskSettings;
}

export interface CreateIngressStreamKeyRequest {
  /**
   * ID of the stream key, chosen by you. Using the user's ID lets you address the key without storing anything
   */
  id: string;
  /**
   * User the stream joins the call as. Use a dedicated user per stream key
   */
  user_id: string;
}

export interface CreateIngressStreamKeyResponse {
  duration: string;
  /**
   * The app's ingest URL, pasted into the encoder's Server field
   */
  ingest_url: string;
  /**
   * The stream key's secret, pasted into the encoder's Stream Key field
   */
  secret: string;
  /**
   * A stream key for the static RTMP ingest URL. The secret is returned only by the create and get endpoints
   */
  stream_key: IngressStreamKeyResponse;
}

export interface CreateMembershipLevelRequest {
  /**
   * Unique identifier for the membership level
   */
  id: string;
  /**
   * Display name for the membership level
   */
  name: string;
  /**
   * Optional description of the membership level
   */
  description?: string;
  /**
   * Priority level (higher numbers = higher priority)
   */
  priority?: number;
  /**
   * Activity tags this membership level gives access to
   */
  tags?: Array<string>;
  /**
   * Custom data for the membership level
   */
  custom?: Record<string, any>;
}

export interface CreateMembershipLevelResponse {
  duration: string;
  membership_level: MembershipLevelResponse;
}

export interface CreateMessageMarkRequest {
  /**
   * The mark type: a built-in type such as played (the acting user played the message's audio, voiceRecording or video attachment) or a type the app defines in its message_marks settings
   */
  type: string;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface CreateMessageMarkResponse {
  /**
   * Whether this request wrote the mark. False on a repeat and on the author's own mark
   */
  created: boolean;
  duration: string;
  /**
   * A mark one user put on one message, for example played on a voice note. A mark is written once and never removed by users.
   */
  mark: MessageMarkResponse;
}

export interface CreatePermissionRequest {
  /**
   * Action name this permission is for (e.g. SendMessage)
   */
  action: string;
  /**
   * Unique permission ID
   */
  id: string;
  /**
   * Name of the permission
   */
  name: string;
  /**
   * MongoDB style condition which decides whether or not the permission is granted
   */
  condition: Record<string, any>;
  /**
   * Description of the permission
   */
  description?: string;
  /**
   * Whether this permission applies to resource owner or not
   */
  owner?: boolean;
  /**
   * Whether this permission applies to teammates (multi-tenancy mode only)
   */
  same_team?: boolean;
}

export interface CreatePolicyTestSetRequest {
  /**
   * Display name; unique within an app
   */
  name: string;
  /**
   * Moderation config key (default: app default)
   */
  config_key?: string;
  /**
   * Execution target: 'check' or 'labels'. Optional — defaults to 'labels' when the org has the labels API enabled, 'check' otherwise
   */
  mode?: string;
  /**
   * Team scope for the config (optional)
   */
  team?: string;
  /**
   * Messages to test; capped at 1000. Mutually exclusive with seed
   */
  rows?: Array<PolicyTestRow>;
  seed?: PolicyTestSeedSpec;
}

export interface CreatePollOptionRequest {
  /**
   * Option text
   */
  text: string;
  /**
   * Key of the moderation configuration to use. Server-side only.
   */
  config_key?: string;
  /**
   * Team associated with the configuration. Server-side only.
   */
  config_team?: string;
  user_id?: string;
  /**
   * Custom data for this object
   */
  custom?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface CreatePollRequest {
  /**
   * The name of the poll
   */
  name: string;
  /**
   * Indicates whether users can suggest user defined answers
   */
  allow_answers?: boolean;
  allow_user_suggested_options?: boolean;
  /**
   * Key of the moderation configuration to use. Server-side only.
   */
  config_key?: string;
  /**
   * Team associated with the configuration. Server-side only.
   */
  config_team?: string;
  /**
   * A description of the poll
   */
  description?: string;
  /**
   * Indicates whether users can cast multiple votes
   */
  enforce_unique_vote?: boolean;
  id?: string;
  /**
   * Indicates whether the poll is open for voting
   */
  is_closed?: boolean;
  /**
   * Indicates the maximum amount of votes a user can cast
   */
  max_votes_allowed?: number;
  team?: string;
  user_id?: string;
  /**
   * Represents the visibility of votes in a poll.
   */
  voting_visibility?: VotingVisibility;
  options?: Array<PollOptionInput>;
  /**
   * Custom data for this object
   */
  custom?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface CreatePredefinedFilterRequest {
  /**
   * The unique name of the predefined filter (alphanumeric, _, - only)
   */
  name: string;
  /**
   * The operation this filter is for (e.g., QueryChannels)
   */
  operation: 'QueryChannels';
  /**
   * Filter to apply to the query
   */
  filter: Record<string, any>;
  /**
   * The description of the predefined filter
   */
  description?: string;
  sort?: Array<Record<string, any>>;
}

export interface CreatePredefinedFilterResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  predefined_filter?: PredefinedFilterResponse;
}

export interface CreateQueueRequest {
  name: string;
  type: 'personal_view' | 'operational_queue';
  description?: string;
  user_id?: string;
  sort?: Array<Record<string, any>>;
  filters?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface CreateReminderRequest {
  expires_at?: Date | string;
  remind_at?: Date | string;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface CreateReminderResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  reminder: ReminderResponseData;
}

export interface CreateRoleRequest {
  /**
   * Role name
   */
  name: string;
}

export interface CreateRoleResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  role: Role;
}

export interface CreateSIPTrunkRequest {
  /**
   * Name of the SIP trunk
   */
  name: string;
  /**
   * Phone numbers associated with this SIP trunk
   */
  numbers: Array<string>;
  /**
   * Optional password for SIP trunk authentication
   */
  password?: string;
  /**
   * Optional list of allowed IPv4/IPv6 addresses or CIDR blocks
   */
  allowed_ips?: Array<string>;
}

export interface CreateSIPTrunkResponse {
  duration: string;
  /**
   * SIP trunk information
   */
  sip_trunk?: SIPTrunkResponse;
}

export interface CreateSegmentRequest {
  /**
   * The type of the segment
   */
  type: 'user' | 'channel';
  /**
   * If true, all sender channels are included in the segment
   */
  all_sender_channels?: boolean;
  /**
   * If true, all users are included in the segment
   */
  all_users?: boolean;
  /**
   * The description of the segment (max 256 characters)
   */
  description?: string;
  /**
   * The ID of the segment
   */
  id?: string;
  /**
   * The name of the segment (max 128 characters)
   */
  name?: string;
  /**
   * Filter to apply to the query
   */
  filter?: Record<string, any>;
}

export interface CreateSegmentResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  segment?: SegmentResponse;
}

export interface CreateUserGroupRequest {
  /**
   * The user friendly name of the user group
   */
  name: string;
  /**
   * An optional description for the group
   */
  description?: string;
  /**
   * Optional user group ID. If not provided, a UUID v7 will be generated
   */
  id?: string;
  /**
   * Optional team ID to scope the group to a team
   */
  team_id?: string;
  /**
   * Optional initial list of user IDs to add as members
   */
  member_ids?: Array<string>;
}

export interface CreateUserGroupResponse {
  duration: string;
  user_group?: UserGroupResponse;
}

export interface CustomActionRequestPayload {
  /**
   * Custom action identifier
   */
  id?: string;
  /**
   * Custom action options
   */
  options?: Record<string, any>;
}

export interface CustomCheckFlag {
  /**
   * Type of check (custom_check_text, custom_check_image, custom_check_video)
   */
  type: string;
  /**
   * Optional explanation for the flag
   */
  reason?: string;
  /**
   * Labels from various moderation sources
   */
  labels?: Array<string>;
  /**
   * Additional metadata for the flag
   */
  custom?: Record<string, any>;
}

export interface CustomCheckRequest {
  /**
   * Unique identifier of the entity
   */
  entity_id: string;
  /**
   * Type of entity to perform custom check on
   */
  entity_type: string;
  /**
   * List of custom check flags (1-10 flags required)
   */
  flags: Array<CustomCheckFlag>;
  /**
   * ID of the user who created the entity (required for non-message entities)
   */
  entity_creator_id?: string;
  user_id?: string;
  /**
   * Content payload for moderation
   */
  moderation_payload?: ModerationPayloadRequest;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface CustomCheckResponse {
  duration: string;
  /**
   * Unique identifier of the custom check
   */
  id: string;
  /**
   * Status of the custom check
   */
  status: string;
  item?: ReviewQueueItemResponse;
}

export interface CustomEvent {
  created_at: TimestampNS;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
}

export interface CustomVideoEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Custom data for this object
   */
  custom: Record<string, any>;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * The type of event, "custom" in this case
   */
  type: string;
}

export interface DailyAggregateCallDurationReportResponse {
  date: string;
  report: CallDurationReport;
}

export interface DailyAggregateCallParticipantCountReportResponse {
  date: string;
  report: CallParticipantCountReport;
}

export interface DailyAggregateCallsPerDayReportResponse {
  date: string;
  report: CallsPerDayReport;
}

export interface DailyAggregateQualityScoreReportResponse {
  date: string;
  report: QualityScoreReport;
}

export interface DailyAggregateSDKUsageReportResponse {
  date: string;
  report: SDKUsageReport;
}

export interface DailyAggregateUserFeedbackReportResponse {
  date: string;
  report: UserFeedbackReport;
}

export interface DailyDigestCallSessionSummary {
  call_cid: string;
  call_session_id: string;
  has_digest: boolean;
  counts: CallStatsParticipantCounts;
  digest_error?: string;
  session_ended_at?: string;
  session_started_at?: string;
}

export interface DailyMetricResponse {
  /**
   * Date in YYYY-MM-DD format
   */
  date: string;
  /**
   * Metric value for this date
   */
  value: number;
}

export interface DailyMetricStatsResponse {
  /**
   * Total value across all days in the date range
   */
  total: number;
  /**
   * Array of daily metric values
   */
  daily: Array<DailyMetricResponse>;
}

export interface DailyValue {
  /**
   * Date in YYYY-MM-DD format
   */
  date: string;
  /**
   * Metric value for this date
   */
  value: number;
}

export interface Data {
  id: string;
}

export interface DataDogInfo {
  api_key?: string;
  enabled?: boolean;
  site?: string;
}

export interface DeactivateUserRequest {
  /**
   * ID of the user who deactivated the user
   */
  created_by_id?: string;
  /**
   * Makes messages appear to be deleted
   */
  mark_messages_deleted?: boolean;
}

export interface DeactivateUserResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface DeactivateUsersRequest {
  /**
   * User IDs to deactivate
   */
  user_ids: Array<string>;
  /**
   * ID of the user who deactivated the users
   */
  created_by_id?: string;
  mark_channels_deleted?: boolean;
  /**
   * Makes messages appear to be deleted
   */
  mark_messages_deleted?: boolean;
}

export interface DeactivateUsersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  task_id: string;
}

export interface DecayFunctionConfig {
  /**
   * Base value for decay function
   */
  base?: string;
  /**
   * Decay rate
   */
  decay?: string;
  /**
   * Direction of decay
   */
  direction?: string;
  /**
   * Offset value for decay function
   */
  offset?: string;
  /**
   * Origin value for decay function
   */
  origin?: string;
  /**
   * Scale factor for decay function
   */
  scale?: string;
}

export interface DeleteActionConfigResponse {
  /**
   * Number of action configs deleted (0 or 1)
   */
  deleted: number;
  duration: string;
}

export interface DeleteActivitiesRequest {
  /**
   * List of activity IDs to delete
   */
  ids: Array<string>;
  /**
   * Whether to also delete any notification activities created from mentions in these activities
   */
  delete_notification_activity?: boolean;
  /**
   * Whether to permanently delete the activities
   */
  hard_delete?: boolean;
  /**
   * Server-side only. The user the delete is made for (user.id works too; if both are set they must match). A soft delete records this user as the deleter, so they can restore the activities client-side; without it, no client can restore a server-side delete.
   */
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface DeleteActivitiesResponse {
  duration: string;
  /**
   * List of activity IDs that were successfully deleted
   */
  deleted_ids: Array<string>;
}

export interface DeleteActivityReactionResponse {
  duration: string;
  activity: ActivityResponse;
  reaction: FeedsReactionResponse;
}

export interface DeleteActivityRequestPayload {
  /**
   * ID of the activity to delete (alternative to item_id)
   */
  entity_id?: string;
  /**
   * Type of the entity (required for delete_activity to distinguish v2 vs v3)
   */
  entity_type?: string;
  /**
   * Whether to permanently delete the activity
   */
  hard_delete?: boolean;
  /**
   * Reason for deletion
   */
  reason?: string;
}

export interface DeleteActivityResponse {
  duration: string;
}

export interface DeleteBookmarkFolderResponse {
  duration: string;
}

export interface DeleteBookmarkResponse {
  duration: string;
  bookmark: BookmarkResponse;
}

export interface DeleteCallRequest {
  /**
   * if true the call will be hard deleted along with all related data
   */
  hard?: boolean;
}

export interface DeleteCallResponse {
  duration: string;
  /**
   * Represents a call
   */
  call: CallResponse;
  task_id?: string;
}

export interface DeleteCampaignResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface DeleteChannelResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
}

export interface DeleteChannelsRequest {
  /**
   * All channels that should be deleted
   */
  cids: Array<string>;
  /**
   * Server-side only. When true, the channels and all their resources are permanently deleted instead of soft-deleted.
   */
  hard_delete?: boolean;
  /**
   * Server-side only. When true, the soft delete preserves message history instead of hiding it, so a later recreation of any of these channel IDs restores the full history. Only supported for distinct channels. Cannot be combined with hard_delete.
   */
  skip_truncate?: boolean;
}

export interface DeleteChannelsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  task_id?: string;
  /**
   * Map of channel IDs and their deletion results
   */
  result?: Record<string, DeleteChannelsResultResponse>;
}

export interface DeleteChannelsResultResponse {
  status: string;
  error?: string;
}

export interface DeleteCollectionsResponse {
  duration: string;
}

export interface DeleteCommandResponse {
  duration: string;
  /**
   * Command name
   */
  name: string;
}

export interface DeleteCommentBookmarkResponse {
  duration: string;
  bookmark: BookmarkResponse;
}

export interface DeleteCommentReactionResponse {
  duration: string;
  comment: CommentResponse;
  reaction: FeedsReactionResponse;
}

export interface DeleteCommentRequestPayload {
  /**
   * ID of the comment to delete (alternative to item_id)
   */
  entity_id?: string;
  /**
   * Type of the entity
   */
  entity_type?: string;
  /**
   * Whether to permanently delete the comment
   */
  hard_delete?: boolean;
  /**
   * Reason for deletion
   */
  reason?: string;
}

export interface DeleteCommentResponse {
  duration: string;
  activity: ActivityResponse;
  comment: CommentResponse;
}

export interface DeleteExternalStorageResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface DeleteFeedGroupResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface DeleteFeedResponse {
  duration: string;
  /**
   * The ID of the async task that will handle feed cleanup and hard deletion
   */
  task_id: string;
}

export interface DeleteFeedUserDataRequest {
  /**
   * Whether to perform a hard delete instead of a soft delete
   */
  hard_delete?: boolean;
}

export interface DeleteFeedUserDataResponse {
  duration: string;
  /**
   * The task ID for the deletion task
   */
  task_id: string;
}

export interface DeleteFeedViewResponse {
  duration: string;
}

export interface DeleteFeedsBatchRequest {
  /**
   * List of fully qualified feed IDs (format: group_id:feed_id) to delete
   */
  feeds: Array<string>;
  /**
   * Whether to permanently delete the feeds instead of soft delete
   */
  hard_delete?: boolean;
  /**
   * When hard-deleting, also fully delete activities authored by each feed's owner from every other feed those activities were fanned out to. Default false preserves existing fan-out. Requires 'hard_delete' to be true; the request is rejected otherwise. Feeds with no recorded owner (created_by_id is empty) are silently skipped for the purge step — owner-matching against an empty string is a safety guard, not a wildcard.
   */
  purge_user_activities?: boolean;
}

export interface DeleteFeedsBatchResponse {
  duration: string;
  /**
   * The ID of the async task that will handle feed cleanup and hard deletion
   */
  task_id: string;
}

export interface DeleteFeedsRetentionPolicyRequest {
  policy: string;
}

export interface DeleteFeedsRetentionPolicyResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface DeleteHistoryWindowTeamsRequest {
  /**
   * Teams to put back on the app's default history window, 1 to 10, each listed once. A team without full history is ignored
   */
  teams: Array<string>;
}

export interface DeleteHistoryWindowTeamsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * The teams of the request that had full history and are now back on the default window
   */
  teams: Array<string>;
}

export interface DeleteImportV2TaskResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface DeleteIngressStreamKeyResponse {
  duration: string;
}

export interface DeleteMessageRequestPayload {
  /**
   * ID of the message to delete (alternative to item_id)
   */
  entity_id?: string;
  /**
   * Type of the entity
   */
  entity_type?: string;
  /**
   * Whether to permanently delete the message
   */
  hard_delete?: boolean;
  /**
   * Reason for deletion
   */
  reason?: string;
}

export interface DeleteMessageResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Represents any chat message
   */
  message: MessageResponse;
}

export type DeleteMessages = 'soft' | 'pruning' | 'hard';

export interface DeleteModerationConfigResponse {
  duration: string;
}

export interface DeleteModerationRuleResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface DeleteModerationTemplateResponse {
  duration: string;
}

export interface DeletePollAnswerRequestPayload {
  /**
   * Reason for deletion
   */
  reason?: string;
}

export interface DeletePollOptionRequestPayload {
  /**
   * Option to delete. Required on an item for a whole poll (create or edit); defaults to the option an add_option / update_option item was raised for
   */
  option_id?: string;
  /**
   * Reason for deletion
   */
  reason?: string;
}

export interface DeletePollRequestPayload {
  /**
   * Reason for deletion
   */
  reason?: string;
}

export interface DeleteQueueRequest {
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface DeleteReactionRequestPayload {
  /**
   * ID of the reaction to delete (alternative to item_id)
   */
  entity_id?: string;
  /**
   * Type of the entity
   */
  entity_type?: string;
  /**
   * Whether to permanently delete the reaction
   */
  hard_delete?: boolean;
  /**
   * Reason for deletion
   */
  reason?: string;
}

export interface DeleteReactionResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Represents any chat message
   */
  message: MessageResponse;
  reaction: ReactionResponse;
}

export interface DeleteRecordingResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface DeleteReminderResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface DeleteRetentionPolicyRequest {
  /**
   * What a retention policy applies to.
   */
  policy: RetentionPolicyType;
  channel_type?: string;
}

export interface DeleteRetentionPolicyResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface DeleteSIPInboundRoutingRuleResponse {
  duration: string;
}

export interface DeleteSIPTrunkResponse {
  duration: string;
}

export interface DeleteScheduledActivityResponse {
  duration: string;
}

export interface DeleteScheduledMessageResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * A message scheduled to be sent later
   */
  scheduled_message: ScheduledMessageResponse;
}

export interface DeleteSegmentTargetsRequest {
  /**
   * Target IDs
   */
  target_ids: Array<string>;
}

export interface DeleteTranscriptionResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface DeleteUserInterestsResponse {
  duration: string;
  /**
   * Interest tags still set on the user
   */
  interests: Array<InterestTagResponse>;
}

export interface DeleteUserMessagesRequestPayload {
  /**
   * Message deletion mode: soft, pruning, or hard
   */
  delete_messages: DeleteMessages;
  /**
   * Optional: scope deletion to a single channel (alternative to app-wide deletion)
   */
  channel_cid?: string;
  /**
   * Whether to also delete the user's reactions on other users' messages
   */
  delete_reactions?: boolean;
  /**
   * ID of the user whose messages should be deleted (alternative to item_id)
   */
  entity_id?: string;
  /**
   * Type of the entity
   */
  entity_type?: string;
  /**
   * Reason for the deletion
   */
  reason?: string;
}

export interface DeleteUserRequestPayload {
  /**
   * Also delete all user conversations
   */
  delete_conversation_channels?: boolean;
  /**
   * Delete flagged feeds content
   */
  delete_feeds_content?: boolean;
  /**
   * ID of the user to delete (alternative to item_id)
   */
  entity_id?: string;
  /**
   * Type of the entity
   */
  entity_type?: string;
  /**
   * Whether to permanently delete the user
   */
  hard_delete?: boolean;
  /**
   * Also delete all user messages
   */
  mark_messages_deleted?: boolean;
  /**
   * Reason for deletion
   */
  reason?: string;
}

export interface DeleteUsersRequest {
  /**
   * IDs of users to delete
   */
  user_ids: Array<string>;
  /**
   * Calls delete mode.
   * Affected calls are those that include exactly two members, one of whom is the user being deleted.
   * * null or empty string - doesn't delete any calls
   * * soft - marks user's calls and their related data as deleted (soft-delete)
   * * hard - deletes user's calls and their data completely (hard-delete)
   */
  calls?: 'soft' | 'hard';
  /**
   * Conversation channels delete mode.
   * Conversation channel is any channel which only has two members one of which is the user being deleted.
   * * null or empty string - doesn't delete any conversation channels, unless user is 'hard', in which case it defaults to 'hard'
   * * soft - marks all conversation channels as deleted (same effect as Delete Channels with 'hard' option disabled)
   * * hard - deletes channel and all its data completely including messages (same effect as Delete Channels with 'hard' option enabled)
   * * keep - doesn't delete any conversation channels. Use it with user 'hard', where null or empty string defaults to 'hard'
   */
  conversations?: 'soft' | 'hard' | 'keep';
  /**
   * Delete user files.
   * * false or empty string - doesn't delete any files
   * * true - deletes all files uploaded by the user, including images and attachments.
   */
  files?: boolean;
  /**
   * Message delete mode.
   * * null or empty string - doesn't delete user messages
   * * soft - marks all user messages as deleted without removing any related message data
   * * pruning - marks all user messages as deleted, nullifies message information and removes some message data such as reactions and flags
   * * hard - deletes messages completely with all related information
   */
  messages?: 'soft' | 'pruning' | 'hard';
  new_call_owner_id?: string;
  new_channel_owner_id?: string;
  /**
   * User delete mode.
   * * soft - marks user as deleted and retains all user data
   * * pruning - marks user as deleted and nullifies user information
   * * hard - deletes user completely. Requires 'hard' option for messages, and 'hard' or 'keep' option for conversations
   */
  user?: 'soft' | 'pruning' | 'hard';
  /**
   * Channel CIDs (type:id) to keep intact. Applies to every user in user_ids.
   * Channels listed here keep their rows, messages, memberships, thread participation and reactions, and are not deleted as conversations,
   * whatever the messages and conversations modes say. Everything else is deleted as usual.
   * * Maximum 1000 entries, duplicates included. Duplicates are then ignored.
   * * Cannot be combined with user 'hard' (400).
   * * Cannot be combined with files true (400).
   * * A malformed CID is rejected with 400.
   * * A well-formed CID that does not exist is accepted and excludes nothing.
   * * Scheduled messages are not channel-scoped: with user 'pruning' the user's scheduled messages are still removed in every channel, excluded ones included.
   * * The user.deleted event does not list the kept channels. A consumer that mirrors deletions must skip them itself.
   */
  exclude_channel_cids?: Array<string>;
}

export interface DeleteUsersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * ID of the task to delete users
   */
  task_id: string;
}

export interface DeliveredMessagePayload {
  cid?: string;
  id?: string;
}

export interface DeliveryReceiptsResponse {
  enabled: boolean;
}

export interface DeliveryZoneSegment {
  key: string;
  outlier: boolean;
  sessions: number;
  avg_quality_score?: number;
  p5_quality_score?: number;
  /**
   * @deprecated
   * Share of the bucket's scored connections under 70. Deprecated: Use unstable_pct, the same value.
   */
  poor_pct?: number;
  share_pct?: number;
  /**
   * Share of the bucket's scored connections under 70 (below grade B).
   */
  unstable_pct?: number;
  watch_share_pct?: number;
}

export interface DetectMemberLanguagesConfig {
  /**
   * Number of most common member languages to translate into, next to the channel's auto_translation_language. The author's language is skipped without picking another. Between 1 and 5, defaults to 2
   */
  max_languages?: number;
  /**
   * Percentage of all channel members that must have that language set for it to be picked. Between 0 and 100, defaults to 0
   */
  min_member_share?: number;
}

export interface DetectedURLResponse {
  /**
   * The URL as found.
   */
  url: string;
  /**
   * Where it was found: `qr` (decoded from a QR code in an image), `ocr` (in text visible in an image) or `text` (in a moderated text).
   */
  source?: string;
}

export interface DeviceDataResponse {
  name?: string;
  version?: string;
}

export interface DeviceErrorInfo {
  error_message: string;
  provider: string;
  provider_name: string;
}

export interface DeviceResponse {
  /**
   * The date when the device was created.
   */
  created_at: TimestampNS;
  /**
   * The device identifier.
   */
  id: string;
  /**
   * Push provider
   */
  push_provider: PushProviderName;
  /**
   * User ID
   */
  user_id: string;
  /**
   * Whether device is disabled or not
   */
  disabled?: boolean;
  /**
   * Reason explaining why device had been disabled
   */
  disabled_reason?: string;
  /**
   * Stable physical device identifier used to deduplicate pushes across push providers
   */
  hardware_id?: string;
  /**
   * What 'id' holds for a firebase device: 'token' (an FCM registration token) or 'fid' (a Firebase Installation ID). Omitted means 'token'.
   */
  id_type?: string;
  /**
   * Push provider name
   */
  push_provider_name?: string;
  /**
   * When true the token is for Apple VoIP push notifications
   */
  voip?: boolean;
}

export interface DismissNoraInsightRequest {
  /**
   * Never reopen this card
   */
  never_again?: boolean;
  /**
   * Why the card was dismissed, up to 500 characters. Nora reads it before writing a similar card
   */
  reason?: string;
}

export interface DiversifyArrangeConfig {
  /**
   * Decay strategy: per-repeat score multiplier, greater than 0 and less than 1. Defaults to 0.5
   */
  decay?: number;
  /**
   * Decay strategy: the lowest multiplier a repeated key can reach, at least 0 and less than 1. Defaults to 0.25
   */
  floor?: number;
  /**
   * Cap strategy: the most items of one key value allowed in any window of consecutive slots. At least 1
   */
  max?: number;
  /**
   * Diversify strategy: 'cap' (default) or 'decay'
   */
  strategy?: string;
  /**
   * Cap strategy: window size in slots, greater than max and at most 100. Defaults to max + 1
   */
  window?: number;
}

export interface DraftPayloadResponse {
  /**
   * Message ID is unique string identifier of the message
   */
  id: string;
  /**
   * Text of the message
   */
  text: string;
  custom: Record<string, any>;
  /**
   * Contains HTML markup of the message
   */
  html?: string;
  /**
   * MML content of the message
   */
  mml?: string;
  /**
   * ID of parent message (thread)
   */
  parent_id?: string;
  /**
   * Identifier of the poll to include in the message
   */
  poll_id?: string;
  quoted_message_id?: string;
  /**
   * Whether thread reply should be shown in the channel as well
   */
  show_in_channel?: boolean;
  /**
   * Whether message is silent or not
   */
  silent?: boolean;
  /**
   * Contains type of the message. One of: regular, system
   */
  type?: string;
  /**
   * Array of message attachments
   */
  attachments?: Array<Attachment>;
  /**
   * Feeds collections this message references, as name:id
   */
  collection_refs?: Array<string>;
  /**
   * List of mentioned users
   */
  mentioned_users?: Array<UserResponse>;
}

export interface DraftResponse {
  channel_cid: string;
  created_at: TimestampNS;
  /**
   * Contains the draft message content
   */
  message: DraftPayloadResponse;
  parent_id?: string;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  /**
   * Represents any chat message
   */
  parent_message?: MessageResponse;
  /**
   * Represents any chat message
   */
  quoted_message?: MessageResponse;
}

export interface EMAUStatsResponse {
  /**
   * Per-day unique engaged user counts
   */
  daily: Array<DailyMetricResponse>;
  /**
   * Rolling 30-day engaged user count snapshots
   */
  last_30_days: Array<DailyMetricResponse>;
  /**
   * Calendar month-to-date engaged user count snapshots
   */
  month_to_date: Array<DailyMetricResponse>;
}

export interface EdgeResponse {
  continent_code: string;
  country_iso_code: string;
  green: number;
  id: string;
  latency_test_url: string;
  latitude: number;
  longitude: number;
  red: number;
  subdivision_iso_code: string;
  yellow: number;
}

export interface EgressHLSResponse {
  playlist_url: string;
  status: string;
}

export interface EgressRTMPResponse {
  name: string;
  started_at: TimestampNS;
  stream_key?: string;
  stream_url?: string;
}

export interface EgressResponse {
  broadcasting: boolean;
  rtmps: Array<EgressRTMPResponse>;
  composite_recording?: CompositeRecordingResponse;
  frame_recording?: FrameRecordingResponse;
  hls?: EgressHLSResponse;
  individual_recording?: IndividualRecordingResponse;
  raw_recording?: RawRecordingResponse;
}

export interface EncodingProfile {
  getstats_snapshots: number;
  source_file: string;
  svc_modes: Array<string>;
  quality_limitation_durations_s: Record<string, number>;
  quality_limitation_samples: Record<string, number>;
  avg_send_kbps?: number;
  codec?: string;
  encoder_impl?: string;
  fps_p10?: number;
  fps_p50?: number;
  hardware_encode?: boolean;
  ladder_type?: string;
  power_efficient?: boolean;
  resolution?: string;
  simulcast_layers?: number;
  video?: string;
}

export interface EncryptionSettingsRequest {
  /**
   * Encryption mode. One of: available, disabled, auto-on
   */
  mode?: FeatureActivationMode;
}

export interface EncryptionSettingsResponse {
  /**
   * the resolved encryption mode for the call
   */
  mode: FeatureActivationMode;
}

export interface EndCallResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface EngagementRates {
  /**
   * dwell_ms / dwell_count, in milliseconds
   */
  avg_dwell_ms?: number;
  /**
   * clicks / users (user-days)
   */
  clicks_per_user?: number;
  /**
   * clicks / impressions
   */
  ctr?: number;
  /**
   * hides / impressions
   */
  hide_rate?: number;
  /**
   * impressions / users (user-days)
   */
  impressions_per_user?: number;
}

export interface EngagementStatsResult {
  /**
   * Empty outside an experiment
   */
  experiment_id: string;
  group_id: string;
  view_id: string;
  /**
   * Daily values and total per metric: reads, users, impressions, clicks, dwell_ms, dwell_count, hides. users.total counts user-days
   */
  metrics: Record<string, DailyMetricStatsResponse>;
  rates: EngagementRates;
}

export interface EnrichedActivity {
  foreign_id?: string;
  id?: string;
  score?: number;
  time?: string;
  verb?: string;
  to?: Array<string>;
  actor?: Data;
  latest_reactions?: Record<string, Array<EnrichedReaction>>;
  object?: Data;
  origin?: Data;
  own_reactions?: Record<string, Array<EnrichedReaction>>;
  reaction_counts?: Record<string, number>;
  target?: Data;
}

export interface EnrichedCollectionResponse {
  /**
   * Unique identifier for the collection within its name
   */
  id: string;
  /**
   * Name/type of the collection
   */
  name: string;
  /**
   * Enrichment status of the collection. One of: ok, notfound
   */
  status: CollectionStatus;
  /**
   * When the collection was created
   */
  created_at?: TimestampNS;
  /**
   * When the collection was last updated
   */
  updated_at?: TimestampNS;
  /**
   * ID of the user who owns this collection
   */
  user_id?: string;
  /**
   * Custom data for the collection
   */
  custom?: Record<string, any>;
}

export interface EnrichedReaction {
  activity_id: string;
  kind: string;
  user_id: string;
  created_at?: string;
  id?: string;
  parent?: string;
  updated_at?: string;
  target_feeds?: Array<string>;
  children_counts?: Record<string, number>;
  data?: Record<string, any>;
  latest_children?: Record<string, Array<EnrichedReaction>>;
  own_children?: Record<string, Array<EnrichedReaction>>;
  user?: Data;
}

export interface EnrichmentOptions {
  /**
   * Default: false. When true, includes fetching and enriching own_followings (follows where activity author's feeds follow current user's feeds).
   */
  enrich_own_followings?: boolean;
  /**
   * Controls the top-level flat 'activities' array for aggregated feeds. For new apps, defaults to false (excluded); set to true to include. For older apps, defaults to true (included) for backward compatibility; set to false to exclude.
   */
  include_flat_activities?: boolean;
  /**
   * Default: false. Server-side only. When true, the response includes ranking_config: the ranking configuration (from the feed view, or the feed group as fallback) used to rank this read.
   */
  include_ranking_config?: boolean;
  /**
   * Default: false. When true, For You activities include reasons: codes for why each was shown. Ignored with skip_all.
   */
  include_reasons?: boolean;
  /**
   * Default: false. When true, includes score_vars in activity responses containing variable values used at ranking time.
   */
  include_score_vars?: boolean;
  /**
   * Default: false. When true, the response includes visible_activity_count: the activities the user can see, which excludes other users' shadowed activities (client-side, the session user's own are kept; server-side, those of user_id; without a user, every shadowed activity is excluded). Costs one extra query when the feed has shadowed activities. First page only. Ignored with skip_all.
   */
  include_visible_activity_count?: boolean;
  /**
   * Default: false. When true, skips all activity enrichments.
   */
  skip_activity?: boolean;
  /**
   * Default: false. When true, skips enriching collections on activities.
   */
  skip_activity_collections?: boolean;
  /**
   * Default: false. When true, skips enriching comments on activities.
   */
  skip_activity_comments?: boolean;
  /**
   * Default: false. When true, skips enriching current_feed on activities. Note: CurrentFeed is still computed for permission checks, but enrichment is skipped.
   */
  skip_activity_current_feed?: boolean;
  /**
   * Default: false. When true, skips enriching mentioned users on activities.
   */
  skip_activity_mentioned_users?: boolean;
  /**
   * Default: false. When true, skips enriching own bookmarks on activities.
   */
  skip_activity_own_bookmarks?: boolean;
  /**
   * Default: false. When true, skips enriching parent activities.
   */
  skip_activity_parents?: boolean;
  /**
   * Default: false. When true, skips enriching poll data on activities.
   */
  skip_activity_poll?: boolean;
  /**
   * Default: false. When true, skips fetching and enriching latest and own reactions on activities. Note: If reactions are already denormalized in the database, they will still be included.
   */
  skip_activity_reactions?: boolean;
  /**
   * Default: false. When true, skips refreshing image URLs on activities.
   */
  skip_activity_refresh_image_urls?: boolean;
  /**
   * Default: false. When true, skips all enrichments.
   */
  skip_all?: boolean;
  /**
   * Default: false. When true, skips enriching user data on feed members.
   */
  skip_feed_member_user?: boolean;
  /**
   * Default: false. When true, skips fetching and enriching followers. Note: If followers_pagination is explicitly provided, followers will be fetched regardless of this setting.
   */
  skip_followers?: boolean;
  /**
   * Default: false. When true, skips fetching and enriching following. Note: If following_pagination is explicitly provided, following will be fetched regardless of this setting.
   */
  skip_following?: boolean;
  /**
   * Default: false. When true, skips computing and including capabilities for feeds.
   */
  skip_own_capabilities?: boolean;
  /**
   * Default: false. When true, skips fetching and enriching own_follows (follows where user's feeds follow target feeds).
   */
  skip_own_follows?: boolean;
  /**
   * Default: false. When true, skips enriching pinned activities.
   */
  skip_pins?: boolean;
}

export interface EntityCreatorResponse {
  /**
   * Number of minor actions performed on the user
   */
  ban_count: number;
  banned: boolean;
  created_at: TimestampNS;
  /**
   * Number of major actions performed on the user
   */
  deleted_content_count: number;
  /**
   * Number of flag actions performed on the user
   */
  flagged_count: number;
  id: string;
  invisible: boolean;
  language: string;
  online: boolean;
  role: string;
  shadow_banned: boolean;
  updated_at: TimestampNS;
  blocked_user_ids: Array<string>;
  teams: Array<string>;
  custom: Record<string, any>;
  avg_response_time?: number;
  ban_expires?: TimestampNS;
  bypass_moderation?: boolean;
  deactivated_at?: TimestampNS;
  deleted_at?: TimestampNS;
  image?: string;
  last_active?: TimestampNS;
  name?: string;
  revoke_tokens_issued_before?: TimestampNS;
  devices?: Array<DeviceResponse>;
  /**
   * The privacy settings of the user.
   */
  privacy_settings?: PrivacySettingsResponse;
  push_notifications?: PushNotificationSettingsResponse;
  teams_role?: Record<string, string>;
}

export interface ErrorResult {
  description: string;
  type: string;
  stacktrace?: string;
  version?: string;
}

export interface EscalatePayload {
  /**
   * Additional context for the reviewer
   */
  notes?: string;
  /**
   * Priority of the escalation (low, medium, high)
   */
  priority?: string;
  /**
   * Reason for the escalation (from configured escalation_reasons)
   */
  reason?: string;
}

export interface EscalationMetadata {
  notes?: string;
  priority?: string;
  reason?: string;
}

export interface EventHook {
  created_at?: Date;
  enabled?: boolean;
  gcp_pubsub_auth_type?: string;
  gcp_pubsub_event_based_ordering_key_enabled?: boolean;
  gcp_pubsub_region?: string;
  gcp_pubsub_topic?: string;
  hook_type?: string;
  id?: string;
  product?: string;
  should_send_custom_events?: boolean;
  sns_auth_type?: string;
  sns_event_based_message_group_id_enabled?: boolean;
  sns_key?: string;
  sns_region?: string;
  /**
   * @deprecated
   * Deprecated: Role auth was never supported; use resource auth.
   */
  sns_role_arn?: string;
  sns_secret?: string;
  sns_topic_arn?: string;
  sqs_auth_type?: string;
  sqs_event_based_message_group_id_enabled?: boolean;
  sqs_key?: string;
  sqs_queue_url?: string;
  sqs_region?: string;
  /**
   * @deprecated
   * Deprecated: Role auth was never supported; use resource auth.
   */
  sqs_role_arn?: string;
  sqs_secret?: string;
  timeout_ms?: number;
  updated_at?: Date;
  webhook_url?: string;
  channel_types?: Array<string>;
  event_types?: Array<string>;
  callback?: AsyncModerationCallbackConfig;
  failover_config?: WebhookFailoverConfig;
}

export interface EventNotificationSettings {
  enabled: boolean;
  apns: APNS;
  fcm: FCM;
}

export interface EventNotificationSettingsRequest {
  enabled?: boolean;
  apns?: APNSPayload;
  fcm?: FCMPayload;
}

export interface EventNotificationSettingsResponse {
  enabled: boolean;
  apns: APNSPayload;
  fcm: FCMPayload;
}

export interface EventRequest {
  type: string;
  parent_id?: string;
  user_id?: string;
  custom?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface EventResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Represents an BaseEvent that happened in Stream Chat
   */
  event: WSEvent;
}

export interface ExportChannelsRequest {
  /**
   * Export options for channels
   */
  channels: Array<ChannelExport>;
  /**
   * Set if deleted message text should be cleared
   */
  clear_deleted_message_text?: boolean;
  export_users?: boolean;
  /**
   * Output format: 'json' (default) or 'csv'. csv requires version=v2 and is incompatible with export_users
   */
  format?: 'json' | 'csv';
  /**
   * Set if you want to include deleted channels
   */
  include_soft_deleted_channels?: boolean;
  /**
   * Set if you want to include truncated messages
   */
  include_truncated_messages?: boolean;
  /**
   * Export version
   */
  version?: string;
  /**
   * For csv format: subset of message columns to include (defaults to a standard set)
   */
  include_fields?: Array<string>;
}

export interface ExportChannelsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * ID of the task to export channels
   */
  task_id: string;
}

export interface ExportFeedUserDataResponse {
  duration: string;
  /**
   * The task ID for the export task
   */
  task_id: string;
}

export interface ExportFeedsAppRequest {
  /**
   * Whether soft-deleted activities and comments are exported. Defaults to true
   */
  include_deleted?: boolean;
  /**
   * Only export these item types, e.g. activity or comment; each one of the export layout item types, without duplicates. poll and poll_vote require activity. Empty exports everything
   */
  types?: Array<string>;
}

export interface ExportFeedsByTypeRequest {
  /**
   * Only export rows created at or after this time. On reactions it requires user_id or activity_ids, on follows user_id; on comments without activity_ids soft-deleted rows are left out
   */
  created_at_from?: Date | string;
  /**
   * Only export rows created before this time. On reactions it requires user_id or activity_ids, on follows user_id; on comments without activity_ids soft-deleted rows are left out
   */
  created_at_to?: Date | string;
  /**
   * Whether soft-deleted activities and comments are exported. Defaults to false; true cannot be combined with user_id on activities or comments
   */
  include_deleted?: boolean;
  /**
   * Only export rows of this user: activities, comments and reactions by the user; follows where the user created the source or the target feed. With user_id, soft-deleted activities and comments are left out
   */
  user_id?: string;
  /**
   * Only export comments or reactions of these activities; not allowed on other types. At most 100 unique, non-empty IDs
   */
  activity_ids?: Array<string>;
}

export interface ExportFeedsResponse {
  duration: string;
  /**
   * The task ID for the export task
   */
  task_id: string;
}

export interface ExportMessagesRequest {
  /**
   * Start of the export window (inclusive)
   */
  since: Date | string;
  /**
   * End of the export window (exclusive)
   */
  until: Date | string;
  /**
   * Set if deleted message text should be cleared
   */
  clear_deleted_message_text?: boolean;
  /**
   * Set if you want to include messages of deleted channels
   */
  include_soft_deleted_channels?: boolean;
  /**
   * Set if you want to include messages hidden by channel truncation
   */
  include_truncated_messages?: boolean;
  /**
   * Subset of message columns to include (defaults to a standard set)
   */
  include_fields?: Array<string>;
}

export interface ExportMessagesResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * ID of the task to export messages
   */
  task_id: string;
}

export interface ExportUserResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * List of exported messages
   */
  messages?: Array<MessageResponse>;
  /**
   * List of exported reactions
   */
  reactions?: Array<ReactionResponse>;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface ExportUsersRequest {
  user_ids: Array<string>;
  /**
   * What to export. sent (default) exports the messages the user sent, with their channels. sent_and_received also exports the channels the user is a member of and every message in them that the user could receive: messages from other users, including ones sent before the user joined or after they left. Messages restricted to other users, or shadowed, are not exported. A reply inside the messages_from/messages_to window whose parent is before messages_from is not exported unless it is also shown in the channel. Requires exactly one entry in user_ids. Channels are found from the user's memberships and from the channels they sent messages in, so a soft-deleted channel the user already left is not found unless the user sent a message in it. At most 5000 channels are exported; a user with more fails the export with a permanent error. Members of each channel are listed up to the first 100.
   */
  direction?: 'sent' | 'sent_and_received';
  /**
   * Leave soft-deleted channels, and the messages in them, out of the export, in both directions. Defaults to false, so soft-deleted channels are exported; this is the opposite default of include_soft_deleted_channels on the channel export.
   */
  exclude_soft_deleted_channels?: boolean;
  /**
   * Leave soft-deleted messages out of the export, in both directions, including the user's own messages. Defaults to false, so soft-deleted messages are exported.
   */
  exclude_soft_deleted_messages?: boolean;
  /**
   * Start of the message window, inclusive: messages with created_at >= messages_from are exported. Reactions are selected by the time they were added, in the same window.
   */
  messages_from?: Date | string;
  /**
   * End of the message window, exclusive: messages with created_at < messages_to are exported. Must be after messages_from. When any of channel_cids, messages_from or messages_to is set, calls are omitted from the export.
   */
  messages_to?: Date | string;
  /**
   * Replace other users' IDs and channel IDs in the export file with deterministic placeholders (user-<hash>, conversation-<hash>) derived from redact_salt, so the same ID maps to the same placeholder across files exported with the same salt. The exported user's own ID is kept. IDs are replaced wherever they appear (structured fields, custom data, attachment URLs, message text) once the export knows them. The export knows a user from the exported records: users the exported user mentioned, and users who pinned or deleted their messages or created their polls or calls; channel members are not loaded unless direction is sent_and_received, which loads them up front. Requires redact_salt and exactly one entry in user_ids. Limits: IDs shorter than 8 characters are replaced only when they are the whole string value, and an ID first seen after a record was written is not replaced in that earlier record.
   */
  redact_ids?: boolean;
  /**
   * Secret used to derive the placeholders (at most 255 characters). Required with redact_ids and rejected without it.
   */
  redact_salt?: string;
  /**
   * Limit the export to these channels, in type:id form (at most 100, not empty). Without it every channel of the users is exported.
   */
  channel_cids?: Array<string>;
}

export interface ExportUsersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  task_id: string;
}

export interface ExternalStorageResponse {
  bucket: string;
  name: string;
  path: string;
  type: 's3' | 'gcs' | 'abs';
}

export interface FCM {
  data?: Record<string, any>;
}

export interface FCMPayload {
  data?: Record<string, any>;
}

export interface FailedChannelUpdates {
  reason: string;
  cids: Array<string>;
}

export type FeatureActivationMode = 'available' | 'disabled' | 'auto-on';

export interface FeedBanResponse {
  /**
   * Time the ban was first created
   */
  created_at: TimestampNS;
  /**
   * Feed where the ban applies, in group:id format
   */
  feed_fid: string;
  /**
   * Explanation for the ban
   */
  reason: string;
  /**
   * ID of the banned user
   */
  target_user_id: string;
  /**
   * ID of the moderator who issued the ban, when available
   */
  created_by_id?: string;
  /**
   * Ban expiry time. Absent for permanent bans.
   */
  expires?: TimestampNS;
  /**
   * User response object
   */
  created_by?: UserResponse;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface FeedCreatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  members: Array<FeedMemberResponse>;
  custom: Record<string, any>;
  feed: FeedResponse;
  user: UserResponseCommonFields;
  /**
   * The type of event: "feeds.feed.created" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
}

export interface FeedDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.feed.deleted" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface FeedGroup {
  aggregation_version: number;
  app_pk: number;
  created_at: TimestampNS;
  default_follower_role: string;
  /**
   * Who can see and follow a feed.
   */
  default_visibility: FeedVisibility;
  group_id: string;
  updated_at: TimestampNS;
  activity_processors: Array<ActivityProcessorConfig>;
  activity_selectors: Array<ActivitySelectorConfig>;
  custom: Record<string, any>;
  deleted_at?: TimestampNS;
  last_feed_get_at?: TimestampNS;
  activity_filter?: ActivityFilterConfig;
  aggregation?: AggregationConfig;
  notification?: NotificationConfig;
  push_notification?: PushNotificationConfig;
  ranking?: RankingConfig;
  stories?: StoriesConfig;
}

export interface FeedGroupChangedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.feed_group.changed" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  feed_group?: FeedGroup;
  user?: UserResponseCommonFields;
}

export interface FeedGroupDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  /**
   * The ID of the feed group that was deleted
   */
  group_id: string;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.feed_group.deleted" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
}

export interface FeedGroupResponse {
  /**
   * When the feed group was created
   */
  created_at: TimestampNS;
  /**
   * Identifier within the group
   */
  id: string;
  /**
   * When the feed group was last updated
   */
  updated_at: TimestampNS;
  /**
   * Role new followers of feeds in this group are given. Either a built-in (feed_follower, feed_member_viewer) or any role your app has defined. Empty means feed_follower. Applied when the follow is accepted, so a follow that starts pending picks it up on approval
   */
  default_follower_role?: string;
  /**
   * Default visibility for activities. One of: public, visible, followers, members, private
   */
  default_visibility?: FeedVisibility;
  deleted_at?: TimestampNS;
  /**
   * Configuration for activity processors
   */
  activity_processors?: Array<ActivityProcessorConfig>;
  /**
   * Configuration for activity selectors
   */
  activity_selectors?: Array<ActivitySelectorConfigResponse>;
  activity_filter?: ActivityFilterConfig;
  activity_marks?: ActivityMarksConfig;
  activity_processing?: ActivityProcessingConfig;
  aggregation?: AggregationConfig;
  /**
   * Custom data for the feed group
   */
  custom?: Record<string, any>;
  notification?: NotificationConfig;
  push_notification?: PushNotificationConfig;
  ranking?: RankingConfig;
  stories?: StoriesConfig;
}

export interface FeedGroupRestoredEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  /**
   * The ID of the feed group that was restored
   */
  group_id: string;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.feed_group.restored" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
}

export interface FeedGroupScope {
  /**
   * Select activities from every feed group except these. An activity cross-posted to an excluded and a non-excluded group is still selected. Mutually exclusive with include
   */
  exclude?: Array<string>;
  /**
   * Select only activities that live in a feed belonging to one of these feed groups. Mutually exclusive with exclude
   */
  include?: Array<string>;
}

export interface FeedInput {
  description?: string;
  name?: string;
  /**
   * Who can see and follow a feed.
   */
  visibility?: FeedVisibility;
  filter_tags?: Array<string>;
  members?: Array<FeedMemberRequest>;
  custom?: Record<string, any>;
  location?: Location;
}

export interface FeedMemberAddedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  custom: Record<string, any>;
  member: FeedMemberResponse;
  /**
   * The type of event: "feeds.feed_member.added" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface FeedMemberRemovedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  member_id: string;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.feed_member.removed" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface FeedMemberRequest {
  /**
   * ID of the user to add as a member
   */
  user_id: string;
  /**
   * Whether this is an invite to become a member
   */
  invite?: boolean;
  /**
   * ID of the membership level to assign to the member
   */
  membership_level?: string;
  /**
   * Role of the member in the feed
   */
  role?: string;
  /**
   * Custom data for the member
   */
  custom?: Record<string, any>;
}

export interface FeedMemberResponse {
  /**
   * When the membership was created
   */
  created_at: TimestampNS;
  /**
   * Role of the member in the feed
   */
  role: string;
  /**
   * Status of the membership. One of: member, pending, rejected
   */
  status: FeedMemberStatus;
  /**
   * When the membership was last updated
   */
  updated_at: TimestampNS;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * When the invite was accepted
   */
  invite_accepted_at?: TimestampNS;
  /**
   * When the invite was rejected
   */
  invite_rejected_at?: TimestampNS;
  /**
   * Custom data for the membership
   */
  custom?: Record<string, any>;
  membership_level?: MembershipLevelResponse;
}

export type FeedMemberStatus = 'member' | 'pending' | 'rejected';

export interface FeedMemberUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  custom: Record<string, any>;
  member: FeedMemberResponse;
  /**
   * The type of event: "feeds.feed_member.updated" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export const FeedOwnCapability = {
  ADD_ACTIVITY: 'add-activity',
  ADD_ACTIVITY_BOOKMARK: 'add-activity-bookmark',
  ADD_ACTIVITY_REACTION: 'add-activity-reaction',
  ADD_COMMENT: 'add-comment',
  ADD_COMMENT_REACTION: 'add-comment-reaction',
  BAN_FEED_MEMBER: 'ban-feed-member',
  CREATE_FEED: 'create-feed',
  DELETE_ANY_ACTIVITY: 'delete-any-activity',
  DELETE_ANY_COMMENT: 'delete-any-comment',
  DELETE_FEED: 'delete-feed',
  DELETE_OWN_ACTIVITY: 'delete-own-activity',
  DELETE_OWN_ACTIVITY_BOOKMARK: 'delete-own-activity-bookmark',
  DELETE_OWN_ACTIVITY_REACTION: 'delete-own-activity-reaction',
  DELETE_OWN_COMMENT: 'delete-own-comment',
  DELETE_OWN_COMMENT_REACTION: 'delete-own-comment-reaction',
  FOLLOW: 'follow',
  PIN_ACTIVITY: 'pin-activity',
  QUERY_FEED_MEMBERS: 'query-feed-members',
  QUERY_FOLLOWS: 'query-follows',
  READ_ACTIVITIES: 'read-activities',
  READ_FEED: 'read-feed',
  UNFOLLOW: 'unfollow',
  UPDATE_ANY_ACTIVITY: 'update-any-activity',
  UPDATE_ANY_COMMENT: 'update-any-comment',
  UPDATE_FEED: 'update-feed',
  UPDATE_FEED_FOLLOWERS: 'update-feed-followers',
  UPDATE_FEED_MEMBERS: 'update-feed-members',
  UPDATE_OWN_ACTIVITY: 'update-own-activity',
  UPDATE_OWN_ACTIVITY_BOOKMARK: 'update-own-activity-bookmark',
  UPDATE_OWN_COMMENT: 'update-own-comment',
} as const;

export type FeedOwnCapability =
  (typeof FeedOwnCapability)[keyof typeof FeedOwnCapability];

export interface FeedOwnData {
  /**
   * Capabilities the current user has for this feed
   */
  own_capabilities?: Array<FeedOwnCapability>;
  /**
   * Follow relationships where the feed owner's feeds are following the current user's feeds (up to 5 total)
   */
  own_followings?: Array<FollowResponse>;
  /**
   * Follow relationships where the current user's feeds are following this feed
   */
  own_follows?: Array<FollowResponse>;
  own_membership?: FeedMemberResponse;
}

export interface FeedRequest {
  /**
   * ID of the feed group
   */
  feed_group_id: string;
  /**
   * ID of the feed
   */
  feed_id: string;
  /**
   * ID of the feed creator
   */
  created_by_id?: string;
  /**
   * Description of the feed
   */
  description?: string;
  /**
   * Name of the feed
   */
  name?: string;
  /**
   * Visibility setting for the feed. One of: public, visible, followers, members, private
   */
  visibility?: FeedVisibility;
  /**
   * Tags used for filtering feeds
   */
  filter_tags?: Array<string>;
  /**
   * Initial members for the feed
   */
  members?: Array<FeedMemberRequest>;
  /**
   * Custom data for the feed
   */
  custom?: Record<string, any>;
  location?: Location;
}

export interface FeedResponse {
  activity_count: number;
  /**
   * When the feed was created
   */
  created_at: TimestampNS;
  /**
   * Description of the feed
   */
  description: string;
  /**
   * Fully qualified feed ID (group_id:id)
   */
  feed: string;
  /**
   * Number of followers of this feed
   */
  follower_count: number;
  /**
   * Number of feeds this feed follows
   */
  following_count: number;
  /**
   * Group this feed belongs to
   */
  group_id: string;
  /**
   * Unique identifier for the feed
   */
  id: string;
  /**
   * Number of members in this feed
   */
  member_count: number;
  /**
   * Name of the feed
   */
  name: string;
  /**
   * Number of pinned activities in this feed
   */
  pin_count: number;
  /**
   * When the feed was last updated
   */
  updated_at: TimestampNS;
  /**
   * User response object
   */
  created_by: UserResponse;
  /**
   * When the feed was deleted
   */
  deleted_at?: TimestampNS;
  /**
   * Visibility setting for the feed
   */
  visibility?: FeedVisibility;
  /**
   * Number of activities in the feed the user can see: shadowed activities are excluded, except the user's own (activity_count includes them all). Only returned when the request sets include_visible_activity_count.
   */
  visible_activity_count?: number;
  /**
   * Tags used for filtering feeds
   */
  filter_tags?: Array<string>;
  /**
   * Capabilities the current user has for this feed
   */
  own_capabilities?: Array<FeedOwnCapability>;
  /**
   * Follow relationships where the feed owner’s feeds are following the current user's feeds
   */
  own_followings?: Array<FollowResponse>;
  /**
   * Follow relationships where the current user's feeds are following this feed
   */
  own_follows?: Array<FollowResponse>;
  /**
   * Custom data for the feed
   */
  custom?: Record<string, any>;
  location?: Location;
  own_membership?: FeedMemberResponse;
}

export interface FeedSuggestionResponse {
  activity_count: number;
  /**
   * When the feed was created
   */
  created_at: TimestampNS;
  /**
   * Description of the feed
   */
  description: string;
  /**
   * Fully qualified feed ID (group_id:id)
   */
  feed: string;
  /**
   * Number of followers of this feed
   */
  follower_count: number;
  /**
   * Number of feeds this feed follows
   */
  following_count: number;
  /**
   * Group this feed belongs to
   */
  group_id: string;
  /**
   * Unique identifier for the feed
   */
  id: string;
  /**
   * Number of members in this feed
   */
  member_count: number;
  /**
   * Name of the feed
   */
  name: string;
  /**
   * Number of pinned activities in this feed
   */
  pin_count: number;
  /**
   * When the feed was last updated
   */
  updated_at: TimestampNS;
  /**
   * User response object
   */
  created_by: UserResponse;
  /**
   * When the feed was deleted
   */
  deleted_at?: TimestampNS;
  reason?: string;
  recommendation_score?: number;
  /**
   * Visibility setting for the feed
   */
  visibility?: FeedVisibility;
  /**
   * Number of activities in the feed the user can see: shadowed activities are excluded, except the user's own (activity_count includes them all). Only returned when the request sets include_visible_activity_count.
   */
  visible_activity_count?: number;
  /**
   * Tags used for filtering feeds
   */
  filter_tags?: Array<string>;
  /**
   * Capabilities the current user has for this feed
   */
  own_capabilities?: Array<FeedOwnCapability>;
  /**
   * Follow relationships where the feed owner’s feeds are following the current user's feeds
   */
  own_followings?: Array<FollowResponse>;
  /**
   * Follow relationships where the current user's feeds are following this feed
   */
  own_follows?: Array<FollowResponse>;
  algorithm_scores?: Record<string, number>;
  /**
   * Custom data for the feed
   */
  custom?: Record<string, any>;
  location?: Location;
  own_membership?: FeedMemberResponse;
}

export interface FeedUpdatedEvent {
  created_at: TimestampNS;
  fid: string;
  custom: Record<string, any>;
  feed: FeedResponse;
  /**
   * The type of event: "feeds.feed.updated" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface FeedViewResponse {
  /**
   * Unique identifier for the custom feed view
   */
  id: string;
  /**
   * When the feed view was last used
   */
  last_used_at?: TimestampNS;
  /**
   * Configured activity selectors
   */
  activity_selectors?: Array<ActivitySelectorConfigResponse>;
  aggregation?: AggregationConfig;
  ranking?: RankingConfig;
}

export type FeedVisibility =
  'public' | 'visible' | 'followers' | 'members' | 'private';

export interface FeedVisibilityResponse {
  /**
   * Name of the feed visibility level
   */
  name: string;
  /**
   * List of permission policies
   */
  permissions: Array<Permission>;
  /**
   * Permission grants for each role
   */
  grants: Record<string, Array<string>>;
}

export interface FeedsActivityLocation {
  lat: number;
  lng: number;
}

export interface FeedsBookmarkResponse {
  created_at: TimestampNS;
  object_id: string;
  object_type: string;
  updated_at: TimestampNS;
  /**
   * User response object
   */
  user: UserResponse;
  activity_id?: string;
  custom?: Record<string, any>;
}

export interface FeedsEnrichedCollectionResponse {
  created_at: TimestampNS;
  id: string;
  name: string;
  /**
   * Enrichment status of a collection entry.
   */
  status: CollectionStatus;
  updated_at: TimestampNS;
  user_id: string;
  custom: Record<string, any>;
}

export interface FeedsFeedResponse {
  activity_count: number;
  created_at: TimestampNS;
  description: string;
  feed: string;
  follower_count: number;
  following_count: number;
  group_id: string;
  id: string;
  member_count: number;
  name: string;
  pin_count: number;
  updated_at: TimestampNS;
  /**
   * User response object
   */
  created_by: UserResponse;
  deleted_at?: TimestampNS;
  /**
   * Who can see and follow a feed.
   */
  visibility?: FeedVisibility;
  filter_tags?: Array<string>;
  custom?: Record<string, any>;
  location?: FeedsActivityLocation;
}

export interface FeedsModerationTemplateConfigPayload {
  /**
   * Map of data type names to their content types
   */
  data_types: Record<string, string>;
  /**
   * Key of the moderation configuration to use
   */
  config_key?: string;
}

export interface FeedsNotificationComment {
  comment: string;
  id: string;
  user_id: string;
  parent_id?: string;
  attachments?: Array<Attachment>;
}

export interface FeedsNotificationContext {
  target?: FeedsNotificationTarget;
  trigger?: FeedsNotificationTrigger;
}

export interface FeedsNotificationParentActivity {
  id: string;
  text?: string;
  type?: string;
  user_id?: string;
  attachments?: Array<Attachment>;
}

export interface FeedsNotificationTarget {
  id: string;
  name?: string;
  text?: string;
  type?: string;
  user_id?: string;
  attachments?: Array<Attachment>;
  comment?: FeedsNotificationComment;
  custom?: Record<string, any>;
  parent_activity?: FeedsNotificationParentActivity;
}

export interface FeedsNotificationTrigger {
  text: string;
  type: string;
  comment?: FeedsNotificationComment;
  custom?: Record<string, any>;
}

export interface FeedsPolicyConfig {
  max_age_hours: number;
  feed_groups?: Array<string>;
  /**
   * Activities must match every condition to be deleted.
   */
  filter_conditions?: Record<string, any>;
}

export interface FeedsPreferences {
  /**
   * Push notification preference for comments on user's activities. One of: all, none
   */
  comment?: 'all' | 'none';
  /**
   * Push notification preference for mentions in comments. One of: all, none
   */
  comment_mention?: 'all' | 'none';
  /**
   * Push notification preference for reactions on comments. One of: all, none
   */
  comment_reaction?: 'all' | 'none';
  /**
   * Push notification preference for replies to comments. One of: all, none
   */
  comment_reply?: 'all' | 'none';
  /**
   * Push notification preference for new followers. One of: all, none
   */
  follow?: 'all' | 'none';
  /**
   * Push notification preference for mentions in activities. One of: all, none
   */
  mention?: 'all' | 'none';
  /**
   * Push notification preference for reactions on user's activities or comments. One of: all, none
   */
  reaction?: 'all' | 'none';
  /**
   * Push notification preferences for custom activity types. Map of activity type to preference (all or none)
   */
  custom_activity_types?: Record<string, string>;
}

export interface FeedsPreferencesResponse {
  comment?: string;
  comment_mention?: string;
  comment_reaction?: string;
  comment_reply?: string;
  follow?: string;
  mention?: string;
  reaction?: string;
  custom_activity_types?: Record<string, string>;
}

export interface FeedsReactionGroupResponse {
  count: number;
  first_reaction_at: TimestampNS;
  last_reaction_at: TimestampNS;
}

export interface FeedsReactionResponse {
  activity_id: string;
  created_at: TimestampNS;
  type: string;
  updated_at: TimestampNS;
  /**
   * User response object
   */
  user: UserResponse;
  comment_id?: string;
  custom?: Record<string, any>;
}

export interface FeedsRetentionPolicy {
  app_pk: number;
  enabled_at: TimestampNS;
  policy: string;
  config: FeedsPolicyConfig;
}

export interface FeedsRetentionRunResponse {
  app_pk: number;
  date: string;
  policy: string;
  stats: RunStats;
}

export interface FeedsShareResponse {
  activity_id: string;
  created_at: TimestampNS;
  /**
   * User response object
   */
  user: UserResponse;
}

export interface FeedsV3ActivityResponse {
  bookmark_count: number;
  comment_count: number;
  created_at: TimestampNS;
  hidden: boolean;
  id: string;
  popularity: number;
  preview: boolean;
  reaction_count: number;
  /**
   * Who is allowed to reply to an activity.
   */
  restrict_replies: RestrictReplies;
  score: number;
  share_count: number;
  type: string;
  updated_at: TimestampNS;
  /**
   * Who can see an activity.
   */
  visibility: ActivityVisibility;
  attachments: Array<Attachment>;
  comments: Array<FeedsV3CommentResponse>;
  feeds: Array<string>;
  filter_tags: Array<string>;
  interest_tags: Array<string>;
  latest_reactions: Array<FeedsReactionResponse>;
  mentioned_users: Array<UserResponse>;
  own_bookmarks: Array<FeedsBookmarkResponse>;
  own_reactions: Array<FeedsReactionResponse>;
  collections: Record<string, FeedsEnrichedCollectionResponse>;
  custom: Record<string, any>;
  reaction_groups: Record<string, FeedsReactionGroupResponse>;
  search_data: Record<string, any>;
  /**
   * User response object
   */
  user: UserResponse;
  deleted_at?: TimestampNS;
  edited_at?: TimestampNS;
  expires_at?: TimestampNS;
  friend_reaction_count?: number;
  is_read?: boolean;
  is_seen?: boolean;
  is_watched?: boolean;
  moderation_action?: string;
  selector_source?: string;
  text?: string;
  visibility_tag?: string;
  friend_reactions?: Array<FeedsReactionResponse>;
  latest_shares?: Array<FeedsShareResponse>;
  current_feed?: FeedsFeedResponse;
  i18n?: Record<string, string>;
  location?: FeedsActivityLocation;
  metrics?: Record<string, number>;
  moderation?: ModerationV2Response;
  notification_context?: FeedsNotificationContext;
  parent?: FeedsV3ActivityResponse;
  poll?: PollResponseData;
  score_vars?: Record<string, any>;
}

export interface FeedsV3CommentResponse {
  bookmark_count: number;
  confidence_score: number;
  created_at: TimestampNS;
  downvote_count: number;
  hidden: boolean;
  id: string;
  object_id: string;
  object_type: string;
  reaction_count: number;
  reply_count: number;
  score: number;
  /**
   * Moderation status of a comment.
   */
  status: CommentStatus;
  updated_at: TimestampNS;
  upvote_count: number;
  mentioned_users: Array<UserResponse>;
  own_reactions: Array<FeedsReactionResponse>;
  /**
   * User response object
   */
  user: UserResponse;
  controversy_score?: number;
  deleted_at?: TimestampNS;
  edited_at?: TimestampNS;
  parent_id?: string;
  text?: string;
  attachments?: Array<Attachment>;
  latest_reactions?: Array<FeedsReactionResponse>;
  custom?: Record<string, any>;
  i18n?: Record<string, string>;
  moderation?: ModerationV2Response;
  reaction_groups?: Record<string, FeedsReactionGroupResponse>;
}

export interface Field {
  short: boolean;
  title: string;
  value: string;
}

export interface FileUploadConfig {
  size_limit: number;
  allowed_file_extensions?: Array<string>;
  allowed_mime_types?: Array<string>;
  blocked_file_extensions?: Array<string>;
  blocked_mime_types?: Array<string>;
}

export interface FileUploadRequest {
  /**
   * file field
   */
  file?: string;
  user?: OnlyUserID;
}

export interface FileUploadResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * URL to the uploaded asset. Should be used to put to `asset_url` attachment field
   */
  file?: string;
  /**
   * URL of the file thumbnail for supported file formats. Should be put to `thumb_url` attachment field
   */
  thumb_url?: string;
}

export interface FilterConfigResponse {
  /**
   * LLM moderation labels available as filter values
   */
  llm_labels: Array<string>;
  /**
   * AI image moderation labels available as filter values. Reflects the app's effective image taxonomy: custom Bodyguard taxonomy when enabled, otherwise the standard L1 label set.
   */
  ai_image_labels?: Array<string>;
  /**
   * Labels the image OCR pipeline can flag, available as filter values on the `label` field under the ai_image category. The app's LLM labels when LLM configurability is enabled, otherwise the AI text labels. OCR and image-classification labels share the `label` field, so a name present in both matches either.
   */
  ai_image_ocr_labels?: Array<string>;
  /**
   * AI text moderation labels available as filter values
   */
  ai_text_labels?: Array<string>;
  /**
   * Moderation config keys present in the queue, available as filter values
   */
  config_keys?: Array<string>;
  /**
   * The moderation_payload.custom keys the app has configured as review-queue filter chips (via moderation_dashboard_preferences.filterable_custom_keys). Discovery hint for the dashboard only — the filter accepts any custom key regardless of this list.
   */
  filterable_custom_keys?: Array<string>;
  /**
   * Names of the app's moderation rules, available as filter values on the `label` field when filtering rule-flagged content. Includes disabled rules, since items flagged before a rule was turned off still carry its name; excludes deleted ones. Scoped to the caller's teams on a multi-tenant app. Capped at 30 names, ordered by name, so an app above that cap is listed partially.
   */
  rule_names?: Array<string>;
  /**
   * AI image moderation labels available as filter values, as a map of L1 label to its L2 sub-labels. Reflects the app's effective image taxonomy: custom Bodyguard taxonomy when enabled, otherwise the standard catalogue of the org's enabled image providers.
   */
  ai_image_taxonomy?: Record<string, Array<string>>;
}

export interface FirebaseConfig {
  apn_template?: string;
  credentials_json?: string;
  data_template?: string;
  disabled?: boolean;
  notification_template?: string;
  server_key?: string;
}

export interface FirebaseConfigFields {
  enabled: boolean;
  apn_template?: string;
  credentials_json?: string;
  data_template?: string;
  notification_template?: string;
  server_key?: string;
}

export interface FlagCountRuleParameters {
  threshold?: number;
}

export interface FlagDetails {
  original_text: string;
  automod?: AutomodDetailsResponse;
}

export interface FlagDetailsResponse {
  original_text: string;
  automod?: AutomodDetailsResponse;
  extra?: Record<string, any>;
}

export interface FlagFeedbackResponse {
  created_at: TimestampNS;
  message_id: string;
  labels: Array<LabelResponse>;
}

export interface FlagItemResponse {
  duration: string;
  /**
   * Unique identifier of the created moderation item
   */
  item_id: string;
}

export interface FlagMessageDetailsResponse {
  pin_changed?: boolean;
  should_enrich?: boolean;
  skip_push?: boolean;
  updated_by_id?: string;
}

export interface FlagRequest {
  /**
   * Unique identifier of the entity being flagged
   */
  entity_id: string;
  /**
   * Type of entity being flagged (e.g., message, user)
   */
  entity_type: string;
  /**
   * ID of the user who created the flagged entity
   */
  entity_creator_id?: string;
  /**
   * Optional explanation for why the content is being flagged
   */
  reason?: string;
  user_id?: string;
  /**
   * Additional metadata about the flag
   */
  custom?: Record<string, any>;
  moderation_payload?: ModerationPayload;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface FlagResponse {
  created_at: TimestampNS;
  created_by_automod: boolean;
  updated_at: TimestampNS;
  approved_at?: TimestampNS;
  reason?: string;
  rejected_at?: TimestampNS;
  reviewed_at?: TimestampNS;
  reviewed_by?: string;
  target_message_id?: string;
  custom?: Record<string, any>;
  details?: FlagDetails;
  /**
   * Represents any chat message
   */
  target_message?: MessageResponse;
  /**
   * User response object
   */
  target_user?: UserResponse;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface FlagUpdatedEvent {
  created_at: TimestampNS;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
  /**
   * User response object
   */
  created_by?: UserResponse;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface FlagUserOptions {
  reason?: string;
}

export interface FloodConfig {
  allowlist?: Array<string>;
  identical?: FloodIdenticalConfig;
  similar?: FloodSimilarConfig;
}

export interface FloodIdenticalConfig {
  action?: string;
  enabled?: boolean;
  threshold?: number;
  time_window?: string;
}

export interface FloodIdenticalRuleParameters {
  min_text_length?: number;
  threshold?: number;
  time_window?: string;
  track_across_users?: boolean;
  allowlist?: Array<string>;
}

export interface FloodSimilarConfig {
  action?: string;
  enabled?: boolean;
  similarity_distance?: number;
  threshold?: number;
  time_window?: string;
}

export interface FloodSimilarRuleParameters {
  min_text_length?: number;
  similarity_distance?: number;
  threshold?: number;
  time_window?: string;
  allowlist?: Array<string>;
}

export interface FollowBatchRequest {
  /**
   * List of follow relationships to create
   */
  follows: Array<FollowRequest>;
  /**
   * If true, the batch is queued as a background task, paced per app, and the response has empty follows and a task_id. Server-side only. Supported by the get-or-create endpoint (GetOrCreateFollows); FollowBatch rejects it. Async batches can apply out of order with other follow writes. When unset, server-side batches of at least 10 items run async for apps created on or after 2026-11-05; set false to opt out.
   */
  async?: boolean;
  /**
   * If true, auto-creates users referenced by source/target FIDs in the batch when they don't already exist. Server-side only. Defaults to false. This top-level field is the only supported batch/upsert create_users control.
   */
  create_users?: boolean;
  /**
   * If true, enriches the follow's source_feed and target_feed with own_* fields (own_follows, own_followings, own_capabilities, own_membership). Defaults to false for performance.
   */
  enrich_own_fields?: boolean;
}

export interface FollowBatchResponse {
  duration: string;
  /**
   * List of newly created follow relationships
   */
  created: Array<FollowResponse>;
  /**
   * List of current follow relationships
   */
  follows: Array<FollowResponse>;
  /**
   * ID of the background task when the batch ran async
   */
  task_id?: string;
}

export interface FollowCreatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  custom: Record<string, any>;
  follow: FollowResponse;
  /**
   * The type of event: "feeds.follow.created" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
}

export interface FollowDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  custom: Record<string, any>;
  follow: FollowResponse;
  /**
   * The type of event: "feeds.follow.deleted" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
}

export type FollowPushPreference = 'all' | 'none';

export interface FollowRequest {
  /**
   * Fully qualified ID of the source feed
   */
  source: string;
  /**
   * Fully qualified ID of the target feed
   */
  target: string;
  /**
   * Only activities created at or after this time are copied from the target feed when the follow is first materialized. An older activity that is later restored, re-tagged, given a new visibility or added to the target feed can still appear. Combined with activity_copy_limit, the later bound wins. Must be after 1970-01-01T00:00:00Z and not in the future. Applies to new follows only.
   */
  activity_copy_after?: Date | string;
  /**
   * Maximum number of historical activities to copy from the target feed when the follow is first materialized. Not set = unlimited (default). 0 = copy nothing. Range: 0-1000.
   */
  activity_copy_limit?: number;
  /**
   * @deprecated
   * Whether to copy custom data to the notification activity (only applies when create_notification_activity is true) Deprecated: use notification_context.trigger.custom and notification_context.target.custom instead
   */
  copy_custom_to_notification?: boolean;
  /**
   * Whether to create a notification activity for this follow
   */
  create_notification_activity?: boolean;
  /**
   * If true, auto-creates users referenced by the source and target FIDs when they don't already exist. Server-side only. Defaults to false. Use directly on single follow endpoints (Follow, GetOrCreateFollow). On batch endpoints (FollowBatch, GetOrCreateFollows), use the top-level create_users field; per-item follows[i].create_users is rejected.
   */
  create_users?: boolean;
  /**
   * If true, enriches the follow's source_feed and target_feed with own_* fields (own_follows, own_followings, own_capabilities, own_membership). Defaults to false for performance.
   */
  enrich_own_fields?: boolean;
  /**
   * Push preference for the follow relationship
   */
  push_preference?: FollowPushPreference;
  /**
   * Whether to skip push for this follow
   */
  skip_push?: boolean;
  /**
   * Status of the follow relationship. One of: accepted, pending, rejected
   */
  status?: FollowStatus;
  /**
   * Custom data for the follow relationship
   */
  custom?: Record<string, any>;
}

export interface FollowResponse {
  /**
   * When the follow relationship was created
   */
  created_at: TimestampNS;
  /**
   * Role of the follower (source user) in the follow relationship, as stored. A reserved name, or a role your app no longer defines, is reported as stored but evaluated as 'feed_follower'.
   */
  follower_role: string;
  /**
   * Push preference for notifications. One of: all, none
   */
  push_preference: FollowPushPreference;
  /**
   * Status of the follow relationship. One of: accepted, pending, rejected
   */
  status: FollowStatus;
  /**
   * When the follow relationship was last updated
   */
  updated_at: TimestampNS;
  source_feed: FeedResponse;
  target_feed: FeedResponse;
  /**
   * When the follow request was accepted
   */
  request_accepted_at?: TimestampNS;
  /**
   * When the follow request was rejected
   */
  request_rejected_at?: TimestampNS;
  /**
   * Custom data for the follow relationship
   */
  custom?: Record<string, any>;
}

export type FollowStatus = 'accepted' | 'pending' | 'rejected';

export interface FollowUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  fid: string;
  custom: Record<string, any>;
  follow: FollowResponse;
  /**
   * The type of event: "feeds.follow.updated" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
}

export interface ForYouConfig {
  /**
   * Counts engagement per feed view and experiment. Requires enabled and a plan with activity metrics
   */
  analytics?: boolean;
  /**
   * Turns For You ranking on. Groups: only the non-aggregated 'foryou' group. Views: applies only when read on that group
   */
  enabled?: boolean;
  /**
   * Name of a registered ranking preset that stands in for 'score' when score is empty. One of: for_you_v2, hot
   */
  preset?: string;
  /**
   * Tracks trending tags and turns on the topic_trend ranking variable (0-1, the highest trend over a post's interest tags). Requires enabled
   */
  trending?: boolean;
  dwell?: ForYouDwellConfig;
  experiment?: ForYouExperimentConfig;
  exploration?: ForYouExplorationConfig;
}

export interface ForYouDwellConfig {
  /**
   * Keeps each user's long dwells. Requires for_you.enabled and a plan with activity metrics
   */
  enabled?: boolean;
  /**
   * Minimum dwell_ms that counts as a long dwell. 1000 to 60000, defaults to 5000
   */
  threshold_ms?: number;
}

export interface ForYouExperimentConfig {
  /**
   * Experiment identifier, 1 to 64 letters, digits, dashes or underscores
   */
  id?: string;
  /**
   * 2 to 4 feed views with distinct ids; weights are percents summing to 100
   */
  variants?: Array<ForYouExperimentVariant>;
}

export interface ForYouExperimentVariant {
  /**
   * ID of an existing feed view
   */
  view?: string;
  /**
   * Share of users in percent, 1 to 100
   */
  weight?: number;
}

export interface ForYouExplorationConfig {
  /**
   * Turns the exploration slot on. Requires for_you.enabled and a plan with activity metrics
   */
  enabled?: boolean;
  /**
   * 1-based position in the ranked list that receives the exploration activity. 1 to 100, defaults to 15
   */
  slot?: number;
}

export interface ForkChannelRequest {
  /**
   * ID of the top-level message to fork at. The fork copies the visible messages created up to it, itself included, and their replies up to it. Fork only at a message the agent has finished writing: a message still being streamed is copied as it is at the time of the fork
   */
  message_id: string;
  /**
   * The channel a fork creates
   */
  channel: ForkChannelTarget;
  /**
   * When true, the copied messages carry no attachments. By default attachments are copied
   */
  exclude_attachments?: boolean;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface ForkChannelResponse {
  duration: string;
  /**
   * List of channel members
   */
  members: Array<ChannelMemberResponse>;
  /**
   * List of channel messages
   */
  messages: Array<MessageResponse>;
  /**
   * List of pinned messages in the channel
   */
  pinned_messages: Array<MessageResponse>;
  threads: Array<ThreadStateResponse>;
  /**
   * A fork of an agent channel
   */
  fork: ChannelForkResponse;
  /**
   * Milliseconds until the current user's slow mode cool down period ends. Only set on client-side get or create channel and get channel requests while the user is under cool down
   */
  cooldown_remaining_ms?: number;
  /**
   * Whether this channel is hidden or not
   */
  hidden?: boolean;
  /**
   * Messages before this date are hidden from the user
   */
  hide_messages_before?: TimestampNS;
  /**
   * Number of channel watchers
   */
  watcher_count?: number;
  /**
   * Active live locations in the channel
   */
  active_live_locations?: Array<SharedLocationResponseData>;
  /**
   * Pending messages that this user has sent
   */
  pending_messages?: Array<PendingMessageResponse>;
  /**
   * List of read states
   */
  read?: Array<ReadStateResponse>;
  /**
   * The caller's own scheduled, sending and failed messages in this channel. Set only by a client-side GetOrCreateChannel or QueryChannels with include_scheduled_messages; absent when not requested or not known, in which case use the scheduled messages query
   */
  scheduled_messages?: Array<ScheduledMessageResponse>;
  /**
   * List of user who is watching the channel
   */
  watchers?: Array<UserResponse>;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  draft?: DraftResponse;
  membership?: ChannelMemberResponse;
  /**
   * The push preference details.
   */
  push_preferences?: ChannelPushPreferencesResponse;
}

export interface ForkChannelTarget {
  /**
   * ID of the new agent channel
   */
  id: string;
  /**
   * Members of the new channel. Defaults to the source channel's members
   */
  members?: Array<ChannelMemberRequest>;
  data?: ChannelInput;
}

export interface ForkMessageIDsRequest {
  /**
   * IDs of messages of the source channel, up to 1000
   */
  source_message_ids: Array<string>;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface ForkMessageIDsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Maps each given source message ID the fork holds a copy of to the copy's ID. IDs the fork holds no copy of are left out
   */
  message_id_map: Record<string, string>;
}

export interface FrameRecordSettings {
  capture_interval_in_seconds: number;
  /**
   * Whether a call feature is available, disabled, or turned on automatically.
   */
  mode: FeatureActivationMode;
  quality?: string;
}

export interface FrameRecordingResponse {
  status: string;
}

export interface FrameRecordingSettingsRequest {
  capture_interval_in_seconds: number;
  /**
   * Whether a call feature is available, disabled, or turned on automatically.
   */
  mode: FeatureActivationMode;
  quality?: '360p' | '480p' | '720p' | '1080p' | '1440p';
}

export interface FrameRecordingSettingsResponse {
  capture_interval_in_seconds: number;
  /**
   * Whether a call feature is available, disabled, or turned on automatically.
   */
  mode: FeatureActivationMode;
  quality?: string;
}

export type FriendReactionType = 'following' | 'mutual';

export interface FriendReactionsOptions {
  /**
   * Default: false. When true, fetches friend reactions for activities.
   */
  enabled?: boolean;
  /**
   * Default: 3, Max: 10. The maximum number of friend reactions to return per activity.
   */
  limit?: number;
  /**
   * Default: 'following'. The type of friend relationship to use. 'following' = users you follow, 'mutual' = users with mutual follows. One of: following, mutual
   */
  type?: FriendReactionType;
}

export interface FullUserResponse {
  banned: boolean;
  created_at: TimestampNS;
  id: string;
  invisible: boolean;
  language: string;
  online: boolean;
  role: string;
  shadow_banned: boolean;
  total_unread_count: number;
  unread_channels: number;
  /**
   * @deprecated
   * Deprecated: Use total_unread_count instead.
   */
  unread_count: number;
  unread_threads: number;
  updated_at: TimestampNS;
  blocked_user_ids: Array<string>;
  channel_mutes: Array<ChannelMute>;
  devices: Array<DeviceResponse>;
  mutes: Array<UserMuteResponse>;
  teams: Array<string>;
  custom: Record<string, any>;
  avg_response_time?: number;
  ban_expires?: TimestampNS;
  bypass_moderation?: boolean;
  deactivated_at?: TimestampNS;
  deleted_at?: TimestampNS;
  image?: string;
  last_active?: TimestampNS;
  name?: string;
  revoke_tokens_issued_before?: TimestampNS;
  latest_hidden_channels?: Array<string>;
  /**
   * The privacy settings of the user.
   */
  privacy_settings?: PrivacySettingsResponse;
  teams_role?: Record<string, string>;
}

export interface FutureChannelBanResponse {
  created_at: TimestampNS;
  expires?: TimestampNS;
  reason?: string;
  shadow?: boolean;
  /**
   * User response object
   */
  banned_by?: UserResponse;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface GeofenceResponse {
  name: string;
  description?: string;
  type?: string;
  country_codes?: Array<string>;
}

export interface GeofenceSettings {
  names: Array<string>;
}

export interface GeofenceSettingsRequest {
  names?: Array<string>;
}

export interface GeofenceSettingsResponse {
  names: Array<string>;
}

export interface GetActionConfigResponse {
  duration: string;
  /**
   * Moderation action configs grouped by entity type, sorted by order ascending
   */
  action_config: Record<string, Array<ModerationActionConfigResponse>>;
}

export interface GetActiveCallsStatusResponse {
  duration: string;
  /**
   * End time of the status period
   */
  end_time: TimestampNS;
  /**
   * Start time of the status period
   */
  start_time: TimestampNS;
  metrics?: ActiveCallsMetrics;
  summary?: ActiveCallsSummary;
}

export interface GetActivityResponse {
  duration: string;
  activity: ActivityResponse;
}

export interface GetAgentReviewStatusResponse {
  /**
   * Actions Nora took in the last 7 days
   */
  applied: number;
  /**
   * Label reviews in the last 7 days that Nora would have let through
   */
  clean: number;
  duration: string;
  /**
   * Items Nora escalated in the last 7 days
   */
  escalated: number;
  /**
   * Reviews that failed permanently in the last 7 UTC days
   */
  failed: number;
  /**
   * Queue and call-fire reviews in the last 7 days that Nora called a false positive
   */
  false_positive: number;
  /**
   * Label reviews in the last 7 days that Nora called missed harm
   */
  missed_harm: number;
  /**
   * Distinct queue items Nora flagged from unflagged messages in the last 7 UTC days
   */
  possible_false_negatives: number;
  /**
   * Reviews that finished in the last 7 days
   */
  reviewed: number;
  /**
   * Reviews skipped without a verdict in the last 7 UTC days
   */
  skipped: number;
  /**
   * Queue and call-fire reviews in the last 7 days that Nora was not sure about
   */
  uncertain: number;
  /**
   * Queue and call-fire reviews in the last 7 days that Nora confirmed
   */
  violation: number;
  /**
   * Why the latest review failed. Absent unless that review failed
   */
  last_error?: string;
  /**
   * Reviewed per agent_review task, one entry per task type. Absent while the agent reviewer is off
   */
  tasks?: Array<AgentReviewTaskStatusResponse>;
  review_agreement?: AgentReviewAgreementResponse;
}

export interface GetAppealResponse {
  duration: string;
  item?: AppealItemResponse;
}

export interface GetApplicationResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * A type representing the app settings.
   */
  app: AppResponseFields;
}

export interface GetBlockListResponse {
  duration: string;
  /**
   * Block list contains restricted words
   */
  blocklist?: BlockListResponse;
}

export interface GetBlockedUsersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Blocked users on this page, oldest block first
   */
  blocks: Array<BlockedUserResponse>;
  /**
   * Cursor for the next page. Absent on the last page
   */
  next?: string;
}

export interface GetCallParticipantSessionMetricsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  is_publisher?: boolean;
  is_subscriber?: boolean;
  joined_at?: TimestampNS;
  publisher_type?: string;
  user_id?: string;
  user_session_id?: string;
  published_tracks?: Array<PublishedTrackMetrics>;
  client?: SessionClient;
}

export interface GetCallReportResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  session_id: string;
  report: ReportResponse;
  video_reactions?: Array<VideoReactionsResponse>;
  chat_activity?: ChatActivityStatsResponse;
  digest?: BroadcastDigest;
  session?: CallSessionResponse;
}

export interface GetCallResponse {
  duration: string;
  members: Array<MemberResponse>;
  own_capabilities: Array<OwnCapability>;
  /**
   * Represents a call
   */
  call: CallResponse;
}

export interface GetCallSessionParticipantStatsDetailsResponse {
  call_id: string;
  call_session_id: string;
  call_type: string;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  user_id: string;
  user_session_id: string;
  publisher?: ParticipantSeriesPublisherStats;
  subscriber?: ParticipantSeriesSubscriberStats;
  timeframe?: ParticipantSeriesTimeframe;
  user?: ParticipantSeriesUserStats;
}

export interface GetCallTypeResponse {
  created_at: TimestampNS;
  duration: string;
  name: string;
  updated_at: TimestampNS;
  grants: Record<string, Array<string>>;
  notification_settings: NotificationSettingsResponse;
  settings: CallSettingsResponse;
  external_storage?: string;
}

export interface GetCampaignResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  campaign?: CampaignResponse;
  users?: PagerResponse;
}

export interface GetChannelTypeResponse {
  /**
   * Automod level applied to a channel type.
   */
  automod: AutomodMode;
  /**
   * What automod or a blocklist does when it matches.
   */
  automod_behavior: ChannelModerationBehavior;
  connect_events: boolean;
  count_messages: boolean;
  created_at: TimestampNS;
  custom_events: boolean;
  delivery_events: boolean;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  mark_messages_pending: boolean;
  max_message_length: number;
  message_delete_window: number;
  message_edit_window: number;
  message_retention: string;
  mutes: boolean;
  name: string;
  polls: boolean;
  push_notifications: boolean;
  quotes: boolean;
  reactions: boolean;
  read_events: boolean;
  reminders: boolean;
  replies: boolean;
  search: boolean;
  shared_locations: boolean;
  skip_last_msg_update_for_system_msgs: boolean;
  typing_events: boolean;
  updated_at: TimestampNS;
  uploads: boolean;
  url_enrichment: boolean;
  user_message_reminders: boolean;
  voice_transcription: boolean;
  commands: Array<Command>;
  permissions: Array<PolicyRequest>;
  grants: Record<string, Array<string>>;
  blocklist?: string;
  /**
   * What automod or a blocklist does when it matches.
   */
  blocklist_behavior?: ChannelModerationBehavior;
  partition_size?: number;
  partition_ttl?: string;
  /**
   * Sets the push notification level for a channel type
   */
  push_level?: PushLevel;
  allowed_flag_reasons?: Array<string>;
  blocklists?: Array<BlockListOptions>;
  mark_types?: Array<string>;
  /**
   * Auto translation settings. Unset fields take the default on a channel type and keep the channel type's value in config overrides.
   */
  auto_translation?: AutoTranslationConfig;
  /**
   * Sets thresholds for AI moderation
   */
  automod_thresholds?: Thresholds;
  chat_preferences?: ChatPreferences;
}

export interface GetCommandResponse {
  args: string;
  description: string;
  duration: string;
  name: string;
  set: string;
  created_at?: TimestampNS;
  updated_at?: TimestampNS;
}

export interface GetCommentRepliesResponse {
  duration: string;
  /**
   * Sort order used for the replies (first, last, top, best, controversial)
   */
  sort: string;
  /**
   * Threaded listing of replies to the comment
   */
  comments: Array<ThreadedCommentResponse>;
  next?: string;
  prev?: string;
}

export interface GetCommentResponse {
  duration: string;
  comment: CommentResponse;
}

export interface GetCommentsResponse {
  /**
   * Total number of comments on the object, including replies at every depth
   */
  comment_count: number;
  duration: string;
  /**
   * Sort order used for the comments (first, last, top, best, controversial, popular, mutuals)
   */
  sort: string;
  /**
   * Threaded listing for the activity
   */
  comments: Array<ThreadedCommentResponse>;
  next?: string;
  prev?: string;
  /**
   * Number of comments directly on the object, excluding replies. Independent of depth, replies_limit and id_around, and not adjusted per viewer. Only present when include_top_level_comment_count is set
   */
  top_level_comment_count?: number;
}

export interface GetConfigResponse {
  duration: string;
  config?: ConfigResponse;
}

export interface GetConfigVersionResponse {
  duration: string;
  version: ConfigVersionResponse;
  config?: ConfigResponse;
}

export interface GetCustomPermissionResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  permission: Permission;
}

export interface GetDailyDigestResponse {
  date: string;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  status: string;
  generated_at?: string;
  retry_after?: number;
  revision?: number;
  schema_version?: string;
  broadcasts?: Array<BroadcastDigest>;
  call_sessions?: Array<DailyDigestCallSessionSummary>;
  digest_kinds?: Array<string>;
  broadcast_rollup?: BroadcastDailyRollup;
}

export interface GetDraftResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  draft: DraftResponse;
}

export interface GetEdgesResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  edges: Array<EdgeResponse>;
}

export interface GetExternalStorageAWSS3Response {
  bucket: string;
  region: string;
  role_arn: string;
  path_prefix?: string;
}

export interface GetExternalStorageGCSResponse {
  bucket: string;
  credentials_set: boolean;
  path_prefix?: string;
}

export interface GetExternalStorageResponse {
  created_at: TimestampNS;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  type: string;
  updated_at: TimestampNS;
  aws_s3?: GetExternalStorageAWSS3Response;
  gcs?: GetExternalStorageGCSResponse;
}

export interface GetFeedCountsResponse {
  /**
   * Number of activities in the feed
   */
  activity_count: number;
  /**
   * Total number of comments on those activities, including nested replies
   */
  comment_count: number;
  duration: string;
  /**
   * Sum of activity_count and comment_count
   */
  total_count: number;
  /**
   * Number of activities in the feed the user can see: shadowed activities are excluded, except the user's own (activity_count includes them all). Only returned when the request sets include_visible_activity_count.
   */
  visible_activity_count?: number;
}

export interface GetFeedGroupResponse {
  duration: string;
  feed_group: FeedGroupResponse;
}

export interface GetFeedViewResponse {
  duration: string;
  feed_view: FeedViewResponse;
}

export interface GetFeedVisibilityResponse {
  duration: string;
  feed_visibility: FeedVisibilityResponse;
}

export interface GetFeedsRateLimitsResponse {
  duration: string;
  /**
   * Rate limits for Android platform (endpoint name -> limit info)
   */
  android?: Record<string, LimitInfoResponse>;
  /**
   * Rate limits for iOS platform (endpoint name -> limit info)
   */
  ios?: Record<string, LimitInfoResponse>;
  /**
   * Rate limits for server-side platform (endpoint name -> limit info)
   */
  server_side?: Record<string, LimitInfoResponse>;
  /**
   * Rate limits for Unity platform (endpoint name -> limit info)
   */
  unity?: Record<string, LimitInfoResponse>;
  /**
   * Rate limits for Unity console platform (endpoint name -> limit info)
   */
  unity_console?: Record<string, LimitInfoResponse>;
  /**
   * Rate limits for Unity desktop platform (endpoint name -> limit info)
   */
  unity_desktop?: Record<string, LimitInfoResponse>;
  /**
   * Rate limits for Web platform (endpoint name -> limit info)
   */
  web?: Record<string, LimitInfoResponse>;
}

export interface GetFeedsRetentionPolicyResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  enabled: boolean;
  policies: Array<FeedsRetentionPolicy>;
}

export interface GetFeedsRetentionPolicyRunsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions to apply to the query
   */
  filter_conditions?: Record<string, any>;
}

export interface GetFeedsRetentionPolicyRunsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  runs: Array<FeedsRetentionRunResponse>;
  next?: string;
  prev?: string;
}

export interface GetFlagCountRequest {
  /**
   * ID of the user whose content was flagged
   */
  entity_creator_id: string;
  /**
   * Optional entity type filter (e.g., stream:chat:v1:message, stream:user)
   */
  entity_type?: string;
}

export interface GetFlagCountResponse {
  /**
   * Total number of flags against the specified user's content
   */
  count: number;
  duration: string;
}

export interface GetFollowSuggestionsResponse {
  duration: string;
  /**
   * List of suggested feeds to follow
   */
  suggestions: Array<FeedSuggestionResponse>;
  algorithm_used?: string;
}

export interface GetHistoryWindowTeamsResponse {
  /**
   * History window, in hours, of every team without full history; 0 is full history
   */
  default_window_hours: number;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Teams with full history
   */
  teams: Array<HistoryWindowTeam>;
}

export interface GetHookEventsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  events: Array<HookEvents>;
}

export interface GetImportResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  import_task?: ImportTask;
}

export interface GetImportV2TaskResponse {
  app_pk: number;
  created_at: TimestampNS;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  id: string;
  product: string;
  state: number;
  updated_at: TimestampNS;
  settings: ImportV2TaskSettings;
  validation_errors?: Array<ImportV2FileValidationErrors>;
  result?: Record<string, any>;
}

export interface GetIngressStreamKeyResponse {
  duration: string;
  /**
   * The app's ingest URL, pasted into the encoder's Server field
   */
  ingest_url: string;
  /**
   * The stream key's secret, pasted into the encoder's Stream Key field
   */
  secret: string;
  /**
   * A stream key for the static RTMP ingest URL. The secret is returned only by the create and get endpoints
   */
  stream_key: IngressStreamKeyResponse;
}

export interface GetManyMessagesResponse {
  duration: string;
  /**
   * List of messages
   */
  messages: Array<MessageResponse>;
}

export interface GetMessageResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Represents any chat message
   */
  message: MessageWithChannelResponse;
  pending_message_metadata?: Record<string, string>;
}

export interface GetModerationRuleResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  rule?: ModerationRuleV2Response;
}

export interface GetNotificationStatusResponse {
  duration: string;
  /**
   * Number of unread activities or groups
   */
  unread: number;
  /**
   * Number of unseen activities or groups
   */
  unseen: number;
  /**
   * When the feed was last marked read
   */
  last_read_at?: TimestampNS;
  /**
   * When the feed was last marked seen
   */
  last_seen_at?: TimestampNS;
}

export interface GetOGResponse {
  duration: string;
  custom: Record<string, any>;
  /**
   * URL of detected video or audio
   */
  asset_url?: string;
  author_icon?: string;
  /**
   * og:site
   */
  author_link?: string;
  /**
   * og:site_name
   */
  author_name?: string;
  color?: string;
  fallback?: string;
  footer?: string;
  footer_icon?: string;
  /**
   * URL of detected image
   */
  image_url?: string;
  /**
   * extracted url from the text
   */
  og_scrape_url?: string;
  original_height?: number;
  original_width?: number;
  pretext?: string;
  /**
   * og:description
   */
  text?: string;
  /**
   * URL of detected thumb image
   */
  thumb_url?: string;
  /**
   * og:title
   */
  title?: string;
  /**
   * og:url
   */
  title_link?: string;
  /**
   * Attachment type, could be empty, image, audio or video
   */
  type?: string;
  actions?: Array<Action>;
  fields?: Array<Field>;
  giphy?: Images;
  voice_transcript?: AttachmentTranscriptResponse;
}

export interface GetOrCreateCallRequest {
  members_limit?: number;
  /**
   * if provided it sends a notification event to the members for this call
   */
  notify?: boolean;
  /**
   * if provided it sends a ring event to the members for this call
   */
  ring?: boolean;
  video?: boolean;
  /**
   * CallRequest is the payload for creating a call.
   */
  data?: CallRequest;
}

export interface GetOrCreateCallResponse {
  created: boolean;
  duration: string;
  members: Array<MemberResponse>;
  own_capabilities: Array<OwnCapability>;
  /**
   * Represents a call
   */
  call: CallResponse;
  /**
   * The ring this request sent, when it had ring: true and a ring went out. Send it back as ring_id on join, accept and reject
   */
  ring_id?: string;
}

export interface GetOrCreateChannelDefaults {
  /**
   * Resolved defaults for a nested pagination object.
   */
  members: PagerDefaults;
  /**
   * Resolved defaults for a nested pagination object.
   */
  messages: PagerDefaults;
}

export interface GetOrCreateFeedGroupRequest {
  /**
   * Role new followers of feeds in this group are given. Either a built-in (feed_follower, feed_member_viewer) or any role your app has defined. Empty means feed_follower. Applied when the follow is accepted, so a follow that starts pending picks it up on approval
   */
  default_follower_role?: string;
  /**
   * Default visibility for the feed group, can be 'public', 'visible', 'followers', 'members', or 'private'. Defaults to 'visible' if not provided.
   */
  default_visibility?: FeedVisibility;
  /**
   * Configuration for activity processors
   */
  activity_processors?: Array<ActivityProcessorConfig>;
  /**
   * Configuration for activity selectors
   */
  activity_selectors?: Array<ActivitySelectorConfig>;
  activity_filter?: ActivityFilterConfig;
  activity_marks?: ActivityMarksConfig;
  activity_processing?: ActivityProcessingConfig;
  aggregation?: AggregationConfig;
  /**
   * Custom data for the feed group
   */
  custom?: Record<string, any>;
  notification?: NotificationConfig;
  push_notification?: PushNotificationConfig;
  ranking?: RankingConfig;
  stories?: StoriesConfig;
}

export interface GetOrCreateFeedGroupResponse {
  duration: string;
  /**
   * Indicates whether the feed group was created (true) or already existed (false)
   */
  was_created: boolean;
  feed_group: FeedGroupResponse;
}

export interface GetOrCreateFeedRequest {
  id_around?: string;
  limit?: number;
  next?: string;
  overwrite_interest_weights?: boolean;
  prev?: string;
  /**
   * Default: false. When true, a missing feed returns 404 instead of being created. Cannot be combined with data.
   */
  skip_feed_creation?: boolean;
  user_id?: string;
  view?: string;
  watch?: boolean;
  /**
   * Feature-gated; not available for all apps. Request-scoped list of actor/user IDs whose activities are filtered from this GetOrCreateFeed response only. Merged (union) into the viewing user's in-memory blocked authors for this request; never persisted to blocked_users. Max: 1000.
   */
  discard_actors?: Array<string>;
  data?: FeedInput;
  /**
   * Options to skip specific enrichments to improve performance. Default is false (enrichments are included). Setting a field to true skips that enrichment.
   */
  enrichment_options?: EnrichmentOptions;
  external_ranking?: Record<string, any>;
  filter?: Record<string, any>;
  followers_pagination?: PagerRequest;
  following_pagination?: PagerRequest;
  /**
   * Options to control fetching reactions from friends (users you follow or have mutual follows with).
   */
  friend_reactions_options?: FriendReactionsOptions;
  interest_weights?: Record<string, number>;
  member_pagination?: PagerRequest;
  /**
   * User request object
   */
  user?: UserRequest;
  viewer_location?: Location;
}

export interface GetOrCreateFeedResponse {
  created: boolean;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  activities: Array<ActivityResponse>;
  aggregated_activities: Array<AggregatedActivityResponse>;
  followers: Array<FollowResponse>;
  following: Array<FollowResponse>;
  members: Array<FeedMemberResponse>;
  pinned_activities: Array<ActivityPinResponse>;
  feed: FeedResponse;
  next?: string;
  prev?: string;
  /**
   * Signed token identifying this read. Pass it with activity metrics events to attribute them to this read. Only set on feed reads for paid plans with an authenticated user, when the app uses feed impressions (For You exploration, or a For You ranking that uses impressions_bucket) or For You engagement analytics
   */
  request_id?: string;
  /**
   * Activity selectors dropped from this read because they exceeded their time budget (see the time_budget_ms selector setting). Their activities are missing from this page, and they stay out for the rest of this pagination session. Omitted when every selector completed
   */
  degraded_selectors?: Array<string>;
  followers_pagination?: PagerResponse;
  following_pagination?: PagerResponse;
  member_pagination?: PagerResponse;
  notification_status?: NotificationStatusResponse;
  ranking_config?: RankingConfig;
}

export interface GetOrCreateFeedViewRequest {
  /**
   * Configuration for selecting activities
   */
  activity_selectors?: Array<ActivitySelectorConfig>;
  aggregation?: AggregationConfig;
  ranking?: RankingConfig;
}

export interface GetOrCreateFeedViewResponse {
  duration: string;
  /**
   * Indicates whether the feed view was newly created (true) or already existed (false)
   */
  was_created: boolean;
  feed_view: FeedViewResponse;
}

export interface GetOrCreateFollowResponse {
  /**
   * True if the follow was newly created by this request; false if it already existed
   */
  created: boolean;
  duration: string;
  follow: FollowResponse;
  /**
   * Whether a notification activity was successfully created (only set when the follow was newly created)
   */
  notification_created?: boolean;
}

export interface GetOrCreateUnfollowRequest {
  /**
   * Fully qualified ID of the source feed
   */
  source: string;
  /**
   * Fully qualified ID of the target feed
   */
  target: string;
  /**
   * Whether to delete the corresponding notification activity (default: false)
   */
  delete_notification_activity?: boolean;
  /**
   * If true, enriches the follow's source_feed and target_feed with own_* fields (own_follows, own_followings, own_capabilities, own_membership). Defaults to false for performance.
   */
  enrich_own_fields?: boolean;
  /**
   * When true, activities from the unfollowed feed will remain in the source feed's timeline (default: false)
   */
  keep_history?: boolean;
}

export interface GetOrCreateUnfollowResponse {
  /**
   * True if a follow was found and removed by this request; false if no follow existed
   */
  deleted: boolean;
  duration: string;
  follow?: FollowResponse;
}

export interface GetPinnedMessagesResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Messages
   */
  messages: Array<MessageResponse>;
}

export interface GetPredefinedFilterResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  predefined_filter?: PredefinedFilterResponse;
}

export interface GetPushTemplatesResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  templates: Array<PushTemplateResponse>;
}

export interface GetRateLimitsResponse {
  duration: string;
  /**
   * Map of endpoint rate limits for the Android platform
   */
  android?: Record<string, LimitInfoResponse>;
  budgets?: BudgetsResponse;
  /**
   * Map of endpoint rate limits for the iOS platform
   */
  ios?: Record<string, LimitInfoResponse>;
  /**
   * Map of endpoint rate limits for the server-side platform
   */
  server_side?: Record<string, LimitInfoResponse>;
  /**
   * Map of endpoint rate limits for the Unity platform
   */
  unity?: Record<string, LimitInfoResponse>;
  /**
   * Map of endpoint rate limits for the Unity console platform
   */
  unity_console?: Record<string, LimitInfoResponse>;
  /**
   * Map of endpoint rate limits for the Unity desktop platform
   */
  unity_desktop?: Record<string, LimitInfoResponse>;
  /**
   * Map of endpoint rate limits for the web platform
   */
  web?: Record<string, LimitInfoResponse>;
}

export interface GetReactionsResponse {
  duration: string;
  /**
   * List of reactions
   */
  reactions: Array<ReactionResponse>;
}

export interface GetRepliesResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  messages: Array<MessageResponse>;
}

export interface GetRetentionPolicyResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  policies: Array<RetentionPolicy>;
  channel_type_rules?: Array<ChannelTypeRuleResponse>;
  old_messages_channel_type_rules?: Array<ChannelTypeRuleResponse>;
}

export interface GetRetentionPolicyRunsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions to apply to the query
   */
  filter_conditions?: Record<string, any>;
}

export interface GetRetentionPolicyRunsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  runs: Array<RetentionRunResponse>;
  next?: string;
  prev?: string;
}

export interface GetReviewQueueItemResponse {
  duration: string;
  agent_review?: AgentReviewResponse;
  item?: ReviewQueueItemResponse;
}

export interface GetScheduledActivityResponse {
  duration: string;
  /**
   * An activity scheduled to be published at a future time
   */
  scheduled_activity: ScheduledActivityResponse;
}

export interface GetSegmentResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  segment?: SegmentResponse;
}

export interface GetSetupSessionResponse {
  duration: string;
  setup_session?: SetupSession;
}

export interface GetTaskResponse {
  created_at: TimestampNS;
  duration: string;
  /**
   * Current status of the whole operation. A task whose result reports an in-progress status of its own is returned as running until that status is terminal, so completed means the operation itself finished rather than that its first step was accepted. A result that never reaches a terminal status stops being reported as running after a fixed period and falls back to the task's own status.
   */
  status: string;
  /**
   * ID of task
   */
  task_id: string;
  updated_at: TimestampNS;
  error?: ErrorResult;
  /**
   * Result produced by task after completion. A task that does its work in stages may carry a status of its own here, describing that work rather than the task; the top-level status already accounts for it, so use that to tell whether the operation has finished.
   */
  result?: Record<string, any>;
}

export interface GetThreadResponse {
  duration: string;
  thread: ThreadStateResponse;
}

export interface GetTrendingTopicsResponse {
  duration: string;
  /**
   * Topics by descending score, then ascending tag
   */
  topics: Array<TrendingTopicResponse>;
}

export interface GetUserGroupResponse {
  duration: string;
  user_group?: UserGroupResponse;
}

export interface GetUserInterestsResponse {
  duration: string;
  /**
   * Interest tags sorted by descending weight, then manually set tags before computed ones, then descending count, then alphabetically by tag
   */
  interests: Array<InterestTagResponse>;
}

export interface GoLiveRequest {
  recording_storage_name?: string;
  start_closed_caption?: boolean;
  start_composite_recording?: boolean;
  start_hls?: boolean;
  start_individual_recording?: boolean;
  start_raw_recording?: boolean;
  start_recording?: boolean;
  start_transcription?: boolean;
  transcription_storage_name?: string;
}

export interface GoLiveResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Represents a call
   */
  call: CallResponse;
}

export interface GoogleVisionConfig {
  enabled?: boolean;
}

export interface GradeShares {
  a?: number;
  b?: number;
  c?: number;
  d?: number;
  e?: number;
  f?: number;
}

export interface GroupedChannelsBucket {
  /**
   * Channels returned for this bucket
   */
  channels: Array<ChannelStateResponseFields>;
  /**
   * Cursor for the next page of this group
   */
  next?: string;
  /**
   * Cursor for the previous page of this group
   */
  prev?: string;
  /**
   * Total unread channels matching this bucket and its filters, independent of page size
   */
  unread_channels?: number;
}

export interface GroupedChannelsGroupRequest {
  /**
   * Max channels for this group; values above 15 are capped at 15. Omitted or zero uses the request limit
   */
  limit?: number;
  /**
   * Cursor for the next page; only allowed when requesting one group
   */
  next?: string;
  /**
   * Cursor for the previous page; only allowed when requesting one group
   */
  prev?: string;
  /**
   * Optional query_timestamp $gte bound for a stored group, requiring query_timestamp sort; do not repeat its group name. For all, combine group equality/$in and date bounds with $or, or use one standalone group $ne exclusion. An empty object matches a stored group; omitted or null preserves legacy grouping.
   */
  filter_conditions?: Record<string, any>;
}

export interface GroupedQueryChannelsRequest {
  /**
   * Default max channels per group (default 10); values above 15 are capped at 15
   */
  limit?: number;
  user_id?: string;
  /**
   * Optional query_timestamp descending with NULLS LAST when enabled. Omitted sort preserves existing last_updated ordering and cursor formats
   */
  sort?: Array<SortParamRequest>;
  /**
   * Groups to return, keyed by stored group name. Each entry can define limit, next, prev, and optional filter_conditions: date bounds for stored groups; all supports combined group/date branches or one group $ne exclusion. Cursors are only allowed when requesting exactly one group. Omitted or null filters preserve legacy grouping, including all.
   */
  groups?: Record<string, GroupedChannelsGroupRequest>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface GroupedQueryChannelsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Groups keyed by the requested stored group name
   */
  groups: Record<string, GroupedChannelsBucket>;
}

export interface GroupedStatsResponse {
  name: string;
  unique: number;
}

export interface HLSSettings {
  auto_on: boolean;
  enabled: boolean;
  quality_tracks: Array<string>;
  follow_recording?: boolean;
  layout?: LayoutSettings;
}

export interface HLSSettingsRequest {
  /**
   * Quality tracks for HLS. One of: 360p, 480p, 720p, 1080p, 1440p, portrait-360x640, portrait-480x854, portrait-720x1280, portrait-1080x1920, portrait-1440x2560
   */
  quality_tracks: Array<string>;
  /**
   * Whether HLS broadcasting should start automatically
   */
  auto_on?: boolean;
  /**
   * Whether HLS broadcasting is enabled
   */
  enabled?: boolean;
  /**
   * Whether HLS is the live version of the composite recording. When true, HLS renders with the recording's layout, starts and stops with the recording (a recording started in backstage starts HLS at go live), and cannot be started or stopped on its own. Requires auto_on false, broadcasting and HLS enabled, a video recording that is not disabled, and the highest quality track matching the recording quality
   */
  follow_recording?: boolean;
  layout?: LayoutSettingsRequest;
}

export interface HLSSettingsResponse {
  auto_on: boolean;
  enabled: boolean;
  /**
   * Whether HLS is the live version of the composite recording: it renders with the recording's layout and starts and stops with the recording
   */
  follow_recording: boolean;
  quality_tracks: Array<string>;
  layout: LayoutSettingsResponse;
}

export interface HarmConfig {
  cooldown_period?: number;
  severity?: number;
  threshold?: number;
  action_sequences?: Array<ActionSequence>;
  harm_types?: Array<string>;
}

export interface HiddenRangeResponse {
  /**
   * Lower bound: the created_at of the message a rewind rewound to. Hidden only when `from_inclusive` is true
   */
  from: TimestampNS;
  /**
   * Whether a message created exactly at `from` is hidden too
   */
  from_inclusive: boolean;
  /**
   * Upper bound, always hidden: a message created after it is visible
   */
  to: TimestampNS;
}

export interface HideChannelRequest {
  /**
   * Whether to clear message history of the channel or not
   */
  clear_history?: boolean;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface HideChannelResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface HistoryWindowTeam {
  /**
   * Date/time the team was first given full history
   */
  created_at: TimestampNS;
  /**
   * The team, as set on channels and users
   */
  team: string;
  /**
   * Date/time the team was last marked
   */
  updated_at: TimestampNS;
}

export interface HookEvents {
  description: string;
  name: string;
  products: Array<string>;
}

export interface HuaweiConfig {
  disabled?: boolean;
  id?: string;
  secret?: string;
}

export interface HuaweiConfigFields {
  enabled: boolean;
  id?: string;
  secret?: string;
}

export interface IPContentCountRuleParameters {
  threshold?: number;
  time_window?: string;
}

export interface IPFlagCountRuleParameters {
  severity?: string;
  threshold?: number;
  time_window?: string;
  harm_labels?: Array<string>;
  severities?: Array<string>;
}

export interface ImageContentParameters {
  label_operator?: string;
  min_confidence?: number;
  harm_labels?: Array<string>;
}

export interface ImageData {
  frames: string;
  height: string;
  size: string;
  url: string;
  width: string;
}

export interface ImageRuleParameters {
  min_confidence?: number;
  threshold?: number;
  time_window?: string;
  harm_labels?: Array<string>;
}

export interface ImageSize {
  /**
   * Crop mode. One of: top, bottom, left, right, center
   */
  crop?: string;
  /**
   * Target image height
   */
  height?: number;
  /**
   * Resize method. One of: clip, crop, scale, fill
   */
  resize?: string;
  /**
   * Target image width
   */
  width?: number;
}

export interface ImageUploadRequest {
  file?: string;
  /**
   * field with JSON-encoded array of image size configurations
   */
  upload_sizes?: Array<ImageSize>;
  user?: OnlyUserID;
}

export interface ImageUploadResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  file?: string;
  thumb_url?: string;
  /**
   * Array of image size configurations
   */
  upload_sizes?: Array<ImageSize>;
}

export interface Images {
  fixed_height: ImageData;
  fixed_height_downsampled: ImageData;
  fixed_height_still: ImageData;
  fixed_width: ImageData;
  fixed_width_downsampled: ImageData;
  fixed_width_still: ImageData;
  original: ImageData;
}

export interface ImportBlockListRequest {
  items: Array<string>;
  chunk_size?: number;
}

export interface ImportBlockListResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  task_id: string;
}

export type ImportCustomFormat = 'root' | 'nested';

export interface ImportTask {
  created_at: TimestampNS;
  id: string;
  mode: string;
  path: string;
  state: string;
  updated_at: TimestampNS;
  history: Array<ImportTaskHistory>;
  size?: number;
}

export interface ImportTaskHistory {
  created_at: TimestampNS;
  next_state: string;
  prev_state: string;
}

export interface ImportV2FileValidationErrors {
  /**
   * Path of the file in the import source
   */
  file: string;
  /**
   * Validation of the file stopped early, or its failures were too many to summarise in full, so the file may hold more failing rows than total
   */
  stopped_early: boolean;
  /**
   * Number of failing rows recorded for the file
   */
  total: number;
  /**
   * One entry per distinct reason, in order of first failing line. At most 50 reasons are listed per import, so a file can have total > 0 and no entries
   */
  errors: Array<ImportV2ValidationError>;
}

export interface ImportV2TaskItem {
  app_pk: number;
  created_at: TimestampNS;
  id: string;
  product: string;
  state: number;
  updated_at: TimestampNS;
  settings: ImportV2TaskSettings;
  validation_errors?: Array<ImportV2FileValidationErrors>;
  result?: Record<string, any>;
}

export interface ImportV2TaskSettings {
  /**
   * How custom fields are read from imported items: root (default) takes unknown root keys as custom data, nested reads them from a custom object and is only supported for feeds imports.
   */
  custom_format?: ImportCustomFormat;
  merge_custom?: boolean;
  mode?: string;
  path?: string;
  skip_references_check?: boolean;
  use_import_time_as_op_time?: boolean;
  s3?: ImportV2TaskSettingsS3;
}

export interface ImportV2TaskSettingsS3 {
  bucket?: string;
  dir?: string;
  region?: string;
}

export interface ImportV2ValidationError {
  /**
   * Number of failures with this reason, including those not listed in lines
   */
  count: number;
  /**
   * Why the rows failed
   */
  reason: string;
  /**
   * 1-based file lines that failed with this reason, at most 100. Empty when the whole file failed
   */
  lines: Array<number>;
  /**
   * Type of the failing rows, e.g. user or activity. Empty when the whole file failed
   */
  item_type?: string;
}

export interface Incident {
  from: string;
  peak_concurrency: number;
  to: string;
  viewers_interrupted: number;
}

export interface IndividualRecordSettings {
  /**
   * Whether a call feature is available, disabled, or turned on automatically.
   */
  mode: FeatureActivationMode;
  output_types?: Array<string>;
}

export interface IndividualRecordingResponse {
  status: string;
}

export interface IndividualRecordingSettingsRequest {
  /**
   * Recording mode. One of: available, disabled, auto-on
   */
  mode: FeatureActivationMode;
  /**
   * Output types to include: audio_only, video_only, audio_video, screenshare_audio_only, screenshare_video_only, screenshare_audio_video
   */
  output_types?: Array<string>;
}

export interface IndividualRecordingSettingsResponse {
  /**
   * Whether a call feature is available, disabled, or turned on automatically.
   */
  mode: FeatureActivationMode;
  output_types?: Array<string>;
}

export interface IngressAudioEncodingOptions {
  bitrate: number;
  channels: number;
  enable_dtx: boolean;
}

export interface IngressAudioEncodingOptionsRequest {
  bitrate: number;
  channels: number;
  enable_dtx?: boolean;
}

export interface IngressAudioEncodingResponse {
  bitrate: number;
  channels: number;
  enable_dtx: boolean;
}

export interface IngressErrorEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Human-readable error message
   */
  error: string;
  /**
   * Unique identifier for the stream
   */
  ingress_stream_id: string;
  /**
   * User who was streaming
   */
  user_id: string;
  /**
   * The type of event: "ingress.error" in this case
   */
  type: string;
  /**
   * Error code
   */
  code?: string;
}

export interface IngressSettings {
  enabled: boolean;
  audio_encoding_options?: IngressAudioEncodingOptions;
  video_encoding_options?: Record<string, IngressVideoEncodingOptions>;
}

export interface IngressSettingsRequest {
  enabled?: boolean;
  audio_encoding_options?: IngressAudioEncodingOptionsRequest;
  video_encoding_options?: Record<string, IngressVideoEncodingOptionsRequest>;
}

export interface IngressSettingsResponse {
  enabled: boolean;
  audio_encoding_options?: IngressAudioEncodingResponse;
  video_encoding_options?: Record<string, IngressVideoEncodingResponse>;
}

export interface IngressSource {
  fps: number;
  height: number;
  width: number;
}

export interface IngressSourceRequest {
  fps: number;
  height: number;
  width: number;
}

export interface IngressSourceResponse {
  fps: number;
  height: number;
  width: number;
}

export interface IngressStartedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Unique identifier for this stream
   */
  ingress_stream_id: string;
  /**
   * Streaming protocol (e.g., 'rtmps', 'srt', 'rtmp', 'rtsp')
   */
  publisher_type: string;
  /**
   * User who started the stream
   */
  user_id: string;
  /**
   * The type of event: "ingress.started" in this case
   */
  type: string;
  /**
   * Client IP address
   */
  client_ip?: string;
  /**
   * Streaming client software name (e.g., 'OBS Studio')
   */
  client_name?: string;
  /**
   * Client software version
   */
  version?: string;
}

export interface IngressStoppedEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * Unique identifier for the stream
   */
  ingress_stream_id: string;
  /**
   * User who was streaming
   */
  user_id: string;
  /**
   * The type of event: "ingress.stopped" in this case
   */
  type: string;
}

export interface IngressStreamKeyRejectedEvent {
  created_at: TimestampNS;
  /**
   * Why the connection was rejected: no_binding (the stream key is not bound to a call) or call_ended (the bound call has ended; deleting a call ends it). New reasons may be added
   */
  reason: string;
  /**
   * ID of the stream key
   */
  stream_key_id: string;
  /**
   * User of the stream key
   */
  user_id: string;
  /**
   * The type of event: "ingress.stream_key.rejected" in this case
   */
  type: string;
  /**
   * The call the stream key was bound to, or null
   */
  call_cid?: string;
}

export interface IngressStreamKeyRejectionResponse {
  /**
   * When the connection was rejected
   */
  at: TimestampNS;
  /**
   * Why the connection was rejected: no_binding or call_ended. New reasons may be added
   */
  reason: string;
}

export interface IngressStreamKeyResponse {
  /**
   * Creation timestamp
   */
  created_at: TimestampNS;
  /**
   * Unique identifier of the stream key
   */
  id: string;
  /**
   * Last update timestamp
   */
  updated_at: TimestampNS;
  /**
   * User the stream joins the call as
   */
  user_id: string;
  /**
   * When the stream key was last bound
   */
  bound_at?: TimestampNS;
  /**
   * CID of the call the stream key is bound to, or null
   */
  bound_call_cid?: string;
  /**
   * When an encoder last connected with this stream key
   */
  last_used_at?: TimestampNS;
  /**
   * Last rejection of a stream key
   */
  last_rejection?: IngressStreamKeyRejectionResponse;
}

export interface IngressVideoEncodingOptions {
  layers: Array<IngressVideoLayer>;
  source?: IngressSource;
}

export interface IngressVideoEncodingOptionsRequest {
  layers: Array<IngressVideoLayerRequest>;
  source: IngressSourceRequest;
}

export interface IngressVideoEncodingResponse {
  layers: Array<IngressVideoLayerResponse>;
  source: IngressSourceResponse;
}

export interface IngressVideoLayer {
  bitrate: number;
  /**
   * The codec an ingress video layer is encoded with.
   */
  codec: VideoCodec;
  frame_rate: number;
  max_dimension: number;
  min_dimension: number;
}

export interface IngressVideoLayerRequest {
  bitrate: number;
  /**
   * The codec an ingress video layer is encoded with.
   */
  codec: VideoCodec;
  frame_rate_limit: number;
  max_dimension: number;
  min_dimension: number;
}

export interface IngressVideoLayerResponse {
  bitrate: number;
  codec: string;
  frame_rate_limit: number;
  max_dimension: number;
  min_dimension: number;
}

export interface InsertActionLogRequest {
  /**
   * Type of moderation action taken
   */
  action_type: string;
  /**
   * ID of the user who created the entity
   */
  entity_creator_id: string;
  /**
   * ID of the entity the action was taken on
   */
  entity_id: string;
  /**
   * Type of entity the action was taken on
   */
  entity_type: string;
  /**
   * Reason for the action
   */
  reason?: string;
  /**
   * Type of reporter; 'api_integration' when the action was triggered by an API integration call with no authenticated user
   */
  reporter_type?: string;
  /**
   * ID of the user who triggered the action; empty for automated actions
   */
  reporter_user_id?: string;
  /**
   * Custom metadata for the action log
   */
  custom?: Record<string, any>;
}

export interface InsertActionLogResponse {
  duration: string;
}

export interface IntentConditionInfo {
  /**
   * Whether the score reached the threshold.
   */
  passed: boolean;
  /**
   * Final (damped) score of the topic in this analysis; 0 when the topic is not defined in the policy.
   */
  score: number;
  /**
   * Minimum score (1-100) the condition requires.
   */
  threshold: number;
  /**
   * Policy intent topic label the condition references.
   */
  topic: string;
}

export interface IntentConfigRequest {
  /**
   * Topics to classify conversation text against (max 20, labels must be unique)
   */
  topics?: Array<IntentTopicRequest>;
}

export interface IntentConfigResponse {
  /**
   * Topics conversation text is classified against
   */
  topics: Array<IntentTopicResponse>;
}

export interface IntentEvaluationInfo {
  /**
   * The analyzed conversation: the channel CID for chat, the object ID for feeds.
   */
  conversation_id: string;
  /**
   * Number of conversation messages sent to the model.
   */
  message_count: number;
  /**
   * One entry per `intent_rule` condition of the rule, flat conditions first, then group conditions.
   */
  conditions: Array<IntentConditionInfo>;
  /**
   * Score (0-100) the model gave every topic in the analysis call, keyed by topic label, before message-count damping.
   */
  raw_scores: Record<string, number>;
  /**
   * Final score (0-100) of every topic after message-count damping, keyed by topic label. Conditions compare against these.
   */
  scores: Record<string, number>;
}

export interface IntentRuleParameters {
  topic: string;
  threshold?: number;
}

export interface IntentScoreResponse {
  score: number;
  topic: string;
}

export interface IntentTopicRequest {
  /**
   * Unique topic label (e.g. purchase_intent)
   */
  label: string;
  /**
   * Optional description used in the classification prompt; the label alone is used when empty
   */
  description?: string;
}

export interface IntentTopicResponse {
  /**
   * Unique topic label (e.g. purchase_intent)
   */
  label: string;
  /**
   * Optional description used in the classification prompt; the label alone is used when empty
   */
  description?: string;
}

export interface InterestTagResponse {
  /**
   * Lifetime number of distinct reacted-to activities tagged with this value, without decay; 0 for manually set tags
   */
  count: number;
  /**
   * How the tag was set: computed (from the user's reactions) or manual (through the API)
   */
  source: string;
  /**
   * The interest tag value
   */
  tag: string;
  /**
   * Ranking weight between -1.0 and 1.0. Computed tags carry a recency-decayed weight in (0, 1.0]: the user's strongest tag is 1.0 and every other a proportional share
   */
  weight: number;
}

export interface JoinCallAPIMetrics {
  failures: number;
  total: number;
  latency?: ActiveCallsLatencyStats;
}

export interface Joins {
  reason: string;
  disconnect_reasons: Record<string, number>;
  failure_stages: Record<string, number>;
  join_attempts?: number;
  join_success_rate?: number;
}

export interface KeyframeConfigRequest {
  /**
   * Stop scoring frames once one reaches the highest action the video rules can produce. The video's action is the same as scoring every frame, but its labels and per-frame results cover only the frames scored. Has no effect while a moderation rule has a video_content, video_rule or ocr_content condition, since those read the labels or text of every frame. Defaults to false
   */
  early_stop?: boolean;
  /**
   * Frames sampled per second of video for keyframe moderation. 0 or omitted uses 1.0; otherwise between 0.017 and 1.0. At most 100 frames are taken from a video, spread evenly over its length
   */
  frames_per_second?: number;
  /**
   * How sampled frames are chosen for scoring. uniform (default) scores every sampled frame; scene_change scores a sampled frame only when the scene changed, it is the first frame, or 10 s passed since the last scored frame
   */
  strategy?: 'uniform' | 'scene_change';
}

export interface KeyframeConfigResponse {
  /**
   * Stop scoring frames once one reaches the highest action the video rules can produce. The video's action is the same as scoring every frame, but its labels and per-frame results cover only the frames scored. Has no effect while a moderation rule has a video_content, video_rule or ocr_content condition, since those read the labels or text of every frame. Defaults to false
   */
  early_stop?: boolean;
  /**
   * Frames sampled per second of video for keyframe moderation. 0 or omitted uses 1.0; otherwise between 0.017 and 1.0. At most 100 frames are taken from a video, spread evenly over its length
   */
  frames_per_second?: number;
  /**
   * How sampled frames are chosen for scoring. uniform (default) scores every sampled frame; scene_change scores a sampled frame only when the scene changed, it is the first frame, or 10 s passed since the last scored frame
   */
  strategy?: 'uniform' | 'scene_change';
}

export interface KeyframeOCRRuleParameters {
  threshold?: number;
  time_window?: string;
  harm_labels?: Array<string>;
}

export interface KeyframeRuleParameters {
  min_confidence?: number;
  threshold?: number;
  time_window?: string;
  harm_labels?: Array<string>;
}

export interface KickUserRequest {
  /**
   * The user to kick
   */
  user_id: string;
  /**
   * If true, also block the user from rejoining the call
   */
  block?: boolean;
  /**
   * Server-side: ID of the user performing the action
   */
  kicked_by_id?: string;
  /**
   * User request object
   */
  kicked_by?: UserRequest;
}

export interface KickUserResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface KickedUserEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * The type of event: "call.kicked_user" in this case
   */
  type: string;
  /**
   * User response object
   */
  kicked_by_user?: UserResponse;
}

export interface LLMConfig {
  app_context?: string;
  async?: boolean;
  custom_keys_context_description?: string;
  enabled?: boolean;
  context_custom_keys?: Array<string>;
  rules?: Array<LLMRule>;
  severity_descriptions?: Record<string, string>;
}

export interface LLMRule {
  label: string;
  action?:
    | 'flag'
    | 'shadow'
    | 'remove'
    | 'bounce'
    | 'bounce_flag'
    | 'bounce_remove'
    | 'keep';
  description?: string;
  severity_rules?: Array<BodyguardSeverityRule>;
}

export interface LabelResponse {
  name: string;
  harm_labels?: Array<string>;
  phrase_list_ids?: Array<number>;
}

export interface LabelResultAgentReviewResponse {
  /**
   * labelled when the classifier flagged the content, snapshot when the result is a clean snapshot row the classifier let through
   */
  kind: 'labelled' | 'snapshot';
  /**
   * Only completed reviews appear. A done review has a verdict. Skipped and failed reviews have none.
   */
  status: 'done' | 'skipped' | 'failed';
  /**
   * Why the agent reviewer reached the verdict. It can quote or paraphrase the moderated content. Set once the review is done
   */
  reason?: string;
  /**
   * When the agent reviewer reached the verdict. Set once the review is done
   */
  reviewed_at?: TimestampNS;
  /**
   * Why the result was not reviewed. Set when status is skipped
   */
  skip_reason?: string;
  /**
   * Whether the content should have been flagged. violation and false_positive judge a labelled result, missed_harm and clean a snapshot result, uncertain either. Set once the review is done
   */
  verdict?:
    'violation' | 'false_positive' | 'missed_harm' | 'clean' | 'uncertain';
  /**
   * Exact quotes from the moderated content that support the verdict. Set once the review is done
   */
  evidence?: Array<string>;
}

export interface LabelResultResponse {
  /**
   * Category
   */
  category: string;
  /**
   * The moderated content
   */
  content: string;
  content_type: string;
  /**
   * Timestamp
   */
  created_at: TimestampNS;
  /**
   * High-level harm category
   */
  harm_type: string;
  /**
   * Unique identifier
   */
  id: string;
  /**
   * Detected language
   */
  language: string;
  /**
   * Provider recommended action
   */
  recommended_action: string;
  /**
   * Severity level
   */
  severity: string;
  /**
   * Moderation labels
   */
  labels: Array<string>;
  /**
   * Customer-supplied identifier for the moderated content
   */
  content_id?: string;
  /**
   * Who the content is directed at (USER, GROUP, EVERYONE, NONE, etc.)
   */
  directed_at?: string;
  /**
   * The stored content with every non-whitespace character masked. Present only when recommended_action is not 'keep'. Derived at runtime and never stored.
   */
  fully_masked_content?: string;
  /**
   * Content with blocklisted tokens masked (when a blocklist rule with action=mask rewrote the original)
   */
  masked_content?: string;
  policy?: string;
  /**
   * Customer-supplied user identifier for the content author
   */
  user_id?: string;
  agent_review?: LabelResultAgentReviewResponse;
}

export interface LabelThresholds {
  /**
   * Threshold for automatic message block
   */
  block?: number;
  /**
   * Threshold for automatic message flag
   */
  flag?: number;
}

export interface LabelsRequest {
  /**
   * Content to moderate
   */
  content: string;
  /**
   * Optional category for filtering (max 128 chars)
   */
  category?: string;
  /**
   * Customer-supplied identifier for the moderated content, for tracing
   */
  content_id?: string;
  /**
   * Type of content: 'text' (default), 'message', or 'username'. Stored as-sent; only 'username' routes to the username moderation API.
   */
  content_type?: 'text' | 'message' | 'username';
  /**
   * When true, run moderation and return labels without persisting the result. Useful for one-off checks (e.g. UI testers) that should not be recorded in the stored history.
   */
  dry_run?: boolean;
  /**
   * Optional moderation policy key (max 128 chars). For username moderation, set this to a policy whose key starts with 'username:' (e.g. 'username:default') to opt into the low-latency fast-path: blocklists (customer + Stream-managed defaults) short-circuit the LLM, and the LLM fallback uses gpt-4o-mini (overridable via moderation_settings.llm_username_model) with a 24h Valkey verdict cache. Without a 'username:' prefix the request falls through to the standard Bodyguard Analyze v1 username path.
   */
  policy?: string;
  /**
   * Optional customer-supplied user identifier for the content author (max 256 chars). Enables filtering stored results by user_id.
   */
  user_id?: string;
}

export interface LabelsResponse {
  duration: string;
  /**
   * Provider recommended action
   */
  recommended_action: string;
  /**
   * Customer-supplied identifier for the moderated content, for tracing
   */
  content_id?: string;
  /**
   * Who the content is directed at (USER, GROUP, EVERYONE, NONE, etc.), when the provider exposes it
   */
  directed_at?: string;
  /**
   * The original content with every non-whitespace character masked. Present only when recommended_action is not 'keep'. Derived at runtime and never stored.
   */
  fully_masked_content?: string;
  /**
   * High-level harm category
   */
  harm_type?: string;
  /**
   * Detected language
   */
  language?: string;
  /**
   * Content with blocklisted tokens masked or substituted. Present only when a blocklist rewrote the original content.
   */
  masked_content?: string;
  /**
   * Severity level
   */
  severity?: string;
  /**
   * Moderation labels detected
   */
  labels?: Array<string>;
}

export type LayoutName =
  'spotlight' | 'grid' | 'single-participant' | 'mobile' | 'custom';

export interface LayoutSettings {
  external_app_url: string;
  external_css_url: string;
  /**
   * The layout a call recording or broadcast is composed with.
   */
  name: LayoutName;
  detect_orientation?: boolean;
  options?: Record<string, any>;
}

export interface LayoutSettingsRequest {
  /**
   * The layout a call recording or broadcast is composed with.
   */
  name: LayoutName;
  detect_orientation?: boolean;
  external_app_url?: string;
  external_css_url?: string;
  options?: Record<string, any>;
}

export interface LayoutSettingsResponse {
  external_app_url: string;
  external_css_url: string;
  /**
   * The layout a call recording or broadcast is composed with.
   */
  name: LayoutName;
  detect_orientation?: boolean;
  options?: Record<string, any>;
}

export interface LifecycleSettingsRequest {
  /**
   * Call lifecycle mode. One of: reusable, single_use. A single_use call cannot be reused once it has ended; the server ends it when its ring settles without an answer: when the caller cancels the ring, or when the ring times out on the server (missed_call_timeout_ms) without anyone accepting or joining. Fixed at call creation
   */
  mode?: CallLifecycleMode;
}

export interface LifecycleSettingsResponse {
  /**
   * Call lifecycle mode. One of: reusable, single_use. A single_use call cannot be reused once it has ended; the server ends it when its ring settles without an answer: when the caller cancels the ring, or when the ring times out on the server (missed_call_timeout_ms) without anyone accepting or joining. Fixed at call creation
   */
  mode: CallLifecycleMode;
}

export interface LimitInfoResponse {
  /**
   * The maximum number of API calls allowed per time window
   */
  limit: number;
  /**
   * The number of remaining calls in the current window
   */
  remaining: number;
  /**
   * The Unix timestamp when the rate limit resets
   */
  reset: number;
}

export interface LimitsSettings {
  max_participants_exclude_roles: Array<string>;
  max_duration_seconds?: number;
  max_participants?: number;
  max_participants_exclude_owner?: boolean;
}

export interface LimitsSettingsRequest {
  max_duration_seconds?: number;
  max_participants?: number;
  max_participants_exclude_owner?: boolean;
  max_participants_exclude_roles?: Array<string>;
}

export interface LimitsSettingsResponse {
  max_participants_exclude_roles: Array<string>;
  max_duration_seconds?: number;
  max_participants?: number;
  max_participants_exclude_owner?: boolean;
}

export interface ListAgentFeedbackResponse {
  duration: string;
  /**
   * Corrections, newest first
   */
  feedback: Array<AgentFeedbackResponse>;
  /**
   * Cursor for the next page. Absent when this is the last page
   */
  next?: string;
}

export interface ListBlockListResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  blocklists: Array<BlockListResponse>;
  next_cursor?: string;
}

export interface ListCallTypeResponse {
  duration: string;
  call_types: Record<string, CallTypeResponse>;
}

export interface ListChannelTypesResponse {
  duration: string;
  /**
   * Object with all channel types
   */
  channel_types: Record<string, ChannelTypeConfig>;
}

export interface ListCommandsResponse {
  duration: string;
  /**
   * List of commands
   */
  commands: Array<Command>;
}

export interface ListConfigVersionsResponse {
  duration: string;
  /**
   * Retained versions of this configuration, newest first, including the published one
   */
  versions: Array<ConfigVersionResponse>;
  /**
   * The version moderation currently runs
   */
  published_version?: number;
}

export interface ListDevicesResponse {
  duration: string;
  /**
   * List of devices
   */
  devices: Array<DeviceResponse>;
}

export interface ListExternalStorageResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  external_storages: Record<string, ExternalStorageResponse>;
}

export interface ListFeedGroupsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  groups: Record<string, FeedGroupResponse>;
}

export interface ListFeedViewsResponse {
  duration: string;
  /**
   * Map of feed view ID to feed view
   */
  views: Record<string, FeedViewResponse>;
}

export interface ListFeedVisibilitiesResponse {
  duration: string;
  /**
   * Map of feed visibility configurations by name
   */
  feed_visibilities: Record<string, FeedVisibilityResponse>;
}

export interface ListImportV2TasksResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  import_tasks: Array<ImportV2TaskItem>;
  next?: string;
  prev?: string;
}

export interface ListImportsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  import_tasks: Array<ImportTask>;
}

export interface ListPermissionsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  permissions: Array<Permission>;
}

export interface ListPromotedTopicsResponse {
  duration: string;
  /**
   * The active promotions, oldest first
   */
  promoted_topics: Array<PromotedTopicResponse>;
}

export interface ListPushProvidersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  push_providers: Array<PushProviderResponse>;
}

export interface ListQueuesResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  queues: Array<ModerationQueueResponse>;
}

export interface ListRecordingsResponse {
  duration: string;
  recordings: Array<CallRecording>;
}

export interface ListRolesResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  roles: Array<Role>;
}

export interface ListSIPInboundRoutingRuleResponse {
  duration: string;
  /**
   * List of SIP Inbound Routing Rules for the application
   */
  sip_inbound_routing_rules: Array<SIPInboundRoutingRuleResponse>;
}

export interface ListSIPTrunksResponse {
  duration: string;
  /**
   * List of SIP trunks for the application
   */
  sip_trunks: Array<SIPTrunkResponse>;
}

export interface ListTranscriptionsResponse {
  duration: string;
  /**
   * List of transcriptions for the call
   */
  transcriptions: Array<CallTranscription>;
}

export interface ListUserGroupsResponse {
  duration: string;
  /**
   * List of user groups
   */
  user_groups: Array<UserGroupResponse>;
}

export interface Location {
  /**
   * Latitude coordinate
   */
  lat: number;
  /**
   * Longitude coordinate
   */
  lng: number;
}

export interface LocationResponse {
  /**
   * Continent code
   */
  continent_code: string;
  /**
   * Country ISO code
   */
  country_iso_code: string;
  /**
   * Subdivision ISO code
   */
  subdivision_iso_code: string;
}

export interface MarkActivityRequest {
  /**
   * Whether to mark all activities as read
   */
  mark_all_read?: boolean;
  /**
   * Whether to mark all activities as seen
   */
  mark_all_seen?: boolean;
  user_id?: string;
  /**
   * List of activity IDs to mark as read
   */
  mark_read?: Array<string>;
  /**
   * List of activity IDs to mark as seen
   */
  mark_seen?: Array<string>;
  /**
   * List of activity IDs to mark as watched (for stories)
   */
  mark_watched?: Array<string>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface MarkChannelsReadRequest {
  user_id?: string;
  /**
   * Filter conditions to apply to the query
   */
  filter_conditions?: Record<string, any>;
  /**
   * Map of channel ID to last read message ID
   */
  read_by_channel?: Record<string, string>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface MarkDeliveredRequest {
  latest_delivered_messages?: Array<DeliveredMessagePayload>;
}

export interface MarkDeliveredResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface MarkGroupResponse {
  /**
   * Number of users who marked the message with this type
   */
  count: number;
  /**
   * The users who marked the message with this type, newest first, at most 100
   */
  latest_by: Array<MessageMarkerResponse>;
}

export interface MarkPrivacyConfig {
  /**
   * When true, a mark by a user whose read receipts are off is kept for that user only: the author gets no event and does not see it in mark_groups or in the marks listing. Decided when the mark is written; changing the switch does not rewrite earlier marks. Defaults to false
   */
  respect_read_receipts?: boolean;
}

export interface MarkReadRequest {
  /**
   * ID of the message that is considered last read by client
   */
  message_id?: string;
  /**
   * Optional Thread ID to specifically mark a given thread as read
   */
  thread_id?: string;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface MarkReadResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  event?: MarkReadResponseEvent;
}

export interface MarkReadResponseEvent {
  channel_id: string;
  channel_type: string;
  cid: string;
  created_at: TimestampNS;
  type: string;
  channel_last_message_at?: TimestampNS;
  last_read_message_id?: string;
  team?: string;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  thread?: ThreadResponse;
  user?: UserResponseCommonFields;
}

export interface MarkReviewedRequestPayload {
  /**
   * Maximum content items to mark as reviewed
   */
  content_to_mark_as_reviewed_limit?: number;
  /**
   * Reason for the appeal decision
   */
  decision_reason?: string;
  /**
   * Skip marking content as reviewed
   */
  disable_marking_content_as_reviewed?: boolean;
  /**
   * Internal moderator note, stored on the action log and returned by QueryModerationLogs. Not shown to the appealing user; use decision_reason for that
   */
  reason?: string;
}

export interface MarkTypeConfig {
  /**
   * Channel size above which the type is off, 1 to 100. Defaults to 100
   */
  max_members?: number;
  /**
   * Attachment types that qualify a message for the mark, any one of them; 1 to 10 entries, required for a custom type. For a built-in type the list replaces the default, and leaving it out keeps the default
   */
  requires?: Array<string>;
}

export interface MarkUnreadRequest {
  /**
   * ID of the message from where the channel is marked unread. Omit message_id, message_timestamp and thread_id to mark the whole channel soft unread: a dot without a counter
   */
  message_id?: string;
  /**
   * Timestamp of the message from where the channel is marked unread. Omit message_id, message_timestamp and thread_id to mark the whole channel soft unread
   */
  message_timestamp?: Date | string;
  /**
   * Mark a thread unread. Specify at most one of thread_id, message_timestamp, or message_id; omit all three to mark the channel soft unread
   */
  thread_id?: string;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface MatchedBlocklist {
  /**
   * Blocklist name, as set on the rule condition.
   */
  name: string;
  /**
   * Distinct text the blocklist matched in the content, at most 10 values of up to 256 bytes each. Word, email and domain blocklists report a single match, in the normalized form they compare, even when several words hit; regex lists and domain/email allowlists report every match, except that an allowlist with LLM domain validation enabled reports the one URL the check kept. Regex lists match on the text with invisible characters removed, except the built-in URL list, which reports the URL as it appears in the content. Can be empty when the blocklist hit but no value was recorded (for example a flag stored before this field existed).
   */
  matches: Array<string>;
}

export interface MatchedContent {
  /**
   * The `content_ids[label]` value supplied on the `/analyze` request that contributed this entry.
   */
  id: string;
  /**
   * `content_published_at` from the contributing `/analyze` request, or server receive time when that field was omitted.
   */
  published_at: TimestampNS;
  /**
   * Content type that contributed this entry: `image` or `text`.
   */
  type: string;
  /**
   * Image-classification entries only. Aggregate (max) confidence score across the entry's classifications + sub-classifications. Absent on text and OCR entries.
   */
  confidence?: number;
  /**
   * Text and OCR entries. Aggregate (max) Bodyguard severity level (`LOW` / `MEDIUM` / `HIGH` / `CRITICAL`). Absent on image-classification entries.
   */
  severity?: string;
  text?: string;
  /**
   * Image-classification entries (keyframe rule, Type=image) carry nested L1 → L2 classifications. Text entries (closed_caption rule, Type=text) carry flat label + severity. Resolved against the app's effective taxonomy on the image side.
   */
  classifications?: Array<Classification>;
  /**
   * OCR entries only (keyframe_ocr rule, Type=image). Bodyguard labels that fired against the keyframe's OCR-extracted text (e.g. `INSULT`, `HATE_SPEECH`). Distinct from `classifications` so consumers can route OCR matches separately from image-classification matches.
   */
  ocr_classifications?: Array<Classification>;
}

export interface MaxStreakChangedEvent {
  created_at: TimestampNS;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
}

export interface MediaDisplayResponse {
  /**
   * Reveals must be recorded via the reveal media endpoint (blurred CSAM or gore)
   */
  audit_reveal: boolean;
  /**
   * Default rendering before a reveal
   */
  mode: 'normal' | 'blur' | 'blur_grayscale';
  /**
   * Only users with the RevealProtectedMedia permission may reveal the media (CSAM)
   */
  reveal_restricted: boolean;
}

export interface MemberAddedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
  custom: Record<string, any>;
  member: ChannelMemberResponse;
  /**
   * The type of event: "member.added" in this case
   */
  type: string;
  /**
   * The ID of the channel to which the member was added
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  /**
   * The number of messages in the channel
   */
  channel_message_count?: number;
  /**
   * The type of the channel to which the member was added
   */
  channel_type?: string;
  /**
   * The CID of the channel to which the member was added
   */
  cid?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  channel_custom?: Record<string, any>;
  user?: UserResponseCommonFields;
}

export interface MemberRemovedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
  custom: Record<string, any>;
  member: ChannelMemberResponse;
  /**
   * The type of event: "member.removed" in this case
   */
  type: string;
  /**
   * The ID of the channel from which the member was removed
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  /**
   * The number of messages in the channel
   */
  channel_message_count?: number;
  /**
   * The type of the channel from which the member was removed
   */
  channel_type?: string;
  /**
   * The CID of the channel from which the member was removed
   */
  cid?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  channel_custom?: Record<string, any>;
  user?: UserResponseCommonFields;
}

export interface MemberRequest {
  user_id: string;
  role?: string;
  /**
   * Custom data for this object
   */
  custom?: Record<string, any>;
}

export interface MemberResponse {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Date/time of the last update
   */
  updated_at: TimestampNS;
  user_id: string;
  /**
   * Custom member response data
   */
  custom: Record<string, any>;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * Date/time of deletion
   */
  deleted_at?: TimestampNS;
  role?: string;
}

export interface MemberUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
  custom: Record<string, any>;
  member: ChannelMemberResponse;
  /**
   * The type of event: "member.updated" in this case
   */
  type: string;
  /**
   * The ID of the channel in which the member was updated
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  /**
   * The number of messages in the channel
   */
  channel_message_count?: number;
  /**
   * The type of the channel in which the member was updated
   */
  channel_type?: string;
  /**
   * The CID of the channel in which the member was updated
   */
  cid?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  channel_custom?: Record<string, any>;
  user?: UserResponseCommonFields;
}

export interface MemberUserRequest {
  id: string;
  image?: string;
  invisible?: boolean;
  language?: string;
  name?: string;
  role?: string;
  teams?: Array<string>;
  custom?: Record<string, any>;
  /**
   * The privacy settings of the user.
   */
  privacy_settings?: PrivacySettingsResponse;
  teams_role?: Record<string, string>;
}

export interface MembersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * List of found members
   */
  members: Array<ChannelMemberResponse>;
}

export interface MembershipLevelResponse {
  /**
   * When the membership level was created
   */
  created_at: TimestampNS;
  /**
   * Unique identifier for the membership level
   */
  id: string;
  /**
   * Display name for the membership level
   */
  name: string;
  /**
   * Priority level
   */
  priority: number;
  /**
   * When the membership level was last updated
   */
  updated_at: TimestampNS;
  /**
   * Activity tags this membership level gives access to
   */
  tags: Array<string>;
  /**
   * Description of the membership level
   */
  description?: string;
  /**
   * Custom data for the membership level
   */
  custom?: Record<string, any>;
}

export interface MessageActionRequest {
  /**
   * ReadOnlyData to execute command with
   */
  form_data: Record<string, string>;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface MessageActionResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
}

export interface MessageChangeSet {
  attachments: boolean;
  custom: boolean;
  html: boolean;
  mentioned_user_ids: boolean;
  mml: boolean;
  pin: boolean;
  quoted_message_id: boolean;
  silent: boolean;
  text: boolean;
}

export interface MessageDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Whether the message was hard deleted
   */
  hard_delete: boolean;
  message_id: string;
  custom: Record<string, any>;
  /**
   * Represents any chat message
   */
  message: MessageResponse;
  /**
   * The type of event: "message.deleted" in this case
   */
  type: string;
  /**
   * The ID of the channel where the message was sent
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  /**
   * The number of messages in the channel
   */
  channel_message_count?: number;
  /**
   * The type of the channel where the message was sent
   */
  channel_type?: string;
  /**
   * The CID of the channel where the message was sent
   */
  cid?: string;
  /**
   * Whether the message was deleted only for the current user
   */
  deleted_for_me?: boolean;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  channel_custom?: Record<string, any>;
  user?: UserResponseCommonFields;
}

export interface MessageFlagResponse {
  created_at: TimestampNS;
  created_by_automod: boolean;
  updated_at: TimestampNS;
  approved_at?: TimestampNS;
  reason?: string;
  rejected_at?: TimestampNS;
  reviewed_at?: TimestampNS;
  custom?: Record<string, any>;
  details?: FlagDetailsResponse;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
  moderation_feedback?: FlagFeedbackResponse;
  /**
   * Result of the message moderation
   */
  moderation_result?: MessageModerationResult;
  /**
   * User response object
   */
  reviewed_by?: UserResponse;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface MessageFlaggedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  message_id: string;
  /**
   * Represents any chat message
   */
  message: MessageResponse;
  /**
   * The type of event: "message.flagged" in this case
   */
  type: string;
  /**
   * The ID of the channel where the message was sent
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  /**
   * The number of messages in the channel
   */
  channel_message_count?: number;
  /**
   * The type of the channel where the message was sent
   */
  channel_type?: string;
  /**
   * The CID of the channel where the message was sent
   */
  cid?: string;
  /**
   * The reason for the flag
   */
  reason?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  /**
   * The total number of flags for the user
   */
  total_flags?: number;
  channel_custom?: Record<string, any>;
  /**
   * Custom data
   */
  custom?: Record<string, any>;
  /**
   * Result of the message moderation
   */
  details?: MessageModerationResult;
  flag?: FlagResponse;
  user?: UserResponseCommonFields;
}

export interface MessageHistoryEntryResponse {
  is_deleted: boolean;
  message_id: string;
  message_updated_at: TimestampNS;
  message_updated_by_id: string;
  text: string;
  attachments: Array<Attachment>;
  custom: Record<string, any>;
}

export interface MessageMarkResponse {
  /**
   * When the mark was written
   */
  created_at: TimestampNS;
  /**
   * The marked message
   */
  message_id: string;
  /**
   * The mark type, for example played
   */
  type: string;
  /**
   * The user who marked the message
   */
  user_id: string;
}

export interface MessageMarkWithUserResponse {
  /**
   * When the mark was written
   */
  created_at: TimestampNS;
  /**
   * The marked message
   */
  message_id: string;
  /**
   * The mark type, for example played
   */
  type: string;
  /**
   * The user who marked the message
   */
  user_id: string;
  /**
   * User response object
   */
  user: UserResponse;
}

export interface MessageMarkerResponse {
  /**
   * When the mark was written
   */
  created_at: TimestampNS;
  /**
   * The user who marked the message
   */
  user_id: string;
}

export interface MessageMarksConfig {
  /**
   * How marks follow the marker's privacy settings.
   */
  privacy?: MarkPrivacyConfig;
  /**
   * Mark type definitions by name. A built-in name such as played overrides its defaults; a custom name must be namespaced, for example acme.viewed. At most 20 types
   */
  types?: Record<string, MarkTypeConfig>;
}

export interface MessageModerationResult {
  /**
   * Action taken by automod
   */
  action: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * ID of the message
   */
  message_id: string;
  /**
   * Date/time of the last update
   */
  updated_at: TimestampNS;
  /**
   * Whether user has bad karma
   */
  user_bad_karma: boolean;
  /**
   * Karma of the user
   */
  user_karma: number;
  /**
   * Word that was blocked
   */
  blocked_word?: string;
  /**
   * Name of the blocklist
   */
  blocklist_name?: string;
  /**
   * User who moderated the message
   */
  moderated_by?: string;
  /**
   * Response from AI moderation
   */
  ai_moderation_response?: ModerationResponse;
  /**
   * Sets thresholds for AI moderation
   */
  moderation_thresholds?: Thresholds;
}

export interface MessageNewEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  message_id: string;
  /**
   * The number of watchers
   */
  watcher_count: number;
  custom: Record<string, any>;
  /**
   * Represents any chat message
   */
  message: MessageResponse;
  /**
   * The type of event: "message.new" in this case
   */
  type: string;
  /**
   * The ID of the channel where the message was sent
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  /**
   * The number of messages in the channel
   */
  channel_message_count?: number;
  /**
   * The type of the channel where the message was sent
   */
  channel_type?: string;
  /**
   * The CID of the channel where the message was sent
   */
  cid?: string;
  /**
   * The author of the parent message
   */
  parent_author?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  total_unread_count?: number;
  unread_channels?: number;
  /**
   * The number of unread messages
   */
  unread_count?: number;
  /**
   * The participants of the thread
   */
  thread_participants?: Array<UserResponseCommonFields>;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  channel_custom?: Record<string, any>;
  grouped_unread_channels?: Record<string, number>;
  user?: UserResponseCommonFields;
}

export interface MessageOptions {
  include_thread_participants?: boolean;
  member_custom_include?: Array<string>;
}

export interface MessagePaginationParams {
  /**
   * The timestamp to get messages with a created_at timestamp greater than
   */
  created_at_after?: Date | string;
  /**
   * The timestamp to get messages with a created_at timestamp greater than or equal to
   */
  created_at_after_or_equal?: Date | string;
  /**
   * The result will be a set of messages, that are both older and newer than the created_at timestamp provided, distributed evenly around the timestamp
   */
  created_at_around?: Date | string;
  /**
   * The timestamp to get messages with a created_at timestamp smaller than
   */
  created_at_before?: Date | string;
  /**
   * The timestamp to get messages with a created_at timestamp smaller than or equal to
   */
  created_at_before_or_equal?: Date | string;
  /**
   * The result will be a set of messages, that are both older and newer than the message with the provided ID, and the message with the ID provided will be in the middle of the set
   */
  id_around?: string;
  /**
   * The ID of the message to get messages with a timestamp greater than
   */
  id_gt?: string;
  /**
   * The ID of the message to get messages with a timestamp greater than or equal to
   */
  id_gte?: string;
  /**
   * The ID of the message to get messages with a timestamp smaller than
   */
  id_lt?: string;
  /**
   * The ID of the message to get messages with a timestamp smaller than or equal to
   */
  id_lte?: string;
  /**
   * The maximum number of messages to return (max limit
   */
  limit?: number;
}

export interface MessageReadEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  /**
   * The type of event: "message.read" in this case
   */
  type: string;
  /**
   * The ID of the channel where the message was read
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  /**
   * The number of messages in the channel
   */
  channel_message_count?: number;
  /**
   * The type of the channel where the message was read
   */
  channel_type?: string;
  /**
   * The CID of the channel where the message was read
   */
  cid?: string;
  /**
   * The ID of the last read message
   */
  last_read_message_id?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  channel_custom?: Record<string, any>;
  thread?: ThreadResponse;
  user?: UserResponseCommonFields;
}

export interface MessageRequest {
  /**
   * Contains HTML markup of the message. Can only be set when using server-side API
   */
  html?: string;
  /**
   * Message ID is unique string identifier of the message
   */
  id?: string;
  mentioned_channel?: boolean;
  mentioned_here?: boolean;
  /**
   * Should be empty if `text` is provided. Can only be set when using server-side API
   */
  mml?: string;
  /**
   * ID of parent message (thread)
   */
  parent_id?: string;
  /**
   * Date when pinned message expires
   */
  pin_expires?: Date | string | null;
  /**
   * Whether message is pinned or not
   */
  pinned?: boolean;
  /**
   * Date when message got pinned
   */
  pinned_at?: Date | string | null;
  /**
   * Identifier of the poll to include in the message
   */
  poll_id?: string;
  quoted_message_id?: string;
  /**
   * Whether thread reply should be shown in the channel as well
   */
  show_in_channel?: boolean;
  /**
   * Whether message is silent or not
   */
  silent?: boolean;
  /**
   * Text of the message. Should be empty if `mml` is provided
   */
  text?: string;
  /**
   * Contains type of the message. One of: regular, system
   */
  type?: 'regular' | 'system';
  user_id?: string;
  /**
   * Array of message attachments
   */
  attachments?: Array<Attachment>;
  /**
   * Feeds collections this message references, as name:id. Each is returned with its current data in the message's collections when the message is read. Max 10
   */
  collection_refs?: Array<string>;
  /**
   * List of user group IDs to mention. Group members who are also channel members will receive push notifications. Max 10 groups
   */
  mentioned_group_ids?: Array<string>;
  mentioned_roles?: Array<string>;
  /**
   * Array of user IDs to mention
   */
  mentioned_users?: Array<string>;
  /**
   * A list of user ids that have restricted visibility to the message
   */
  restricted_visibility?: Array<string>;
  custom?: Record<string, any>;
  shared_location?: SharedLocation;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface MessageResponse {
  /**
   * Channel unique identifier in <type>:<id> format
   */
  cid: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  deleted_reply_count: number;
  /**
   * Contains HTML markup of the message. Can only be set when using server-side API
   */
  html: string;
  /**
   * Message ID is unique string identifier of the message
   */
  id: string;
  /**
   * Whether the message mentioned the channel tag
   */
  mentioned_channel: boolean;
  /**
   * Whether the message mentioned online users with @here tag
   */
  mentioned_here: boolean;
  /**
   * Whether message is pinned or not
   */
  pinned: boolean;
  /**
   * Number of replies to this message
   */
  reply_count: number;
  /**
   * Whether the message was shadowed or not
   */
  shadowed: boolean;
  /**
   * Whether message is silent or not
   */
  silent: boolean;
  /**
   * Text of the message. Should be empty if `mml` is provided
   */
  text: string;
  /**
   * Contains type of the message. One of: regular, ephemeral, error, reply, system, deleted
   */
  type: string;
  /**
   * Date/time of the last update
   */
  updated_at: TimestampNS;
  /**
   * Array of message attachments
   */
  attachments: Array<Attachment>;
  /**
   * List of 10 latest reactions to this message
   */
  latest_reactions: Array<ReactionResponse>;
  /**
   * List of mentioned users
   */
  mentioned_users: Array<UserResponse>;
  /**
   * List of 10 latest reactions of authenticated user to this message
   */
  own_reactions: Array<ReactionResponse>;
  /**
   * A list of user ids that have restricted visibility to the message, if the list is not empty, the message is only visible to the users in the list
   */
  restricted_visibility: Array<string>;
  custom: Record<string, any>;
  /**
   * An object containing number of reactions of each type. Key: reaction type (string), value: number of reactions (int)
   */
  reaction_counts: Record<string, number>;
  /**
   * An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)
   */
  reaction_scores: Record<string, number>;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * Contains provided slash command
   */
  command?: string;
  /**
   * Date/time of deletion
   */
  deleted_at?: TimestampNS;
  deleted_for_me?: boolean;
  message_text_updated_at?: TimestampNS;
  /**
   * Should be empty if `text` is provided. Can only be set when using server-side API
   */
  mml?: string;
  /**
   * ID of parent message (thread)
   */
  parent_id?: string;
  /**
   * Date when pinned message expires
   */
  pin_expires?: TimestampNS;
  /**
   * Date when message got pinned
   */
  pinned_at?: TimestampNS;
  /**
   * Identifier of the poll to include in the message
   */
  poll_id?: string;
  quoted_message_id?: string;
  /**
   * Whether thread reply should be shown in the channel as well
   */
  show_in_channel?: boolean;
  /**
   * Feeds collections this message references, as name:id
   */
  collection_refs?: Array<string>;
  /**
   * List of user group IDs mentioned in the message. Group members who are also channel members will receive push notifications based on their push preferences. Max 10 groups
   */
  mentioned_group_ids?: Array<string>;
  /**
   * List of mentioned user group objects.
   */
  mentioned_groups?: Array<UserGroupResponse>;
  /**
   * List of roles mentioned in the message (e.g. admin, channel_moderator, custom roles). Members with matching roles will receive push notifications based on their push preferences. Max 10 roles
   */
  mentioned_roles?: Array<string>;
  /**
   * The viewer's own marks on this message, for example played. Omitted when marks are off for the channel type
   */
  own_marks?: Array<OwnMarkResponse>;
  /**
   * List of users who participate in thread
   */
  thread_participants?: Array<UserResponse>;
  /**
   * The collections in collection_refs with their current data, keyed by reference. A reference that does not resolve has status notfound
   */
  collections?: Record<string, EnrichedCollectionResponse>;
  draft?: DraftResponse;
  /**
   * Object with translations. Key `language` contains the original language key. Other keys contain translations
   */
  i18n?: Record<string, string>;
  /**
   * Contains image moderation information
   */
  image_labels?: Record<string, Array<string>>;
  /**
   * On the viewer's own messages: who marked them, per mark type (for example played). Omitted when marks are off for the channel type
   */
  mark_groups?: Record<string, MarkGroupResponse>;
  member?: ChannelMemberPartialResponse;
  /**
   * Channel member data for the users mentioned in the message, keyed by user id. Only present when the app has member custom on mentioned users enabled, and only for the first two mentioned users of each message
   */
  mentioned_channel_members?: Record<string, ChannelMemberPartialResponse>;
  moderation?: ModerationV2Response;
  /**
   * User response object
   */
  pinned_by?: UserResponse;
  poll?: PollResponseData;
  /**
   * Represents any chat message
   */
  quoted_message?: MessageResponse;
  reaction_groups?: Record<string, ReactionGroupResponse>;
  reminder?: ReminderResponseData;
  shared_location?: SharedLocationResponseData;
}

export interface MessageSchemaSettings {
  /**
   * The settings document version to use. When omitted, the latest version is used; an unknown version is rejected
   */
  document_version?: number;
  /**
   * How violations are handled: off does not check, report checks and records violations without rejecting the write, enforce rejects writes that violate the schema. Defaults to off
   */
  mode?: 'off' | 'report' | 'enforce';
  /**
   * The rules a message is checked against.
   */
  message?: MessageValidation;
  /**
   * The rules a reaction is checked against.
   */
  reaction?: ReactionValidation;
}

export interface MessageSchemaViolationEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The ID of the message that violated the schema. The event is sent when the write is checked, so the message may never be stored: the write can fail later, and a channel update whose change is a no-op sends no system message
   */
  message_id: string;
  /**
   * The write that was checked: send, update, partial_update, schedule, update_scheduled, live_location or system_message
   */
  operation: string;
  /**
   * The schema violations found
   */
  violations: Array<SchemaViolation>;
  custom: Record<string, any>;
  /**
   * The type of event: "message.schema_violation" in this case
   */
  type: string;
  /**
   * The CID of the channel the message was written to
   */
  cid?: string;
  received_at?: TimestampNS;
  /**
   * The ID of the scheduled message, set for scheduled message writes
   */
  scheduled_message_id?: string;
  user?: UserResponseCommonFields;
}

export interface MessageStatsResponse {
  count_over_time?: Array<CountByMinuteResponse>;
}

export interface MessageUnblockedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  message_id: string;
  custom: Record<string, any>;
  /**
   * Represents any chat message
   */
  message: MessageResponse;
  /**
   * The type of event: "message.unblocked" in this case
   */
  type: string;
  /**
   * The CID of the channel where the message was unblocked
   */
  cid?: string;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface MessageUndeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  message_id: string;
  custom: Record<string, any>;
  /**
   * Represents any chat message
   */
  message: MessageResponse;
  /**
   * The type of event: "message.undeleted" in this case
   */
  type: string;
  /**
   * The ID of the channel where the message was sent
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  /**
   * The number of messages in the channel
   */
  channel_message_count?: number;
  /**
   * The type of the channel where the message was sent
   */
  channel_type?: string;
  /**
   * The CID of the channel where the message was sent
   */
  cid?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  channel_custom?: Record<string, any>;
}

export interface MessageUpdate {
  old_text?: string;
  change_set?: MessageChangeSet;
}

export interface MessageUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  message_id: string;
  custom: Record<string, any>;
  /**
   * Represents any chat message
   */
  message: MessageResponse;
  /**
   * The type of event: "message.updated" in this case
   */
  type: string;
  /**
   * The ID of the channel where the message was sent
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  /**
   * The number of messages in the channel
   */
  channel_message_count?: number;
  /**
   * The type of the channel where the message was sent
   */
  channel_type?: string;
  /**
   * The CID of the channel where the message was sent
   */
  cid?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  channel_custom?: Record<string, any>;
  message_update?: MessageUpdate;
  user?: UserResponseCommonFields;
}

export interface MessageValidation {
  /**
   * Message document paths that cannot change after the message is created
   */
  frozen_fields?: Array<string>;
  /**
   * A JSON Schema 2020-12 object validating {message, user}
   */
  schema?: Record<string, any>;
}

export interface MessageWithChannelResponse {
  /**
   * Channel unique identifier in <type>:<id> format
   */
  cid: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  deleted_reply_count: number;
  /**
   * Contains HTML markup of the message. Can only be set when using server-side API
   */
  html: string;
  /**
   * Message ID is unique string identifier of the message
   */
  id: string;
  /**
   * Whether the message mentioned the channel tag
   */
  mentioned_channel: boolean;
  /**
   * Whether the message mentioned online users with @here tag
   */
  mentioned_here: boolean;
  /**
   * Whether message is pinned or not
   */
  pinned: boolean;
  /**
   * Number of replies to this message
   */
  reply_count: number;
  /**
   * Whether the message was shadowed or not
   */
  shadowed: boolean;
  /**
   * Whether message is silent or not
   */
  silent: boolean;
  /**
   * Text of the message. Should be empty if `mml` is provided
   */
  text: string;
  /**
   * Contains type of the message. One of: regular, ephemeral, error, reply, system, deleted
   */
  type: string;
  /**
   * Date/time of the last update
   */
  updated_at: TimestampNS;
  /**
   * Array of message attachments
   */
  attachments: Array<Attachment>;
  /**
   * List of 10 latest reactions to this message
   */
  latest_reactions: Array<ReactionResponse>;
  /**
   * List of mentioned users
   */
  mentioned_users: Array<UserResponse>;
  /**
   * List of 10 latest reactions of authenticated user to this message
   */
  own_reactions: Array<ReactionResponse>;
  /**
   * A list of user ids that have restricted visibility to the message, if the list is not empty, the message is only visible to the users in the list
   */
  restricted_visibility: Array<string>;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
  custom: Record<string, any>;
  /**
   * An object containing number of reactions of each type. Key: reaction type (string), value: number of reactions (int)
   */
  reaction_counts: Record<string, number>;
  /**
   * An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)
   */
  reaction_scores: Record<string, number>;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * Contains provided slash command
   */
  command?: string;
  /**
   * Date/time of deletion
   */
  deleted_at?: TimestampNS;
  deleted_for_me?: boolean;
  message_text_updated_at?: TimestampNS;
  /**
   * Should be empty if `text` is provided. Can only be set when using server-side API
   */
  mml?: string;
  /**
   * ID of parent message (thread)
   */
  parent_id?: string;
  /**
   * Date when pinned message expires
   */
  pin_expires?: TimestampNS;
  /**
   * Date when message got pinned
   */
  pinned_at?: TimestampNS;
  /**
   * Identifier of the poll to include in the message
   */
  poll_id?: string;
  quoted_message_id?: string;
  /**
   * Whether thread reply should be shown in the channel as well
   */
  show_in_channel?: boolean;
  /**
   * Feeds collections this message references, as name:id
   */
  collection_refs?: Array<string>;
  /**
   * List of user group IDs mentioned in the message. Group members who are also channel members will receive push notifications based on their push preferences. Max 10 groups
   */
  mentioned_group_ids?: Array<string>;
  /**
   * List of mentioned user group objects.
   */
  mentioned_groups?: Array<UserGroupResponse>;
  /**
   * List of roles mentioned in the message (e.g. admin, channel_moderator, custom roles). Members with matching roles will receive push notifications based on their push preferences. Max 10 roles
   */
  mentioned_roles?: Array<string>;
  /**
   * The viewer's own marks on this message, for example played. Omitted when marks are off for the channel type
   */
  own_marks?: Array<OwnMarkResponse>;
  /**
   * List of users who participate in thread
   */
  thread_participants?: Array<UserResponse>;
  /**
   * The collections in collection_refs with their current data, keyed by reference. A reference that does not resolve has status notfound
   */
  collections?: Record<string, EnrichedCollectionResponse>;
  /**
   * User response object
   */
  deleted_by?: UserResponse;
  draft?: DraftResponse;
  /**
   * Object with translations. Key `language` contains the original language key. Other keys contain translations
   */
  i18n?: Record<string, string>;
  /**
   * Contains image moderation information
   */
  image_labels?: Record<string, Array<string>>;
  /**
   * On the viewer's own messages: who marked them, per mark type (for example played). Omitted when marks are off for the channel type
   */
  mark_groups?: Record<string, MarkGroupResponse>;
  member?: ChannelMemberPartialResponse;
  /**
   * Channel member data for the users mentioned in the message, keyed by user id. Only present when the app has member custom on mentioned users enabled, and only for the first two mentioned users of each message
   */
  mentioned_channel_members?: Record<string, ChannelMemberPartialResponse>;
  moderation?: ModerationV2Response;
  /**
   * User response object
   */
  pinned_by?: UserResponse;
  poll?: PollResponseData;
  /**
   * Represents any chat message
   */
  quoted_message?: MessageResponse;
  reaction_groups?: Record<string, ReactionGroupResponse>;
  reminder?: ReminderResponseData;
  shared_location?: SharedLocationResponseData;
}

export interface MetricDescriptor {
  label: string;
  description?: string;
  unit?: string;
}

export interface MetricStats {
  /**
   * Aggregated total value
   */
  total: number;
  /**
   * Per-day values (only present in daily mode)
   */
  daily?: Array<DailyValue>;
}

export interface MetricThreshold {
  level: string;
  operator: string;
  value: number;
  value_unit?: string;
  window_seconds?: number;
}

export interface MetricTimeSeries {
  data_points?: Array<Array<number>>;
}

export interface MetricsPct {
  freezes?: number;
  geo?: number;
  jitter?: number;
  latency?: number;
  quality_score?: number;
}

export type ModerationAction =
  'flag' | 'shadow' | 'remove' | 'bounce' | 'bounce_flag' | 'bounce_remove';

export interface ModerationActionConfigResponse {
  /**
   * The action to take
   */
  action: string;
  /**
   * Description of what this action does
   */
  description: string;
  /**
   * Type of entity this action applies to
   */
  entity_type: string;
  /**
   * Icon for the dashboard
   */
  icon: string;
  /**
   * Display order (lower numbers shown first)
   */
  order: number;
  id?: string;
  /**
   * Queue type this action config belongs to
   */
  queue_type?: string;
  /**
   * Custom data for the action
   */
  custom?: Record<string, any>;
}

export interface ModerationAnalysisFailedEvent {
  created_at: TimestampNS;
  type: string;
  /**
   * The moderation policy key the request targeted.
   */
  config_key?: string;
  /**
   * Echo of the `entity_creator_id` on the /analyze request.
   */
  entity_creator_id?: string;
  /**
   * Echo of the `entity_id` on the /analyze request.
   */
  entity_id?: string;
  /**
   * Echo of the `entity_type` on the /analyze request.
   */
  entity_type?: string;
  received_at?: TimestampNS;
  /**
   * Echo of the request's `content_ids`, keyed by text/image label. On keyframe and caption streams every request repeats the same entity_type/entity_id/entity_creator_id, so this is what identifies the specific submission that went unscreened.
   */
  content_ids?: Record<string, string>;
  /**
   * Echo of the `custom` metadata on the /analyze request.
   */
  custom?: Record<string, any>;
}

export interface ModerationBanResponse {
  duration: string;
}

export interface ModerationCallResponse {
  backstage: boolean;
  captioning: boolean;
  cid: string;
  created_at: TimestampNS;
  current_session_id: string;
  id: string;
  recording: boolean;
  transcribing: boolean;
  translating: boolean;
  type: string;
  updated_at: TimestampNS;
  blocked_user_ids: Array<string>;
  custom: Record<string, any>;
  channel_cid?: string;
  ended_at?: TimestampNS;
  join_ahead_time_seconds?: number;
  routing_number?: string;
  starts_at?: TimestampNS;
  team?: string;
  /**
   * User response object
   */
  created_by?: UserResponse;
}

export interface ModerationCheckCompletedEvent {
  created_at: TimestampNS;
  /**
   * The ID of entity which was moderated
   */
  entity_id: string;
  /**
   * The type of the entity which was moderated
   */
  entity_type: string;
  /**
   * The recommended action
   */
  recommended_action: string;
  /**
   * The review queue item ID
   */
  review_queue_item_id: string;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
  /**
   * Content payload for moderation
   */
  moderation_payload?: ModerationPayloadResponse;
}

export interface ModerationConfig {
  async?: boolean;
  created_at?: Date | string;
  key?: string;
  published_version?: number;
  team?: string;
  updated_at?: Date | string;
  supported_video_call_harm_types?: Array<string>;
  ai_image_config?: AIImageConfig;
  ai_image_lite_config?: BodyguardImageAnalysisConfig;
  ai_text_config?: AITextConfig;
  ai_video_config?: AIVideoConfig;
  automod_platform_circumvention_config?: AutomodPlatformCircumventionConfig;
  automod_semantic_filters_config?: AutomodSemanticFiltersConfig;
  automod_toxicity_config?: AutomodToxicityConfig;
  block_list_config?: BlockListConfig;
  flood_config?: FloodConfig;
  google_vision_config?: GoogleVisionConfig;
  llm_config?: LLMConfig;
  velocity_filter_config?: VelocityFilterConfig;
  video_call_rule_config?: VideoCallRuleConfig;
}

export interface ModerationContextCaptionResponse {
  content_id: string;
  entity_creator_id: string;
  published_at: TimestampNS;
  received_at: TimestampNS;
  text: string;
  timestamp_source: string;
  truncated?: boolean;
}

export interface ModerationCustomActionEvent {
  /**
   * The ID of the custom action that was executed
   */
  action_id: string;
  created_at: TimestampNS;
  custom: Record<string, any>;
  review_queue_item: ReviewQueueItemResponse;
  type: string;
  received_at?: TimestampNS;
  /**
   * Additional options passed to the custom action
   */
  action_options?: Record<string, any>;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
}

export interface ModerationDashboardPreferences {
  async_review_queue_upsert?: boolean;
  block_foreign_cdn_attachments?: boolean;
  custom_views_enabled?: boolean;
  disable_action_logs?: boolean;
  disable_audit_logs?: boolean;
  disable_flagging_reviewed_entity?: boolean;
  disable_review_queue?: boolean;
  enforce_shadow_server_side?: boolean;
  escalation_queue_enabled?: boolean;
  flag_user_on_flagged_content?: boolean;
  include_attachment_payload?: boolean;
  media_queue_blur_enabled?: boolean;
  text_redaction_enabled?: boolean;
  allowed_moderation_action_reasons?: Array<string>;
  escalation_reasons?: Array<string>;
  filterable_custom_keys?: Array<string>;
  keyframe_classifications_map?: Record<string, Record<string, boolean>>;
  media_label_display?: Record<string, string>;
  overview_dashboard?: OverviewDashboardConfig;
}

export interface ModerationEngineConfigRequest {
  /**
   * LLM model used when the provider resolves to llm, or a Stream model with provider stream (an alias, or a pinned version the server accepts). Not allowed with provider nlp. Empty uses the app's moderation settings, or the latest Stream model
   */
  model?:
    | 'gpt-4o-mini'
    | 'gpt-4o'
    | 'gpt-6-luna'
    | 'stream-mammoth-1'
    | 'stream-elephant-1'
    | 'stream-whale-1';
  /**
   * llm, nlp or stream. Empty follows the app's LLM moderation setting
   */
  provider?: 'llm' | 'nlp' | 'stream';
  /**
   * OpenAI reasoning effort for model. Requires model, and must be one the model accepts. Empty uses the model's default
   */
  reasoning_effort?: string;
  /**
   * How sure a Stream model must be before it flags: relaxed, balanced or strict. Only with provider stream. Empty is balanced
   */
  strictness?: 'relaxed' | 'balanced' | 'strict';
}

export interface ModerationEngineConfigResponse {
  /**
   * LLM model used when the provider resolves to llm, or a Stream model with provider stream (an alias, or a pinned version the server accepts). Not allowed with provider nlp. Empty uses the app's moderation settings, or the latest Stream model
   */
  model?: string;
  /**
   * llm, nlp or stream. Empty follows the app's LLM moderation setting
   */
  provider?: 'llm' | 'nlp' | 'stream';
  /**
   * OpenAI reasoning effort for model. Requires model, and must be one the model accepts. Empty uses the model's default
   */
  reasoning_effort?: string;
  /**
   * How sure a Stream model must be before it flags: relaxed, balanced or strict. Only with provider stream. Empty is balanced
   */
  strictness?: 'relaxed' | 'balanced' | 'strict';
}

export interface ModerationFeedbackItemResponse {
  /**
   * When the item was submitted; all items of one submission share it
   */
  created_at: TimestampNS;
  /**
   * Feedback item ID
   */
  id: string;
  /**
   * false_positive or false_negative
   */
  kind: string;
  /**
   * Bodyguard's ID for the delivered feedback
   */
  bodyguard_feedback_id?: string;
  /**
   * When Bodyguard accepted the feedback; unset if not sent
   */
  bodyguard_sent_at?: TimestampNS;
  /**
   * Channel of a single-message feedback
   */
  channel_id?: string;
  /**
   * Moderator's confidence
   */
  confidence?: string;
  /**
   * Action the content had
   */
  current_recommended_action?: string;
  /**
   * Moderator's description
   */
  description?: string;
  /**
   * ID of the moderated entity
   */
  entity_id?: string;
  /**
   * Type of the moderated entity
   */
  entity_type?: string;
  /**
   * Action the moderator expected
   */
  expected_recommended_action?: string;
  /**
   * Flag the feedback disputes
   */
  flag_id?: string;
  /**
   * Image content of the item
   */
  image_url?: string;
  /**
   * Publish time of a single-message feedback
   */
  published_at?: string;
  /**
   * Which content of the entity the item is about
   */
  reference?: string;
  /**
   * Moderator who submitted the feedback
   */
  reporter_id?: string;
  /**
   * Review queue item the feedback is about
   */
  review_queue_item_id?: string;
  /**
   * Text content of the item
   */
  text?: string;
  /**
   * Labels the content had
   */
  current_labels?: Array<string>;
  /**
   * Labels the moderator expected
   */
  expected_labels?: Array<string>;
}

export interface ModerationFeedbackSubmissionResponse {
  /**
   * When the submission was made
   */
  created_at: TimestampNS;
  /**
   * Number of items in the submission, matching the filter or not
   */
  item_count: number;
  /**
   * Number of items in the submission that match the filter, including those left out by item_limit
   */
  matched_count: number;
  /**
   * Number of items in the submission that Bodyguard accepted
   */
  sent_count: number;
  /**
   * The submission's items that match the filter
   */
  items: Array<ModerationFeedbackItemResponse>;
  /**
   * ID of the moderated entity
   */
  entity_id?: string;
  /**
   * Type of the moderated entity
   */
  entity_type?: string;
  /**
   * Moderator who submitted the feedback
   */
  reporter_id?: string;
  /**
   * Review queue item the feedback is about
   */
  review_queue_item_id?: string;
  /**
   * Distinct labels the submission's items had
   */
  current_labels?: Array<string>;
  /**
   * Distinct labels the moderator expected across the submission's items
   */
  expected_labels?: Array<string>;
}

export interface ModerationFlagResponse {
  created_at: TimestampNS;
  entity_id: string;
  entity_type: string;
  type: string;
  updated_at: TimestampNS;
  user_id: string;
  result: Array<Record<string, any>>;
  content_published_at?: TimestampNS;
  entity_creator_id?: string;
  /**
   * Unique identifier of the flag
   */
  id?: string;
  reason?: string;
  review_queue_item_id?: string;
  labels?: Array<string>;
  custom?: Record<string, any>;
  /**
   * Content payload for moderation
   */
  moderation_payload?: ModerationPayloadResponse;
  review_context?: ModerationReviewContextResponse;
  review_queue_item?: ReviewQueueItemResponse;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface ModerationFlaggedEvent {
  /**
   * The type of content that was flagged
   */
  content_type: string;
  created_at: TimestampNS;
  /**
   * The ID of the flagged content
   */
  object_id: string;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
}

export interface ModerationImageAnalysisCompleteEvent {
  created_at: TimestampNS;
  type: string;
  /**
   * The moderation policy key that was applied.
   */
  config_key?: string;
  /**
   * Echo of the `entity_creator_id` on the /analyze request.
   */
  entity_creator_id?: string;
  /**
   * Echo of the `entity_id` on the /analyze request.
   */
  entity_id?: string;
  /**
   * Echo of the `entity_type` on the /analyze request.
   */
  entity_type?: string;
  received_at?: TimestampNS;
  /**
   * Review queue row ID for deep-linking into the dashboard.
   */
  review_queue_item_id?: string;
  /**
   * Echo of the `custom` metadata on the /analyze request.
   */
  custom?: Record<string, any>;
  /**
   * Per-image verdicts, same shape as the /analyze HTTP response. Each entry carries `id` when the request supplied `content_ids`.
   */
  images?: Record<string, AnalyzeImageField>;
  /**
   * Per-text-field verdicts, same shape as the /analyze HTTP response. Each entry carries `id` when the request supplied `content_ids`.
   */
  texts?: Record<string, AnalyzeTextField>;
}

export interface ModerationMarkReviewedEvent {
  created_at: TimestampNS;
  custom: Record<string, any>;
  item: ReviewQueueItemResponse;
  type: string;
  received_at?: TimestampNS;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
}

export interface ModerationPayload {
  country_code?: string;
  audios?: Array<string>;
  country_codes?: Array<string>;
  image_ordered_keys?: Array<string>;
  images?: Array<string>;
  other_media?: Array<string>;
  text_ordered_keys?: Array<string>;
  texts?: Array<string>;
  videos?: Array<string>;
  custom?: Record<string, any>;
  image_ids?: Record<string, string>;
  text_ids?: Record<string, string>;
}

export interface ModerationPayloadRequest {
  /**
   * Audio URLs to moderate
   */
  audios?: Array<string>;
  /**
   * Image URLs to moderate (max 30)
   */
  images?: Array<string>;
  /**
   * Text content to moderate
   */
  texts?: Array<string>;
  /**
   * Video URLs to moderate
   */
  videos?: Array<string>;
  /**
   * Custom data for moderation
   */
  custom?: Record<string, any>;
}

export interface ModerationPayloadResponse {
  /**
   * Audio URLs to moderate
   */
  audios?: Array<string>;
  /**
   * Caller-supplied keys for images, index-aligned with images[]
   */
  image_ordered_keys?: Array<string>;
  /**
   * Image URLs to moderate
   */
  images?: Array<string>;
  /**
   * Media URLs from attachments outside the typed image/video/audio lists (custom attachment types such as GIF pickers)
   */
  other_media?: Array<string>;
  /**
   * Caller-supplied keys for texts (e.g. "title", "description"), index-aligned with texts[]
   */
  text_ordered_keys?: Array<string>;
  /**
   * Text content to moderate
   */
  texts?: Array<string>;
  /**
   * Video URLs to moderate
   */
  videos?: Array<string>;
  /**
   * Custom data for moderation
   */
  custom?: Record<string, any>;
  /**
   * Caller-supplied content IDs per image key (from content_ids on /analyze)
   */
  image_ids?: Record<string, string>;
  /**
   * Caller-supplied content IDs per text key (from content_ids on /analyze)
   */
  text_ids?: Record<string, string>;
}

export interface ModerationQueueResponse {
  created_at: TimestampNS;
  created_by: string;
  description: string;
  id: string;
  item_count: number;
  item_count_capped: boolean;
  item_count_pending: boolean;
  name: string;
  type: string;
  updated_at: TimestampNS;
  sort: Array<Record<string, any>>;
  filters: Record<string, any>;
}

export interface ModerationResponse {
  /**
   * Action taken by automod
   */
  action: string;
  /**
   * Explicit score
   */
  explicit: number;
  /**
   * Spam score
   */
  spam: number;
  /**
   * Toxicity score
   */
  toxic: number;
}

export interface ModerationReviewContextResponse {
  available: boolean;
  captured_at: TimestampNS;
  cutoff_at: TimestampNS;
  kind: string;
  version: number;
  captions: Array<ModerationContextCaptionResponse>;
  reason?: string;
  truncated?: boolean;
}

export interface ModerationRuleInfo {
  description: string;
  id: string;
  name: string;
  type: string;
}

export interface ModerationRuleV2Response {
  created_at: TimestampNS;
  description: string;
  enabled: boolean;
  id: string;
  name: string;
  rule_type: string;
  team: string;
  updated_at: TimestampNS;
  config_keys: Array<string>;
  cooldown_period?: string;
  logic?: string;
  action_sequences?: Array<CallRuleActionSequence>;
  conditions?: Array<RuleBuilderCondition>;
  groups?: Array<RuleBuilderConditionGroup>;
  action?: RuleBuilderAction;
}

export interface ModerationRulesTriggeredEvent {
  created_at: TimestampNS;
  /**
   * The ID of the entity that triggered the rule
   */
  entity_id: string;
  /**
   * The type of the entity (call, user, message, etc.)
   */
  entity_type: string;
  /**
   * The ID of the user who triggered the rule
   */
  user_id: string;
  /**
   * Array of action types that were triggered
   */
  triggered_actions: Array<string>;
  custom: Record<string, any>;
  rule: ModerationRuleInfo;
  type: string;
  /**
   * Application ID the rule belongs to.
   */
  app_id?: number;
  /**
   * The `category` sent on the labels request. Omitted when the event was not produced by the labels API.
   */
  category?: string;
  /**
   * CID of the channel the moderated content belongs to. Omitted when the content has no channel.
   */
  channel_cid?: string;
  received_at?: TimestampNS;
  /**
   * The review queue item ID if applicable
   */
  review_queue_item_id?: string;
  /**
   * Highest severity (`LOW` / `MEDIUM` / `HIGH` / `CRITICAL`) among the moderation results that carried a matched label. Omitted when no label matched or the provider reports no severity.
   */
  severity?: string;
  /**
   * Configured count that fires the condition. This is the number stored on the rule, not the live counter.
   */
  threshold?: number;
  /**
   * Configured window of the condition that fired, for example 10m.
   */
  time_window?: string;
  /**
   * The violation number for call rules (optional)
   */
  violation_number?: number;
  /**
   * Blocklists that the rule's blocklist conditions (`text_content`, `text_rule`) matched, each with the text it matched in the content. Omitted when the rule has no such condition or none matched.
   */
  matched_blocklists?: Array<MatchedBlocklist>;
  /**
   * Ordered list of contents whose verdicts contributed to an aggregation rule's threshold. Populated only for aggregation rules when callers supplied `content_ids`.
   */
  matched_contents?: Array<MatchedContent>;
  /**
   * Harm labels on the moderated content that the rule's text label conditions (`text_content`, `text_rule`) matched. Omitted when the rule has no such condition.
   */
  matched_labels?: Array<string>;
  /**
   * Cross-user webhook_only flood rules only: the distinct users who sent the content since the previous webhook for this rule. Omitted on other events.
   */
  matched_user_ids?: Array<string>;
  /**
   * The rule's config_keys. Omitted when the rule is application-wide.
   */
  scope?: Array<string>;
  app_count?: AppCountInfo;
  intent?: IntentEvaluationInfo;
}

export interface ModerationTextAnalysisCompleteEvent {
  created_at: TimestampNS;
  type: string;
  /**
   * The moderation policy key that was applied.
   */
  config_key?: string;
  /**
   * Echo of the `entity_creator_id` on the /analyze request.
   */
  entity_creator_id?: string;
  /**
   * Echo of the `entity_id` on the /analyze request.
   */
  entity_id?: string;
  /**
   * Echo of the `entity_type` on the /analyze request.
   */
  entity_type?: string;
  received_at?: TimestampNS;
  /**
   * Review queue row ID for deep-linking into the dashboard.
   */
  review_queue_item_id?: string;
  /**
   * Echo of the `custom` metadata on the /analyze request.
   */
  custom?: Record<string, any>;
  /**
   * Per-text-field verdicts, same shape as the /analyze HTTP response. Each entry carries `id` when the request supplied `content_ids`.
   */
  texts?: Record<string, AnalyzeTextField>;
}

export interface ModerationV2Response {
  action: string;
  original_text: string;
  blocklist_matched?: string;
  platform_circumvented?: boolean;
  semantic_filter_matched?: string;
  blocklists_matched?: Array<string>;
  image_harms?: Array<string>;
  text_harms?: Array<string>;
}

export interface MuteChannelRequest {
  /**
   * Duration of mute in milliseconds
   */
  expiration?: number;
  user_id?: string;
  /**
   * Channel CIDs to mute (if multiple channels)
   */
  channel_cids?: Array<string>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface MuteChannelResponse {
  duration: string;
  /**
   * Object with mutes (if multiple channels were muted)
   */
  channel_mutes?: Array<ChannelMute>;
  channel_mute?: ChannelMute;
  own_user?: OwnUserResponse;
}

export interface MuteRequest {
  /**
   * User IDs to mute (if multiple users)
   */
  target_ids: Array<string>;
  /**
   * Duration of mute in minutes
   */
  timeout?: number;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface MuteResponse {
  duration: string;
  /**
   * Object with mutes (if multiple users were muted)
   */
  mutes?: Array<UserMuteResponse>;
  /**
   * A list of users that can't be found. Common cause for this is deleted users
   */
  non_existing_users?: Array<string>;
  own_user?: OwnUserResponse;
}

export interface MuteUsersRequest {
  audio?: boolean;
  mute_all_users?: boolean;
  muted_by_id?: string;
  screenshare?: boolean;
  screenshare_audio?: boolean;
  video?: boolean;
  user_ids?: Array<string>;
  /**
   * User request object
   */
  muted_by?: UserRequest;
}

export interface MuteUsersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface NetworkMetricsReportResponse {
  average_connection_time?: number;
  average_jitter?: number;
  average_latency?: number;
  average_time_to_reconnect?: number;
}

export interface NoiseCancellationSettings {
  /**
   * Whether a call feature is available, disabled, or turned on automatically.
   */
  mode: FeatureActivationMode;
}

export interface NoraEvidence {
  /**
   * The card's strength: how many items it is based on
   */
  count: number;
  /**
   * Items with a moderator action matching the prior Nora recommendation
   */
  moderator_confirmed: number;
  /**
   * Items with a moderator action differing from the prior Nora recommendation
   */
  moderator_disagreed: number;
  /**
   * Up to 10 examples
   */
  items: Array<NoraEvidenceItem>;
  /**
   * Up to 2 figures the card shows
   */
  metrics: Array<NoraMetric>;
  assessment_at?: TimestampNS;
  assessment_count?: number;
  assessment_hash?: string;
  /**
   * Days the items fall on
   */
  distinct_days?: number;
  guidance_hash?: string;
  /**
   * No moderator decides these items
   */
  nora_only?: boolean;
  policy_key?: string;
  /**
   * The write-up prompt the card was written with
   */
  prompt_version?: string;
  /**
   * Evidence team scope
   */
  team?: string;
  /**
   * Days the detector read
   */
  window_days?: number;
  /**
   * Exact source record IDs when the finding can enumerate them
   */
  affected_record_ids?: Array<string>;
  /**
   * Source references cited by the assessment
   */
  assessment_references?: Array<NoraEvidenceItem>;
  /**
   * The blocklist terms that matched most often
   */
  matched_terms?: Array<string>;
  related_subjects?: Array<string>;
  assessment?: Assessment;
  link?: NoraLink;
  /**
   * The one concrete change a Nora insight card asks a moderator to make
   */
  proposal?: NoraProposal;
  review_link?: NoraLink;
  subject_link?: NoraLink;
}

export interface NoraEvidenceItem {
  created_at: TimestampNS;
  account_created_at?: TimestampNS;
  author_id?: string;
  channel_id?: string;
  entity_type?: string;
  label_result_id?: string;
  native_message_id?: string;
  reason?: string;
  record_id?: string;
  review_queue_item_id?: string;
  role?: string;
  text?: string;
  time_basis?: string;
  verdict?: string;
}

export interface NoraGuidancePayload {
  instructions?: string;
  skills?: Array<NoraSkillPayload>;
}

export interface NoraInsightCardResponse {
  duration: string;
  /**
   * One Nora insight card
   */
  insight: NoraInsightResponse;
}

export interface NoraInsightEvent {
  /**
   * created or reopened
   */
  change: string;
  created_at: TimestampNS;
  /**
   * The card id
   */
  insight_id: string;
  /**
   * suggestion, category_spike or user_finding
   */
  kind: string;
  /**
   * low, medium, high or critical
   */
  priority: string;
  /**
   * What Nora recommends
   */
  recommendation: string;
  /**
   * Who or what the card is about
   */
  subject_id: string;
  /**
   * user, rule, blocklist, label or policy
   */
  subject_type: string;
  /**
   * What the card says
   */
  summary: string;
  /**
   * One line
   */
  title: string;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
}

export interface NoraInsightResponse {
  /**
   * What is wrong, in the policy's own terms
   */
  category: string;
  /**
   * When the card was first opened
   */
  created_at: TimestampNS;
  /**
   * Stable key of the card's subject
   */
  fingerprint: string;
  /**
   * Card id
   */
  id: string;
  /**
   * Detector kind that wrote the card
   */
  kind: string;
  /**
   * When a run last found the subject over the bar
   */
  last_seen_at: TimestampNS;
  /**
   * The card is never reopened
   */
  never_again: boolean;
  /**
   * How soon a person should look: low, medium, high or critical. Empty on a card written before priority existed
   */
  priority: '' | 'low' | 'medium' | 'high' | 'critical';
  /**
   * What Nora recommends
   */
  recommendation: string;
  /**
   * open, dismissed, applied or resolved
   */
  status: string;
  /**
   * User id, rule id, blocklist name, label or policy key
   */
  subject_id: string;
  /**
   * user, rule, blocklist, label or policy
   */
  subject_type: string;
  /**
   * Nora's explanation in plain words, one or two sentences
   */
  summary: string;
  /**
   * One line
   */
  title: string;
  /**
   * When the card last changed
   */
  updated_at: TimestampNS;
  /**
   * What a Nora insight card is based on and the change it proposes
   */
  evidence: NoraEvidence;
  /**
   * Why the card was dismissed
   */
  dismiss_reason?: string;
  /**
   * The Users queue item a user finding opened
   */
  review_queue_item_id?: string;
}

export interface NoraLink {
  kind: string;
  params?: Record<string, any>;
}

export interface NoraMetric {
  label: string;
  value: string;
  hint?: string;
}

export interface NoraProposal {
  /**
   * What to change
   */
  change:
    | 'add_instruction'
    | 'remove_blocklist_terms'
    | 'add_allowlist_terms'
    | 'edit_rule'
    | 'change_setting'
    | 'change_label_action'
    | 'add_policy_label'
    | 'add_blocklist_terms'
    | 'review_user'
    | 'review_items';
  /**
   * One short sentence a moderator can follow
   */
  steps: string;
  /**
   * The exact name the change applies to: a blocklist name, rule name, label, policy key or user id
   */
  target: string;
  /**
   * The label's new action, for change_label_action
   */
  action?: string;
  /**
   * The setting's current value, for change_setting
   */
  from?: string;
  /**
   * The rule or blocklist setting to change, for change_setting
   */
  setting?: string;
  /**
   * The exact sentence to paste, for add_instruction, edit_rule and add_policy_label
   */
  text?: string;
  /**
   * The setting's new value, for change_setting
   */
  to?: string;
  /**
   * The exact words to add or remove, for remove_blocklist_terms, add_allowlist_terms and add_blocklist_terms
   */
  terms?: Array<string>;
}

export interface NoraSkillPayload {
  content?: string;
  name?: string;
}

export interface NoraSkipDetailsResponse {
  skipped_at: TimestampNS;
  age_seconds?: number;
  daily_limit?: number;
  flag_created_at?: TimestampNS;
  max_age_seconds?: number;
  queue_capacity?: number;
}

export interface NotificationComment {
  /**
   * The text of the comment
   */
  comment: string;
  /**
   * The ID of the comment
   */
  id: string;
  /**
   * The ID of the user who wrote the comment
   */
  user_id: string;
  /**
   * The ID of the parent comment when this comment is a reply; omitted for top-level comments
   */
  parent_id?: string;
  /**
   * Attachments on the comment
   */
  attachments?: Array<Attachment>;
}

export interface NotificationConfig {
  /**
   * Time window for deduplicating notification activities (reactions and follows). Empty or '0' = always deduplicate (default). Examples: '1h', '24h', '7d', '1w'
   */
  deduplication_window?: string;
  /**
   * Whether to track read status
   */
  track_read?: boolean;
  /**
   * Whether to track seen status
   */
  track_seen?: boolean;
}

export interface NotificationContext {
  target?: NotificationTarget;
  trigger?: NotificationTrigger;
}

export interface NotificationFeedUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The ID of the feed
   */
  fid: string;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.notification_feed.updated" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  /**
   * Aggregated activities for notification feeds
   */
  aggregated_activities?: Array<AggregatedActivityResponse>;
  notification_status?: NotificationStatusResponse;
  user?: UserResponseCommonFields;
}

export interface NotificationMarkUnreadEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  /**
   * The type of event: "notification.mark_unread" in this case
   */
  type: string;
  /**
   * The ID of the channel which was marked as unread
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  channel_message_count?: number;
  /**
   * The type of the channel which was marked as unread
   */
  channel_type?: string;
  /**
   * The CID of the channel which was marked as unread
   */
  cid?: string;
  /**
   * The ID of the first unread message
   */
  first_unread_message_id?: string;
  /**
   * The time when the channel/thread was marked as unread
   */
  last_read_at?: TimestampNS;
  /**
   * The ID of the last read message
   */
  last_read_message_id?: string;
  received_at?: TimestampNS;
  /**
   * True when the channel was marked unread without a message: an unread dot with no counter
   */
  soft_unread?: boolean;
  /**
   * The team ID
   */
  team?: string;
  /**
   * The ID of the thread which was marked as unread
   */
  thread_id?: string;
  /**
   * The total number of unread messages
   */
  total_unread_count?: number;
  /**
   * The number of channels with unread messages
   */
  unread_channels?: number;
  /**
   * The total number of unread messages
   */
  unread_count?: number;
  /**
   * The number of unread messages in the channel/thread after first_unread_message_id
   */
  unread_messages?: number;
  /**
   * The total number of unread messages in the threads
   */
  unread_thread_messages?: number;
  /**
   * The number of unread threads
   */
  unread_threads?: number;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  channel_custom?: Record<string, any>;
  grouped_unread_channels?: Record<string, number>;
  user?: UserResponseCommonFields;
}

export interface NotificationParentActivity {
  id: string;
  text?: string;
  type?: string;
  user_id?: string;
  attachments?: Array<Attachment>;
}

export interface NotificationSettings {
  enabled: boolean;
  call_live_started: EventNotificationSettings;
  call_missed: EventNotificationSettings;
  call_notification: EventNotificationSettings;
  call_ring: EventNotificationSettings;
  session_started: EventNotificationSettings;
}

export interface NotificationSettingsRequest {
  enabled?: boolean;
  call_live_started?: EventNotificationSettingsRequest;
  call_missed?: EventNotificationSettingsRequest;
  call_notification?: EventNotificationSettingsRequest;
  call_ring?: EventNotificationSettingsRequest;
  session_started?: EventNotificationSettingsRequest;
}

export interface NotificationSettingsResponse {
  enabled: boolean;
  call_live_started: EventNotificationSettingsResponse;
  call_missed: EventNotificationSettingsResponse;
  call_notification: EventNotificationSettingsResponse;
  call_ring: EventNotificationSettingsResponse;
  session_started: EventNotificationSettingsResponse;
}

export interface NotificationStatusResponse {
  /**
   * Number of unread notifications
   */
  unread: number;
  /**
   * Number of unseen notifications
   */
  unseen: number;
  /**
   * When notifications were last read
   */
  last_read_at?: TimestampNS;
  /**
   * When notifications were last seen
   */
  last_seen_at?: TimestampNS;
  /**
   * Deprecated: use is_read on each activity/group instead. IDs of activities that have been read. Capped at ~101 entries for aggregated feeds.
   */
  read_activities?: Array<string>;
  /**
   * Deprecated: use is_seen on each activity/group instead. IDs of activities that have been seen. Capped at ~101 entries for aggregated feeds.
   */
  seen_activities?: Array<string>;
}

export interface NotificationTarget {
  /**
   * The ID of the target (activity ID or user ID)
   */
  id: string;
  /**
   * The name of the target user (for user targets like follows)
   */
  name?: string;
  /**
   * The text content of the target activity (for activity targets)
   */
  text?: string;
  /**
   * The type of the target activity (for activity targets)
   */
  type?: string;
  /**
   * The ID of the user who created the target activity (for activity targets)
   */
  user_id?: string;
  /**
   * Attachments on the target activity (for activity targets)
   */
  attachments?: Array<Attachment>;
  comment?: NotificationComment;
  /**
   * Custom data from the target activity
   */
  custom?: Record<string, any>;
  parent_activity?: NotificationParentActivity;
}

export interface NotificationThreadMessageNewEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  message_id: string;
  /**
   * The ID of the thread
   */
  thread_id: string;
  /**
   * The number of watchers
   */
  watcher_count: number;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
  custom: Record<string, any>;
  /**
   * Represents any chat message
   */
  message: MessageResponse;
  /**
   * The type of event: "notification.message_new" in this case
   */
  type: string;
  /**
   * The ID of the channel where the message was sent
   */
  channel_id?: string;
  channel_member_count?: number;
  channel_message_count?: number;
  /**
   * The type of the channel where the message was sent
   */
  channel_type?: string;
  /**
   * The CID of the channel where the message was sent
   */
  cid?: string;
  parent_author?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  unread_thread_messages?: number;
  unread_threads?: number;
  /**
   * The participants of the thread
   */
  thread_participants?: Array<UserResponseCommonFields>;
  channel_custom?: Record<string, any>;
}

export interface NotificationTrigger {
  /**
   * Human-readable text describing the notification
   */
  text: string;
  /**
   * The type of notification (mention, reaction, comment, follow, etc.)
   */
  type: string;
  comment?: NotificationComment;
  /**
   * Custom data from the trigger object (comment, reaction, etc.)
   */
  custom?: Record<string, any>;
}

export interface OCRContentParameters {
  label_operator?: string;
  severity?: string;
  harm_labels?: Array<string>;
  severities?: Array<string>;
}

export interface OCRRule {
  /**
   * What a moderation rule does when it matches.
   */
  action: ModerationAction;
  label: string;
}

export interface OnlyUserID {
  id: string;
}

export interface OverviewDashboardConfig {
  default_date_range_days?: number;
  visible_charts?: Array<string>;
}

export interface OwnBatchRequest {
  /**
   * List of feed IDs to get own fields for
   */
  feeds: Array<string>;
  user_id?: string;
  /**
   * Optional list of specific fields to return. If not specified, all fields (own_follows, own_followings, own_capabilities, own_membership) are returned
   */
  fields?: Array<string>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface OwnBatchResponse {
  duration: string;
  /**
   * Map of feed ID to own fields data
   */
  data: Record<string, FeedOwnData>;
}

export const OwnCapability = {
  BLOCK_USERS: 'block-users',
  CHANGE_MAX_DURATION: 'change-max-duration',
  CREATE_CALL: 'create-call',
  CREATE_REACTION: 'create-reaction',
  ENABLE_NOISE_CANCELLATION: 'enable-noise-cancellation',
  END_CALL: 'end-call',
  JOIN_BACKSTAGE: 'join-backstage',
  JOIN_CALL: 'join-call',
  JOIN_ENDED_CALL: 'join-ended-call',
  KICK_USER: 'kick-user',
  MUTE_USERS: 'mute-users',
  PIN_FOR_EVERYONE: 'pin-for-everyone',
  READ_CALL: 'read-call',
  REMOVE_CALL_MEMBER: 'remove-call-member',
  SCREENSHARE: 'screenshare',
  SEND_AUDIO: 'send-audio',
  SEND_CLOSED_CAPTIONS_CALL: 'send-closed-captions-call',
  SEND_DATA: 'send-data',
  SEND_VIDEO: 'send-video',
  START_BROADCAST_CALL: 'start-broadcast-call',
  START_CLOSED_CAPTIONS_CALL: 'start-closed-captions-call',
  START_FRAME_RECORD_CALL: 'start-frame-record-call',
  START_INDIVIDUAL_RECORD_CALL: 'start-individual-record-call',
  START_RAW_RECORD_CALL: 'start-raw-record-call',
  START_RECORD_CALL: 'start-record-call',
  START_TRANSCRIPTION_CALL: 'start-transcription-call',
  STOP_BROADCAST_CALL: 'stop-broadcast-call',
  STOP_CLOSED_CAPTIONS_CALL: 'stop-closed-captions-call',
  STOP_FRAME_RECORD_CALL: 'stop-frame-record-call',
  STOP_INDIVIDUAL_RECORD_CALL: 'stop-individual-record-call',
  STOP_RAW_RECORD_CALL: 'stop-raw-record-call',
  STOP_RECORD_CALL: 'stop-record-call',
  STOP_TRANSCRIPTION_CALL: 'stop-transcription-call',
  TRANSCODE_CALL: 'transcode-call',
  UPDATE_CALL: 'update-call',
  UPDATE_CALL_MEMBER: 'update-call-member',
  UPDATE_CALL_PERMISSIONS: 'update-call-permissions',
  UPDATE_CALL_SETTINGS: 'update-call-settings',
} as const;

export type OwnCapability = (typeof OwnCapability)[keyof typeof OwnCapability];

export interface OwnMarkResponse {
  /**
   * When the mark was written
   */
  created_at: TimestampNS;
  /**
   * The mark type, for example played
   */
  type: string;
}

export interface OwnUserResponse {
  banned: boolean;
  created_at: TimestampNS;
  id: string;
  invisible: boolean;
  language: string;
  online: boolean;
  role: string;
  total_unread_count: number;
  unread_channels: number;
  /**
   * @deprecated
   * Deprecated: Use total_unread_count instead.
   */
  unread_count: number;
  unread_threads: number;
  updated_at: TimestampNS;
  blocked_user_ids: Array<string>;
  channel_mutes: Array<ChannelMute>;
  devices: Array<DeviceResponse>;
  mutes: Array<UserMuteResponse>;
  teams: Array<string>;
  custom: Record<string, any>;
  avg_response_time?: number;
  deactivated_at?: TimestampNS;
  deleted_at?: TimestampNS;
  image?: string;
  last_active?: TimestampNS;
  name?: string;
  revoke_tokens_issued_before?: TimestampNS;
  latest_hidden_channels?: Array<string>;
  /**
   * The privacy settings of the user.
   */
  privacy_settings?: PrivacySettingsResponse;
  /**
   * The push preference details.
   */
  push_preferences?: PushPreferencesResponse;
  teams_role?: Record<string, string>;
  total_unread_count_by_team?: Record<string, number>;
}

export interface PagerDefaults {
  /**
   * Number of records returned when `limit` is omitted.
   */
  limit: number;
}

export interface PagerRequest {
  limit?: number;
  next?: string;
  prev?: string;
}

export interface PagerResponse {
  next?: string;
  prev?: string;
}

export interface PaginationParams {
  id_gt?: number;
  id_gte?: number;
  id_lt?: number;
  id_lte?: number;
  limit?: number;
  offset?: number;
}

export interface ParsedPredefinedFilterResponse {
  name: string;
  filter: Record<string, any>;
  sort?: Array<SortParamRequest>;
}

export interface ParticipantCountByMinuteResponse {
  first: number;
  last: number;
  max: number;
  min: number;
  start_ts: TimestampNS;
}

export interface ParticipantCountOverTimeResponse {
  by_minute?: Array<ParticipantCountByMinuteResponse>;
}

export interface ParticipantReportResponse {
  sum: number;
  unique: number;
  max_concurrent?: number;
  by_browser?: Array<GroupedStatsResponse>;
  by_country?: Array<GroupedStatsResponse>;
  by_device?: Array<GroupedStatsResponse>;
  by_operating_system?: Array<GroupedStatsResponse>;
  count_over_time?: ParticipantCountOverTimeResponse;
  publishers?: PublisherStatsResponse;
  subscribers?: SubscriberStatsResponse;
}

export interface ParticipantSeriesPublisherStats {
  global_metrics_order?: Array<string>;
  global?: Record<string, Array<Array<number>>>;
  global_meta?: Record<string, MetricDescriptor>;
  global_thresholds?: Record<string, Array<MetricThreshold>>;
  tracks?: Record<string, Array<ParticipantSeriesTrackMetrics>>;
}

export interface ParticipantSeriesSubscriberStats {
  global_metrics_order?: Array<string>;
  subscriptions?: Array<ParticipantSeriesSubscriptionTrackMetrics>;
  global?: Record<string, Array<Array<number>>>;
  global_meta?: Record<string, MetricDescriptor>;
  global_thresholds?: Record<string, Array<MetricThreshold>>;
}

export interface ParticipantSeriesSubscriptionTrackMetrics {
  publisher_user_id: string;
  publisher_name?: string;
  publisher_user_session_id?: string;
  tracks?: Record<string, Array<ParticipantSeriesTrackMetrics>>;
}

export interface ParticipantSeriesTimeframe {
  max_points: number;
  since: TimestampNS;
  step_seconds: number;
  until: TimestampNS;
}

export interface ParticipantSeriesTrackMetrics {
  track_id: string;
  codec?: string;
  label?: string;
  rid?: string;
  track_type?: string;
  metrics_order?: Array<string>;
  metrics?: Record<string, Array<Array<number>>>;
  metrics_meta?: Record<string, MetricDescriptor>;
  thresholds?: Record<string, Array<MetricThreshold>>;
}

export interface ParticipantSeriesUserStats {
  metrics_order?: Array<string>;
  metrics?: Record<string, Array<Array<number>>>;
  metrics_meta?: Record<string, MetricDescriptor>;
  thresholds?: Record<string, Array<MetricThreshold>>;
}

export interface ParticipantSessionDetails {
  publisher_type: string;
  user_id: string;
  user_session_id: string;
  roles: Array<string>;
  duration_in_seconds?: number;
  joined_at?: TimestampNS;
  left_at?: TimestampNS;
}

export interface PendingMessageEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The method used for the pending message
   */
  method: string;
  custom: Record<string, any>;
  /**
   * The type of event: "message.pending" in this case
   */
  type: string;
  received_at?: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
  /**
   * Metadata attached to the pending message
   */
  metadata?: Record<string, string>;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface PendingMessageResponse {
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
  metadata?: Record<string, string>;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface PerSDKUsageReport {
  total: number;
  by_version: Record<string, number>;
}

export interface Percentiles {
  p50?: number;
  p95?: number;
}

export interface PerformanceAnalysisResponse {
  analysis_type: string;
  score: string;
  indexed_fields: Array<string>;
  recommendations: Array<string>;
  unindexed_fields: Array<string>;
  unindexed_sort_fields: Array<string>;
  warnings: Array<string>;
  last_analyzed?: TimestampNS;
  scan_type?: string;
}

export interface Permission {
  /**
   * Action name this permission is for (e.g. SendMessage)
   */
  action: string;
  /**
   * Whether this is a custom permission or built-in
   */
  custom: boolean;
  /**
   * Description of the permission
   */
  description: string;
  /**
   * Unique permission ID
   */
  id: string;
  /**
   * Level at which permission could be applied (app or channel). One of: app, channel
   */
  level: string;
  /**
   * Name of the permission
   */
  name: string;
  /**
   * Whether this permission applies to resource owner or not
   */
  owner: boolean;
  /**
   * Resource type that defines ownership for this permission's action (e.g. 'Channel' for CreateMessage, 'Message' for UpdateMessage). Identical across all variants of an action; primarily meaningful for owner grants.
   */
  owner_resource: string;
  /**
   * Whether this permission applies to teammates (multi-tenancy mode only)
   */
  same_team: boolean;
  /**
   * List of tags of the permission
   */
  tags: Array<string>;
  /**
   * MongoDB style condition which decides whether or not the permission is granted
   */
  condition?: Record<string, any>;
}

export interface PermissionRequest {
  /**
   * Action name this permission is for (e.g. SendMessage)
   */
  action: string;
  /**
   * Name of the permission
   */
  name: string;
  /**
   * MongoDB style condition which decides whether or not the permission is granted
   */
  condition: Record<string, any>;
  /**
   * Description of the permission
   */
  description?: string;
  /**
   * Whether this permission applies to resource owner or not
   */
  owner?: boolean;
  /**
   * Whether this permission applies to teammates (multi-tenancy mode only)
   */
  same_team?: boolean;
}

export interface PermissionRequestEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * The list of permissions requested by the user
   */
  permissions: Array<string>;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * The type of event: "call.permission_request" in this case
   */
  type: string;
}

export interface PinActivityRequest {
  /**
   * If true, enriches the activity's current_feed with own_* fields (own_follows, own_followings, own_capabilities, own_membership). Defaults to false for performance.
   */
  enrich_own_fields?: boolean;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface PinActivityResponse {
  /**
   * When the activity was pinned
   */
  created_at: TimestampNS;
  duration: string;
  /**
   * Fully qualified ID of the feed the activity was pinned to
   */
  feed: string;
  /**
   * ID of the user who pinned the activity
   */
  user_id: string;
  activity: ActivityResponse;
}

export interface PinRequest {
  /**
   * the session ID of the user who pinned the message
   */
  session_id: string;
  /**
   * the user ID of the user who pinned the message
   */
  user_id: string;
}

export interface PinResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface PlatformDataResponse {
  browser: BrowserDataResponse;
  device: DeviceDataResponse;
  os: ClientOSDataResponse;
}

export interface Policy {
  action: number;
  created_at: TimestampNS;
  name: string;
  owner: boolean;
  priority: number;
  updated_at: TimestampNS;
  resources: Array<string>;
  roles: Array<string>;
}

export interface PolicyConfig {
  max_age_hours: number;
}

export interface PolicyRequest {
  action: 'Deny' | 'Allow';
  /**
   * User-friendly policy name
   */
  name: string;
  /**
   * Whether policy applies to resource owner or not
   */
  owner: boolean;
  /**
   * Policy priority
   */
  priority: number;
  /**
   * List of resources to apply policy to
   */
  resources: Array<string>;
  /**
   * List of roles to apply policy to
   */
  roles: Array<string>;
}

export interface PolicyTestLabelDrift {
  changed: number;
  same: number;
}

export interface PolicyTestResult {
  created_at: TimestampNS;
  id: number;
  message_text: string;
  row_index: number;
  run_id: string;
  scored: boolean;
  actual_action?: string;
  expected_action?: string;
  failure_reason?: string;
  passed?: boolean;
  severity?: string;
  actual_labels?: Array<string>;
  expected_labels?: Array<string>;
  raw_response?: Record<string, any>;
}

export interface PolicyTestRow {
  content_type?: string;
  policy?: string;
  recommended_action?: string;
  text?: string;
  labels?: Array<string>;
}

export interface PolicyTestRun {
  config_key: string;
  created_at: TimestampNS;
  id: string;
  rows_completed: number;
  rows_total: number;
  set_id: string;
  status: string;
  task_id: string;
  triggered_by: string;
  completed_at?: TimestampNS;
  config_updated_at?: TimestampNS;
  error_message?: string;
  started_at?: TimestampNS;
  metrics?: PolicyTestRunMetrics;
}

export interface PolicyTestRunMetrics {
  mode: string;
  totals: PolicyTestTotals;
  by_label?: Record<string, PolicyTestLabelDrift>;
}

export interface PolicyTestRunResponse {
  duration: string;
  /**
   * Per-row results (only present once the run has finished)
   */
  results?: Array<PolicyTestResult>;
  run?: PolicyTestRun;
}

export interface PolicyTestSeedSpec {
  /**
   * How many rows to sample, newest first; capped at 1000
   */
  limit: number;
  /**
   * Sample only records carrying any of these labels; empty samples everything
   */
  labels?: Array<string>;
}

export interface PolicyTestSet {
  config_key: string;
  created_at: TimestampNS;
  created_by: string;
  id: string;
  mode: string;
  name: string;
  row_count: number;
  updated_at: TimestampNS;
  team?: string;
  rows?: Array<PolicyTestRow>;
  last_run?: PolicyTestRun;
}

export interface PolicyTestSetListResponse {
  duration: string;
  /**
   * List of policy test sets for the app
   */
  sets: Array<PolicyTestSet>;
}

export interface PolicyTestSetResponse {
  duration: string;
  /**
   * The set's baseline run (earliest completed run); later runs are scored against it. Absent until the first run completes
   */
  baseline_run_id?: string;
  /**
   * Retained run history for this set, newest first
   */
  recent_runs?: Array<PolicyTestRun>;
  set?: PolicyTestSet;
}

export interface PolicyTestTotals {
  failed: number;
  passed: number;
  rows: number;
  scored: number;
  unscored: number;
}

export interface PollClosedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  poll: PollResponseData;
  /**
   * The type of event: "poll.closed" in this case
   */
  type: string;
  activity_id?: string;
  /**
   * The CID of the channel containing the poll
   */
  cid?: string;
  /**
   * The ID of the message containing the poll
   */
  message_id?: string;
  received_at?: TimestampNS;
}

export interface PollDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  poll: PollResponseData;
  /**
   * The type of event: "poll.deleted" in this case
   */
  type: string;
  activity_id?: string;
  /**
   * The CID of the channel containing the poll
   */
  cid?: string;
  /**
   * The ID of the message containing the poll
   */
  message_id?: string;
  received_at?: TimestampNS;
}

export interface PollOptionInput {
  text?: string;
  custom?: Record<string, any>;
}

export interface PollOptionRequest {
  id: string;
  text?: string;
  custom?: Record<string, any>;
}

export interface PollOptionResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  poll_option: PollOptionResponseData;
}

export interface PollOptionResponseData {
  id: string;
  text: string;
  custom: Record<string, any>;
  text_i18n?: Record<string, string>;
}

export interface PollResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  poll: PollResponseData;
}

export interface PollResponseData {
  allow_answers: boolean;
  allow_user_suggested_options: boolean;
  answers_count: number;
  created_at: TimestampNS;
  created_by_id: string;
  description: string;
  enforce_unique_vote: boolean;
  id: string;
  name: string;
  updated_at: TimestampNS;
  vote_count: number;
  /**
   * Voting visibility of the poll
   */
  voting_visibility: VotingVisibility;
  latest_answers: Array<PollVoteResponseData>;
  options: Array<PollOptionResponseData>;
  own_votes: Array<PollVoteResponseData>;
  custom: Record<string, any>;
  latest_votes_by_option: Record<string, Array<PollVoteResponseData>>;
  vote_counts_by_option: Record<string, number>;
  is_closed?: boolean;
  max_votes_allowed?: number;
  /**
   * User response object
   */
  created_by?: UserResponse;
  description_i18n?: Record<string, string>;
  name_i18n?: Record<string, string>;
}

export interface PollUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  poll: PollResponseData;
  /**
   * The type of event: "poll.updated" in this case
   */
  type: string;
  activity_id?: string;
  /**
   * The CID of the channel containing the poll
   */
  cid?: string;
  /**
   * The ID of the message containing the poll
   */
  message_id?: string;
  received_at?: TimestampNS;
}

export interface PollVoteCastedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  poll: PollResponseData;
  poll_vote: PollVoteResponseData;
  /**
   * The type of event: "poll.vote_casted" in this case
   */
  type: string;
  activity_id?: string;
  /**
   * The CID of the channel containing the poll
   */
  cid?: string;
  /**
   * The ID of the message containing the poll
   */
  message_id?: string;
  received_at?: TimestampNS;
}

export interface PollVoteChangedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  poll: PollResponseData;
  poll_vote: PollVoteResponseData;
  /**
   * The type of event: "poll.vote_changed" in this case
   */
  type: string;
  activity_id?: string;
  /**
   * The CID of the channel containing the poll
   */
  cid?: string;
  /**
   * The ID of the message containing the poll
   */
  message_id?: string;
  received_at?: TimestampNS;
}

export interface PollVoteRemovedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  poll: PollResponseData;
  poll_vote: PollVoteResponseData;
  /**
   * The type of event: "poll.vote_removed" in this case
   */
  type: string;
  activity_id?: string;
  /**
   * The CID of the channel containing the poll
   */
  cid?: string;
  /**
   * The ID of the message containing the poll
   */
  message_id?: string;
  received_at?: TimestampNS;
}

export interface PollVoteResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  poll?: PollResponseData;
  vote?: PollVoteResponseData;
}

export interface PollVoteResponseData {
  created_at: TimestampNS;
  id: string;
  option_id: string;
  poll_id: string;
  updated_at: TimestampNS;
  answer_text?: string;
  is_answer?: boolean;
  user_id?: string;
  answer_text_i18n?: Record<string, string>;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface PollVotesResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Poll votes
   */
  votes: Array<PollVoteResponseData>;
  next?: string;
  prev?: string;
}

export interface PoorByCause {
  delivery: number;
  edge: number;
  isolated_local: number;
  source: number;
  unattributed: number;
}

export interface PoorTail {
  healthy_viewers: number;
  note: string;
  poor_total: number;
  poor_by_cause: PoorByCause;
  supporting: Supporting;
  healthy_pct?: number;
}

export interface PredefinedFilterResponse {
  created_at: TimestampNS;
  name: string;
  operation: string;
  updated_at: TimestampNS;
  filter: Record<string, any>;
  description?: string;
  query_id?: number;
  sort?: Array<SortParam>;
  performance?: PerformanceAnalysisResponse;
  stats?: PredefinedFilterStatsResponse;
}

export interface PredefinedFilterStatsResponse {
  calls: number;
  max_latency_ms: number;
  last_seen?: TimestampNS;
}

export interface PrivacySettingsResponse {
  /**
   * The settings for the delivery receipt events.
   */
  delivery_receipts?: DeliveryReceiptsResponse;
  /**
   * The settings for the read receipt events.
   */
  read_receipts?: ReadReceiptsResponse;
  /**
   * The settings for typing indicator events.
   */
  typing_indicators?: TypingIndicatorsResponse;
}

export interface PromoteTopicsRequest {
  /**
   * How long the promotion lasts, in seconds (60-86400)
   */
  ttl: number;
  /**
   * The tags to promote (1-10, each at most 255 characters)
   */
  tags: Array<string>;
  /**
   * The trend weight of the tags, above 0 and at most 1. Defaults to 1
   */
  weight?: number;
}

export interface PromoteTopicsResponse {
  duration: string;
  /**
   * A set of topics promoted for the For You trend signal until it expires
   */
  promoted_topic: PromotedTopicResponse;
}

export interface PromotedTopicResponse {
  /**
   * When the promotion expires
   */
  expires_at: TimestampNS;
  /**
   * The ID of the promotion
   */
  id: string;
  /**
   * When the promotion started
   */
  starts_at: TimestampNS;
  /**
   * The trend weight the tags get, between 0 and 1
   */
  weight: number;
  /**
   * The promoted topic tags
   */
  tags: Array<string>;
}

export interface PublishConfigVersionRequest {
  /**
   * Team associated with the configuration
   */
  team?: string;
  /**
   * Optional user ID to associate with the audit log entry
   */
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface PublishConfigVersionResponse {
  duration: string;
  config?: ConfigResponse;
}

export interface PublishScheduledActivityNowResponse {
  duration: string;
  /**
   * An activity scheduled to be published at a future time
   */
  scheduled_activity: ScheduledActivityResponse;
}

export interface PublishedTrackFlags {
  audio: boolean;
  screenshare: boolean;
  screenshare_audio: boolean;
  video: boolean;
}

export interface PublishedTrackMetrics {
  codec?: string;
  track_id?: string;
  track_type?: string;
  warnings?: Array<SessionWarningResponse>;
  bitrate?: MetricTimeSeries;
  framerate?: MetricTimeSeries;
  resolution?: ResolutionMetricsTimeSeries;
}

export interface PublishedTracks {
  audio: boolean;
  screenshare: boolean;
  screenshare_audio: boolean;
  video: boolean;
}

export interface PublisherAllMetrics {
  audio?: PublisherAudioMetrics;
  rtt_ms?: ActiveCallsLatencyStats;
  video?: PublisherVideoMetrics;
}

export interface PublisherAudioMetrics {
  jitter_ms?: ActiveCallsLatencyStats;
}

export interface PublisherSession {
  duration_min: number;
  started_offset_min: number;
  user_id: string;
  user_session_id: string;
  avg_jitter_ms?: number;
  browser?: string;
  delivery_zone?: string;
  ingest?: string;
  os?: string;
  send_quality_score?: number;
  tool?: string;
  encoding?: EncodingProfile;
  published_tracks?: PublishedTracks;
}

export interface PublisherStatsResponse {
  total: number;
  unique: number;
  by_track?: Array<TrackStatsResponse>;
}

export interface PublisherVideoMetrics {
  bitrate?: ActiveCallsBitrateStats;
  fps_30?: ActiveCallsFPSStats;
  frame_encoding_time_ms?: ActiveCallsLatencyStats;
  jitter_ms?: ActiveCallsLatencyStats;
  resolution?: ActiveCallsResolutionStats;
}

export interface PublishersMetrics {
  all?: PublisherAllMetrics;
}

export interface PushConfig {
  version: 'v1' | 'v2' | 'v3';
  offline_only?: boolean;
}

export type PushLevel =
  'all' | 'all_mentions' | 'mentions' | 'direct_mentions' | 'none';

export interface PushNotificationConfig {
  /**
   * Whether push notifications are enabled for this feed group
   */
  enable_push?: boolean;
  /**
   * Allowlist of notification types that may trigger push (e.g. follow, comment, reaction, comment_reaction, mention, or any custom activity.type). Empty or omitted means no types. Built-in notifications match notification_context.trigger.type; manually added notification activities match activity.type.
   */
  push_types?: Array<string>;
}

export interface PushNotificationFields {
  offline_only: boolean;
  version: string;
  apn: APNConfigFields;
  firebase: FirebaseConfigFields;
  huawei: HuaweiConfigFields;
  xiaomi: XiaomiConfigFields;
  providers?: Array<PushProvider>;
}

export interface PushNotificationSettingsResponse {
  disabled?: boolean;
  disabled_until?: TimestampNS;
}

export interface PushPreferenceInput {
  /**
   * Set the level of call push notifications for the user. One of: all, none, default
   */
  call_level?: 'all' | 'none' | 'default';
  /**
   * Set the push preferences for a specific channel. If empty it sets the default for the user
   */
  channel_cid?: string;
  /**
   * Set the level of chat push notifications for the user. Note: "mentions" is deprecated in favor of "direct_mentions". One of: all, mentions, direct_mentions, all_mentions, none, default
   */
  chat_level?:
    | 'all'
    | 'mentions'
    | 'direct_mentions'
    | 'all_mentions'
    | 'none'
    | 'default';
  /**
   * Disable push notifications till a certain time
   */
  disabled_until?: Date | string;
  /**
   * Set the level of feeds push notifications for the user. One of: all, none, default
   */
  feeds_level?: 'all' | 'none' | 'default';
  /**
   * Remove the disabled until time. (IE stop snoozing notifications)
   */
  remove_disable?: boolean;
  /**
   * Remove the user's quiet-hours schedule, the counterpart of remove_disable. It is applied before schedule, so sending both in one item replaces the stored schedule instead of merging into it. Cannot be combined with channel_cid. To switch from a schedule to a snooze, send remove_schedule together with disabled_until.
   */
  remove_schedule?: boolean;
  /**
   * The user id for which to set the push preferences. Required when using server side auths, defaults to current user with client side auth.
   */
  user_id?: string;
  chat_preferences?: ChatPreferencesInput;
  feeds_preferences?: FeedsPreferences;
  /**
   * A recurring quiet-hours schedule: while any quiet window is active, push notifications for the user are suppressed. Suppressed notifications are dropped, not delayed.
   */
  schedule?: PushScheduleInput;
}

export interface PushPreferencesResponse {
  call_level?: string;
  /**
   * The scope level of the push notifications.
   */
  chat_level?: string;
  /**
   * If provided the notifications will be disabled until the set date.
   */
  disabled_until?: TimestampNS;
  feeds_level?: string;
  chat_preferences?: ChatPreferencesResponse;
  feeds_preferences?: FeedsPreferencesResponse;
  /**
   * A recurring quiet-hours schedule: while any quiet window is active, push notifications for the user are suppressed. Suppressed notifications are dropped, not delayed.
   */
  schedule?: PushScheduleResponse;
}

export interface PushProvider {
  created_at: TimestampNS;
  name: string;
  type: string;
  updated_at: TimestampNS;
  apn_auth_key?: string;
  apn_auth_type?: string;
  apn_development?: boolean;
  apn_host?: string;
  apn_key_id?: string;
  apn_notification_template?: string;
  apn_p12_cert?: string;
  apn_team_id?: string;
  apn_topic?: string;
  description?: string;
  disabled_at?: TimestampNS;
  disabled_reason?: string;
  firebase_apn_template?: string;
  firebase_credentials?: string;
  firebase_data_template?: string;
  firebase_host?: string;
  firebase_notification_template?: string;
  firebase_server_key?: string;
  huawei_app_id?: string;
  huawei_app_secret?: string;
  huawei_host?: string;
  xiaomi_app_secret?: string;
  xiaomi_package_name?: string;
  push_templates?: Array<PushTemplate>;
}

export type PushProviderName = 'firebase' | 'apn' | 'huawei' | 'xiaomi';

export interface PushProviderRequest {
  name: string;
  apn_auth_key?: string;
  apn_auth_type?: string;
  apn_development?: boolean;
  apn_host?: string;
  apn_key_id?: string;
  apn_notification_template?: string;
  apn_p12_cert?: string;
  apn_team_id?: string;
  apn_topic?: string;
  description?: string;
  disabled_at?: Date | string;
  disabled_reason?: string;
  firebase_apn_template?: string;
  firebase_credentials?: string;
  firebase_data_template?: string;
  firebase_host?: string;
  firebase_notification_template?: string;
  firebase_server_key?: string;
  huawei_app_id?: string;
  huawei_app_secret?: string;
  type?: string;
  xiaomi_app_secret?: string;
  xiaomi_package_name?: string;
}

export interface PushProviderResponse {
  created_at: TimestampNS;
  name: string;
  type: string;
  updated_at: TimestampNS;
  apn_auth_key?: string;
  apn_auth_type?: string;
  apn_development?: boolean;
  apn_host?: string;
  apn_key_id?: string;
  apn_p12_cert?: string;
  apn_sandbox_certificate?: boolean;
  apn_supports_remote_notifications?: boolean;
  apn_supports_voip_notifications?: boolean;
  apn_team_id?: string;
  apn_topic?: string;
  description?: string;
  disabled_at?: TimestampNS;
  disabled_reason?: string;
  firebase_apn_template?: string;
  firebase_credentials?: string;
  firebase_data_template?: string;
  firebase_host?: string;
  firebase_notification_template?: string;
  firebase_server_key?: string;
  huawei_app_id?: string;
  huawei_app_secret?: string;
  xiaomi_app_secret?: string;
  xiaomi_package_name?: string;
}

export interface PushScheduleInput {
  /**
   * IANA time zone name the quiet windows are evaluated in, for example Europe/Amsterdam or America/New_York. Daylight saving time is followed automatically for region-based names. Offsets such as +02:00 and the name "Local" are rejected; fixed-offset zones such as UTC or Etc/GMT-2 are accepted but never shift for daylight saving time. When updating an existing schedule, a non-empty timezone replaces the stored one and leaves the stored quiet_hours untouched.
   */
  timezone?: string;
  /**
   * The quiet windows, 1 to 7 rules. Push is suppressed while any rule is active. When present it replaces all stored rules; omit it to keep them, for example to change only the timezone. An empty array counts as omitted, so it cannot be used to clear the rules: use remove_schedule for that.
   */
  quiet_hours?: Array<QuietHoursRuleInput>;
}

export interface PushScheduleResponse {
  /**
   * IANA time zone name the quiet windows are evaluated in, for example Europe/Amsterdam.
   */
  timezone: string;
  /**
   * The quiet windows. Push is suppressed while any rule is active.
   */
  quiet_hours: Array<QuietHoursRuleResponse>;
}

export interface PushTemplate {
  created_at: TimestampNS;
  enable_push: boolean;
  event_type:
    | 'message.new'
    | 'message.updated'
    | 'reaction.new'
    | 'notification.reminder_due'
    | 'feeds.activity.added'
    | 'feeds.comment.added'
    | 'feeds.activity.reaction.added'
    | 'feeds.comment.reaction.added'
    | 'feeds.follow.created'
    | 'feeds.notification_feed.updated';
  updated_at: TimestampNS;
  template?: string;
}

export interface PushTemplateResponse {
  /**
   * Time when the template was created
   */
  created_at: TimestampNS;
  /**
   * Whether push notification is enabled for this event
   */
  enable_push: boolean;
  /**
   * Type of event this template applies to
   */
  event_type: string;
  /**
   * Internal ID of the push provider
   */
  push_provider_internal_id: string;
  /**
   * Time when the template was last updated
   */
  updated_at: TimestampNS;
  /**
   * The push notification template
   */
  template?: string;
}

export interface Quality {
  viewer_interruption_note: string;
  /**
   * @deprecated
   * Windows where many viewers were interrupted at once, host-side restarts included. Deprecated: Use delivery_incidents and source_incidents, which split these incidents in two.
   */
  interruption_incidents: Array<Incident>;
  connection_avg_jitter_ms: Percentiles;
  connection_avg_latency_ms: Percentiles;
  /**
   * @deprecated
   */
  score_bands_by_connection_pct: ScoreBands;
  /**
   * @deprecated
   */
  score_bands_by_watch_time_pct: ScoreBands;
  p50_quality_score?: number;
  p5_quality_score?: number;
  viewer_interruption_rate_pct?: number;
  /**
   * The interruption incidents not caused by the host: viewers interrupted at once by delivery.
   */
  delivery_incidents?: Array<Incident>;
  /**
   * The interruption incidents caused by the host's own restart: viewers rejoined in sync while the host's stream restarted on an SFU that stayed up.
   */
  source_incidents?: Array<Incident>;
  grade_shares_by_connection_pct?: GradeShares;
  grade_shares_by_watch_time_pct?: GradeShares;
}

export interface QualityScoreReport {
  scheme: string;
  histogram: Array<ReportByHistogramBucket>;
}

export interface QualityScoreReportResponse {
  daily: Array<DailyAggregateQualityScoreReportResponse>;
}

export interface QueryActivitiesRequest {
  enrich_own_fields?: boolean;
  /**
   * When true, include both expired and non-expired activities in the result.
   */
  include_expired_activities?: boolean;
  /**
   * When true, include activities hidden by moderation (shadowed or removed). Server-side only; not allowed when a user is set.
   */
  include_moderated_activities?: boolean;
  include_private_activities?: boolean;
  /**
   * When true, include soft-deleted activities in the result. Server-side only; not allowed when a user is set.
   */
  include_soft_deleted_activities?: boolean;
  limit?: number;
  next?: string;
  prev?: string;
  user_id?: string;
  /**
   * Sorting parameters for the query
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filters to apply to the query. Supports location-based queries with 'near' and 'within_bounds' operators.
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryActivitiesResponse {
  duration: string;
  /**
   * List of activities matching the query
   */
  activities: Array<ActivityResponse>;
  /**
   * Cursor for next page
   */
  next?: string;
  /**
   * Cursor for previous page
   */
  prev?: string;
}

export interface QueryActivityReactionsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  sort?: Array<SortParamRequest>;
  /**
   * Filters to apply to the query
   */
  filter?: Record<string, any>;
}

export interface QueryActivityReactionsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  reactions: Array<FeedsReactionResponse>;
  next?: string;
  prev?: string;
}

export interface QueryActivitySharesResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  shares: Array<ShareResponse>;
  next?: string;
  prev?: string;
}

export interface QueryAggregateCallStatsRequest {
  from?: string;
  to?: string;
  report_types?: Array<string>;
}

export interface QueryAggregateCallStatsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  call_duration_report?: CallDurationReportResponse;
  call_participant_count_report?: CallParticipantCountReportResponse;
  calls_per_day_report?: CallsPerDayReportResponse;
  network_metrics_report?: NetworkMetricsReportResponse;
  quality_score_report?: QualityScoreReportResponse;
  sdk_usage_report?: SDKUsageReportResponse;
  user_feedback_report?: UserFeedbackReportResponse;
}

export interface QueryAppealsRequest {
  /**
   * Whether to also return the number of appeals matching the filter (total and capped). Set limit to 0 to get only the count. Not returned for team-scoped moderators, or when the count fails.
   */
  include_count?: boolean;
  limit?: number;
  next?: string;
  prev?: string;
  user_id?: string;
  /**
   * Sorting parameters for appeals
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions for appeals
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryAppealsResponse {
  duration: string;
  /**
   * List of Appeal Items
   */
  items: Array<AppealItemResponse>;
  /**
   * Whether more appeals match than are counted exactly (1,000), so total is a lower bound. Returned when include_count is set.
   */
  capped?: boolean;
  next?: string;
  prev?: string;
  /**
   * Number of appeals matching the filter, returned when include_count is set. When capped is true, at least this many appeals match.
   */
  total?: number;
}

export interface QueryBannedUsersPayload {
  /**
   * Filter conditions to apply to the query
   */
  filter_conditions: Record<string, any>;
  created_at_after?: Date | string;
  created_at_after_or_equal?: Date | string;
  created_at_before?: Date | string;
  created_at_before_or_equal?: Date | string;
  /**
   * Whether to exclude expired bans or not
   */
  exclude_expired_bans?: boolean;
  /**
   * Number of records to return
   */
  limit?: number;
  /**
   * Number of records to offset
   */
  offset?: number;
  user_id?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryBannedUsersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * List of found bans
   */
  bans: Array<BanResponse>;
}

export interface QueryBookmarkFoldersRequest {
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Sorting parameters for the query
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filters to apply to the query
   */
  filter?: Record<string, any>;
}

export interface QueryBookmarkFoldersResponse {
  duration: string;
  /**
   * List of bookmark folders matching the query
   */
  bookmark_folders: Array<BookmarkFolderResponse>;
  /**
   * Cursor for next page
   */
  next?: string;
  /**
   * Cursor for previous page
   */
  prev?: string;
}

export interface QueryBookmarksRequest {
  enrich_own_fields?: boolean;
  limit?: number;
  next?: string;
  prev?: string;
  user_id?: string;
  /**
   * Sorting parameters for the query
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filters to apply to the query
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryBookmarksResponse {
  duration: string;
  /**
   * List of bookmarks matching the query
   */
  bookmarks: Array<BookmarkResponse>;
  /**
   * Cursor for next page
   */
  next?: string;
  /**
   * Cursor for previous page
   */
  prev?: string;
}

export interface QueryCallMembersRequest {
  id: string;
  type: string;
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions to apply to the query
   */
  filter_conditions?: Record<string, any>;
}

export interface QueryCallMembersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  members: Array<MemberResponse>;
  next?: string;
  prev?: string;
}

export interface QueryCallParticipantSessionsResponse {
  call_id: string;
  call_session_id: string;
  call_type: string;
  /**
   * Duration of the request in milliseconds
   */
  duration: number;
  total_participant_duration: number;
  total_participant_sessions: number;
  participants_sessions: Array<ParticipantSessionDetails>;
  next?: string;
  prev?: string;
  session?: CallSessionResponse;
}

export interface QueryCallParticipantsRequest {
  /**
   * Filter conditions to apply to the query
   */
  filter_conditions?: Record<string, any>;
}

export interface QueryCallParticipantsResponse {
  duration: string;
  total_participants: number;
  members: Array<MemberResponse>;
  own_capabilities: Array<OwnCapability>;
  /**
   * List of call participants
   */
  participants: Array<CallParticipantResponse>;
  /**
   * Represents a call
   */
  call: CallResponse;
}

export interface QueryCallRingAttemptsRequest {
  /**
   * Call ID
   */
  id: string;
  /**
   * The type of call
   */
  type: string;
  /**
   * Limit the attempts to one call session; omit to read every session of the call
   */
  call_session_id?: string;
}

export interface QueryCallRingAttemptsResponse {
  /**
   * The ID of the call the attempts belong to
   */
  call_id: string;
  /**
   * The type of the call the attempts belong to
   */
  call_type: string;
  /**
   * The number of attempts returned
   */
  count: number;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * The attempts, newest first
   */
  ring_attempts: Array<RingAttemptResponse>;
  /**
   * The call session the attempts were limited to, null when every session was read
   */
  call_session_id?: string;
}

export interface QueryCallSessionParticipantStatsResponse {
  call_id: string;
  call_session_id: string;
  call_type: string;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  participants: Array<CallStatsParticipant>;
  counts: CallStatsParticipantCounts;
  call_ended_at?: TimestampNS;
  call_started_at?: TimestampNS;
  next?: string;
  prev?: string;
  tmp_data_source?: string;
  call_events?: Array<CallLevelEventPayload>;
}

export interface QueryCallSessionParticipantStatsTimelineResponse {
  call_id: string;
  call_session_id: string;
  call_type: string;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  user_id: string;
  user_session_id: string;
  events: Array<CallParticipantTimeline>;
}

export interface QueryCallSessionStatsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions to apply to the query
   */
  filter_conditions?: Record<string, any>;
}

export interface QueryCallSessionStatsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  call_stats: Array<CallStatsSessionResponse>;
  next?: string;
  prev?: string;
}

export interface QueryCallStatsMapResponse {
  call_id: string;
  call_session_id: string;
  call_type: string;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  counts: CallStatsParticipantCounts;
  call_ended_at?: TimestampNS;
  call_started_at?: TimestampNS;
  data_source?: string;
  end_time?: TimestampNS;
  generated_at?: TimestampNS;
  start_time?: TimestampNS;
  publishers?: CallStatsMapPublishers;
  sfus?: CallStatsMapSFUs;
  subscribers?: CallStatsMapSubscribers;
}

export interface QueryCallStatsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions to apply to the query
   */
  filter_conditions?: Record<string, any>;
}

export interface QueryCallStatsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  reports: Array<CallStatsReportSummaryResponse>;
  next?: string;
  prev?: string;
}

export interface QueryCallsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions to apply to the query
   */
  filter_conditions?: Record<string, any>;
}

export interface QueryCallsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  calls: Array<CallStateResponseFields>;
  next?: string;
  prev?: string;
}

export interface QueryCampaignsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  user_limit?: number;
  sort?: Array<SortParamRequest>;
  /**
   * Filter to apply to the query
   */
  filter?: Record<string, any>;
}

export interface QueryCampaignsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  campaigns: Array<CampaignResponse>;
  next?: string;
  prev?: string;
}

export interface QueryChannelBansRequest {
  /**
   * Whether to exclude expired bans or not
   */
  exclude_expired_bans?: boolean;
  /**
   * When true, the response includes total and total_by_scope: the number of banned users overall and per scope, independent of paging
   */
  include_total?: boolean;
  limit?: number;
  next?: string;
  prev?: string;
  user_id?: string;
  /**
   * Filter conditions to apply to the query
   */
  filter_conditions?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryChannelBansResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Users banned from the channel, one entry per user, newest ban first
   */
  bans: Array<ChannelBanResponse>;
  next?: string;
  prev?: string;
  /**
   * Number of banned users, each counted once, ignoring paging. Counted per scope with a cap of 100000 each, so it can reach 200000. Only present when include_total is set on the request; omitted when counting timed out
   */
  total?: number;
  total_by_scope?: ChannelBansScopeTotals;
}

export interface QueryChannelsDefaults {
  /**
   * Number of channels returned when `limit` is omitted. A request asking for at most one message and one member per channel can return more, up to the higher ceiling described on `max_limit`.
   */
  limit: number;
  /**
   * Largest number of channels returned for one request. A bigger `limit` is silently clamped to this value rather than rejected. An app with no per-app `max_limit` gets a higher ceiling for the narrow case of a request asking for at most one message and one member per channel.
   */
  max_limit: number;
  /**
   * Number of members returned per channel when `member_limit` is omitted.
   */
  member_limit: number;
  /**
   * Number of messages returned per channel when `message_limit` is omitted.
   */
  message_limit: number;
}

export interface QueryChannelsRequest {
  /**
   * Whether to include active_member_count for each channel
   */
  include_active_member_count?: boolean;
  /**
   * Number of channels to limit
   */
  limit?: number;
  /**
   * Number of members to limit
   */
  member_limit?: number;
  /**
   * Number of messages to limit
   */
  message_limit?: number;
  /**
   * Cursor returned as next by a previous cursor-paginated response; fetches the following page. Cannot be combined with prev or offset
   */
  next?: string;
  /**
   * Channel pagination offset
   */
  offset?: number;
  /**
   * Set to "cursor" to page with keyset cursors (next and prev) instead of offset. Passing next or prev implies it. Cannot be combined with offset
   */
  pagination?: string;
  /**
   * ID of a predefined filter to use instead of filter_conditions
   */
  predefined_filter?: string;
  /**
   * Cursor returned as prev by a previous cursor-paginated response; fetches the preceding page. Cannot be combined with next or offset
   */
  prev?: string;
  /**
   * Whether to update channel state or not
   */
  state?: boolean;
  user_id?: string;
  /**
   * Top-level keys of the message sender's channel-member custom data to include under member.custom (max 8 keys, 64 chars each)
   */
  member_custom_include?: Array<string>;
  /**
   * List of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions to apply to the query
   */
  filter_conditions?: Record<string, any>;
  /**
   * Values to interpolate into the predefined filter template
   */
  filter_values?: Record<string, any>;
  sort_values?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryChannelsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * List of channels
   */
  channels: Array<ChannelStateResponseFields>;
  /**
   * Cursor for the following page; absent on the last page. Only for cursor-paginated requests
   */
  next?: string;
  /**
   * Cursor for the preceding page; absent on the first page. Only for cursor-paginated requests
   */
  prev?: string;
  predefined_filter?: ParsedPredefinedFilterResponse;
}

export interface QueryCollectionsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  user_id?: string;
  /**
   * Sorting parameters for the query
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filters to apply to the query
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryCollectionsResponse {
  duration: string;
  /**
   * List of collections matching the query
   */
  collections: Array<CollectionResponse>;
  /**
   * Cursor for next page
   */
  next?: string;
  /**
   * Cursor for previous page
   */
  prev?: string;
}

export interface QueryCommentReactionsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  sort?: Array<SortParamRequest>;
  /**
   * Filters to apply to the query
   */
  filter?: Record<string, any>;
}

export interface QueryCommentReactionsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  reactions: Array<FeedsReactionResponse>;
  next?: string;
  prev?: string;
}

export interface QueryCommentsRequest {
  /**
   * Filter to apply to the query
   */
  filter: Record<string, any>;
  /**
   * Returns the comment with the specified ID along with surrounding comments for context
   */
  id_around?: string;
  /**
   * When true, include soft-deleted comments in the result. Server-side only, and requires an object_id filter. Covers comments removed via deleteComment and via soft user-data deletion. Moderation-actioned comments (removed, hidden, shadow_blocked) remain excluded, as are comments whose parent activity is itself deleted.
   */
  include_soft_deleted_comments?: boolean;
  /**
   * Maximum number of comments to return
   */
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Array of sort parameters
   */
  sort?: 'first' | 'last' | 'top' | 'best' | 'controversial';
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryCommentsResponse {
  duration: string;
  /**
   * List of comments matching the query
   */
  comments: Array<CommentResponse>;
  /**
   * Cursor for next page
   */
  next?: string;
  /**
   * Cursor for previous page
   */
  prev?: string;
}

export interface QueryDeletedChannelsRequest {
  /**
   * Number of channels per page, 1-100 (default 25)
   */
  limit?: number;
  /**
   * Cursor for the next page, from the previous response
   */
  next?: string;
  /**
   * Cursor for the previous page, from the previous response
   */
  prev?: string;
  /**
   * Sort order. Only created_at is supported; defaults to created_at ascending
   */
  sort?: Array<SortParamRequest>;
  /**
   * Optional filter. Omit it, or pass {}, to list every soft-deleted channel of the app; for example {"team": "tenant-a"} narrows to one tenant
   */
  filter_conditions?: Record<string, any>;
}

export interface QueryDeletedChannelsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Soft-deleted channels matching the filter, each with deleted_at set
   */
  channels: Array<ChannelResponse>;
  next?: string;
  prev?: string;
}

export interface QueryDraftsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  user_id?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter to apply to the query
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryDraftsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Drafts
   */
  drafts: Array<DraftResponse>;
  next?: string;
  prev?: string;
}

export interface QueryFeedBansRequest {
  /**
   * Include expired bans in addition to active bans. Defaults to false.
   */
  include_expired?: boolean;
  /**
   * Page size. Defaults to 25; maximum 100.
   */
  limit?: number;
  /**
   * Cursor for the next page
   */
  next?: string;
  /**
   * Cursor for the previous page
   */
  prev?: string;
  /**
   * Optionally restrict results to this exact user ID
   */
  target_user_id?: string;
}

export interface QueryFeedBansResponse {
  duration: string;
  /**
   * Feed bans matching the query
   */
  bans: Array<FeedBanResponse>;
  /**
   * Cursor for the next page
   */
  next?: string;
  /**
   * Cursor for the previous page
   */
  prev?: string;
}

export interface QueryFeedMembersRequest {
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Sort parameters for the query
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter parameters for the query
   */
  filter?: Record<string, any>;
}

export interface QueryFeedMembersResponse {
  duration: string;
  /**
   * List of feed members
   */
  members: Array<FeedMemberResponse>;
  /**
   * Cursor for next page
   */
  next?: string;
  /**
   * Cursor for previous page
   */
  prev?: string;
}

export interface QueryFeedModerationTemplate {
  /**
   * When the template was created
   */
  created_at: TimestampNS;
  /**
   * Name of the moderation template
   */
  name: string;
  /**
   * When the template was last updated
   */
  updated_at: TimestampNS;
  /**
   * Configuration for a feeds moderation template
   */
  config?: FeedsModerationTemplateConfigPayload;
}

export interface QueryFeedModerationTemplatesResponse {
  duration: string;
  /**
   * List of moderation templates
   */
  templates: Array<QueryFeedModerationTemplate>;
}

export interface QueryFeedsEngagementStatsRequest {
  /**
   * Feed group to report on
   */
  group_id: string;
  /**
   * Only this experiment (optional)
   */
  experiment_id?: string;
  /**
   * Start date in YYYY-MM-DD format (optional, defaults to 29 days before to, so a 30-day range)
   */
  from?: string;
  /**
   * Maximum number of series (one per group, view and experiment), not rows, 1 to 100 (optional, defaults to 100, or 10,000 / days for ranges over 100 days). The limit never cuts a series; a metric's days with no events are omitted from its daily values. limit x days must not exceed 10,000
   */
  limit?: number;
  /**
   * End date in YYYY-MM-DD format (optional, defaults to today UTC). The range is at most 396 days
   */
  to?: string;
  /**
   * Only this view (optional)
   */
  view_id?: string;
}

export interface QueryFeedsEngagementStatsResponse {
  duration: string;
  /**
   * One series per (group, view, experiment), in byte order of experiment, view, then group
   */
  results: Array<EngagementStatsResult>;
}

export interface QueryFeedsReactionsRequest {
  /**
   * Which reactions to list: activity reactions or comment reactions
   */
  object_type: 'activity' | 'comment';
  /**
   * The user whose reactions to list
   */
  user_id: string;
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Sort by created_at only (a single field); defaults to created_at descending
   */
  sort?: Array<SortParamRequest>;
  /**
   * Optional filter; only reaction_type and created_at are accepted
   */
  filter?: Record<string, any>;
}

export interface QueryFeedsReactionsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  reactions: Array<FeedsReactionResponse>;
  next?: string;
  prev?: string;
}

export interface QueryFeedsRequest {
  enrich_own_fields?: boolean;
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Whether to subscribe to realtime updates
   */
  watch?: boolean;
  /**
   * Sorting parameters for the query
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filters to apply to the query
   */
  filter?: Record<string, any>;
}

export interface QueryFeedsResponse {
  duration: string;
  /**
   * List of feeds matching the query
   */
  feeds: Array<FeedResponse>;
  /**
   * Cursor for next page
   */
  next?: string;
  /**
   * Cursor for previous page
   */
  prev?: string;
}

export interface QueryFeedsUsageStatsRequest {
  /**
   * Start date in YYYY-MM-DD format (optional, defaults to 30 days ago)
   */
  from?: string;
  /**
   * End date in YYYY-MM-DD format (optional, defaults to today)
   */
  to?: string;
}

export interface QueryFeedsUsageStatsResponse {
  duration: string;
  activities: DailyMetricStatsResponse;
  api_requests: DailyMetricStatsResponse;
  collections: DailyMetricStatsResponse;
  comments: DailyMetricStatsResponse;
  follows: DailyMetricStatsResponse;
  openai_requests: DailyMetricStatsResponse;
  reactions: DailyMetricStatsResponse;
  emau?: EMAUStatsResponse;
}

export interface QueryFollowsRequest {
  /**
   * When true (server-side only), the response includes group_counts: accepted following counts keyed by the followed feed's group. Requires exactly one source_feed / source_fid string equality. HTTP 400 if target_feed appears, if two source FIDs are given, or if $in / $or mentions those keys. Independent of paging and of other filters, including status.
   */
  include_group_counts?: boolean;
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Sorting parameters for the query
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filters to apply to the query
   */
  filter?: Record<string, any>;
}

export interface QueryFollowsResponse {
  duration: string;
  /**
   * List of follow relationships matching the query
   */
  follows: Array<FollowResponse>;
  /**
   * Cursor for next page
   */
  next?: string;
  /**
   * Cursor for previous page
   */
  prev?: string;
  /**
   * Accepted following counts keyed by followed feed group. Present only when include_group_counts is set with a source_feed equality.
   */
  group_counts?: Record<string, number>;
}

export interface QueryFutureChannelBansPayload {
  created_at_after?: Date | string;
  created_at_after_or_equal?: Date | string;
  created_at_before?: Date | string;
  created_at_before_or_equal?: Date | string;
  /**
   * Whether to exclude expired bans or not
   */
  exclude_expired_bans?: boolean;
  /**
   * When true, the response includes the total number of bans matching the query filter (independent of limit and offset, capped at 100000)
   */
  include_total?: boolean;
  /**
   * Number of records to return
   */
  limit?: number;
  /**
   * Number of records to offset
   */
  offset?: number;
  /**
   * Filter by the target user ID. Server-side: returns all bans against this user. Client-side: narrows the authenticated user's own bans to this target.
   */
  target_user_id?: string;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryFutureChannelBansResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * List of found future channel bans
   */
  bans: Array<FutureChannelBanResponse>;
  /**
   * Total number of bans matching the query filter, computed at query time and capped at 100000. Only present when include_total is set on the request; omitted when computing the total timed out
   */
  total?: number;
}

export interface QueryLabelResultsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  user_id?: string;
  /**
   * Sorting parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions. keyword searches the moderated content: "$q" matches whole words, while "$contains" is a case-insensitive substring match (text inside unspaced CJK sentences, word roots, emoji and symbols). "$contains" requires a date_range or created_at window within the last 7 days, at most 1 day long, or 7 days when the filter also narrows language to at most 3 non-empty values. The 7-day window is best effort: a language that covers most of an app's results can still time out.
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryLabelResultsResponse {
  duration: string;
  /**
   * List of moderation label results
   */
  label_results: Array<LabelResultResponse>;
  next?: string;
  prev?: string;
}

export interface QueryMembersPayload {
  type: string;
  created_at_after?: Date | string;
  created_at_after_or_equal?: Date | string;
  created_at_before?: Date | string;
  created_at_before_or_equal?: Date | string;
  id?: string;
  limit?: number;
  offset?: number;
  user_id?: string;
  user_id_gt?: string;
  user_id_gte?: string;
  user_id_lt?: string;
  user_id_lte?: string;
  members?: Array<ChannelMemberRequest>;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions to apply to the query
   */
  filter_conditions?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryMembershipLevelsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Sorting parameters for the query
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filters to apply to the query
   */
  filter?: Record<string, any>;
}

export interface QueryMembershipLevelsResponse {
  duration: string;
  membership_levels: Array<MembershipLevelResponse>;
  /**
   * Cursor for next page
   */
  next?: string;
  /**
   * Cursor for previous page
   */
  prev?: string;
}

export interface QueryMessageFlagsPayload {
  limit?: number;
  offset?: number;
  /**
   * Whether to include deleted messages in the results
   */
  show_deleted_messages?: boolean;
  user_id?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions to apply to the query
   */
  filter_conditions?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryMessageFlagsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * The flags that match the query
   */
  flags: Array<MessageFlagResponse>;
}

export interface QueryMessageHistoryRequest {
  /**
   * Filter to apply to the query
   */
  filter: Record<string, any>;
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
}

export interface QueryMessageHistoryResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Message history entries
   */
  message_history: Array<MessageHistoryEntryResponse>;
  next?: string;
  prev?: string;
}

export interface QueryMessageMarksFilter {
  /**
   * Only marks of this type, for example played
   */
  type?: string;
}

export interface QueryMessageMarksRequest {
  /**
   * Page size, 1 to 100. Defaults to 25
   */
  limit?: number;
  /**
   * Cursor from the previous page's next field. The order is fixed: newest first
   */
  next?: string;
  user_id?: string;
  /**
   * Filter for listing the marks on a message
   */
  filter?: QueryMessageMarksFilter;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryMessageMarksResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * The marks of this page, newest first
   */
  marks: Array<MessageMarkWithUserResponse>;
  /**
   * Cursor for the next page; absent on the last page
   */
  next?: string;
}

export interface QueryModerationConfigsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  user_id?: string;
  /**
   * Sorting parameters for the results
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions for moderation configs
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryModerationConfigsResponse {
  duration: string;
  /**
   * List of moderation configurations
   */
  configs: Array<ConfigResponse>;
  next?: string;
  prev?: string;
}

export interface QueryModerationFeedbackRequest {
  /**
   * Maximum number of matching items returned per submission, 1 to 50; all by default
   */
  item_limit?: number;
  limit?: number;
  next?: string;
  prev?: string;
  user_id?: string;
  /**
   * Sorting parameters: created_at only, newest first by default
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryModerationFeedbackResponse {
  duration: string;
  /**
   * Feedback submissions with at least one item matching the filter, each with its matching items
   */
  submissions: Array<ModerationFeedbackSubmissionResponse>;
  next?: string;
  prev?: string;
  filter_config?: FilterConfigResponse;
}

export interface QueryModerationFlagsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions for moderation flags
   */
  filter?: Record<string, any>;
}

export interface QueryModerationFlagsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  flags: Array<ModerationFlagResponse>;
  next?: string;
  prev?: string;
}

export interface QueryModerationLogsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  user_id?: string;
  /**
   * Sorting parameters for the results
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions for moderation logs
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryModerationLogsResponse {
  duration: string;
  /**
   * List of moderation action logs
   */
  logs: Array<ActionLogResponse>;
  next?: string;
  prev?: string;
}

export interface QueryModerationRulesRequest {
  limit?: number;
  next?: string;
  prev?: string;
  user_id?: string;
  /**
   * Sorting parameters for the results
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions for moderation rules
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryModerationRulesResponse {
  duration: string;
  /**
   * AI image label definitions with metadata for dashboard rendering
   */
  ai_image_label_definitions: Array<AIImageLabelDefinition>;
  /**
   * Available harm labels for closed caption rules
   */
  closed_caption_labels: Array<string>;
  /**
   * Deprecated: use keyframe_label_classifications instead. Available L1 harm labels for keyframe rules
   */
  keyframe_labels: Array<string>;
  /**
   * Available harm labels for OCR-based rule conditions (keyframe_ocr_rule and ocr_content). Mirrors `closed_caption_labels` today but kept as a separate field so the pickers can diverge later.
   */
  ocr_labels: Array<string>;
  /**
   * List of moderation rules
   */
  rules: Array<ModerationRuleV2Response>;
  /**
   * Stream L1 to leaf-level label name mapping for AI image rules
   */
  ai_image_subclassifications: Record<string, Array<string>>;
  /**
   * Default LLM label descriptions
   */
  default_llm_labels: Record<string, string>;
  /**
   * Recommended LLM label descriptions for username-scoped policies (key starts with 'username:'). Used by /moderation/v2/labels fast-path.
   */
  default_username_llm_labels: Record<string, string>;
  /**
   * L1 to L2 mapping of keyframe harm label classifications
   */
  keyframe_label_classifications: Record<string, Array<string>>;
  next?: string;
  prev?: string;
}

export interface QueryNoraInsightsRequest {
  /**
   * Only cards of this detector kind, such as user_finding, suggestion or category_spike. Do not set this together with kinds
   */
  kind?: string;
  /**
   * How many cards to return, 0 to 100. Defaults to 25
   */
  limit?: number;
  /**
   * Cursor for the next page
   */
  next?: string;
  /**
   * Cursor for the previous page
   */
  prev?: string;
  /**
   * Only these insight IDs, within this app and the enabled detector kinds
   */
  ids?: Array<string>;
  /**
   * Only cards of these detector kinds. Do not set this together with kind
   */
  kinds?: Array<string>;
  /**
   * Only cards in these statuses: open, dismissed, applied, resolved
   */
  status?: Array<string>;
}

export interface QueryNoraInsightsResponse {
  duration: string;
  /**
   * Insight types this app can filter to, apart from user findings
   */
  available_kinds: Array<string>;
  /**
   * The cards of this page
   */
  insights: Array<NoraInsightResponse>;
  /**
   * Cursor for the next page. Absent on the last page
   */
  next?: string;
  /**
   * Cursor for the previous page. Absent on the first page
   */
  prev?: string;
}

export interface QueryPinnedActivitiesRequest {
  enrich_own_fields?: boolean;
  /**
   * When true, return pinned activities even if they have expired. Server-side only; not allowed when a user is set.
   */
  include_expired_activities?: boolean;
  /**
   * When true, return pinned activities even if moderation hides them (shadowed or removed). Server-side only; not allowed when a user is set.
   */
  include_moderated_activities?: boolean;
  /**
   * When true, return pinned activities even if they are soft-deleted. Server-side only; not allowed when a user is set.
   */
  include_soft_deleted_activities?: boolean;
  limit?: number;
  next?: string;
  prev?: string;
  user_id?: string;
  /**
   * Sorting parameters for the query
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filters to apply to the query
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryPinnedActivitiesResponse {
  duration: string;
  /**
   * List of pinned activities matching the query
   */
  pinned_activities: Array<ActivityPinResponse>;
  /**
   * Cursor for next page
   */
  next?: string;
  /**
   * Cursor for previous page
   */
  prev?: string;
}

export interface QueryPollVotesRequest {
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter to apply to the query
   */
  filter?: Record<string, any>;
}

export interface QueryPollsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter to apply to the query
   */
  filter?: Record<string, any>;
}

export interface QueryPollsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Polls data returned by the query
   */
  polls: Array<PollResponseData>;
  next?: string;
  prev?: string;
}

export interface QueryPredefinedFiltersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Predefined filters
   */
  predefined_filters: Array<PredefinedFilterResponse>;
  next?: string;
  prev?: string;
}

export interface QueryReactionsRequest {
  limit?: number;
  next?: string;
  prev?: string;
  user_id?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter to apply to the query
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryReactionsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  reactions: Array<ReactionResponse>;
  next?: string;
  prev?: string;
}

export interface QueryRemindersRequest {
  limit?: number;
  next?: string;
  prev?: string;
  user_id?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter to apply to the query
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryRemindersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * MessageReminders data returned by the query
   */
  reminders: Array<ReminderResponseData>;
  next?: string;
  prev?: string;
}

export interface QueryReviewQueueRequest {
  exclude_default_action_config?: boolean;
  limit?: number;
  /**
   * Number of items to lock (1-25)
   */
  lock_count?: number;
  /**
   * Duration for which items should be locked
   */
  lock_duration?: number;
  /**
   * Whether to lock items for review (true), unlock items (false), or just fetch (nil)
   */
  lock_items?: boolean;
  next?: string;
  prev?: string;
  /**
   * Whether to return only statistics
   */
  stats_only?: boolean;
  user_id?: string;
  /**
   * Sorting parameters for the results
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions for review queue items. Accepts built-in fields (e.g. status, channel_cid, severity, recommended_action) and customer-supplied moderation_payload.custom keys: any key that is not a built-in field is matched against the item's custom moderation data (e.g. {"location_id": "loc-42"}). Use filter_config.filterable_custom_keys to discover which custom keys the app exposes as chips. content_text searches the moderated text: "$q" is a keyword search (terms ANDed, no adjacency) over the indexed tsvector, while "$eq" (or "$in" for several wordings) matches the text exactly. The exact form is unindexed, so scope it with date_range rather than running it across the whole queue.
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryReviewQueueResponse {
  duration: string;
  /**
   * List of review queue items
   */
  items: Array<ReviewQueueItemResponse>;
  /**
   * Configuration for moderation actions
   */
  action_config: Record<string, Array<ModerationActionConfigResponse>>;
  /**
   * Statistics about the review queue
   */
  stats: Record<string, any>;
  next?: string;
  prev?: string;
  default_action_config?: Record<string, Array<ModerationActionConfigResponse>>;
  filter_config?: FilterConfigResponse;
}

export interface QueryRevisionHistoryRequest {
  /**
   * Filter to apply to the query
   */
  filter: Record<string, any>;
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
}

export interface QueryRevisionHistoryResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Revision history entries
   */
  revisions: Array<RevisionHistoryResponse>;
  next?: string;
  prev?: string;
}

export interface QueryScheduledActivitiesFilter {
  /**
   * Only activities scheduled for this feed
   */
  fid?: string;
  /**
   * Only activities of this user. Server-side only; client-side requests always see their own.
   */
  user_id?: string;
  /**
   * Only activities with one of these statuses: scheduled, publishing, failed
   */
  status?: Array<ScheduledActivityQueryStatus>;
}

export interface QueryScheduledActivitiesRequest {
  /**
   * Maximum number of scheduled activities to return. Default 25, maximum 100.
   */
  limit?: number;
  /**
   * Cursor from a previous response to fetch the next page
   */
  next?: string;
  filter?: QueryScheduledActivitiesFilter;
}

export interface QueryScheduledActivitiesResponse {
  duration: string;
  /**
   * The scheduled activities, ordered by scheduled_at
   */
  scheduled_activities: Array<ScheduledActivityResponse>;
  /**
   * Cursor for the next page, absent on the last page
   */
  next?: string;
}

export interface QueryScheduledMessagesRequest {
  /**
   * Page size, 1 to 100. Defaults to 20
   */
  limit?: number;
  /**
   * Cursor from the previous page
   */
  next?: string;
  user_id?: string;
  /**
   * Only scheduled_at ascending is supported. Pending messages come before failed ones
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter for querying scheduled messages
   */
  filter?: ScheduledMessagesFilter;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryScheduledMessagesResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Pending messages first, then failed ones, each by scheduled_at
   */
  scheduled_messages: Array<ScheduledMessageResponse>;
  /**
   * Cursor for the next page; empty on the last page
   */
  next?: string;
}

export interface QuerySegmentTargetsRequest {
  /**
   * Limit
   */
  limit?: number;
  /**
   * Next
   */
  next?: string;
  /**
   * Prev
   */
  prev?: string;
  sort?: Array<SortParamRequest>;
  filter?: Record<string, any>;
}

export interface QuerySegmentTargetsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Targets
   */
  targets: Array<SegmentTargetResponse>;
  next?: string;
  prev?: string;
}

export interface QuerySegmentsRequest {
  /**
   * Filter to apply to the query
   */
  filter: Record<string, any>;
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
}

export interface QuerySegmentsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Segments
   */
  segments: Array<SegmentResponse>;
  next?: string;
  prev?: string;
}

export interface QueryTeamUsageStatsRequest {
  /**
   * End date in YYYY-MM-DD format. Used with start_date for custom date range. Returns daily breakdown.
   */
  end_date?: string;
  /**
   * Maximum number of teams to return per page (default: 30, max: 30)
   */
  limit?: number;
  /**
   * Month in YYYY-MM format (e.g., '2026-01'). Mutually exclusive with start_date/end_date. Returns aggregated monthly values.
   */
  month?: string;
  /**
   * Cursor for pagination to fetch next page of teams
   */
  next?: string;
  /**
   * Start date in YYYY-MM-DD format. Used with end_date for custom date range. Returns daily breakdown.
   */
  start_date?: string;
  /**
   * Filter results to a single team ID. Empty string selects users not assigned to any team. Mutually exclusive with 'next'.
   */
  team?: string;
}

export interface QueryTeamUsageStatsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Array of team usage statistics
   */
  teams: Array<TeamUsageStats>;
  /**
   * Cursor for pagination to fetch next page
   */
  next?: string;
}

export interface QueryThreadsRequest {
  limit?: number;
  member_limit?: number;
  next?: string;
  /**
   * Limit the number of participants returned per each thread
   */
  participant_limit?: number;
  prev?: string;
  /**
   * Limit the number of replies returned per each thread
   */
  reply_limit?: number;
  user_id?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter to apply to the query
   */
  filter?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryThreadsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * List of enriched thread states
   */
  threads: Array<ThreadStateResponse>;
  next?: string;
  prev?: string;
}

export interface QueryUserFeedbackRequest {
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * Filter conditions to apply to the query
   */
  filter_conditions?: Record<string, any>;
}

export interface QueryUserFeedbackResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  user_feedback: Array<UserFeedbackResponse>;
  next?: string;
  prev?: string;
}

export interface QueryUsersPayload {
  /**
   * Filter conditions to apply to the query
   */
  filter_conditions: Record<string, any>;
  id_gt?: string;
  id_gte?: string;
  id_lt?: string;
  id_lte?: string;
  include_deactivated_users?: boolean;
  limit?: number;
  offset?: number;
  presence?: boolean;
  user_id?: string;
  /**
   * Array of sort parameters
   */
  sort?: Array<SortParamRequest>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface QueryUsersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Array of users as result of filters applied.
   */
  users: Array<FullUserResponse>;
}

export interface QueueResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  queue?: ModerationQueueResponse;
}

export interface QuietHoursRuleInput {
  /**
   * When the window closes, as HH:MM local wall-clock time between 00:00 and 24:00. The end is exclusive: a window ending at 07:00 is already over at 07:00. An end earlier than start wraps past midnight into the next day (start 22:00, end 07:00). 24:00 means the end of the day, so start 00:00 with end 24:00 covers the whole day.
   */
  end: string;
  /**
   * When the window opens, as HH:MM local wall-clock time between 00:00 and 23:59. Must differ from end.
   */
  start: string;
  /**
   * The days of the week the window opens on, any of mon, tue, wed, thu, fri, sat, sun, each at most once. A window belongs to the day it opens: ["fri"] with 22:00 to 07:00 is quiet from Friday 22:00 until Saturday 07:00, and not on Saturday night. Empty or omitted means every day.
   */
  days?: Array<string>;
}

export interface QuietHoursRuleResponse {
  /**
   * When the window closes, as HH:MM local wall-clock time between 00:00 and 24:00. The end is exclusive. An end earlier than start wraps past midnight into the next day.
   */
  end: string;
  /**
   * When the window opens, as HH:MM local wall-clock time between 00:00 and 23:59.
   */
  start: string;
  /**
   * The days of the week the window opens on, any of mon, tue, wed, thu, fri, sat, sun. A window belongs to the day it opens: ["fri"] with 22:00 to 07:00 is quiet from Friday 22:00 until Saturday 07:00. Omitted means every day.
   */
  days?: Array<string>;
}

export interface RTMPBroadcastRequest {
  /**
   * Name identifier for RTMP broadcast, must be unique in call
   */
  name: string;
  /**
   * URL for the RTMP server to send the call to
   */
  stream_url: string;
  /**
   * If provided, will override the call's RTMP settings quality. One of: 360p, 480p, 720p, 1080p, 1440p, portrait-360x640, portrait-480x854, portrait-720x1280, portrait-1080x1920, portrait-1440x2560
   */
  quality?:
    | '360p'
    | '480p'
    | '720p'
    | '1080p'
    | '1440p'
    | 'portrait-360x640'
    | 'portrait-480x854'
    | 'portrait-720x1280'
    | 'portrait-1080x1920'
    | 'portrait-1440x2560';
  /**
   * If provided, will be appended at the end of stream_url
   */
  stream_key?: string;
  layout?: LayoutSettingsRequest;
}

export interface RTMPIngress {
  address: string;
}

export interface RTMPLocation {
  name: string;
  stream_key: string;
  stream_url: string;
}

export interface RTMPSettings {
  enabled: boolean;
  quality_name?: string;
  layout?: LayoutSettings;
  location?: RTMPLocation;
}

export interface RTMPSettingsRequest {
  /**
   * Whether RTMP broadcasting is enabled
   */
  enabled?: boolean;
  /**
   * Resolution to set for the RTMP stream. One of: 360p, 480p, 720p, 1080p, 1440p, portrait-360x640, portrait-480x854, portrait-720x1280, portrait-1080x1920, portrait-1440x2560
   */
  quality?:
    | '360p'
    | '480p'
    | '720p'
    | '1080p'
    | '1440p'
    | 'portrait-360x640'
    | 'portrait-480x854'
    | 'portrait-720x1280'
    | 'portrait-1080x1920'
    | 'portrait-1440x2560';
  layout?: LayoutSettingsRequest;
}

export interface RTMPSettingsResponse {
  enabled: boolean;
  quality: string;
  layout: LayoutSettingsResponse;
}

export interface RankingConfig {
  /**
   * Type of ranking algorithm. Required. One of: expression, interest
   */
  type: 'expression' | 'interest';
  /**
   * Activities scoring strictly below this value are dropped from the ranked feed. Not supported on aggregated feeds
   */
  exclude_below?: number;
  /**
   * Scoring formula. Required when type is 'expression' (unless for_you.preset is set) or 'interest'
   */
  score?: string;
  arrange?: ArrangeConfig;
  /**
   * Default values for ranking
   */
  defaults?: Record<string, any>;
  for_you?: ForYouConfig;
  /**
   * Decay functions configuration
   */
  functions?: Record<string, DecayFunctionConfig>;
}

export interface RawRecordSettings {
  /**
   * Whether a call feature is available, disabled, or turned on automatically.
   */
  mode: FeatureActivationMode;
  audio_only?: boolean;
}

export interface RawRecordingResponse {
  status: string;
}

export interface RawRecordingSettingsRequest {
  /**
   * Recording mode. One of: available, disabled, auto-on
   */
  mode: FeatureActivationMode;
  /**
   * If true, only audio tracks will be recorded
   */
  audio_only?: boolean;
}

export interface RawRecordingSettingsResponse {
  /**
   * Whether a call feature is available, disabled, or turned on automatically.
   */
  mode: FeatureActivationMode;
  audio_only?: boolean;
}

export interface Reaction {
  activity_id: string;
  created_at: TimestampNS;
  kind: string;
  updated_at: TimestampNS;
  user_id: string;
  deleted_at?: TimestampNS;
  id?: string;
  parent?: string;
  score?: number;
  target_feeds?: Array<string>;
  children_counts?: Record<string, any>;
  data?: Record<string, any>;
  latest_children?: Record<string, Array<Reaction>>;
  moderation?: Record<string, any>;
  own_children?: Record<string, Array<Reaction>>;
  target_feeds_extra_data?: Record<string, any>;
  user?: User;
}

export interface ReactionDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "reaction.deleted" in this case
   */
  type: string;
  /**
   * The ID of the channel containing the message
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  /**
   * The number of messages in the channel
   */
  channel_message_count?: number;
  /**
   * The type of the channel containing the message
   */
  channel_type?: string;
  /**
   * The CID of the channel containing the message
   */
  cid?: string;
  message_id?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  /**
   * The participants of the thread
   */
  thread_participants?: Array<UserResponseCommonFields>;
  channel_custom?: Record<string, any>;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
  reaction?: ReactionResponse;
  user?: UserResponseCommonFields;
}

export interface ReactionGroupResponse {
  /**
   * Count is the number of reactions of this type.
   */
  count: number;
  /**
   * FirstReactionAt is the time of the first reaction of this type. This is the same also if all reaction of this type are deleted, because if someone will react again with the same type, will be preserved the sorting.
   */
  first_reaction_at: TimestampNS;
  /**
   * LastReactionAt is the time of the last reaction of this type.
   */
  last_reaction_at: TimestampNS;
  /**
   * SumScores is the sum of all scores of reactions of this type. Medium allows you to clap articles more than once and shows the sum of all claps from all users. For example, you can send `clap` x5 using `score: 5`.
   */
  sum_scores: number;
  /**
   * The most recent users who reacted with this type, ordered by most recent first.
   */
  latest_reactions_by: Array<ReactionGroupUserResponse>;
}

export interface ReactionGroupUserResponse {
  /**
   * The time when the user reacted.
   */
  created_at: TimestampNS;
  /**
   * The ID of the user who reacted.
   */
  user_id: string;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface ReactionNewEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
  custom: Record<string, any>;
  /**
   * The type of event: "reaction.new" in this case
   */
  type: string;
  /**
   * The ID of the channel containing the message
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  /**
   * The number of messages in the channel
   */
  channel_message_count?: number;
  /**
   * The type of the channel containing the message
   */
  channel_type?: string;
  /**
   * The CID of the channel containing the message
   */
  cid?: string;
  message_id?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  /**
   * The participants of the thread
   */
  thread_participants?: Array<UserResponseCommonFields>;
  channel_custom?: Record<string, any>;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
  reaction?: ReactionResponse;
  user?: UserResponseCommonFields;
}

export interface ReactionRequest {
  /**
   * The type of reaction (e.g. 'like', 'laugh', 'wow')
   */
  type: string;
  /**
   * Date/time of creation
   */
  created_at?: Date | string;
  /**
   * Reaction score. If not specified reaction has score of 1
   */
  score?: number;
  /**
   * Date/time of the last update
   */
  updated_at?: Date | string;
  user_id?: string;
  custom?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface ReactionResponse {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Message ID
   */
  message_id: string;
  /**
   * Score of the reaction
   */
  score: number;
  /**
   * Type of reaction
   */
  type: string;
  /**
   * Date/time of the last update
   */
  updated_at: TimestampNS;
  /**
   * User ID
   */
  user_id: string;
  /**
   * Custom data for this object
   */
  custom: Record<string, any>;
  /**
   * User response object
   */
  user: UserResponse;
}

export interface ReactionSchemaViolationEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The ID of the message the reaction belongs to
   */
  message_id: string;
  /**
   * The write that was checked, always reaction
   */
  operation: string;
  /**
   * The schema violations found
   */
  violations: Array<SchemaViolation>;
  custom: Record<string, any>;
  /**
   * The type of event: "reaction.schema_violation" in this case
   */
  type: string;
  /**
   * The CID of the channel the reaction was written to
   */
  cid?: string;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export interface ReactionUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  message_id: string;
  /**
   * Represents channel in chat
   */
  channel: ChannelResponse;
  custom: Record<string, any>;
  /**
   * Represents any chat message
   */
  message: MessageResponse;
  /**
   * The type of event: "reaction.updated" in this case
   */
  type: string;
  /**
   * The ID of the channel containing the message
   */
  channel_id?: string;
  /**
   * The number of members in the channel
   */
  channel_member_count?: number;
  /**
   * The number of messages in the channel
   */
  channel_message_count?: number;
  /**
   * The type of the channel containing the message
   */
  channel_type?: string;
  /**
   * The CID of the channel containing the message
   */
  cid?: string;
  received_at?: TimestampNS;
  /**
   * The team ID
   */
  team?: string;
  channel_custom?: Record<string, any>;
  reaction?: ReactionResponse;
  user?: UserResponseCommonFields;
}

export interface ReactionValidation {
  /**
   * A JSON Schema 2020-12 object validating {reaction, user}
   */
  schema?: Record<string, any>;
}

export interface ReactivateUserRequest {
  /**
   * ID of the user who's reactivating the user
   */
  created_by_id?: string;
  /**
   * Set this field to put new name for the user
   */
  name?: string;
  /**
   * Restore previously deleted messages
   */
  restore_messages?: boolean;
}

export interface ReactivateUserResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface ReactivateUsersRequest {
  /**
   * User IDs to reactivate
   */
  user_ids: Array<string>;
  /**
   * ID of the user who's reactivating the users
   */
  created_by_id?: string;
  restore_channels?: boolean;
  /**
   * Restore previously deleted messages
   */
  restore_messages?: boolean;
}

export interface ReactivateUsersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  task_id: string;
}

export interface ReadCollectionsResponse {
  duration: string;
  /**
   * List of collections matching the references
   */
  collections: Array<CollectionResponse>;
}

export interface ReadReceiptsResponse {
  enabled: boolean;
}

export interface ReadStateResponse {
  last_read: TimestampNS;
  unread_messages: number;
  /**
   * User response object
   */
  user: UserResponse;
  last_delivered_at?: TimestampNS;
  last_delivered_message_id?: string;
  last_read_message_id?: string;
  soft_unread?: boolean;
}

export interface ReceivedResolution {
  note: string;
  coverage: ReceivedResolutionCoverage;
  publisher_seconds_by_tier?: Record<string, number>;
  viewer_bytes_by_tier?: Record<string, number>;
  viewer_seconds_by_tier?: Record<string, number>;
  viewers_by_max_tier?: Record<string, number>;
}

export interface ReceivedResolutionCoverage {
  sfus: number;
  usage_reports_found: boolean;
  user_sessions: number;
  absent_reason?: string;
}

export interface RecordSettings {
  mode: string;
  audio_only?: boolean;
  quality?: string;
  layout?: LayoutSettings;
}

export interface RecordSettingsRequest {
  /**
   * Recording mode. One of: available, disabled, auto-on
   */
  mode: FeatureActivationMode;
  /**
   * Whether to record audio only
   */
  audio_only?: boolean;
  /**
   * Recording quality. One of: 360p, 480p, 720p, 1080p, 1440p, portrait-360x640, portrait-480x854, portrait-720x1280, portrait-1080x1920, portrait-1440x2560
   */
  quality?:
    | '360p'
    | '480p'
    | '720p'
    | '1080p'
    | '1440p'
    | 'portrait-360x640'
    | 'portrait-480x854'
    | 'portrait-720x1280'
    | 'portrait-1080x1920'
    | 'portrait-1440x2560';
  layout?: LayoutSettingsRequest;
}

export interface RecordSettingsResponse {
  audio_only: boolean;
  /**
   * Whether a call feature is available, disabled, or turned on automatically.
   */
  mode: FeatureActivationMode;
  quality: string;
  layout: LayoutSettingsResponse;
}

export type RecordingType = 'composite' | 'individual' | 'raw';

export interface RefreshGuestRequest {
  /**
   * Previous guest access token (may also be supplied in the Authorization header)
   */
  token?: string;
}

export interface RejectAppealRequestPayload {
  /**
   * Reason for rejecting the appeal
   */
  decision_reason: string;
}

export interface RejectFeedMemberInviteRequest {
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface RejectFeedMemberInviteResponse {
  duration: string;
  member: FeedMemberResponse;
}

export interface RejectFollowRequest {
  /**
   * Fully qualified ID of the source feed
   */
  source: string;
  /**
   * Fully qualified ID of the target feed
   */
  target: string;
}

export interface RejectFollowResponse {
  duration: string;
  follow: FollowResponse;
}

export interface ReminderCreatedEvent {
  /**
   * The CID of the Channel for which the reminder was created
   */
  cid: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The ID of the message for which the reminder was created
   */
  message_id: string;
  /**
   * The ID of the user for whom the reminder was created
   */
  user_id: string;
  custom: Record<string, any>;
  reminder: ReminderResponseData;
  /**
   * The type of event: "reminder.created" in this case
   */
  type: string;
  /**
   * The ID of the parent message, if the reminder is for a thread message
   */
  parent_id?: string;
  received_at?: TimestampNS;
}

export interface ReminderDeletedEvent {
  /**
   * The CID of the Channel for which the reminder was created
   */
  cid: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The ID of the message for which the reminder was created
   */
  message_id: string;
  /**
   * The ID of the user for whom the reminder was created
   */
  user_id: string;
  custom: Record<string, any>;
  reminder: ReminderResponseData;
  /**
   * The type of event: "reminder.deleted" in this case
   */
  type: string;
  /**
   * The ID of the parent message, if the reminder is for a thread message
   */
  parent_id?: string;
  received_at?: TimestampNS;
}

export interface ReminderNotificationEvent {
  /**
   * The CID of the Channel for which the reminder was created
   */
  cid: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The ID of the message for which the reminder was created
   */
  message_id: string;
  /**
   * The ID of the user for whom the reminder was created
   */
  user_id: string;
  custom: Record<string, any>;
  reminder: ReminderResponseData;
  /**
   * The type of event: "notification.reminder_due" in this case
   */
  type: string;
  parent_id?: string;
  received_at?: TimestampNS;
}

export interface ReminderResponseData {
  channel_cid: string;
  created_at: TimestampNS;
  message_id: string;
  updated_at: TimestampNS;
  user_id: string;
  expires_at?: TimestampNS;
  remind_at?: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface ReminderUpdatedEvent {
  /**
   * The CID of the Channel for which the reminder was created
   */
  cid: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The ID of the message for which the reminder was created
   */
  message_id: string;
  /**
   * The ID of the user for whom the reminder was created
   */
  user_id: string;
  custom: Record<string, any>;
  reminder: ReminderResponseData;
  /**
   * The type of event: "reminder.updated" in this case
   */
  type: string;
  /**
   * The ID of the parent message, if the reminder is for a thread message
   */
  parent_id?: string;
  received_at?: TimestampNS;
}

export interface RemoveUserGroupMembersRequest {
  /**
   * List of user IDs to remove
   */
  member_ids: Array<string>;
  team_id?: string;
}

export interface RemoveUserGroupMembersResponse {
  duration: string;
  user_group?: UserGroupResponse;
}

export interface RepliesMeta {
  /**
   * True if the subtree was cut because the requested depth was reached.
   */
  depth_truncated: boolean;
  /**
   * True if more siblings exist in the database.
   */
  has_more: boolean;
  /**
   * Number of unread siblings that match current filters.
   */
  remaining: number;
  /**
   * Opaque cursor to request the next page of siblings.
   */
  next_cursor?: string;
}

export interface ReportByHistogramBucket {
  category: string;
  count: number;
  sum: number;
  lower_bound?: Bound;
  upper_bound?: Bound;
}

export interface ReportClientEventRequest {
  /**
   * Client-side events to report (1-100 per request)
   */
  events: Array<ClientEvent>;
}

export interface ReportClientEventResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface ReportResponse {
  call: CallReportResponse;
  participants: ParticipantReportResponse;
  user_ratings: UserRatingReportResponse;
}

export interface ResolutionMetricsTimeSeries {
  height?: MetricTimeSeries;
  width?: MetricTimeSeries;
}

export interface ResolveSipAuthRequest {
  /**
   * SIP caller number
   */
  sip_caller_number: string;
  /**
   * SIP trunk number to look up
   */
  sip_trunk_number: string;
  /**
   * Host from the SIP From header
   */
  from_host?: string;
  /**
   * Transport-layer source IP address of the SIP request
   */
  source_ip?: string;
}

export interface ResolveSipAuthResponse {
  /**
   * Authentication result: password, accept, or no_trunk_found
   */
  auth_result: string;
  duration: string;
  /**
   * Password for digest authentication (when auth_result is password)
   */
  password?: string;
  /**
   * ID of the matched SIP trunk
   */
  trunk_id?: string;
  /**
   * Username for digest authentication (when auth_result is password)
   */
  username?: string;
}

export interface ResolveSipInboundRequest {
  /**
   * SIP caller number
   */
  sip_caller_number: string;
  /**
   * SIP trunk number to resolve
   */
  sip_trunk_number: string;
  /**
   * Optional routing number for routing number-based call routing (10 digits)
   */
  routing_number?: string;
  /**
   * Optional pre-authenticated trunk ID (from PreAuth no-auth flow)
   */
  trunk_id?: string;
  /**
   * SIP digest challenge authentication data
   */
  challenge?: SIPChallengeRequest;
  /**
   * Optional SIP headers as key-value pairs
   */
  sip_headers?: Record<string, string>;
}

export interface ResolveSipInboundResponse {
  duration: string;
  /**
   * Credentials for SIP inbound call authentication
   */
  credentials: SipInboundCredentials;
  /**
   * SIP Inbound Routing Rule response
   */
  sip_routing_rule?: SIPInboundRoutingRuleResponse;
  /**
   * SIP trunk information
   */
  sip_trunk?: SIPTrunkResponse;
}

export interface Response {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface RestoreActionRequestPayload {
  /**
   * Reason for the appeal decision
   */
  decision_reason?: string;
  /**
   * Internal moderator note, stored on the action log and returned by QueryModerationLogs. Not shown to the appealing user; use decision_reason for that
   */
  reason?: string;
}

export interface RestoreActivityRequest {
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface RestoreActivityResponse {
  duration: string;
  activity: ActivityResponse;
}

export interface RestoreCommentRequest {
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface RestoreCommentResponse {
  duration: string;
  activity: ActivityResponse;
  comment: CommentResponse;
}

export interface RestoreFeedGroupResponse {
  duration: string;
  feed_group: FeedGroupResponse;
}

export interface RestoreUsersRequest {
  user_ids: Array<string>;
}

export type RestrictReplies = 'everyone' | 'people_i_follow' | 'nobody';

export interface RetentionChannelsDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The retention policy run that deleted the channels, e.g. inactive-channels or inactive-channels@type:messaging
   */
  policy: string;
  /**
   * The channels the batch deleted
   */
  channels: Array<RetentionDeletedChannel>;
  custom: Record<string, any>;
  /**
   * The type of event: "retention.channels.deleted" in this case
   */
  type: string;
  /**
   * The channel type the run was limited to, set only for per-channel-type runs
   */
  channel_type?: string;
  received_at?: TimestampNS;
}

export interface RetentionDeletedChannel {
  /**
   * The CID of the deleted channel
   */
  cid: string;
  /**
   * The ID of the deleted channel
   */
  id: string;
  /**
   * The number of members the channel had
   */
  member_count: number;
  /**
   * The type of the deleted channel
   */
  type: string;
  /**
   * IDs of the channel's members, at most 100; member_count gives the full count
   */
  member_ids: Array<string>;
}

export interface RetentionPolicy {
  app_pk: number;
  enabled_at: TimestampNS;
  policy: string;
  config: PolicyConfig;
}

export type RetentionPolicyType =
  | 'old-messages'
  | 'inactive-channels'
  | 'inactive-channels-by-type'
  | 'old-messages-by-type';

export interface RetentionRunResponse {
  app_pk: number;
  date: string;
  policy: string;
  stats: RunStats;
  channel_type?: string;
}

export interface RevealMediaRequest {
  /**
   * ID of the review queue item whose media is revealed
   */
  item_id: string;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface RevealMediaResponse {
  duration: string;
  /**
   * Display policy for a review queue item's images and video
   */
  media_display: MediaDisplayResponse;
}

export interface ReviewQueueItemNewEvent {
  created_at: TimestampNS;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
  /**
   * The flags associated with this review queue item
   */
  flags?: Array<ModerationFlagResponse>;
  action?: ActionLogResponse;
  review_queue_item?: ReviewQueueItemResponse;
}

export interface ReviewQueueItemResponse {
  /**
   * AI-determined text severity
   */
  ai_text_severity: string;
  /**
   * When the item was created
   */
  created_at: TimestampNS;
  /**
   * ID of the entity being reviewed
   */
  entity_id: string;
  /**
   * Type of entity being reviewed
   */
  entity_type: string;
  /**
   * Whether the item has been escalated
   */
  escalated: boolean;
  flags_count: number;
  /**
   * Unique identifier of the review queue item
   */
  id: string;
  latest_moderator_action: string;
  /**
   * Suggested moderation action
   */
  recommended_action: string;
  /**
   * ID of the moderator who reviewed the item
   */
  reviewed_by: string;
  /**
   * Severity level of the content
   */
  severity: number;
  /**
   * Current status of the review
   */
  status: string;
  /**
   * When the item was last updated
   */
  updated_at: TimestampNS;
  /**
   * Moderation actions taken
   */
  actions: Array<ActionLogResponse>;
  /**
   * Associated ban records
   */
  bans: Array<BanInfoResponse>;
  /**
   * Associated flag records
   */
  flags: Array<ModerationFlagResponse>;
  /**
   * Detected languages in the content
   */
  languages: Array<string>;
  /**
   * Display policy for a review queue item's images and video
   */
  media_display: MediaDisplayResponse;
  /**
   * When the review was completed
   */
  completed_at?: TimestampNS;
  /**
   * Highest per-label confidence (0-1) any provider reported across the item's flags; absent when no flag carried one
   */
  confidence_score?: number;
  config_key?: string;
  country_code?: string;
  /**
   * ID of who created the entity
   */
  entity_creator_id?: string;
  /**
   * When the item was escalated
   */
  escalated_at?: TimestampNS;
  /**
   * ID of the moderator who escalated the item
   */
  escalated_by?: string;
  /**
   * When the item was reviewed
   */
  reviewed_at?: TimestampNS;
  country_codes?: Array<string>;
  /**
   * IDs of the item's flags a moderator marked as false positives
   */
  false_positive_flags?: Array<string>;
  /**
   * Teams associated with this item
   */
  teams?: Array<string>;
  activity?: EnrichedActivity;
  agent_review?: AgentReviewSummaryResponse;
  appeal?: AppealItemResponse;
  /**
   * User response object
   */
  assigned_to?: UserResponse;
  call?: ModerationCallResponse;
  entity_creator?: EntityCreatorResponse;
  escalation_metadata?: EscalationMetadata;
  feeds_v2_activity?: EnrichedActivity;
  feeds_v2_reaction?: Reaction;
  feeds_v3_activity?: FeedsV3ActivityResponse;
  feeds_v3_comment?: FeedsV3CommentResponse;
  message?: ChatMessageResponse;
  /**
   * Content payload for moderation
   */
  moderation_payload?: ModerationPayloadResponse;
  poll?: PollResponseData;
  reaction?: Reaction;
}

export interface ReviewQueueItemUpdatedEvent {
  created_at: TimestampNS;
  custom: Record<string, any>;
  type: string;
  received_at?: TimestampNS;
  /**
   * The flags associated with this review queue item
   */
  flags?: Array<ModerationFlagResponse>;
  action?: ActionLogResponse;
  review_queue_item?: ReviewQueueItemResponse;
}

export interface RevisionHistoryResponse {
  action_type: string;
  actor_type: string;
  created_at: TimestampNS;
  object_id: string;
  object_type: string;
  user_id: string;
  changed_fields?: Array<string>;
  previous_obj_serialized?: Record<string, any>;
}

export interface RewindChannelRequest {
  /**
   * ID of the newest visible message the caller saw. The rewind fails with a conflict when it is no longer the newest
   */
  expected_last_message_id: string;
  /**
   * ID of the top-level message to rewind the channel to. Every message created after it is hidden
   */
  message_id: string;
  /**
   * When true, `message_id` is hidden too and the message before it becomes the newest visible message
   */
  inclusive?: boolean;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface RewindChannelResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * A rewind of an agent channel
   */
  rewind: ChannelRewindResponse;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
}

export interface RingAttemptResponse {
  /**
   * The application this ring belongs to
   */
  app_pk: number;
  /**
   * The ID of the call that was rung
   */
  call_id: string;
  /**
   * The type of the call that was rung
   */
  call_type: string;
  /**
   * When the ring went out
   */
  created_at: TimestampNS;
  /**
   * When the ring expires, i.e. when the missed call deadline fires
   */
  expires_at: TimestampNS;
  /**
   * The user that started the ring
   */
  initiated_by: string;
  /**
   * The derived outcome: ringing, answered_some, answered_all, rejected_all, missed_all, cancelled or mixed
   */
  outcome: string;
  /**
   * The ring, as published in the ring_id of the call.ring event
   */
  ring_id: string;
  /**
   * The call session that was rung
   */
  session_id: string;
  /**
   * Why the ring settled: answered, rejected, cancel, timeout, ended or auto_end; empty while it is still ringing
   */
  settle_reason: string;
  /**
   * The user that settled the ring, or 'server'; empty while it is still ringing
   */
  settled_by: string;
  /**
   * Opaque context stored on the ring by the caller
   */
  custom: Record<string, any>;
  /**
   * The rung users, keyed by user ID
   */
  targets: Record<string, RingTargetResponse>;
  /**
   * When the ring was deleted
   */
  deleted_at?: TimestampNS;
  /**
   * When the outcome left ringing
   */
  settled_at?: TimestampNS;
}

export interface RingCallRequest {
  /**
   * Indicate if call should be video
   */
  video?: boolean;
  /**
   * Members that should receive the ring. If no ids are provided, all call members who are not already in the call will receive ring notifications.
   */
  members_ids?: Array<string>;
  /**
   * Opaque context stored on the ring attempt; refs and IDs only
   */
  custom?: Record<string, any>;
}

export interface RingCallResponse {
  duration: string;
  /**
   * List of members ringing notification was sent to
   */
  members_ids: Array<string>;
  /**
   * The ring this call created, for correlating the accept, reject and missed outcomes that follow
   */
  ring_id?: string;
}

export interface RingDeliveryResponse {
  /**
   * The transport the ring was dispatched over: ws, apns_voip, apns or fcm
   */
  channel: string;
  /**
   * When the ring was dispatched
   */
  sent_at: TimestampNS;
  /**
   * When the device acknowledged the ring; not populated yet
   */
  acked_at?: TimestampNS;
  /**
   * The device the ring was dispatched to, empty for websocket deliveries which fan out to every connection
   */
  device_id?: string;
  /**
   * When the device displayed the ring; not populated yet
   */
  displayed_at?: TimestampNS;
  /**
   * When the device fetched the call; not populated yet
   */
  fetched_at?: TimestampNS;
  /**
   * When the push provider accepted the dispatch; not populated yet
   */
  provider_accepted_at?: TimestampNS;
}

export interface RingSettings {
  auto_cancel_timeout_ms: number;
  incoming_call_timeout_ms: number;
  missed_call_timeout_ms: number;
}

export interface RingSettingsRequest {
  /**
   * When none of the callees accept a ring call in this time a rejection will be sent by the caller with reason 'timeout' by the SDKs
   */
  auto_cancel_timeout_ms: number;
  /**
   * When a callee is online but doesn't answer a ring call in this time a rejection will be sent with reason 'timeout' by the SDKs
   */
  incoming_call_timeout_ms: number;
  /**
   * When a callee doesn't accept or reject a ring call in this time a missed call event will be sent
   */
  missed_call_timeout_ms?: number;
}

export interface RingSettingsResponse {
  auto_cancel_timeout_ms: number;
  incoming_call_timeout_ms: number;
  missed_call_timeout_ms: number;
}

export interface RingSettledTarget {
  state: string;
  state_at: TimestampNS;
  reason?: string;
}

export interface RingTargetResponse {
  /**
   * The reject or cancel reason, empty otherwise
   */
  reason: string;
  /**
   * The target's state for this ring: pending, accepted, rejected, missed or cancelled
   */
  state: string;
  /**
   * When the target last changed state
   */
  state_at: TimestampNS;
  /**
   * The dispatches of this ring to the target's devices
   */
  deliveries: Array<RingDeliveryResponse>;
  /**
   * When the target first joined the call naming this ring as its ring_id; empty when no join named it
   */
  joined_at?: TimestampNS;
}

export interface Role {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Whether this is a custom role or built-in
   */
  custom: boolean;
  /**
   * Unique role name
   */
  name: string;
  /**
   * Date/time of the last update
   */
  updated_at: TimestampNS;
  /**
   * List of scopes where this role is currently present. `.app` means that role is present in app-level grants
   */
  scopes: Array<string>;
}

export interface RollupReceivedResolution {
  broadcasts_total: number;
  broadcasts_with_usage: number;
  note: string;
  viewer_seconds_by_tier?: Record<string, number>;
}

export interface RuleBuilderAction {
  reason?: string;
  skip_inbox?: boolean;
  type?:
    | 'ban_user'
    | 'flag_user'
    | 'flag_content'
    | 'block_content'
    | 'shadow_content'
    | 'bounce_flag_content'
    | 'bounce_content'
    | 'bounce_remove_content'
    | 'mute_video'
    | 'mute_audio'
    | 'blur'
    | 'call_blur'
    | 'end_call'
    | 'kick_user'
    | 'warning'
    | 'call_warning'
    | 'webhook_only';
  ban_options?: BanOptions;
  call_options?: CallActionOptions;
  flag_user_options?: FlagUserOptions;
}

export interface RuleBuilderCondition {
  confidence?: number;
  type?: string;
  /**
   * app_channel_count params: fires when the app creates at least threshold distinct channels within time_window
   */
  app_channel_count_params?: AppChannelCountParameters;
  /**
   * app_message_count params: fires when the app sends at least threshold chat messages within time_window
   */
  app_message_count_params?: AppMessageCountParameters;
  call_custom_property_params?: CallCustomPropertyParameters;
  call_type_rule_params?: CallTypeRuleParameters;
  call_violation_count_params?: CallViolationCountParameters;
  channel_message_count_rule_params?: ChannelMessageCountRuleParameters;
  closed_caption_rule_params?: ClosedCaptionRuleParameters;
  content_count_rule_params?: ContentCountRuleParameters;
  content_country_code_params?: ContentCountryCodeParameters;
  content_custom_property_count_params?: ContentCustomPropertyCountParameters;
  content_custom_property_params?: ContentCustomPropertyParameters;
  content_flag_count_rule_params?: FlagCountRuleParameters;
  flood_identical_params?: FloodIdenticalRuleParameters;
  flood_similar_params?: FloodSimilarRuleParameters;
  image_content_params?: ImageContentParameters;
  image_rule_params?: ImageRuleParameters;
  /**
   * intent_rule params: policy intent topic label and the minimum final score (1-100) that fires the condition
   */
  intent_rule_params?: IntentRuleParameters;
  ip_content_count_rule_params?: IPContentCountRuleParameters;
  ip_flag_count_rule_params?: IPFlagCountRuleParameters;
  keyframe_ocr_rule_params?: KeyframeOCRRuleParameters;
  keyframe_rule_params?: KeyframeRuleParameters;
  ocr_content_params?: OCRContentParameters;
  text_content_params?: TextContentParameters;
  text_rule_params?: TextRuleParameters;
  user_channel_ban_count_params?: UserChannelBanCountRuleParameters;
  user_channel_count_params?: UserChannelCountRuleParameters;
  user_created_within_params?: UserCreatedWithinParameters;
  user_custom_property_params?: UserCustomPropertyParameters;
  user_flag_count_rule_params?: FlagCountRuleParameters;
  user_identical_content_count_params?: UserIdenticalContentCountParameters;
  user_identical_image_count_params?: UserIdenticalImageCountParameters;
  user_reaction_count_params?: UserReactionCountRuleParameters;
  user_role_params?: UserRoleParameters;
  user_rule_params?: UserRuleParameters;
  video_content_params?: VideoContentParameters;
  video_rule_params?: VideoRuleParameters;
}

export interface RuleBuilderConditionGroup {
  logic?: string;
  conditions?: Array<RuleBuilderCondition>;
}

export interface RuleBuilderConfig {
  async?: boolean;
  rules?: Array<RuleBuilderRule>;
}

export interface RuleBuilderRule {
  rule_type: string;
  cooldown_period?: string;
  id?: string;
  logic?: string;
  action_sequences?: Array<CallRuleActionSequence>;
  conditions?: Array<RuleBuilderCondition>;
  groups?: Array<RuleBuilderConditionGroup>;
  action?: RuleBuilderAction;
}

export interface RunStats {
  activities_deleted?: number;
  channels_deleted?: number;
  messages_deleted?: number;
}

export interface S3Request {
  /**
   * The AWS region where the bucket is hosted
   */
  s3_region: string;
  /**
   * The AWS API key. To use Amazon S3 as your storage provider, you have two authentication options: IAM role or API key. If you do not specify the `s3_api_key` parameter, Stream will use IAM role authentication. In that case make sure to have the correct IAM role configured for your application.
   */
  s3_api_key?: string;
  /**
   * The custom endpoint for S3. If you want to use a custom endpoint, you must also provide the `s3_api_key` and `s3_secret` parameters.
   */
  s3_custom_endpoint_url?: string;
  /**
   * The AWS API Secret
   */
  s3_secret?: string;
}

export interface SDKUsageReport {
  per_sdk_usage: Record<string, PerSDKUsageReport>;
}

export interface SDKUsageReportResponse {
  daily: Array<DailyAggregateSDKUsageReportResponse>;
}

export interface SFULocationResponse {
  datacenter: string;
  id: string;
  /**
   * Geographic coordinates
   */
  coordinates: CoordinatesResponse;
  /**
   * Geographic location metadata
   */
  location: LocationResponse;
  count?: number;
}

export interface SIPCallConfigsRequest {
  /**
   * Custom data associated with the call
   */
  custom_data?: Record<string, any>;
}

export interface SIPCallConfigsResponse {
  /**
   * Custom data associated with the call
   */
  custom_data: Record<string, any>;
}

export interface SIPCallerConfigsRequest {
  /**
   * Unique identifier for the caller (handlebars template)
   */
  id: string;
  /**
   * Custom data associated with the caller (values are handlebars templates)
   */
  custom_data?: Record<string, any>;
}

export interface SIPCallerConfigsResponse {
  /**
   * Unique identifier for the caller
   */
  id: string;
  /**
   * Custom data associated with the caller
   */
  custom_data: Record<string, any>;
}

export interface SIPChallengeRequest {
  /**
   * Deprecated: A1 hash for backward compatibility
   */
  a1?: string;
  /**
   * Hash algorithm (e.g., MD5, SHA-256)
   */
  algorithm?: string;
  /**
   * Character set
   */
  charset?: string;
  /**
   * Client nonce for qop=auth
   */
  cnonce?: string;
  /**
   * SIP method (e.g., INVITE)
   */
  method?: string;
  /**
   * Nonce count for qop=auth
   */
  nc?: string;
  /**
   * Server nonce
   */
  nonce?: string;
  /**
   * Opaque value
   */
  opaque?: string;
  /**
   * Authentication realm
   */
  realm?: string;
  /**
   * Digest response hash from client
   */
  response?: string;
  /**
   * Whether the nonce is stale
   */
  stale?: boolean;
  /**
   * Request URI
   */
  uri?: string;
  /**
   * Whether to hash the username
   */
  userhash?: boolean;
  /**
   * Username for authentication
   */
  username?: string;
  /**
   * Domain list
   */
  domain?: Array<string>;
  /**
   * Quality of protection options
   */
  qop?: Array<string>;
}

export interface SIPDirectRoutingRuleCallConfigsRequest {
  /**
   * ID of the call (handlebars template)
   */
  call_id: string;
  /**
   * Type of the call
   */
  call_type: string;
}

export interface SIPDirectRoutingRuleCallConfigsResponse {
  /**
   * ID of the call
   */
  call_id: string;
  /**
   * Type of the call
   */
  call_type: string;
}

export interface SIPInboundRoutingRulePinConfigsRequest {
  /**
   * Optional webhook URL for custom PIN handling
   */
  custom_webhook_url?: string;
  /**
   * Prompt message for failed PIN attempts
   */
  pin_failed_attempt_prompt?: string;
  /**
   * Prompt message for hangup after PIN input
   */
  pin_hangup_prompt?: string;
  /**
   * Prompt message for PIN input
   */
  pin_prompt?: string;
  /**
   * Prompt message for successful PIN input
   */
  pin_success_prompt?: string;
}

export interface SIPInboundRoutingRulePinConfigsResponse {
  /**
   * Optional webhook URL for custom PIN handling
   */
  custom_webhook_url?: string;
  /**
   * Prompt message for failed PIN attempts
   */
  pin_failed_attempt_prompt?: string;
  /**
   * Prompt message for hangup after PIN input
   */
  pin_hangup_prompt?: string;
  /**
   * Prompt message for PIN input
   */
  pin_prompt?: string;
  /**
   * Prompt message for successful PIN input
   */
  pin_success_prompt?: string;
}

export interface SIPInboundRoutingRuleRequest {
  /**
   * Name of the SIP Inbound Routing Rule
   */
  name: string;
  /**
   * List of SIP trunk IDs
   */
  trunk_ids: Array<string>;
  /**
   * Configuration for SIP caller settings
   */
  caller_configs: SIPCallerConfigsRequest;
  /**
   * List of called numbers
   */
  called_numbers?: Array<string>;
  /**
   * List of caller numbers (optional)
   */
  caller_numbers?: Array<string>;
  /**
   * Configuration for SIP call settings
   */
  call_configs?: SIPCallConfigsRequest;
  /**
   * Configuration for direct routing rule calls
   */
  direct_routing_configs?: SIPDirectRoutingRuleCallConfigsRequest;
  /**
   * Configuration for PIN protection settings
   */
  pin_protection_configs?: SIPPinProtectionConfigsRequest;
  /**
   * Configuration for PIN routing rule calls
   */
  pin_routing_configs?: SIPInboundRoutingRulePinConfigsRequest;
}

export interface SIPInboundRoutingRuleResponse {
  /**
   * Creation timestamp
   */
  created_at: TimestampNS;
  duration: string;
  /**
   * Unique identifier of the SIP Inbound Routing Rule
   */
  id: string;
  /**
   * Name of the SIP Inbound Routing Rule
   */
  name: string;
  /**
   * Last update timestamp
   */
  updated_at: TimestampNS;
  /**
   * List of called numbers
   */
  called_numbers: Array<string>;
  /**
   * List of SIP trunk IDs
   */
  trunk_ids: Array<string>;
  /**
   * List of caller numbers
   */
  caller_numbers?: Array<string>;
  /**
   * SIP call configuration response
   */
  call_configs?: SIPCallConfigsResponse;
  /**
   * SIP caller configuration response
   */
  caller_configs?: SIPCallerConfigsResponse;
  /**
   * Direct routing rule call configuration response
   */
  direct_routing_configs?: SIPDirectRoutingRuleCallConfigsResponse;
  /**
   * PIN protection configuration response
   */
  pin_protection_configs?: SIPPinProtectionConfigsResponse;
  /**
   * PIN routing rule call configuration response
   */
  pin_routing_configs?: SIPInboundRoutingRulePinConfigsResponse;
}

export interface SIPPinProtectionConfigsRequest {
  /**
   * Default PIN to use if there is no PIN set on the call object
   */
  default_pin?: string;
  /**
   * Whether PIN protection is enabled
   */
  enabled?: boolean;
  /**
   * Maximum number of PIN attempts allowed
   */
  max_attempts?: number;
  /**
   * Number of digits required for the PIN
   */
  required_pin_digits?: number;
}

export interface SIPPinProtectionConfigsResponse {
  /**
   * Whether PIN protection is enabled
   */
  enabled: boolean;
  /**
   * Default PIN to use if there is no PIN set on the call object
   */
  default_pin?: string;
  /**
   * Maximum number of PIN attempts allowed
   */
  max_attempts?: number;
  /**
   * Number of digits required for the PIN
   */
  required_pin_digits?: number;
}

export interface SIPTrunkResponse {
  /**
   * Creation timestamp
   */
  created_at: TimestampNS;
  /**
   * Unique identifier for the SIP trunk
   */
  id: string;
  /**
   * Name of the SIP trunk
   */
  name: string;
  /**
   * Password for SIP trunk authentication
   */
  password: string;
  /**
   * Last update timestamp
   */
  updated_at: TimestampNS;
  /**
   * The URI for the SIP trunk
   */
  uri: string;
  /**
   * Username for SIP trunk authentication
   */
  username: string;
  /**
   * Allowed IPv4/IPv6 addresses or CIDR blocks
   */
  allowed_ips: Array<string>;
  /**
   * Phone numbers associated with this SIP trunk
   */
  numbers: Array<string>;
}

export interface SRTIngress {
  address: string;
}

export interface SaveConfigVersionRequest {
  /**
   * Latest version the edit was based on, 0 for a policy without versions. The save is rejected when a newer version exists
   */
  base_version: number;
  /**
   * Unique identifier for the moderation configuration
   */
  key: string;
  /**
   * Whether moderation should be performed asynchronously
   */
  async?: boolean;
  /**
   * Team associated with the configuration
   */
  team?: string;
  /**
   * Optional user ID to associate with the audit log entry
   */
  user_id?: string;
  ai_audio_config?: AIAudioConfigRequest;
  ai_image_config?: AIImageConfig;
  ai_text_config?: AITextConfig;
  ai_video_config?: AIVideoConfigRequest;
  /**
   * @deprecated
   */
  automod_platform_circumvention_config?: AutomodPlatformCircumventionConfig;
  /**
   * @deprecated
   */
  automod_semantic_filters_config?: AutomodSemanticFiltersConfig;
  /**
   * @deprecated
   */
  automod_toxicity_config?: AutomodToxicityConfig;
  aws_rekognition_config?: AIImageConfig;
  block_list_config?: BlockListConfig;
  bodyguard_config?: AITextConfig;
  engine?: ModerationEngineConfigRequest;
  flood_config?: FloodConfig;
  google_vision_config?: GoogleVisionConfig;
  intent_config?: IntentConfigRequest;
  llm_config?: LLMConfig;
  rule_builder_config?: RuleBuilderConfig;
  /**
   * User request object
   */
  user?: UserRequest;
  velocity_filter_config?: VelocityFilterConfig;
  video_call_rule_config?: VideoCallRuleConfig;
}

export interface SaveConfigVersionResponse {
  duration: string;
  version: ConfigVersionResponse;
  /**
   * The version moderation currently runs
   */
  published_version?: number;
}

export interface ScheduleActivityRequest {
  /**
   * Type of activity
   */
  type: string;
  /**
   * List of feeds to add the activity to with a default max limit of 25 feeds
   */
  feeds: Array<string>;
  /**
   * @deprecated
   * Whether to copy custom data to the notification activity (only applies when create_notification_activity is true) Deprecated: use notification_context.trigger.custom and notification_context.target.custom instead
   */
  copy_custom_to_notification?: boolean;
  /**
   * Whether to create notification activities for mentioned users
   */
  create_notification_activity?: boolean;
  /**
   * If true, creates the user referenced by user_id when it does not exist. Server-side only.
   */
  create_users?: boolean;
  /**
   * Expiration time for the activity
   */
  expires_at?: string;
  /**
   * If true, forces moderation to run at publish for server-side requests. By default, server-side requests skip moderation. Client-side requests always run moderation regardless of this field.
   */
  force_moderation?: boolean;
  /**
   * Optional ID for the activity
   */
  id?: string;
  /**
   * ID of parent activity for replies/comments
   */
  parent_id?: string;
  /**
   * ID of a poll to attach to activity
   */
  poll_id?: string;
  /**
   * Controls who can add comments/replies to this activity. One of: everyone, people_i_follow, nobody
   */
  restrict_replies?: RestrictReplies;
  /**
   * When to publish the activity, an RFC 3339 time. A time less than a minute ahead or in the past is moved to one minute from now, and the time is rounded up to a whole minute.
   */
  scheduled_at?: Date | string;
  /**
   * Whether to skip URL enrichment for the activity
   */
  skip_enrich_url?: boolean;
  /**
   * Whether to skip push notifications
   */
  skip_push?: boolean;
  /**
   * Text content of the activity
   */
  text?: string;
  /**
   * ID of the user creating the activity
   */
  user_id?: string;
  /**
   * Visibility setting for the activity. One of: public, private, tag
   */
  visibility?: ActivityVisibility;
  /**
   * If visibility is 'tag', this is the tag name and is required
   */
  visibility_tag?: string;
  /**
   * List of attachments for the activity
   */
  attachments?: Array<Attachment>;
  /**
   * Collections that this activity references
   */
  collection_refs?: Array<string>;
  /**
   * Collections to create or update as part of this request, so an activity and the collections it references can be written in one call. Their refs (name:id) are added to collection_refs automatically; you do not need to restate them, and they count toward the same per-activity collection-reference limit, which is the effective cap here. A collection that already exists has its custom data updated. Use collection_refs instead when the collection already exists and you are only referencing it, which requires no collection permissions.
   */
  collections?: Array<CollectionRequest>;
  /**
   * Tags for filtering activities
   */
  filter_tags?: Array<string>;
  /**
   * Tags for indicating user interests
   */
  interest_tags?: Array<string>;
  /**
   * List of users mentioned in the activity
   */
  mentioned_user_ids?: Array<string>;
  /**
   * Custom data for the activity
   */
  custom?: Record<string, any>;
  location?: Location;
  /**
   * Additional data for search indexing
   */
  search_data?: Record<string, any>;
}

export interface ScheduleActivityResponse {
  duration: string;
  /**
   * An activity scheduled to be published at a future time
   */
  scheduled_activity: ScheduledActivityResponse;
}

export interface ScheduledActivityFailedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Why the activity failed to publish
   */
  failure_reason: ScheduledActivityFailureReason;
  custom: Record<string, any>;
  /**
   * An activity scheduled to be published at a future time
   */
  scheduled_activity: ScheduledActivityResponse;
  /**
   * The type of event: "feeds.scheduled_activity.failed" in this case
   */
  type: string;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export type ScheduledActivityFailureReason =
  | 'banned'
  | 'no_permission'
  | 'feed_deleted'
  | 'user_deleted'
  | 'moderation_blocked'
  | 'id_conflict'
  | 'expired'
  | 'invalid_activity'
  | 'internal_error';

export interface ScheduledActivityPreview {
  /**
   * Type of activity
   */
  type: string;
  /**
   * Feeds the activity will be added to
   */
  feeds: Array<string>;
  /**
   * When the published activity expires
   */
  expires_at?: TimestampNS;
  /**
   * ID the activity gets when published
   */
  id?: string;
  /**
   * ID of the parent activity
   */
  parent_id?: string;
  /**
   * ID of the poll attached to the activity
   */
  poll_id?: string;
  /**
   * Who may reply to the activity
   */
  restrict_replies?: RestrictReplies;
  /**
   * Text content of the activity
   */
  text?: string;
  /**
   * Visibility of the activity
   */
  visibility?: ActivityVisibility;
  /**
   * Visibility tag of the activity
   */
  visibility_tag?: string;
  /**
   * Attachments of the activity
   */
  attachments?: Array<Attachment>;
  /**
   * Collections referenced by the activity
   */
  collection_refs?: Array<string>;
  /**
   * Filter tags of the activity
   */
  filter_tags?: Array<string>;
  /**
   * Interest tags of the activity
   */
  interest_tags?: Array<string>;
  /**
   * Users mentioned in the activity
   */
  mentioned_user_ids?: Array<string>;
  /**
   * Custom data of the activity
   */
  custom?: Record<string, any>;
  location?: Location;
  /**
   * Search data of the activity
   */
  search_data?: Record<string, any>;
}

export interface ScheduledActivityPublishedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  /**
   * An activity scheduled to be published at a future time
   */
  scheduled_activity: ScheduledActivityResponse;
  /**
   * The type of event: "feeds.scheduled_activity.published" in this case
   */
  type: string;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
}

export type ScheduledActivityQueryStatus =
  'scheduled' | 'publishing' | 'failed';

export interface ScheduledActivityResponse {
  /**
   * When the activity was scheduled
   */
  created_at: TimestampNS;
  /**
   * ID of the scheduled activity, also the ID the activity gets when published
   */
  id: string;
  /**
   * When the activity will be published
   */
  scheduled_at: TimestampNS;
  /**
   * One of: scheduled, publishing, failed, canceled
   */
  status: ScheduledActivityStatus;
  /**
   * When the scheduled activity was last changed
   */
  updated_at: TimestampNS;
  /**
   * ID of the user the activity is published as
   */
  user_id: string;
  /**
   * Feeds the activity will be added to
   */
  feeds: Array<string>;
  /**
   * The activity a scheduled activity will publish
   */
  activity: ScheduledActivityPreview;
  /**
   * Why the publish failed; set only when status is failed
   */
  failure_reason?: ScheduledActivityFailureReason;
}

export type ScheduledActivityStatus =
  'scheduled' | 'publishing' | 'failed' | 'canceled';

export interface ScheduledMessageChannelResponse {
  /**
   * Channel CID (<type>:<id>)
   */
  cid: string;
  /**
   * Channel ID
   */
  id: string;
  /**
   * Number of members of the channel. 0 when the channel is deleted
   */
  member_count: number;
  /**
   * Channel type
   */
  type: string;
  /**
   * Up to 4 members of the channel, oldest first. Empty when the channel is deleted
   */
  members: Array<ChannelMemberResponse>;
  /**
   * Channel image, from its custom data
   */
  image?: string;
  /**
   * Channel name, from its custom data
   */
  name?: string;
}

export interface ScheduledMessageContentResponse {
  /**
   * Text of the message
   */
  text: string;
  custom: Record<string, any>;
  /**
   * Contains HTML markup of the message
   */
  html?: string;
  /**
   * Whether the message mentions the whole channel
   */
  mentioned_channel?: boolean;
  /**
   * Whether the message mentions the online channel members
   */
  mentioned_here?: boolean;
  /**
   * MML content of the message
   */
  mml?: string;
  /**
   * ID of parent message (thread)
   */
  parent_id?: string;
  /**
   * Date/time the pin expires
   */
  pin_expires?: TimestampNS;
  /**
   * Whether the message will be pinned when sent
   */
  pinned?: boolean;
  /**
   * Identifier of the poll to include in the message
   */
  poll_id?: string;
  quoted_message_id?: string;
  /**
   * Whether thread reply should be shown in the channel as well
   */
  show_in_channel?: boolean;
  /**
   * Whether message is silent or not
   */
  silent?: boolean;
  /**
   * Contains type of the message. One of: regular, system
   */
  type?: string;
  /**
   * Array of message attachments
   */
  attachments?: Array<Attachment>;
  /**
   * Feeds collections this message references, as name:id
   */
  collection_refs?: Array<string>;
  /**
   * IDs of the user groups mentioned in the message
   */
  mentioned_group_ids?: Array<string>;
  /**
   * Roles mentioned in the message
   */
  mentioned_roles?: Array<string>;
  /**
   * IDs of the users mentioned in the message
   */
  mentioned_users?: Array<string>;
  /**
   * IDs of the users the message will be visible to
   */
  restricted_visibility?: Array<string>;
  /**
   * Represents any chat message
   */
  quoted_message?: MessageResponse;
  /**
   * The location a scheduled message will share
   */
  shared_location?: ScheduledMessageLocation;
}

export interface ScheduledMessageFailedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  user: UserResponseCommonFields;
  /**
   * The type of event: "scheduled_message.failed" in this case
   */
  type: string;
  /**
   * The CID of the channel the message is scheduled in
   */
  cid?: string;
  received_at?: TimestampNS;
  /**
   * A message scheduled to be sent later
   */
  scheduled_message?: ScheduledMessageResponse;
}

export type ScheduledMessageFailureReason =
  | 'banned'
  | 'no_permission'
  | 'channel_frozen'
  | 'channel_deleted'
  | 'user_deleted'
  | 'moderation_blocked'
  | 'hook_rejected'
  | 'expired'
  | 'internal_error'
  | 'invalid_message'
  | 'pending_not_supported';

export interface ScheduledMessageLocation {
  /**
   * The ID of the device that created the location.
   */
  created_by_device_id: string;
  /**
   * The date when the location sharing ends.
   * If it's empty, it means the location sharing is static instead of live.
   */
  end_at?: TimestampNS;
  /**
   * The latitude of the location.
   */
  latitude?: number;
  /**
   * The longitude of the location.
   */
  longitude?: number;
}

export type ScheduledMessageQueryStatus = 'scheduled' | 'sending' | 'failed';

export interface ScheduledMessageResponse {
  /**
   * The CID of the channel the message will be sent to
   */
  cid: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Unique identifier of the scheduled message
   */
  id: string;
  /**
   * Date/time the message is scheduled to be sent
   */
  scheduled_at: TimestampNS;
  /**
   * Status of the scheduled message. One of: scheduled, sending, failed, canceled, sent. A message is sending from its first send attempt until it is sent or fails, including while it waits to retry a failed attempt; it cannot be edited, canceled or sent now while sending
   */
  status: ScheduledMessageStatus;
  /**
   * Date/time of the last update
   */
  updated_at: TimestampNS;
  /**
   * The message a scheduled message will send
   */
  message: ScheduledMessageContentResponse;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * Why sending the message failed. Only set when status is failed. One of: banned, no_permission, channel_frozen, channel_deleted, user_deleted, moderation_blocked, hook_rejected, expired, internal_error, invalid_message, pending_not_supported
   */
  failure_reason?: ScheduledMessageFailureReason;
  /**
   * The channel of a scheduled message
   */
  channel?: ScheduledMessageChannelResponse;
}

export interface ScheduledMessageSentEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The ID of the message that was sent
   */
  message_id: string;
  custom: Record<string, any>;
  user: UserResponseCommonFields;
  /**
   * The type of event: "scheduled_message.sent" in this case
   */
  type: string;
  /**
   * The CID of the channel the message was sent to
   */
  cid?: string;
  received_at?: TimestampNS;
  /**
   * A message scheduled to be sent later
   */
  scheduled_message?: ScheduledMessageResponse;
}

export type ScheduledMessageStatus =
  'scheduled' | 'sending' | 'failed' | 'canceled' | 'sent';

export interface ScheduledMessagesFilter {
  /**
   * Only scheduled messages of this channel
   */
  cid?: string;
  /**
   * Only these statuses, as reported in each scheduled message's status. One or more of: scheduled, sending, failed
   */
  status?: Array<ScheduledMessageQueryStatus>;
}

export interface SchemaViolation {
  /**
   * Human-readable explanation of the violation
   */
  message: string;
  /**
   * JSON Pointer to the offending location in the validated document
   */
  path: string;
  /**
   * The schema keyword that failed
   */
  rule: string;
}

export interface ScoreBands {
  good?: number;
  ok?: number;
  poor?: number;
}

export interface ScreensharingSettings {
  access_request_enabled: boolean;
  enabled: boolean;
  target_resolution?: TargetResolution;
}

export interface ScreensharingSettingsRequest {
  access_request_enabled?: boolean;
  enabled?: boolean;
  target_resolution?: TargetResolution;
}

export interface ScreensharingSettingsResponse {
  access_request_enabled: boolean;
  enabled: boolean;
  target_resolution?: TargetResolution;
}

export interface SearchAllChannelsSection {
  /**
   * Opaque cursor for the next page of this section, present only when more results exist. Pass it back under next.channels with the same query
   */
  next?: string;
  /**
   * Channels the caller is a member of whose name starts with the query, in the same shape as the query channels endpoint's results, without messages and with up to 4 members, oldest first. channel.member_count is the channel's total member count
   */
  channels?: Array<ChannelStateResponseFields>;
  error?: SearchAllSectionError;
  warning?: SearchAllWarning;
}

export interface SearchAllMessagesSection {
  /**
   * Opaque cursor for the next page of this section, present only when more results exist. Pass it back under next.messages with the same query
   */
  next?: string;
  /**
   * Matching messages, newest first, in the same shape as the search endpoint's results
   */
  results?: Array<SearchResult>;
  error?: SearchAllSectionError;
  results_warning?: SearchWarning;
  warning?: SearchAllWarning;
}

export interface SearchAllRequest {
  /**
   * Also match the query as a prefix of a member's name, so a channel without a name, such as a one-to-one conversation, can be found by who is in it. Any member's name counts, the caller's included. Defaults to false
   */
  channels_match_member_names?: boolean;
  /**
   * Number of results per section, 1-30. Defaults to 10. Applies to every requested section; there is no per-section limit
   */
  limit?: number;
  /**
   * Include the first members of each result's channel, oldest first, the same members the channels section returns. Defaults to false, which returns each result's channel without members
   */
  messages_include_members?: boolean;
  /**
   * Free-text search phrase, 1-80 characters after trimming whitespace. Required. Matched as a prefix of a user's name and of a channel's name, and as full-text against message text
   */
  query?: string;
  /**
   * Which sections to search: any subset of messages, users and channels. Defaults to all three when omitted; must not be empty when provided. Response sections always appear in the order messages, users, channels
   */
  entities?: Array<string>;
  /**
   * Opaque pagination cursors from a previous response, keyed by entity. A cursor that fails to decode restarts that section from page 1 with a cursor_rejected warning; the request fails with 400 only when every cursor supplied for a requested entity is invalid. Cursors for entities not in entities are ignored
   */
  next?: Record<string, string>;
}

export interface SearchAllResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  channels?: SearchAllChannelsSection;
  messages?: SearchAllMessagesSection;
  users?: SearchAllUsersSection;
}

export interface SearchAllSectionError {
  /**
   * Error code. backend_timeout and backend_unavailable are retryable; unsupported (the app's configuration cannot serve this section) and internal_error are not
   */
  code:
    | 'backend_unavailable'
    | 'backend_timeout'
    | 'unsupported'
    | 'internal_error';
  /**
   * Human-readable description of the failure
   */
  message: string;
}

export interface SearchAllUsersSection {
  /**
   * Opaque cursor for the next page of this section, present only when more results exist. Pass it back under next.users with the same query
   */
  next?: string;
  /**
   * Users whose name starts with the query, in the same shape as the query users endpoint's results
   */
  users?: Array<FullUserResponse>;
  error?: SearchAllSectionError;
  warning?: SearchAllWarning;
}

export interface SearchAllWarning {
  /**
   * Warning code. cursor_rejected: the cursor supplied for this section failed to decode, so the section restarted from page 1
   */
  code: 'cursor_rejected';
}

export interface SearchPayload {
  /**
   * Channel filter conditions
   */
  filter_conditions: Record<string, any>;
  force_default_search?: boolean;
  force_sql_v2_backend?: boolean;
  /**
   * Number of messages to return
   */
  limit?: number;
  /**
   * Pagination parameter. Cannot be used with non-zero offset.
   */
  next?: string;
  /**
   * Pagination offset. Cannot be used with sort or next.
   */
  offset?: number;
  /**
   * Search phrase
   */
  query?: string;
  /**
   * Sort parameters. Cannot be used with non-zero offset
   */
  sort?: Array<SortParamRequest>;
  /**
   * Message filter conditions
   */
  message_filter_conditions?: Record<string, any>;
  message_options?: MessageOptions;
}

export interface SearchResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Search results
   */
  results: Array<SearchResult>;
  /**
   * Value to pass to the next search query in order to paginate
   */
  next?: string;
  /**
   * Value that points to the previous page. Pass as the next value in a search query to paginate backwards
   */
  previous?: string;
  results_warning?: SearchWarning;
}

export interface SearchResult {
  message?: SearchResultMessage;
}

export interface SearchResultMessage {
  cid: string;
  created_at: TimestampNS;
  deleted_reply_count: number;
  html: string;
  id: string;
  mentioned_channel: boolean;
  mentioned_here: boolean;
  pinned: boolean;
  reply_count: number;
  shadowed: boolean;
  silent: boolean;
  text: string;
  type: string;
  updated_at: TimestampNS;
  attachments: Array<Attachment>;
  latest_reactions: Array<ReactionResponse>;
  mentioned_users: Array<UserResponse>;
  own_reactions: Array<ReactionResponse>;
  restricted_visibility: Array<string>;
  custom: Record<string, any>;
  reaction_counts: Record<string, number>;
  reaction_scores: Record<string, number>;
  /**
   * User response object
   */
  user: UserResponse;
  command?: string;
  deleted_at?: TimestampNS;
  deleted_for_me?: boolean;
  message_text_updated_at?: TimestampNS;
  mml?: string;
  parent_id?: string;
  pin_expires?: TimestampNS;
  pinned_at?: TimestampNS;
  poll_id?: string;
  quoted_message_id?: string;
  show_in_channel?: boolean;
  collection_refs?: Array<string>;
  mentioned_group_ids?: Array<string>;
  mentioned_groups?: Array<UserGroupResponse>;
  mentioned_roles?: Array<string>;
  own_marks?: Array<OwnMarkResponse>;
  thread_participants?: Array<UserResponse>;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  collections?: Record<string, EnrichedCollectionResponse>;
  draft?: DraftResponse;
  i18n?: Record<string, string>;
  image_labels?: Record<string, Array<string>>;
  mark_groups?: Record<string, MarkGroupResponse>;
  member?: ChannelMemberPartialResponse;
  mentioned_channel_members?: Record<string, ChannelMemberPartialResponse>;
  moderation?: ModerationV2Response;
  /**
   * User response object
   */
  pinned_by?: UserResponse;
  poll?: PollResponseData;
  /**
   * Represents any chat message
   */
  quoted_message?: MessageResponse;
  reaction_groups?: Record<string, ReactionGroupResponse>;
  reminder?: ReminderResponseData;
  shared_location?: SharedLocationResponseData;
}

export interface SearchRolesResponse {
  duration: string;
  /**
   * Matching roles, sorted ascending by name
   */
  roles: Array<Role>;
}

export interface SearchUserGroupsResponse {
  duration: string;
  /**
   * List of matching user groups
   */
  user_groups: Array<UserGroupResponse>;
}

export interface SearchWarning {
  /**
   * Code corresponding to the warning
   */
  warning_code: number;
  /**
   * Description of the warning
   */
  warning_description: string;
  /**
   * Number of channels searched
   */
  channel_search_count?: number;
  /**
   * Channel CIDs for the searched channels
   */
  channel_search_cids?: Array<string>;
}

export interface Segment {
  all_sender_channels: boolean;
  all_users: boolean;
  created_at: TimestampNS;
  id: string;
  name: string;
  size: number;
  type: string;
  updated_at: TimestampNS;
  deleted_at?: TimestampNS;
  description?: string;
  task_id?: string;
  filter?: Record<string, any>;
}

export interface SegmentResponse {
  all_sender_channels: boolean;
  all_users: boolean;
  created_at: TimestampNS;
  deleted_at: TimestampNS;
  description: string;
  id: string;
  name: string;
  size: number;
  type: string;
  updated_at: TimestampNS;
  filter: Record<string, any>;
}

export interface SegmentTargetResponse {
  app_pk: number;
  created_at: TimestampNS;
  segment_id: string;
  target_id: string;
}

export interface Segments {
  by_country_reason: string;
  by_browser: Array<BroadcastSegment>;
  by_country: Array<BroadcastSegment>;
  by_delivery_zone: Array<DeliveryZoneSegment>;
  by_os: Array<BroadcastSegment>;
  by_sdk: Array<BroadcastSegment>;
}

export interface SendCallEventRequest {
  user_id?: string;
  custom?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface SendCallEventResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface SendClosedCaptionRequest {
  speaker_id: string;
  text: string;
  end_time?: Date | string;
  language?: string;
  service?: string;
  start_time?: Date | string;
  translated?: boolean;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface SendClosedCaptionResponse {
  duration: string;
}

export interface SendEventRequest {
  event: EventRequest;
}

export interface SendMessageRequest {
  /**
   * Message data for creating or updating a message
   */
  message: MessageRequest;
  force_moderation?: boolean;
  /**
   * When true, the response includes channel_context: a slim channel object with cid, type, id and created_by
   */
  include_channel_context?: boolean;
  /**
   * When true, the response includes mentioned_members: for each mentioned user, whether that user is currently a channel member. Requires the ReadChannelMembers permission
   */
  include_mentioned_members?: boolean;
  keep_channel_hidden?: boolean;
  pending?: boolean;
  /**
   * When set to a future time, the message is not sent now: it is stored and sent at that time (UTC), rounded up to the first whole minute that is at least 1 minute from now, never earlier than requested. The response then carries scheduled_message with the rounded time. Must be at most the app's maximum lead time (120 days by default) from now. A time that is now or in the past sends the message now as if scheduled_at was not set, unless the request's message ID belongs to a scheduled message that was canceled or already sent. Slash commands cannot be scheduled
   */
  scheduled_at?: Date | string;
  skip_enrich_url?: boolean;
  skip_push?: boolean;
  pending_message_metadata?: Record<string, string>;
}

export interface SendMessageResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Represents any chat message
   */
  message: MessageResponse;
  /**
   * Slim channel object: identity plus creator
   */
  channel_context?: ChannelContextResponse;
  /**
   * Map of mentioned user ID to whether that user is currently an active channel member. Only set when include_mentioned_members was requested; omitted when the message has no mentions or the membership lookup failed
   */
  mentioned_members?: Record<string, boolean>;
  /**
   * Pending message metadata
   */
  pending_message_metadata?: Record<string, string>;
  /**
   * A message scheduled to be sent later
   */
  scheduled_message?: ScheduledMessageResponse;
}

export interface SendReactionRequest {
  /**
   * Represents user reaction to a message
   */
  reaction: ReactionRequest;
  /**
   * Whether to replace all existing user reactions
   */
  enforce_unique?: boolean;
  /**
   * Skips any mobile push notifications
   */
  skip_push?: boolean;
}

export interface SendReactionResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Represents any chat message
   */
  message: MessageResponse;
  reaction: ReactionResponse;
}

export interface SendScheduledMessageNowResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * A message scheduled to be sent later
   */
  scheduled_message: ScheduledMessageResponse;
}

export interface SendUserCustomEventRequest {
  event: UserCustomEventRequest;
}

export interface SessionClient {
  ip?: string;
  name?: string;
  network_type?: string;
  version?: string;
  location?: CallStatsLocation;
}

export interface SessionSettings {
  inactivity_timeout_seconds: number;
}

export interface SessionSettingsRequest {
  inactivity_timeout_seconds: number;
}

export interface SessionSettingsResponse {
  inactivity_timeout_seconds: number;
}

export interface SessionWarningResponse {
  code: string;
  warning: string;
  time?: TimestampNS;
}

export interface SetFeedsRetentionPolicyRequest {
  max_age_hours: number;
  policy: string;
  enabled?: boolean;
  feed_groups?: Array<string>;
  /**
   * Limits deletion to activities matching every condition; expires_at supports only $exists: true. Not allowed on old-activities. Omitted or null keeps the stored filter; {} removes it.
   */
  filter_conditions?: Record<string, any>;
}

export interface SetFeedsRetentionPolicyResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  enabled: boolean;
  policy: FeedsRetentionPolicy;
}

export interface SetHistoryWindowTeamsRequest {
  /**
   * Teams to give full history, 1 to 10, each listed once. Marking a team that already has full history keeps its created_at
   */
  teams: Array<string>;
}

export interface SetHistoryWindowTeamsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * The teams of the request, each with full history
   */
  teams: Array<HistoryWindowTeam>;
}

export interface SetRetentionPolicyRequest {
  max_age_hours: number;
  /**
   * What a retention policy applies to.
   */
  policy: RetentionPolicyType;
  channel_type?: string;
}

export interface SetRetentionPolicyResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  policy: RetentionPolicy;
  channel_type_rule?: ChannelTypeRuleResponse;
}

export interface SetupSession {
  created_at: TimestampNS;
  /**
   * A step in the moderation setup wizard.
   */
  current_step: SetupStep;
  /**
   * Whether a moderation setup session is still in progress.
   */
  status: SetupStatus;
  updated_at: TimestampNS;
  setup_data: Record<string, any>;
  completed_at?: TimestampNS;
}

export type SetupStatus = 'in_progress' | 'completed';

export type SetupStep = 'welcome' | 'input' | 'configure' | 'live';

export interface ShadowBlockActionRequestPayload {
  /**
   * Reason for shadow blocking
   */
  reason?: string;
}

export interface ShareResponse {
  /**
   * ID of the sharing (child) activity
   */
  activity_id: string;
  /**
   * When the share occurred
   */
  created_at: TimestampNS;
  /**
   * User response object
   */
  user: UserResponse;
}

export interface SharedLocation {
  latitude: number;
  longitude: number;
  created_by_device_id?: string;
  end_at?: Date | string;
}

export interface SharedLocationResponse {
  /**
   * Channel CID
   */
  channel_cid: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Device ID that created the live location
   */
  created_by_device_id: string;
  duration: string;
  /**
   * Latitude coordinate
   */
  latitude: number;
  /**
   * Longitude coordinate
   */
  longitude: number;
  /**
   * Message ID
   */
  message_id: string;
  /**
   * Date/time of the last update
   */
  updated_at: TimestampNS;
  /**
   * User ID
   */
  user_id: string;
  /**
   * Time when the live location expires
   */
  end_at?: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
}

export interface SharedLocationResponseData {
  /**
   * The CID (type:id) of the channel that the location is attached to.
   */
  channel_cid: string;
  /**
   * The date when the location was created.
   */
  created_at: TimestampNS;
  /**
   * The ID of the device that created the location.
   */
  created_by_device_id: string;
  /**
   * The latitude of the location.
   */
  latitude: number;
  /**
   * The longitude of the location.
   */
  longitude: number;
  /**
   * The ID of the message that the location is attached to.
   */
  message_id: string;
  /**
   * The date when the location was updated.
   */
  updated_at: TimestampNS;
  /**
   * The ID of the user that created the location.
   */
  user_id: string;
  /**
   * The date when the location sharing ends.
   * If it's empty, it means the location sharing is static instead of live.
   */
  end_at?: TimestampNS;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
}

export interface SharedLocationsResponse {
  duration: string;
  active_live_locations: Array<SharedLocationResponseData>;
}

export interface ShowChannelRequest {
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface ShowChannelResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface SingleFollowResponse {
  duration: string;
  follow: FollowResponse;
  /**
   * Whether a notification activity was successfully created
   */
  notification_created?: boolean;
}

export interface SipInboundCredentials {
  /**
   * API key for the application
   */
  api_key: string;
  /**
   * ID of the call
   */
  call_id: string;
  /**
   * Type of the call
   */
  call_type: string;
  /**
   * Authentication token for the call
   */
  token: string;
  /**
   * User ID for the call
   */
  user_id: string;
  /**
   * Custom data associated with the call
   */
  call_custom_data: Record<string, any>;
  /**
   * Custom data associated with the user
   */
  user_custom_data: Record<string, any>;
}

export interface SortParam {
  direction: number;
  field: string;
  type: string;
}

export interface SortParamRequest {
  /**
   * Direction of sorting, 1 for Ascending, -1 for Descending, default is 1. One of: -1, 1
   */
  direction?: number;
  /**
   * Name of field to sort by
   */
  field?: string;
  /**
   * Type of field to sort by. Empty string or omitted means string type (default). One of: number, boolean
   */
  type?: SortParamType;
}

export type SortParamType = '' | 'number' | 'boolean';

export interface SourceHealth {
  co_host_peak: number;
  dead_air_s: number;
  interruptions: Array<SourceInterruption>;
  publisher_sessions: Array<PublisherSession>;
  screenshare_used?: boolean;
}

export interface SourceInterruption {
  at_offset_min: number;
  dead_air_s: number;
  kind: string;
  seamless?: boolean;
}

export interface SpeechSegmentConfig {
  max_speech_caption_ms?: number;
  silence_duration_ms?: number;
}

export interface StartCampaignRequest {
  scheduled_for?: Date | string;
  stop_at?: Date | string;
}

export interface StartCampaignResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  campaign?: CampaignResponse;
  users?: PagerResponse;
}

export interface StartClosedCaptionsRequest {
  /**
   * Enable transcriptions along with closed captions
   */
  enable_transcription?: boolean;
  /**
   * Which external storage to use for transcriptions (only applicable if enable_transcription is true)
   */
  external_storage?: string;
  /**
   * The spoken language in the call, if not provided the language defined in the transcription settings will be used. One of: auto, ar, bg, ca, cs, da, de, el, en, es, et, fi, fr, he, hi, hr, hu, id, it, ja, ko, ms, nl, no, pl, pt, ro, ru, sk, sl, sv, ta, th, tl, tr, uk, zh
   */
  language?: TranscriptionLanguage;
  speech_segment_config?: SpeechSegmentConfig;
}

export interface StartClosedCaptionsResponse {
  duration: string;
}

export interface StartFrameRecordingRequest {
  recording_external_storage?: string;
}

export interface StartFrameRecordingResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface StartHLSBroadcastingResponse {
  duration: string;
  /**
   * the URL of the HLS playlist
   */
  playlist_url: string;
}

export interface StartRTMPBroadcastsRequest {
  /**
   * List of broadcasts to start
   */
  broadcasts: Array<RTMPBroadcastRequest>;
}

export interface StartRTMPBroadcastsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface StartRecordingRequest {
  recording_external_storage?: string;
}

export interface StartRecordingResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface StartTranscriptionRequest {
  /**
   * Enable closed captions along with transcriptions
   */
  enable_closed_captions?: boolean;
  /**
   * The spoken language in the call, if not provided the language defined in the transcription settings will be used. One of: auto, ar, bg, ca, cs, da, de, el, en, es, et, fi, fr, he, hi, hr, hu, id, it, ja, ko, ms, nl, no, pl, pt, ro, ru, sk, sl, sv, ta, th, tl, tr, uk, zh
   */
  language?: TranscriptionLanguage;
  /**
   * Store transcriptions in this external storage
   */
  transcription_external_storage?: string;
}

export interface StartTranscriptionResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface StopAllRTMPBroadcastsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface StopCampaignResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  campaign?: CampaignResponse;
}

export interface StopClosedCaptionsRequest {
  stop_transcription?: boolean;
}

export interface StopClosedCaptionsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface StopFrameRecordingResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface StopHLSBroadcastingResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface StopLiveRequest {
  continue_closed_caption?: boolean;
  continue_composite_recording?: boolean;
  continue_hls?: boolean;
  continue_individual_recording?: boolean;
  continue_raw_recording?: boolean;
  continue_recording?: boolean;
  continue_rtmp_broadcasts?: boolean;
  continue_transcription?: boolean;
}

export interface StopLiveResponse {
  duration: string;
  /**
   * Represents a call
   */
  call: CallResponse;
}

export interface StopRTMPBroadcastsRequest {}

export interface StopRTMPBroadcastsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface StopRecordingRequest {}

export interface StopRecordingResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface StopTranscriptionRequest {
  stop_closed_captions?: boolean;
}

export interface StopTranscriptionResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface StoriesConfig {
  /**
   * Whether to skip already watched stories
   */
  skip_watched?: boolean;
  /**
   * Whether to track watched status for stories
   */
  track_watched?: boolean;
}

export interface StoriesFeedUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The ID of the feed
   */
  fid: string;
  custom: Record<string, any>;
  /**
   * The type of event: "feeds.stories_feed.updated" in this case
   */
  type: string;
  /**
   * Who can see and follow a feed.
   */
  feed_visibility?: FeedVisibility;
  received_at?: TimestampNS;
  /**
   * Individual activities for stories feeds
   */
  activities?: Array<ActivityResponse>;
  /**
   * Aggregated activities for stories feeds
   */
  aggregated_activities?: Array<AggregatedActivityResponse>;
  user?: UserResponseCommonFields;
}

export interface SubmitActionRequest {
  /**
   * Type of moderation action to perform. One of: mark_reviewed, delete_message, delete_activity, delete_comment, delete_reaction, delete_poll, delete_poll_option, delete_poll_answer, ban, custom, unban, restore, delete_user, delete_user_messages, unblock, block, shadow_block, unmask, kick_user, end_call, escalate, de_escalate, agent_recommendation
   */
  action_type:
    | 'flag'
    | 'mark_reviewed'
    | 'delete_message'
    | 'delete_activity'
    | 'delete_comment'
    | 'delete_reaction'
    | 'delete_poll'
    | 'delete_poll_option'
    | 'delete_poll_answer'
    | 'ban'
    | 'custom'
    | 'unban'
    | 'restore'
    | 'delete_user'
    | 'delete_user_messages'
    | 'unblock'
    | 'block'
    | 'shadow_block'
    | 'unmask'
    | 'kick_user'
    | 'end_call'
    | 'reject_appeal'
    | 'escalate'
    | 'de_escalate'
    | 'bypass'
    | 'agent_recommendation';
  /**
   * UUID of the appeal to act on (required for reject_appeal, optional for other actions)
   */
  appeal_id?: string;
  /**
   * UUID of the review queue item to act on
   */
  item_id?: string;
  user_id?: string;
  agent_recommendation?: AgentRecommendationPayload;
  /**
   * Configuration for ban moderation action
   */
  ban?: BanActionRequestPayload;
  /**
   * Configuration for block action
   */
  block?: BlockActionRequestPayload;
  bypass?: BypassActionRequest;
  /**
   * Configuration for custom moderation action
   */
  custom?: CustomActionRequestPayload;
  /**
   * Configuration for activity deletion action
   */
  delete_activity?: DeleteActivityRequestPayload;
  /**
   * Configuration for comment deletion action
   */
  delete_comment?: DeleteCommentRequestPayload;
  /**
   * Configuration for message deletion action
   */
  delete_message?: DeleteMessageRequestPayload;
  /**
   * Configuration for poll deletion action. Poll deletion is always permanent.
   */
  delete_poll?: DeletePollRequestPayload;
  /**
   * Configuration for deleting the free-text poll answer a review item was raised for. Chat polls only. Deletion is permanent; the poll and other votes are kept.
   */
  delete_poll_answer?: DeletePollAnswerRequestPayload;
  /**
   * Configuration for deleting the single poll option a review item was raised for. Deletion is permanent; the rest of the poll is kept.
   */
  delete_poll_option?: DeletePollOptionRequestPayload;
  /**
   * Configuration for reaction deletion action
   */
  delete_reaction?: DeleteReactionRequestPayload;
  /**
   * Configuration for user deletion action
   */
  delete_user?: DeleteUserRequestPayload;
  /**
   * Configuration for deleting all of a user's chat messages without banning them or deleting their account
   */
  delete_user_messages?: DeleteUserMessagesRequestPayload;
  /**
   * Configuration for escalation action
   */
  escalate?: EscalatePayload;
  flag?: FlagRequest;
  /**
   * Configuration for mark reviewed action
   */
  mark_reviewed?: MarkReviewedRequestPayload;
  /**
   * Configuration for rejecting an appeal
   */
  reject_appeal?: RejectAppealRequestPayload;
  /**
   * Configuration for restore action. State-aware: reverses whichever of a delete, a block, or a shadow block currently applies to the content (including both a delete and a block/shadow block at once).
   */
  restore?: RestoreActionRequestPayload;
  /**
   * Configuration for shadow block action
   */
  shadow_block?: ShadowBlockActionRequestPayload;
  /**
   * Configuration for unban moderation action
   */
  unban?: UnbanActionRequestPayload;
  /**
   * @deprecated
   * Deprecated: Use restore instead, which now also reverses a block or shadow block. Configuration for unblock action.
   */
  unblock?: UnblockActionRequestPayload;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface SubmitActionResponse {
  duration: string;
  /**
   * Present when the appeal was accepted but the entity could not be restored automatically. The moderator should restore it manually.
   */
  auto_restore_warning?: string;
  /**
   * ID of the review queue item the action was performed on
   */
  item_id?: string;
  appeal_item?: AppealItemResponse;
  item?: ReviewQueueItemResponse;
}

export interface SubmitAgentFeedbackRequest {
  /**
   * Review queue item Nora reviewed
   */
  item_id: string;
  /**
   * Action the moderator took
   */
  moderator_action: string;
  /**
   * How similar cases should be judged, up to 2000 characters
   */
  improvement?: string;
  /**
   * Why the moderator disagreed, up to 2000 characters
   */
  reason?: string;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface SubmitAgentFeedbackResponse {
  /**
   * Nora review this correction is about
   */
  agent_review_id: string;
  /**
   * Text of the item when the correction was saved
   */
  content_excerpt: string;
  /**
   * When the correction was first saved
   */
  created_at: TimestampNS;
  /**
   * Moderator who submitted the correction
   */
  created_by: string;
  duration: string;
  /**
   * Entity type of the queue item
   */
  entity_type: string;
  /**
   * Feedback row id
   */
  id: string;
  /**
   * How similar cases should be judged
   */
  improvement: string;
  /**
   * Review queue item the correction is about
   */
  item_id: string;
  /**
   * Action the moderator took
   */
  moderator_action: string;
  /**
   * Policy action Nora recommended
   */
  nora_action:
    | 'keep'
    | 'flag'
    | 'mask'
    | 'mask_flag'
    | 'shadow'
    | 'remove'
    | 'bounce'
    | 'bounce_flag'
    | 'bounce_remove';
  /**
   * Why the moderator disagreed
   */
  reason: string;
  /**
   * When the correction was last saved
   */
  updated_at: TimestampNS;
  /**
   * Labels Nora matched on this review
   */
  labels: Array<string>;
  /**
   * What Nora concluded about the item in the corrected review
   */
  nora_verdict?: 'violation' | 'false_positive' | 'uncertain';
}

export interface SubmitModerationFeedbackItem {
  /**
   * Action originally produced for this item
   */
  current_recommended_action?: string;
  /**
   * ID of the moderation flag the feedback is about
   */
  flag_id?: string;
  /**
   * Image URL, required for kind=image
   */
  image_url?: string;
  /**
   * Content kind: text or image
   */
  kind?: 'text' | 'image';
  /**
   * Identifies this piece of content within the entity (keyframe ID, caption ID, message ID, title, description, thumbnail, ...)
   */
  reference?: string;
  /**
   * Text content, for kind=text
   */
  text?: string;
  /**
   * Classifications originally produced for this item
   */
  current_labels?: Array<string>;
}

export interface SubmitModerationFeedbackRequest {
  /**
   * Optional moderation channel UUID for context
   */
  channel_id?: string;
  /**
   * Moderator's confidence in this feedback (LOW, MEDIUM, HIGH, VERY_HIGH); forwarded to the moderation provider. Optional
   */
  confidence?: 'LOW' | 'MEDIUM' | 'HIGH' | 'VERY_HIGH';
  /**
   * Action originally produced by the moderation system
   */
  current_recommended_action?: string;
  /**
   * Optional free-form note explaining why the classification was wrong
   */
  description?: string;
  /**
   * ID of the user who created the entity
   */
  entity_creator_id?: string;
  /**
   * ID of the entity the items belong to
   */
  entity_id?: string;
  /**
   * Type of the entity the items belong to
   */
  entity_type?: string;
  /**
   * Optional moderator-supplied action
   */
  expected_recommended_action?: string;
  /**
   * Whether the referenced flags are marked (true, default) or unmarked (false) as false positives
   */
  false_positive?: boolean;
  /**
   * false_positive (default) disputes existing detections; false_negative reports missed content: items carry the content, expected_labels is required and flag_id is not allowed
   */
  feedback_type?: 'false_positive' | 'false_negative';
  /**
   * The moderated content the moderator is providing feedback on. Required unless items is provided
   */
  message?: string;
  /**
   * Original publication time of the moderated content (RFC3339). Required unless items is provided
   */
  published_at?: string;
  /**
   * Provider-side reference identifying the moderated content. Required unless items is provided
   */
  reference?: string;
  /**
   * Review queue item the feedback targets, as an alternative to entity_type and entity_id
   */
  review_queue_item_id?: string;
  user_id?: string;
  /**
   * Classifications originally produced by the moderation system
   */
  current_labels?: Array<string>;
  /**
   * Optional moderator-supplied classifications (up to 16 entries)
   */
  expected_labels?: Array<string>;
  /**
   * Pieces of content of one entity the feedback is about (1 to 50)
   */
  items?: Array<SubmitModerationFeedbackItem>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface SubmitModerationFeedbackResponse {
  duration: string;
  /**
   * ID of the first stored feedback item, when any was stored
   */
  feedback_id?: string;
  /**
   * Review queue item the feedback was applied to
   */
  review_queue_item_id?: string;
  /**
   * IDs of the item's flags marked as false positives after this request
   */
  false_positive_flags?: Array<string>;
  /**
   * IDs of the stored feedback items, one per submitted item
   */
  feedback_item_ids?: Array<string>;
}

export interface SubscriberAllMetrics {
  audio?: SubscriberAudioMetrics;
  rtt_ms?: ActiveCallsLatencyStats;
  video?: SubscriberVideoMetrics;
}

export interface SubscriberAudioMetrics {
  concealment_pct?: ActiveCallsLatencyStats;
  jitter_ms?: ActiveCallsLatencyStats;
  packets_lost_pct?: ActiveCallsLatencyStats;
}

export interface SubscriberStatsResponse {
  total: number;
  total_subscribed_duration_seconds: number;
  unique: number;
}

export interface SubscriberVideoMetrics {
  fps_30?: ActiveCallsFPSStats;
  jitter_ms?: ActiveCallsLatencyStats;
  packets_lost_pct?: ActiveCallsLatencyStats;
}

export interface SubscribersMetrics {
  all?: SubscriberAllMetrics;
}

export interface Supporting {
  delivery_incident_windows: Array<Incident>;
  edge_outlier_zones: Array<string>;
  source_drop_windows: Array<TimeWindow>;
}

export interface TargetResolution {
  height: number;
  width: number;
  bitrate?: number;
}

export interface TeamUsageStats {
  /**
   * Team identifier (empty string for users not assigned to any team)
   */
  team: string;
  /**
   * Statistics for a single metric with optional daily breakdown
   */
  concurrent_connections: MetricStats;
  /**
   * Statistics for a single metric with optional daily breakdown
   */
  concurrent_users: MetricStats;
  /**
   * Statistics for a single metric with optional daily breakdown
   */
  image_moderations_daily: MetricStats;
  /**
   * Statistics for a single metric with optional daily breakdown
   */
  messages_daily: MetricStats;
  /**
   * Statistics for a single metric with optional daily breakdown
   */
  messages_last_24_hours: MetricStats;
  /**
   * Statistics for a single metric with optional daily breakdown
   */
  messages_last_30_days: MetricStats;
  /**
   * Statistics for a single metric with optional daily breakdown
   */
  messages_month_to_date: MetricStats;
  /**
   * Statistics for a single metric with optional daily breakdown
   */
  messages_total: MetricStats;
  /**
   * Statistics for a single metric with optional daily breakdown
   */
  translations_daily: MetricStats;
  /**
   * Statistics for a single metric with optional daily breakdown
   */
  users_daily: MetricStats;
  /**
   * Statistics for a single metric with optional daily breakdown
   */
  users_engaged_last_30_days: MetricStats;
  /**
   * Statistics for a single metric with optional daily breakdown
   */
  users_engaged_month_to_date: MetricStats;
  /**
   * Statistics for a single metric with optional daily breakdown
   */
  users_last_24_hours: MetricStats;
  /**
   * Statistics for a single metric with optional daily breakdown
   */
  users_last_30_days: MetricStats;
  /**
   * Statistics for a single metric with optional daily breakdown
   */
  users_month_to_date: MetricStats;
  /**
   * Statistics for a single metric with optional daily breakdown
   */
  users_total: MetricStats;
}

export interface TextContentParameters {
  contains_url?: boolean;
  label_operator?: string;
  severity?: string;
  text_length?: number;
  text_length_operator?: string;
  blocklist_match?: Array<string>;
  harm_labels?: Array<string>;
  severities?: Array<string>;
  llm_harm_labels?: Record<string, string>;
}

export interface TextRuleParameters {
  contains_url?: boolean;
  semantic_filter_min_threshold?: number;
  severity?: string;
  threshold?: number;
  time_window?: string;
  blocklist_match?: Array<string>;
  harm_labels?: Array<string>;
  semantic_filter_names?: Array<string>;
  severities?: Array<string>;
  llm_harm_labels?: Record<string, string>;
}

export interface ThreadParticipant {
  channel_cid: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  last_read_at: TimestampNS;
  custom: Record<string, any>;
  last_thread_message_at?: TimestampNS;
  /**
   * Left Thread At is the time when the user left the thread
   */
  left_thread_at?: TimestampNS;
  /**
   * Thead ID is unique string identifier of the thread
   */
  thread_id?: string;
  /**
   * User ID is unique string identifier of the user
   */
  user_id?: string;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface ThreadResponse {
  /**
   * Active Participant Count
   */
  active_participant_count: number;
  /**
   * Channel CID
   */
  channel_cid: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Created By User ID
   */
  created_by_user_id: string;
  /**
   * Parent Message ID
   */
  parent_message_id: string;
  /**
   * Participant Count
   */
  participant_count: number;
  /**
   * Reply Count
   */
  reply_count: number;
  /**
   * Title
   */
  title: string;
  /**
   * Date/time of the last update
   */
  updated_at: TimestampNS;
  /**
   * Custom data for this object
   */
  custom: Record<string, any>;
  /**
   * Deleted At
   */
  deleted_at?: TimestampNS;
  /**
   * Last Message At
   */
  last_message_at?: TimestampNS;
  /**
   * Thread Participants
   */
  thread_participants?: Array<ThreadParticipant>;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  /**
   * User response object
   */
  created_by?: UserResponse;
  /**
   * Represents any chat message
   */
  parent_message?: MessageResponse;
}

export interface ThreadStateResponse {
  /**
   * Active Participant Count
   */
  active_participant_count: number;
  /**
   * Channel CID
   */
  channel_cid: string;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Created By User ID
   */
  created_by_user_id: string;
  /**
   * Parent Message ID
   */
  parent_message_id: string;
  /**
   * Participant Count
   */
  participant_count: number;
  /**
   * Reply Count
   */
  reply_count: number;
  /**
   * Title
   */
  title: string;
  /**
   * Date/time of the last update
   */
  updated_at: TimestampNS;
  latest_replies: Array<MessageResponse>;
  /**
   * Custom data for this object
   */
  custom: Record<string, any>;
  /**
   * Deleted At
   */
  deleted_at?: TimestampNS;
  /**
   * Last Message At
   */
  last_message_at?: TimestampNS;
  read?: Array<ReadStateResponse>;
  /**
   * Thread Participants
   */
  thread_participants?: Array<ThreadParticipant>;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  /**
   * User response object
   */
  created_by?: UserResponse;
  draft?: DraftResponse;
  /**
   * Represents any chat message
   */
  parent_message?: MessageResponse;
}

export interface ThreadUpdatedEvent {
  created_at: TimestampNS;
  custom: Record<string, any>;
  type: string;
  channel_id?: string;
  channel_type?: string;
  cid?: string;
  received_at?: TimestampNS;
  thread?: ThreadResponse;
}

export interface ThreadedCommentResponse {
  bookmark_count: number;
  confidence_score: number;
  created_at: TimestampNS;
  downvote_count: number;
  hidden: boolean;
  id: string;
  object_id: string;
  object_type: string;
  reaction_count: number;
  reply_count: number;
  score: number;
  /**
   * Status of the comment. One of: active, deleted, removed, hidden
   */
  status: CommentStatus;
  updated_at: TimestampNS;
  upvote_count: number;
  mentioned_users: Array<UserResponse>;
  own_reactions: Array<FeedsReactionResponse>;
  /**
   * User response object
   */
  user: UserResponse;
  controversy_score?: number;
  deleted_at?: TimestampNS;
  edited_at?: TimestampNS;
  parent_id?: string;
  text?: string;
  attachments?: Array<Attachment>;
  latest_reactions?: Array<FeedsReactionResponse>;
  /**
   * Slice of nested comments (may be empty).
   */
  replies?: Array<ThreadedCommentResponse>;
  custom?: Record<string, any>;
  i18n?: Record<string, string>;
  /**
   * Cursor & depth information for a comment's direct replies. Mirrors Reddit's 'load more replies' semantics.
   */
  meta?: RepliesMeta;
  moderation?: ModerationV2Response;
  reaction_groups?: Record<string, FeedsReactionGroupResponse>;
}

export interface Thresholds {
  explicit?: LabelThresholds;
  spam?: LabelThresholds;
  toxic?: LabelThresholds;
}

export interface ThumbnailResponse {
  image_url: string;
}

export interface ThumbnailsSettings {
  enabled: boolean;
}

export interface ThumbnailsSettingsRequest {
  enabled?: boolean;
}

export interface ThumbnailsSettingsResponse {
  enabled: boolean;
}

export interface TimeWindow {
  from: string;
  to: string;
}

export interface TopBroadcast {
  call_cid: string;
  hours_watched: number;
  peak_concurrent_viewers: number;
  /**
   * @deprecated
   * Share of the broadcast's scored connections under 70. Deprecated: Use unstable_pct, the same value.
   */
  poor_pct?: number;
  /**
   * Share of the broadcast's scored connections under 70 (below grade B).
   */
  unstable_pct?: number;
}

export interface TrackActivityMetricsEvent {
  /**
   * The ID of the activity to track the metric for
   */
  activity_id: string;
  /**
   * The metric name (e.g. views, clicks, impressions, dwell). Alphanumeric and underscores only. dwell requires dwell_ms.
   */
  metric: string;
  /**
   * The amount to increment (positive) or decrement (negative). Defaults to 1. The absolute value counts against rate limits.
   */
  delta?: number;
  /**
   * Milliseconds the activity was in view. Required for the built-in dwell metric; apps with a custom dwell metric keep their own behavior.
   */
  dwell_ms?: number;
  /**
   * 1-based position of the activity in that feed read. A value below 1 fails only this event. Accepted but not stored yet.
   */
  position?: number;
  /**
   * The request_id returned by the feed read that showed the activity. An invalid, expired (older than 48h) or future-dated (more than 5 minutes ahead) value fails only this event. Impressions sent with a valid request_id must use a delta of 1 and feed For You engagement analytics. In apps that use feed impressions (exploration or impressions_bucket) they feed ranking and are not added to the activity's metrics.impressions; with For You analytics on and no feed impressions they are added as without a request_id.
   */
  request_id?: string;
}

export interface TrackActivityMetricsEventResult {
  /**
   * The activity ID from the request
   */
  activity_id: string;
  /**
   * Whether the metric was counted (false if rate-limited)
   */
  allowed: boolean;
  /**
   * The metric name from the request
   */
  metric: string;
  /**
   * Error message if processing failed
   */
  error?: string;
}

export interface TrackActivityMetricsRequest {
  /**
   * List of metric events to track (max 100 per request)
   */
  events: Array<TrackActivityMetricsEvent>;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface TrackActivityMetricsResponse {
  duration: string;
  /**
   * Results for each event in the request, in the same order
   */
  results: Array<TrackActivityMetricsEventResult>;
}

export interface TrackStatsResponse {
  duration_seconds: number;
  track_type: string;
}

export interface TranscodingSettingsRequest {
  /**
   * Server-side WebRTC transcoding mode. One of: available, disabled, auto-on
   */
  mode?: 'available' | 'disabled' | 'auto-on';
}

export interface TranscodingSettingsResponse {
  /**
   * the resolved server-side WebRTC transcoding mode for the call
   */
  mode: 'available' | 'disabled' | 'auto-on';
}

export interface TranscribeMessageResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Represents any chat message
   */
  message: MessageResponse;
}

export interface TranscriptLanguageResponse {
  /**
   * Language code, e.g. en
   */
  code: string;
}

export type TranscriptionLanguage =
  | 'auto'
  | 'en'
  | 'fr'
  | 'es'
  | 'de'
  | 'it'
  | 'nl'
  | 'pt'
  | 'pl'
  | 'ca'
  | 'cs'
  | 'da'
  | 'el'
  | 'fi'
  | 'id'
  | 'ja'
  | 'ru'
  | 'sv'
  | 'ta'
  | 'th'
  | 'tr'
  | 'hu'
  | 'ro'
  | 'zh'
  | 'ar'
  | 'tl'
  | 'he'
  | 'hi'
  | 'hr'
  | 'ko'
  | 'ms'
  | 'no'
  | 'uk'
  | 'bg'
  | 'et'
  | 'sl'
  | 'sk';

export interface TranscriptionSettings {
  /**
   * One of: available, disabled, auto-on
   */
  closed_caption_mode: FeatureActivationMode;
  /**
   * The language used in this call as a two letter code
   */
  language: TranscriptionLanguage;
  /**
   * Whether a call feature is available, disabled, or turned on automatically.
   */
  mode: FeatureActivationMode;
  speech_segment_config?: SpeechSegmentConfig;
  translation?: TranslationSettings;
}

export interface TranscriptionSettingsRequest {
  /**
   * Whether a call feature is available, disabled, or turned on automatically.
   */
  closed_caption_mode?: FeatureActivationMode;
  /**
   * Language a call is transcribed or captioned in.
   */
  language?: TranscriptionLanguage;
  /**
   * Whether a call feature is available, disabled, or turned on automatically.
   */
  mode?: FeatureActivationMode;
  speech_segment_config?: SpeechSegmentConfig;
  translation?: TranslationSettings;
}

export interface TranscriptionSettingsResponse {
  /**
   * Whether a call feature is available, disabled, or turned on automatically.
   */
  closed_caption_mode: FeatureActivationMode;
  /**
   * Language a call is transcribed or captioned in.
   */
  language: TranscriptionLanguage;
  /**
   * Whether a call feature is available, disabled, or turned on automatically.
   */
  mode: FeatureActivationMode;
  speech_segment_config?: SpeechSegmentConfig;
  translation?: TranslationSettings;
}

export interface TranslateActivityRequest {
  /**
   * ISO 639-1 language code to translate to
   */
  language: string;
}

export interface TranslateActivityResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  activity: ActivityResponse;
}

export interface TranslateCommentRequest {
  /**
   * ISO 639-1 language code to translate to
   */
  language: string;
}

export interface TranslateCommentResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  comment: CommentResponse;
}

export interface TranslateMessageRequest {
  /**
   * Language to translate message to
   */
  language:
    | 'af'
    | 'sq'
    | 'am'
    | 'ar'
    | 'az'
    | 'bn'
    | 'bs'
    | 'bg'
    | 'zh'
    | 'zh-TW'
    | 'hr'
    | 'cs'
    | 'da'
    | 'fa-AF'
    | 'nl'
    | 'en'
    | 'et'
    | 'fi'
    | 'fr'
    | 'fr-CA'
    | 'ka'
    | 'de'
    | 'el'
    | 'ha'
    | 'he'
    | 'hi'
    | 'hu'
    | 'id'
    | 'it'
    | 'ja'
    | 'ko'
    | 'lv'
    | 'ms'
    | 'no'
    | 'fa'
    | 'ps'
    | 'pl'
    | 'pt'
    | 'ro'
    | 'ru'
    | 'sr'
    | 'sk'
    | 'sl'
    | 'so'
    | 'es'
    | 'es-MX'
    | 'sw'
    | 'sv'
    | 'tl'
    | 'ta'
    | 'th'
    | 'tr'
    | 'uk'
    | 'ur'
    | 'vi'
    | 'lt'
    | 'ht';
}

export interface TranslateMessageResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Represents any chat message
   */
  message: MessageResponse;
}

export interface TranslationSettings {
  enabled?: boolean;
  languages?: Array<string>;
}

export interface TrendingTopicResponse {
  /**
   * Whether an active promotion contains the tag
   */
  promoted: boolean;
  /**
   * The trend of the tag scaled by the user's interest in it
   */
  score: number;
  /**
   * The topic tag
   */
  tag: string;
}

export interface TriggeredRuleResponse {
  /**
   * ID of the moderation rule that triggered
   */
  rule_id: string;
  /**
   * Action types resolved from the rule's action sequence
   */
  actions: Array<string>;
  /**
   * Name of the moderation rule that triggered
   */
  rule_name?: string;
  /**
   * Type of the moderation rule that triggered (content, user, or call)
   */
  type?: string;
  /**
   * Violation count for action sequence rules (1-based)
   */
  violation_number?: number;
  call_options?: CallActionOptions;
}

export interface TruncateChannelRequest {
  /**
   * Permanently delete channel data (messages, reactions, etc.)
   */
  hard_delete?: boolean;
  /**
   * When `message` is set disables all push notifications for it
   */
  skip_push?: boolean;
  /**
   * Truncate channel data up to `truncated_at`. The system message (if provided) creation time is always greater than `truncated_at`
   */
  truncated_at?: Date | string;
  user_id?: string;
  /**
   * List of member IDs to hide message history for. If empty, truncates the channel for all members
   */
  member_ids?: Array<string>;
  /**
   * Message data for creating or updating a message
   */
  message?: MessageRequest;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface TruncateChannelResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
}

export interface TypingIndicatorsResponse {
  enabled: boolean;
}

export interface UnbanActionRequestPayload {
  /**
   * Channel CID for channel-specific unban
   */
  channel_cid?: string;
  /**
   * Reason for the appeal decision
   */
  decision_reason?: string;
  /**
   * Also remove the future channels ban for this user
   */
  remove_future_channels_ban?: boolean;
  /**
   * When lifting a shadow ban, also restore the messages the user sent during it. Runs asynchronously; ignored for a regular ban
   */
  restore_shadowed_messages?: boolean;
  /**
   * Optional: unban user directly without review item
   */
  target_user_id?: string;
}

export interface UnbanRequest {
  /**
   * @deprecated
   * ID of the user performing the unban Deprecated: not used by the unban flow
   */
  unbanned_by_id?: string;
  /**
   * @deprecated
   * User request object
   */
  unbanned_by?: UserRequest;
}

export interface UnbanResponse {
  duration: string;
}

export interface UnbindIngressStreamKeyResponse {
  duration: string;
}

export interface UnblockActionRequestPayload {
  /**
   * Reason for the appeal decision
   */
  decision_reason?: string;
}

export interface UnblockUserRequest {
  /**
   * the user to unblock
   */
  user_id: string;
}

export interface UnblockUserResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface UnblockUsersRequest {
  blocked_user_id: string;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UnblockUsersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface UnblockedUserEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * The type of event: "call.unblocked_user" in this case
   */
  type: string;
}

export interface UndeleteMessageRequest {
  /**
   * ID of the user who is undeleting the message
   */
  undeleted_by: string;
}

export interface UndeleteMessageResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Represents any chat message
   */
  message: MessageResponse;
}

export interface UnfollowBatchRequest {
  /**
   * List of follow relationships to remove, each with optional keep_history
   */
  follows: Array<UnfollowPair>;
  /**
   * If true, the batch is queued as a background task, paced per app, and the response has empty follows and a task_id. Server-side only. Supported by the get-or-create endpoint (GetOrCreateUnfollows); UnfollowBatch rejects it. Async batches can apply out of order with other follow writes. When unset, server-side batches of at least 10 items run async for apps created on or after 2026-11-05; set false to opt out.
   */
  async?: boolean;
  /**
   * Whether to delete the corresponding notification activity (default: false)
   */
  delete_notification_activity?: boolean;
  /**
   * If true, enriches the follow's source_feed and target_feed with own_* fields (own_follows, own_followings, own_capabilities, own_membership). Defaults to false for performance.
   */
  enrich_own_fields?: boolean;
}

export interface UnfollowBatchResponse {
  duration: string;
  /**
   * List of follow relationships that were removed
   */
  follows: Array<FollowResponse>;
  /**
   * ID of the background task when the batch ran async
   */
  task_id?: string;
}

export interface UnfollowPair {
  /**
   * Fully qualified ID of the source feed
   */
  source: string;
  /**
   * Fully qualified ID of the target feed
   */
  target: string;
  /**
   * When true, activities from the unfollowed feed will remain in the source feed's timeline (default: false)
   */
  keep_history?: boolean;
}

export interface UnfollowResponse {
  duration: string;
  follow: FollowResponse;
}

export interface UnmuteChannelRequest {
  /**
   * Duration of mute in milliseconds
   */
  expiration?: number;
  user_id?: string;
  /**
   * Channel CIDs to mute (if multiple channels)
   */
  channel_cids?: Array<string>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UnmuteRequest {
  /**
   * User IDs to unmute
   */
  target_ids: Array<string>;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UnmuteResponse {
  duration: string;
  /**
   * A list of users that can't be found. Common cause for this is deleted users
   */
  non_existing_users?: Array<string>;
}

export interface UnpinActivityResponse {
  duration: string;
  /**
   * Fully qualified ID of the feed the activity was unpinned from
   */
  feed: string;
  /**
   * ID of the user who unpinned the activity
   */
  user_id: string;
  activity: ActivityResponse;
}

export interface UnpinRequest {
  /**
   * the session ID of the user who pinned the message
   */
  session_id: string;
  /**
   * the user ID of the user who pinned the message
   */
  user_id: string;
}

export interface UnpinResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface UnpromoteTopicsResponse {
  duration: string;
}

export interface UnreadCountsBatchRequest {
  user_ids: Array<string>;
}

export interface UnreadCountsBatchResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  counts_by_user: Record<string, UnreadCountsResponse>;
}

export interface UnreadCountsChannel {
  /**
   * The channel CID (type:id).
   */
  channel_id: string;
  /**
   * Whether the channel counts as unread for the user: it has messages newer than the user's last read, or the user marked it unread without a message (soft_unread). It is true for soft-unread channels even though unread_count is 0. Large channels have no unread_count and only report this.
   */
  has_unread: boolean;
  /**
   * The date which the current user last read the channel.
   */
  last_read: TimestampNS;
  /**
   * The number of unread messages inside the channel.
   */
  unread_count: number;
  /**
   * True when the user marked the channel unread without a message. unread_count stays 0, and the channel adds 1 to total_unread_count; clients should key off has_unread and this field rather than unread_count > 0.
   */
  soft_unread?: boolean;
}

export interface UnreadCountsChannelType {
  /**
   * The number of unread channels of this channel type.
   */
  channel_count: number;
  /**
   * The channel type.
   */
  channel_type: string;
  /**
   * The number of unread messages of all the channels with this type.
   */
  unread_count: number;
}

export interface UnreadCountsResponse {
  total_unread_count: number;
  total_unread_threads_count: number;
  channel_type: Array<UnreadCountsChannelType>;
  channels: Array<UnreadCountsChannel>;
  threads: Array<UnreadCountsThread>;
  total_unread_count_by_team?: Record<string, number>;
}

export interface UnreadCountsThread {
  /**
   * The date which the current user last read the thread.
   */
  last_read: TimestampNS;
  /**
   * The id of the last reply which the current user read in the thread.
   */
  last_read_message_id: string;
  /**
   * The message id of the root of the thread.
   */
  parent_message_id: string;
  /**
   * The number of unread replies inside the thread.
   */
  unread_count: number;
}

export interface UnstableByCause {
  delivery: number;
  edge: number;
  isolated_local: number;
  source: number;
  unattributed: number;
}

export interface UnstableSupporting {
  delivery_incident_windows: Array<Incident>;
  edge_outlier_zones: Array<string>;
  source_drop_windows: Array<TimeWindow>;
  source_incident_windows: Array<Incident>;
}

export interface UnstableTail {
  note: string;
  stable_viewers: number;
  unstable_total: number;
  supporting: UnstableSupporting;
  unstable_by_cause: UnstableByCause;
  stable_pct?: number;
}

export interface UpdateActivitiesPartialBatchRequest {
  /**
   * List of activity changes to apply. Each change specifies an activity ID and the fields to set/unset
   */
  changes: Array<UpdateActivityPartialChangeRequest>;
  /**
   * If true, forces moderation to run for server-side requests. By default, server-side requests skip moderation. Client-side requests always run moderation regardless of this field.
   */
  force_moderation?: boolean;
}

export interface UpdateActivitiesPartialBatchResponse {
  duration: string;
  /**
   * List of successfully updated activities
   */
  activities: Array<ActivityResponse>;
}

export interface UpdateActivityPartialChangeRequest {
  /**
   * ID of the activity to update
   */
  activity_id: string;
  /**
   * @deprecated
   * Whether to copy custom data to the notification activity (only applies when handle_mention_notifications creates notifications) Deprecated: use notification_context.trigger.custom and notification_context.target.custom instead
   */
  copy_custom_to_notification?: boolean;
  /**
   * When true and 'mentioned_user_ids' is updated, automatically creates or deletes mention notifications for added/removed users. Only applicable for client-side requests (ignored for server-side requests)
   */
  handle_mention_notifications?: boolean;
  /**
   * List of field names to remove. Supported fields: 'custom', 'location', 'expires_at', 'filter_tags', 'interest_tags', 'attachments', 'poll_id', 'mentioned_user_ids'. Use dot-notation for nested custom fields (e.g., 'custom.field_name')
   */
  unset?: Array<string>;
  /**
   * Map of field names to new values. Supported fields: 'text', 'attachments', 'custom', 'visibility', 'visibility_tag', 'restrict_replies' (values: 'everyone', 'people_i_follow', 'nobody'), 'location', 'expires_at', 'filter_tags', 'interest_tags', 'poll_id', 'feeds', 'mentioned_user_ids'. For custom fields, use dot-notation (e.g., 'custom.field_name')
   */
  set?: Record<string, any>;
}

export interface UpdateActivityPartialRequest {
  /**
   * @deprecated
   * Whether to copy custom data to the notification activity (only applies when handle_mention_notifications creates notifications) Deprecated: use notification_context.trigger.custom and notification_context.target.custom instead
   */
  copy_custom_to_notification?: boolean;
  /**
   * If true, enriches the activity's current_feed with own_* fields (own_follows, own_followings, own_capabilities, own_membership). Defaults to false for performance.
   */
  enrich_own_fields?: boolean;
  /**
   * If true, forces moderation to run for server-side requests. By default, server-side requests skip moderation. Client-side requests always run moderation regardless of this field.
   */
  force_moderation?: boolean;
  /**
   * If true, creates notification activities for newly mentioned users and deletes notifications for users no longer mentioned
   */
  handle_mention_notifications?: boolean;
  /**
   * If true, runs activity processors on the updated activity. Processors will only run if the activity text and/or attachments are changed. Defaults to false.
   */
  run_activity_processors?: boolean;
  user_id?: string;
  /**
   * List of field names to remove. Supported fields: 'custom', 'visibility_tag', 'location', 'expires_at', 'filter_tags', 'interest_tags', 'attachments', 'poll_id', 'mentioned_user_ids', 'search_data'. Use dot-notation for nested custom fields (e.g., 'custom.field_name')
   */
  unset?: Array<string>;
  /**
   * Map of field names to new values. Supported fields: 'text', 'attachments', 'custom', 'visibility', 'visibility_tag', 'restrict_replies' (values: 'everyone', 'people_i_follow', 'nobody'), 'location', 'expires_at', 'filter_tags', 'interest_tags', 'poll_id', 'feeds', 'mentioned_user_ids', 'search_data'. For custom fields, use dot-notation (e.g., 'custom.field_name')
   */
  set?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdateActivityPartialResponse {
  duration: string;
  activity: ActivityResponse;
}

export interface UpdateActivityRequest {
  /**
   * @deprecated
   * Whether to copy custom data to the notification activity (only applies when handle_mention_notifications creates notifications) Deprecated: use notification_context.trigger.custom and notification_context.target.custom instead
   */
  copy_custom_to_notification?: boolean;
  /**
   * If true, enriches the activity's current_feed with own_* fields (own_follows, own_followings, own_capabilities, own_membership). Defaults to false for performance.
   */
  enrich_own_fields?: boolean;
  /**
   * Time when the activity will expire
   */
  expires_at?: Date | string;
  /**
   * If true, forces moderation to run for server-side requests. By default, server-side requests skip moderation. Client-side requests always run moderation regardless of this field.
   */
  force_moderation?: boolean;
  /**
   * If true, creates notification activities for newly mentioned users and deletes notifications for users no longer mentioned
   */
  handle_mention_notifications?: boolean;
  /**
   * Poll ID
   */
  poll_id?: string;
  /**
   * Controls who can add comments/replies to this activity. One of: everyone, people_i_follow, nobody
   */
  restrict_replies?: RestrictReplies;
  /**
   * If true, runs activity processors on the updated activity. Processors will only run if the activity text and/or attachments are changed. Defaults to false.
   */
  run_activity_processors?: boolean;
  /**
   * Whether to skip URL enrichment for the activity
   */
  skip_enrich_url?: boolean;
  /**
   * The text content of the activity
   */
  text?: string;
  user_id?: string;
  /**
   * Visibility setting for the activity
   */
  visibility?: ActivityVisibility;
  /**
   * If visibility is 'tag', this is the tag name and is required
   */
  visibility_tag?: string;
  /**
   * List of attachments for the activity
   */
  attachments?: Array<Attachment>;
  /**
   * Collections that this activity references
   */
  collection_refs?: Array<string>;
  /**
   * List of feeds the activity is present in
   */
  feeds?: Array<string>;
  /**
   * Tags used for filtering the activity
   */
  filter_tags?: Array<string>;
  /**
   * Tags indicating interest categories
   */
  interest_tags?: Array<string>;
  /**
   * List of user IDs mentioned in the activity
   */
  mentioned_user_ids?: Array<string>;
  /**
   * Custom data for the activity
   */
  custom?: Record<string, any>;
  location?: Location;
  /**
   * Additional data for search indexing
   */
  search_data?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdateActivityResponse {
  duration: string;
  activity: ActivityResponse;
}

export interface UpdateAppRequest {
  async_url_enrich_enabled?: boolean;
  auto_translation_enabled?: boolean;
  before_message_send_hook_attempt_timeout_ms?: number;
  before_message_send_hook_url?: string;
  cdn_expiration_seconds?: number;
  channel_hide_members_only?: boolean;
  chat_primary_use_case?:
    | 'messaging'
    | 'customer-support'
    | 'community'
    | 'marketplace'
    | 'gaming'
    | 'telehealth'
    | 'on-demand'
    | 'workforce-management'
    | 'dating'
    | 'education'
    | 'financial'
    | 'sports'
    | 'real-money-gaming';
  custom_action_handler_url?: string;
  disable_auth_checks?: boolean;
  disable_permissions_checks?: boolean;
  enable_hook_payload_compression?: boolean;
  enforce_unique_usernames?: 'no' | 'app' | 'team';
  feed_audit_logs_enabled?: boolean;
  feeds_moderation_enabled?: boolean;
  feeds_v2_region?: string;
  guest_user_creation_disabled?: boolean;
  image_moderation_enabled?: boolean;
  max_aggregated_activities_length?: number;
  member_custom_on_mentioned_users_enabled?: boolean;
  member_custom_on_messages_enabled?: boolean;
  member_custom_on_typing_events_enabled?: boolean;
  migrate_permissions_to_v2?: boolean;
  moderation_analytics_enabled?: boolean;
  moderation_enabled?: boolean;
  moderation_onboarding_complete?: boolean;
  moderation_s3_image_access_role_arn?: string;
  moderation_webhook_url?: string;
  multi_tenant_enabled?: boolean;
  permission_version?: 'v1' | 'v2';
  reminders_interval?: number;
  reminders_max_members?: number;
  reminders_max_per_user?: number;
  /**
   * Revokes tokens issued before this date
   */
  revoke_tokens_issued_before?: Date | string | null;
  sns_key?: string;
  sns_secret?: string;
  sns_topic_arn?: string;
  sqs_key?: string;
  sqs_secret?: string;
  sqs_url?: string;
  two_way_block_effect_enabled?: boolean;
  user_response_time_enabled?: boolean;
  video_primary_use_case?:
    | 'video-calling'
    | 'voice-calling'
    | 'livestreaming'
    | 'audio-rooms'
    | 'ai-agents'
    | 'live-shopping'
    | 'other';
  webhook_url?: string;
  allowed_flag_reasons?: Array<string>;
  event_hooks?: Array<EventHook>;
  image_moderation_block_labels?: Array<string>;
  image_moderation_labels?: Array<string>;
  user_search_disallowed_roles?: Array<string>;
  webhook_events?: Array<string>;
  activity_metrics_config?: Record<string, number>;
  /**
   * Settings for the moderation agent reviewer, which reviews moderation outcomes and proposes or applies an action.
   */
  agent_review?: AgentReviewSettingsPayload;
  apn_config?: APNConfig;
  async_moderation_config?: AsyncModerationConfiguration;
  datadog_info?: DataDogInfo;
  file_upload_config?: FileUploadConfig;
  firebase_config?: FirebaseConfig;
  grants?: Record<string, Array<string>> | null;
  huawei_config?: HuaweiConfig;
  image_upload_config?: FileUploadConfig;
  /**
   * The app's message marks policy: the mark types it defines or overrides, and the privacy switch. The channel type's mark_types says which of them are on in its channels.
   */
  message_marks?: MessageMarksConfig;
  /**
   * The app's message schema settings: how strictly messages and reactions are checked, and the JSON Schemas they are checked against.
   */
  message_schema?: MessageSchemaSettings;
  moderation_dashboard_preferences?: ModerationDashboardPreferences;
  push_config?: PushConfig;
  xiaomi_config?: XiaomiConfig;
}

export interface UpdateBlockListRequest {
  is_confusable_folding_enabled?: boolean;
  is_leet_check_enabled?: boolean;
  is_plural_check_enabled?: boolean;
  is_substring_matching_enabled?: boolean;
  team?: string;
  user_id?: string;
  /**
   * For regex block lists, reject any rule that matches 50% or more of a built-in sample dataset as too broad
   */
  validate?: boolean;
  /**
   * List of words to block
   */
  words?: Array<string>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdateBlockListResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Block list contains restricted words
   */
  blocklist?: BlockListResponse;
}

export interface UpdateBookmarkFolderRequest {
  /**
   * Name of the folder
   */
  name?: string;
  user_id?: string;
  /**
   * Custom data for the folder
   */
  custom?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdateBookmarkFolderResponse {
  duration: string;
  bookmark_folder: BookmarkFolderResponse;
}

export interface UpdateBookmarkRequest {
  /**
   * ID of the folder containing the bookmark
   */
  folder_id?: string;
  /**
   * Move the bookmark to this folder (empty string removes the folder)
   */
  new_folder_id?: string;
  user_id?: string;
  /**
   * Custom data for the bookmark
   */
  custom?: Record<string, any>;
  new_folder?: AddFolderRequest;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdateBookmarkResponse {
  duration: string;
  bookmark: BookmarkResponse;
}

export interface UpdateCallMembersRequest {
  /**
   * List of userID to remove
   */
  remove_members?: Array<string>;
  /**
   * List of members to update or insert
   */
  update_members?: Array<MemberRequest>;
}

export interface UpdateCallMembersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  members: Array<MemberResponse>;
}

export interface UpdateCallRequest {
  /**
   * the time the call is scheduled to start
   */
  starts_at?: Date | string;
  /**
   * Custom data for this object
   */
  custom?: Record<string, any>;
  settings_override?: CallSettingsRequest;
}

export interface UpdateCallResponse {
  duration: string;
  members: Array<MemberResponse>;
  own_capabilities: Array<OwnCapability>;
  /**
   * Represents a call
   */
  call: CallResponse;
}

export interface UpdateCallTypeRequest {
  external_storage?: string;
  grants?: Record<string, Array<string>>;
  notification_settings?: NotificationSettingsRequest;
  settings?: CallSettingsRequest;
}

export interface UpdateCallTypeResponse {
  /**
   * the time the call type was created
   */
  created_at: TimestampNS;
  duration: string;
  /**
   * the name of the call type
   */
  name: string;
  /**
   * the time the call type was last updated
   */
  updated_at: TimestampNS;
  /**
   * the permissions granted to each role
   */
  grants: Record<string, Array<string>>;
  notification_settings: NotificationSettingsResponse;
  settings: CallSettingsResponse;
  /**
   * the external storage for the call type
   */
  external_storage?: string;
}

export interface UpdateCampaignRequest {
  sender_id: string;
  message_template: CampaignMessageTemplate;
  create_channels?: boolean;
  description?: string;
  id?: string;
  name?: string;
  /**
   * Whether a campaign includes or excludes its sender.
   */
  sender_mode?: CampaignSenderMode;
  /**
   * How a campaign appears to its sender.
   */
  sender_visibility?: CampaignSenderVisibility;
  show_channels?: boolean;
  skip_push?: boolean;
  skip_webhook?: boolean;
  segment_ids?: Array<string>;
  user_ids?: Array<string>;
  channel_template?: CampaignChannelTemplate;
}

export interface UpdateCampaignResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  campaign?: CampaignResponse;
  users?: PagerResponse;
}

export interface UpdateChannelPartialRequest {
  user_id?: string;
  unset?: Array<string>;
  set?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdateChannelPartialResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * List of updated members
   */
  members: Array<ChannelMemberResponse>;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
}

export interface UpdateChannelRequest {
  /**
   * Set to `true` to accept the invite
   */
  accept_invite?: boolean;
  /**
   * Sets cool down period for the channel in seconds
   */
  cooldown?: number;
  /**
   * Set to `true` to hide channel's history when adding new members
   */
  hide_history?: boolean;
  /**
   * If set, hides channel's history before this time when adding new members. Takes precedence over `hide_history` when both are provided. Must be in RFC3339 format (e.g., "2024-01-01T10:00:00Z") and in the past.
   */
  hide_history_before?: Date | string;
  /**
   * Set to `true` to reject the invite
   */
  reject_invite?: boolean;
  /**
   * When `message` is set disables all push notifications for it
   */
  skip_push?: boolean;
  user_id?: string;
  /**
   * List of filter tags to add to the channel
   */
  add_filter_tags?: Array<string>;
  /**
   * List of user IDs to add to the channel
   */
  add_members?: Array<ChannelMemberRequest>;
  /**
   * List of user IDs to make channel moderators
   */
  add_moderators?: Array<string>;
  /**
   * List of channel member role assignments. If any specified user is not part of the channel, the request will fail
   */
  assign_roles?: Array<ChannelMemberRequest>;
  /**
   * List of user IDs to take away moderators status from
   */
  demote_moderators?: Array<string>;
  /**
   * List of user IDs to invite to the channel
   */
  invites?: Array<ChannelMemberRequest>;
  /**
   * List of filter tags to remove from the channel
   */
  remove_filter_tags?: Array<string>;
  /**
   * List of user IDs to remove from the channel
   */
  remove_members?: Array<string>;
  data?: ChannelInputRequest;
  /**
   * Message data for creating or updating a message
   */
  message?: MessageRequest;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdateChannelResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * List of channel members
   */
  members: Array<ChannelMemberResponse>;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
}

export interface UpdateChannelTypeRequest {
  /**
   * Automod level applied to a channel type.
   */
  automod?: AutomodMode;
  /**
   * What automod or a blocklist does when it matches.
   */
  automod_behavior?: ChannelModerationBehavior;
  blocklist?: string;
  /**
   * What automod or a blocklist does when it matches.
   */
  blocklist_behavior?: ChannelModerationBehavior;
  connect_events?: boolean;
  count_messages?: boolean;
  custom_events?: boolean;
  delivery_events?: boolean;
  mark_messages_pending?: boolean;
  max_message_length?: number;
  message_delete_window?: number;
  message_edit_window?: number;
  message_retention?: string;
  mutes?: boolean;
  partition_size?: number;
  partition_ttl?: string | null;
  polls?: boolean;
  /**
   * Sets the push notification level for a channel type
   */
  push_level?: PushLevel;
  push_notifications?: boolean;
  quotes?: boolean;
  reactions?: boolean;
  read_events?: boolean;
  reminders?: boolean;
  replies?: boolean;
  search?: boolean;
  shared_locations?: boolean;
  skip_last_msg_update_for_system_msgs?: boolean;
  typing_events?: boolean;
  uploads?: boolean;
  url_enrichment?: boolean;
  user_message_reminders?: boolean;
  voice_transcription?: boolean;
  allowed_flag_reasons?: Array<string>;
  blocklists?: Array<BlockListOptions>;
  /**
   * List of commands that channel supports
   */
  commands?: Array<string>;
  mark_types?: Array<string>;
  permissions?: Array<PolicyRequest>;
  /**
   * Auto translation settings. Unset fields take the default on a channel type and keep the channel type's value in config overrides.
   */
  auto_translation?: AutoTranslationConfig;
  /**
   * Sets thresholds for AI moderation
   */
  automod_thresholds?: Thresholds;
  chat_preferences?: ChatPreferences;
  grants?: Record<string, Array<string>> | null;
}

export interface UpdateChannelTypeResponse {
  /**
   * Automod level applied to a channel type.
   */
  automod: AutomodMode;
  /**
   * What automod or a blocklist does when it matches.
   */
  automod_behavior: ChannelModerationBehavior;
  connect_events: boolean;
  count_messages: boolean;
  created_at: TimestampNS;
  custom_events: boolean;
  delivery_events: boolean;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  mark_messages_pending: boolean;
  max_message_length: number;
  message_delete_window: number;
  message_edit_window: number;
  message_retention: string;
  mutes: boolean;
  name: string;
  polls: boolean;
  push_notifications: boolean;
  quotes: boolean;
  reactions: boolean;
  read_events: boolean;
  reminders: boolean;
  replies: boolean;
  search: boolean;
  shared_locations: boolean;
  skip_last_msg_update_for_system_msgs: boolean;
  typing_events: boolean;
  updated_at: TimestampNS;
  uploads: boolean;
  url_enrichment: boolean;
  user_message_reminders: boolean;
  voice_transcription: boolean;
  commands: Array<string>;
  permissions: Array<PolicyRequest>;
  grants: Record<string, Array<string>>;
  blocklist?: string;
  /**
   * What automod or a blocklist does when it matches.
   */
  blocklist_behavior?: ChannelModerationBehavior;
  partition_size?: number;
  partition_ttl?: string;
  /**
   * Sets the push notification level for a channel type
   */
  push_level?: PushLevel;
  allowed_flag_reasons?: Array<string>;
  blocklists?: Array<BlockListOptions>;
  mark_types?: Array<string>;
  /**
   * Auto translation settings. Unset fields take the default on a channel type and keep the channel type's value in config overrides.
   */
  auto_translation?: AutoTranslationConfig;
  /**
   * Sets thresholds for AI moderation
   */
  automod_thresholds?: Thresholds;
  chat_preferences?: ChatPreferences;
}

export interface UpdateCollectionRequest {
  /**
   * Unique identifier for the collection within its name
   */
  id: string;
  /**
   * Name/type of the collection
   */
  name: string;
  /**
   * Custom data for the collection (required, must contain at least one key)
   */
  custom: Record<string, any>;
}

export interface UpdateCollectionsRequest {
  /**
   * List of collections to update (only custom data is updatable)
   */
  collections: Array<UpdateCollectionRequest>;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdateCollectionsResponse {
  duration: string;
  /**
   * List of updated collections
   */
  collections: Array<CollectionResponse>;
}

export interface UpdateCommandRequest {
  /**
   * Description, shown in commands auto-completion
   */
  description: string;
  /**
   * Arguments help text, shown in commands auto-completion
   */
  args?: string;
  /**
   * Set name used for grouping commands
   */
  set?: string;
}

export interface UpdateCommandResponse {
  duration: string;
  /**
   * Represents custom chat command
   */
  command?: Command;
}

export interface UpdateCommentBookmarkRequest {
  /**
   * ID of the folder containing the bookmark
   */
  folder_id?: string;
  /**
   * Move the bookmark to this folder (empty string removes the folder)
   */
  new_folder_id?: string;
  user_id?: string;
  /**
   * Custom data for the bookmark
   */
  custom?: Record<string, any>;
  new_folder?: AddFolderRequest;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdateCommentBookmarkResponse {
  duration: string;
  bookmark: BookmarkResponse;
}

export interface UpdateCommentPartialRequest {
  /**
   * @deprecated
   * Whether to copy custom data to notification activities Deprecated: use notification_context.trigger.custom and notification_context.target.custom instead
   */
  copy_custom_to_notification?: boolean;
  /**
   * If true, forces moderation to run for server-side requests. By default, server-side requests skip moderation. Client-side requests always run moderation regardless of this field.
   */
  force_moderation?: boolean;
  /**
   * Whether to handle mention notification changes
   */
  handle_mention_notifications?: boolean;
  /**
   * Whether to skip URL enrichment
   */
  skip_enrich_url?: boolean;
  /**
   * Whether to skip push notifications
   */
  skip_push?: boolean;
  user_id?: string;
  /**
   * List of field names to remove. Supported fields: 'custom', 'attachments', 'mentioned_user_ids', 'status'. Use dot-notation for nested custom fields (e.g., 'custom.field_name')
   */
  unset?: Array<string>;
  /**
   * Map of field names to new values. Supported fields: 'text', 'attachments', 'custom', 'mentioned_user_ids', 'status'. Use dot-notation for nested custom fields (e.g., 'custom.field_name')
   */
  set?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdateCommentPartialResponse {
  duration: string;
  comment: CommentResponse;
}

export interface UpdateCommentRequest {
  /**
   * Updated text content of the comment
   */
  comment?: string;
  /**
   * @deprecated
   * Whether to copy custom data to the notification activity (only applies when handle_mention_notifications creates notifications) Deprecated: use notification_context.trigger.custom and notification_context.target.custom instead
   */
  copy_custom_to_notification?: boolean;
  /**
   * If true, forces moderation to run for server-side requests. By default, server-side requests skip moderation. Client-side requests always run moderation regardless of this field.
   */
  force_moderation?: boolean;
  /**
   * If true, creates notification activities for newly mentioned users and deletes notifications for users no longer mentioned
   */
  handle_mention_notifications?: boolean;
  /**
   * Whether to skip URL enrichment for this comment
   */
  skip_enrich_url?: boolean;
  skip_push?: boolean;
  user_id?: string;
  /**
   * Updated media attachments for the comment. Providing this field will replace all existing attachments.
   */
  attachments?: Array<Attachment>;
  /**
   * List of user IDs mentioned in the comment
   */
  mentioned_user_ids?: Array<string>;
  /**
   * Updated custom data for the comment
   */
  custom?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdateCommentResponse {
  duration: string;
  comment: CommentResponse;
}

export interface UpdateExternalStorageRequest {
  /**
   * The name of the bucket on the service provider
   */
  bucket: string;
  /**
   * The type of storage to use
   */
  storage_type: 's3' | 'gcs' | 'abs';
  gcs_credentials?: string;
  /**
   * The path prefix to use for storing files
   */
  path?: string;
  /**
   * Config for creating Amazon S3 storage.
   */
  aws_s3?: S3Request;
  /**
   * Config for creating Azure Blob Storage storage
   */
  azure_blob?: AzureRequest;
}

export interface UpdateExternalStorageResponse {
  bucket: string;
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  name: string;
  path: string;
  type: 's3' | 'gcs' | 'abs';
}

export interface UpdateFeedGroupRequest {
  /**
   * Role new followers of feeds in this group are given. Either a built-in (feed_follower, feed_member_viewer) or any role your app has defined. Empty means feed_follower. Applied when the follow is accepted, so a follow that starts pending picks it up on approval
   */
  default_follower_role?: string;
  /**
   * Default visibility for the feed group. One of: public, visible, followers, members, private
   */
  default_visibility?: FeedVisibility;
  /**
   * Configuration for activity processors
   */
  activity_processors?: Array<ActivityProcessorConfig>;
  /**
   * Configuration for activity selectors
   */
  activity_selectors?: Array<ActivitySelectorConfig>;
  activity_filter?: ActivityFilterConfig;
  activity_marks?: ActivityMarksConfig;
  activity_processing?: ActivityProcessingConfig;
  aggregation?: AggregationConfig;
  /**
   * Custom data for the feed group
   */
  custom?: Record<string, any>;
  notification?: NotificationConfig;
  push_notification?: PushNotificationConfig;
  ranking?: RankingConfig;
  stories?: StoriesConfig;
}

export interface UpdateFeedGroupResponse {
  duration: string;
  feed_group: FeedGroupResponse;
}

export interface UpdateFeedMembersRequest {
  /**
   * Type of update operation to perform. One of: upsert, remove, set
   */
  operation: 'upsert' | 'remove' | 'set';
  limit?: number;
  next?: string;
  prev?: string;
  /**
   * List of members to upsert, remove, or set
   */
  members?: Array<FeedMemberRequest>;
}

export interface UpdateFeedMembersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  added: Array<FeedMemberResponse>;
  removed_ids: Array<string>;
  updated: Array<FeedMemberResponse>;
}

export interface UpdateFeedRequest {
  /**
   * If true, removes the geographic location from the feed
   */
  clear_location?: boolean;
  /**
   * ID of the new feed creator (owner)
   */
  created_by_id?: string;
  /**
   * Description of the feed
   */
  description?: string;
  /**
   * If true, enriches the feed with own_* fields (own_follows, own_followings, own_capabilities, own_membership). Defaults to false for performance.
   */
  enrich_own_fields?: boolean;
  /**
   * Name of the feed
   */
  name?: string;
  /**
   * Tags used for filtering feeds
   */
  filter_tags?: Array<string>;
  /**
   * Custom data for the feed
   */
  custom?: Record<string, any>;
  location?: Location;
}

export interface UpdateFeedResponse {
  duration: string;
  feed: FeedResponse;
}

export interface UpdateFeedViewRequest {
  /**
   * Updated configuration for selecting activities
   */
  activity_selectors?: Array<ActivitySelectorConfig>;
  aggregation?: AggregationConfig;
  ranking?: RankingConfig;
}

export interface UpdateFeedViewResponse {
  duration: string;
  feed_view: FeedViewResponse;
}

export interface UpdateFeedVisibilityRequest {
  /**
   * Updated permission grants for each role
   */
  grants?: Record<string, Array<string>>;
}

export interface UpdateFeedVisibilityResponse {
  duration: string;
  feed_visibility: FeedVisibilityResponse;
}

export interface UpdateFollowRequest {
  /**
   * Fully qualified ID of the source feed
   */
  source: string;
  /**
   * Fully qualified ID of the target feed
   */
  target: string;
  /**
   * Maximum number of historical activities to copy from the target feed when the follow is first materialized. Not set = unlimited (default). 0 = copy nothing. Range: 0-1000.
   */
  activity_copy_limit?: number;
  /**
   * @deprecated
   * Whether to copy custom data to the notification activity (only applies when create_notification_activity is true) Deprecated: use notification_context.trigger.custom and notification_context.target.custom instead
   */
  copy_custom_to_notification?: boolean;
  /**
   * Whether to create a notification activity for this follow
   */
  create_notification_activity?: boolean;
  /**
   * If true, auto-creates users referenced by the source and target FIDs when they don't already exist. Server-side only. Defaults to false. Use directly on single follow endpoints (Follow, GetOrCreateFollow). On batch endpoints (FollowBatch, GetOrCreateFollows), use the top-level create_users field; per-item follows[i].create_users is rejected.
   */
  create_users?: boolean;
  /**
   * If true, enriches the follow's source_feed and target_feed with own_* fields (own_follows, own_followings, own_capabilities, own_membership). Defaults to false for performance.
   */
  enrich_own_fields?: boolean;
  /**
   * Optional role for the follower in the follow relationship. Server-side only. Either a built-in ('feed_follower' (the default) or 'feed_member_viewer') or any role your app has defined; grants are not inspected.
   */
  follower_role?: string;
  /**
   * Push preference for the follow relationship
   */
  push_preference?: FollowPushPreference;
  /**
   * Whether to skip push for this follow
   */
  skip_push?: boolean;
  /**
   * Status of the follow relationship. One of: accepted, pending, rejected
   */
  status?: FollowStatus;
  /**
   * Custom data for the follow relationship
   */
  custom?: Record<string, any>;
}

export interface UpdateFollowResponse {
  duration: string;
  follow: FollowResponse;
}

export interface UpdateLiveLocationRequest {
  /**
   * Live location ID
   */
  message_id: string;
  /**
   * Time when the live location expires
   */
  end_at?: Date | string;
  /**
   * Latitude coordinate
   */
  latitude?: number;
  /**
   * Longitude coordinate
   */
  longitude?: number;
}

export interface UpdateMemberPartialRequest {
  unset?: Array<string>;
  set?: Record<string, any>;
}

export interface UpdateMemberPartialResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  channel_member?: ChannelMemberResponse;
}

export interface UpdateMembershipLevelRequest {
  /**
   * Optional description of the membership level
   */
  description?: string;
  /**
   * Display name for the membership level
   */
  name?: string;
  /**
   * Priority level (higher numbers = higher priority)
   */
  priority?: number;
  /**
   * Activity tags this membership level gives access to
   */
  tags?: Array<string>;
  /**
   * Custom data for the membership level
   */
  custom?: Record<string, any>;
}

export interface UpdateMembershipLevelResponse {
  duration: string;
  membership_level: MembershipLevelResponse;
}

export interface UpdateMessagePartialRequest {
  /**
   * Skip enriching the URL in the message
   */
  skip_enrich_url?: boolean;
  skip_push?: boolean;
  user_id?: string;
  /**
   * Array of field names to unset
   */
  unset?: Array<string>;
  /**
   * Sets new field values
   */
  set?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdateMessagePartialResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
  /**
   * Pending message metadata
   */
  pending_message_metadata?: Record<string, string>;
}

export interface UpdateMessageRequest {
  /**
   * Message data for creating or updating a message
   */
  message: MessageRequest;
  /**
   * Skip enrich URL
   */
  skip_enrich_url?: boolean;
  skip_push?: boolean;
}

export interface UpdateMessageResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * Represents any chat message
   */
  message: MessageResponse;
  pending_message_metadata?: Record<string, string>;
}

export interface UpdatePollOptionRequest {
  /**
   * Option ID
   */
  id: string;
  /**
   * Option text
   */
  text: string;
  /**
   * Key of the moderation configuration to use. Server-side only.
   */
  config_key?: string;
  /**
   * Team associated with the configuration. Server-side only.
   */
  config_team?: string;
  user_id?: string;
  /**
   * Custom data for this object
   */
  custom?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdatePollPartialRequest {
  /**
   * Key of the moderation configuration to use. Server-side only.
   */
  config_key?: string;
  /**
   * Team associated with the configuration. Server-side only.
   */
  config_team?: string;
  user_id?: string;
  /**
   * Array of field names to unset
   */
  unset?: Array<string>;
  /**
   * Sets new field values
   */
  set?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdatePollRequest {
  /**
   * Poll ID
   */
  id: string;
  /**
   * Poll name
   */
  name: string;
  /**
   * Allow answers
   */
  allow_answers?: boolean;
  /**
   * Allow user suggested options
   */
  allow_user_suggested_options?: boolean;
  /**
   * Key of the moderation configuration to use. Server-side only.
   */
  config_key?: string;
  /**
   * Team associated with the configuration. Server-side only.
   */
  config_team?: string;
  /**
   * Poll description
   */
  description?: string;
  /**
   * Enforce unique vote
   */
  enforce_unique_vote?: boolean;
  /**
   * Is closed
   */
  is_closed?: boolean;
  /**
   * Max votes allowed
   */
  max_votes_allowed?: number;
  user_id?: string;
  /**
   * Voting visibility
   */
  voting_visibility?: VotingVisibility;
  /**
   * Poll options
   */
  options?: Array<PollOptionRequest>;
  /**
   * Custom data for this object
   */
  custom?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdatePredefinedFilterRequest {
  /**
   * The operation this filter is for (e.g., QueryChannels)
   */
  operation: 'QueryChannels';
  /**
   * Filter to apply to the query
   */
  filter: Record<string, any>;
  /**
   * The description of the predefined filter
   */
  description?: string;
  sort?: Array<Record<string, any>>;
}

export interface UpdatePredefinedFilterResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  predefined_filter?: PredefinedFilterResponse;
}

export interface UpdateQueueRequest {
  description?: string;
  name?: string;
  user_id?: string;
  sort?: Array<Record<string, any>>;
  filters?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdateReminderRequest {
  expires_at?: Date | string;
  remind_at?: Date | string;
  user_id?: string;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdateReminderResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  reminder: ReminderResponseData;
}

export interface UpdateSIPInboundRoutingRuleRequest {
  /**
   * Name of the SIP Inbound Routing Rule
   */
  name: string;
  /**
   * List of SIP trunk IDs
   */
  trunk_ids: Array<string>;
  /**
   * Configuration for SIP caller settings
   */
  caller_configs: SIPCallerConfigsRequest;
  /**
   * List of called numbers
   */
  called_numbers?: Array<string>;
  /**
   * List of caller numbers (optional)
   */
  caller_numbers?: Array<string>;
  /**
   * Configuration for SIP call settings
   */
  call_configs?: SIPCallConfigsRequest;
  /**
   * Configuration for direct routing rule calls
   */
  direct_routing_configs?: SIPDirectRoutingRuleCallConfigsRequest;
  /**
   * Configuration for PIN protection settings
   */
  pin_protection_configs?: SIPPinProtectionConfigsRequest;
  /**
   * Configuration for PIN routing rule calls
   */
  pin_routing_configs?: SIPInboundRoutingRulePinConfigsRequest;
}

export interface UpdateSIPInboundRoutingRuleResponse {
  duration: string;
  /**
   * SIP Inbound Routing Rule response
   */
  sip_inbound_routing_rule?: SIPInboundRoutingRuleResponse;
}

export interface UpdateSIPTrunkRequest {
  /**
   * Name of the SIP trunk
   */
  name: string;
  /**
   * Phone numbers associated with this SIP trunk
   */
  numbers: Array<string>;
  /**
   * Optional password for SIP trunk authentication
   */
  password?: string;
  /**
   * Optional list of allowed IPv4/IPv6 addresses or CIDR blocks
   */
  allowed_ips?: Array<string>;
}

export interface UpdateSIPTrunkResponse {
  duration: string;
  /**
   * SIP trunk information
   */
  sip_trunk?: SIPTrunkResponse;
}

export interface UpdateScheduledActivityRequest {
  /**
   * When to publish the activity, an RFC 3339 time. A time less than a minute ahead or in the past is moved to one minute from now, and the time is rounded up to a whole minute.
   */
  scheduled_at?: Date | string;
  activity?: ActivityRequest;
}

export interface UpdateScheduledActivityResponse {
  duration: string;
  /**
   * An activity scheduled to be published at a future time
   */
  scheduled_activity: ScheduledActivityResponse;
}

export interface UpdateScheduledMessageRequest {
  /**
   * New send time (UTC). Must be in the future and at most the app's maximum lead time from now. Rounded up to the first whole minute that is at least 1 minute from now, never earlier than requested. Resending the stored time leaves it unchanged
   */
  scheduled_at?: Date | string;
  /**
   * Message data for creating or updating a message
   */
  message?: MessageRequest;
}

export interface UpdateScheduledMessageResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * A message scheduled to be sent later
   */
  scheduled_message: ScheduledMessageResponse;
}

export interface UpdateSegmentRequest {
  /**
   * The description of the segment (max 256 characters)
   */
  description?: string;
  /**
   * The name of the segment (max 128 characters)
   */
  name?: string;
  /**
   * Filter to apply to the query
   */
  filter?: Record<string, any>;
}

export interface UpdateSegmentResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  segment: SegmentResponse;
}

export interface UpdateThreadPartialRequest {
  user_id?: string;
  /**
   * Array of field names to unset
   */
  unset?: Array<string>;
  /**
   * Sets new field values
   */
  set?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpdateThreadPartialResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  thread: ThreadResponse;
}

export interface UpdateUserGroupRequest {
  /**
   * The new description for the group
   */
  description?: string;
  /**
   * The new name of the user group
   */
  name?: string;
  team_id?: string;
}

export interface UpdateUserGroupResponse {
  duration: string;
  user_group?: UserGroupResponse;
}

export interface UpdateUserPartialRequest {
  /**
   * User ID to update
   */
  id: string;
  unset?: Array<string>;
  set?: Record<string, any>;
}

export interface UpdateUserPermissionsRequest {
  user_id: string;
  grant_permissions?: Array<string>;
  revoke_permissions?: Array<string>;
}

export interface UpdateUserPermissionsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface UpdateUsersPartialRequest {
  users: Array<UpdateUserPartialRequest>;
}

export interface UpdateUsersRequest {
  /**
   * Object containing users
   */
  users: Record<string, UserRequest>;
}

export interface UpdateUsersResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * @deprecated
   * Deprecated: Always empty. Removing a user from a team no longer deletes their memberships in that team's channels, so there is no task to poll.
   */
  membership_deletion_task_id: string;
  /**
   * Object containing users
   */
  users: Record<string, FullUserResponse>;
}

export interface UpdatedCallPermissionsEvent {
  call_cid: string;
  created_at: TimestampNS;
  /**
   * The capabilities of the current user
   */
  own_capabilities: Array<OwnCapability>;
  /**
   * User response object
   */
  user: UserResponse;
  /**
   * The type of event: "call.permissions_updated" in this case
   */
  type: string;
}

export interface UploadChannelFileRequest {
  /**
   * file field
   */
  file?: string;
  user?: OnlyUserID;
}

export interface UploadChannelFileResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * URL to the uploaded asset. Should be used to put to `asset_url` attachment field
   */
  file?: string;
  moderation_action?: string;
  /**
   * URL of the file thumbnail for supported file formats. Should be put to `thumb_url` attachment field
   */
  thumb_url?: string;
}

export interface UploadChannelRequest {
  file?: string;
  /**
   * field with JSON-encoded array of image size configurations
   */
  upload_sizes?: Array<ImageSize>;
  user?: OnlyUserID;
}

export interface UploadChannelResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  file?: string;
  moderation_action?: string;
  thumb_url?: string;
  /**
   * Array of image size configurations
   */
  upload_sizes?: Array<ImageSize>;
}

export interface UpsertActionConfigItem {
  action: string;
  entity_type: string;
  order: number;
  description?: string;
  icon?: string;
  id?: string;
  queue_type?: string;
  custom?: Record<string, any>;
}

export interface UpsertActionConfigRequest {
  /**
   * The action to perform (e.g. ban, delete_message, custom)
   */
  action: string;
  /**
   * Type of entity this action applies to (e.g. stream:chat:v1:message)
   */
  entity_type: string;
  /**
   * Display order in the dashboard (0–100, lower numbers shown first)
   */
  order: number;
  /**
   * Human-readable label for the dashboard button
   */
  description?: string;
  /**
   * Icon identifier for the dashboard button
   */
  icon?: string;
  /**
   * UUID of an existing action config to update; omit to create a new record
   */
  id?: string;
  /**
   * Queue this config belongs to; null means the default queue
   */
  queue_type?: string;
  /**
   * Optional user ID to associate with the audit log entry
   */
  user_id?: string;
  /**
   * Action-specific parameters passed to the action handler
   */
  custom?: Record<string, any>;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpsertActionConfigResponse {
  duration: string;
  /**
   * Configuration for a moderation action
   */
  action_config?: ModerationActionConfigResponse;
}

export interface UpsertActivitiesRequest {
  /**
   * List of activities to create or update
   */
  activities: Array<ActivityRequest>;
  /**
   * Server-side only. If true, a missing feed whose id is not a user id (e.g. game:123) is created as a system feed with no user owner. Missing feeds named after an existing user are created either way. Built-in groups (such as user, timeline and notification) and notification groups still require a user. Default: false.
   */
  create_system_feeds?: boolean;
  /**
   * Server-side only. If true, auto-creates users referenced by activity user_id values that don't already exist. Default: false.
   */
  create_users?: boolean;
  /**
   * If true, enriches the activities' current_feed with own_* fields (own_follows, own_followings, own_capabilities, own_membership). Defaults to false for performance.
   */
  enrich_own_fields?: boolean;
  /**
   * If true, forces moderation to run for server-side requests. By default, server-side requests skip moderation. Client-side requests always run moderation regardless of this field.
   */
  force_moderation?: boolean;
  /**
   * Server-side only. If true, activities whose id already exists are left unchanged instead of updated: no write, events or notifications. They are listed in skipped_existing and returned as stored. Soft-deleted activities count as existing and are returned with deleted_at set. Default: false.
   */
  skip_existing?: boolean;
}

export interface UpsertActivitiesResponse {
  duration: string;
  /**
   * List of created or updated activities
   */
  activities: Array<ActivityResponse>;
  /**
   * Total number of mention notification activities created for mentioned users across all activities
   */
  mention_notifications_created?: number;
  /**
   * IDs of activities left unchanged because they already existed. Only set when skip_existing is true.
   */
  skipped_existing?: Array<string>;
}

export interface UpsertCollectionsRequest {
  /**
   * List of collections to upsert (insert if new, update if existing)
   */
  collections: Array<CollectionRequest>;
}

export interface UpsertCollectionsResponse {
  duration: string;
  /**
   * List of upserted collections
   */
  collections: Array<CollectionResponse>;
}

export interface UpsertConfigRequest {
  /**
   * Unique identifier for the moderation configuration
   */
  key: string;
  /**
   * Whether moderation should be performed asynchronously
   */
  async?: boolean;
  /**
   * Team associated with the configuration
   */
  team?: string;
  /**
   * Optional user ID to associate with the audit log entry
   */
  user_id?: string;
  ai_audio_config?: AIAudioConfigRequest;
  ai_image_config?: AIImageConfig;
  ai_text_config?: AITextConfig;
  ai_video_config?: AIVideoConfigRequest;
  /**
   * @deprecated
   */
  automod_platform_circumvention_config?: AutomodPlatformCircumventionConfig;
  /**
   * @deprecated
   */
  automod_semantic_filters_config?: AutomodSemanticFiltersConfig;
  /**
   * @deprecated
   */
  automod_toxicity_config?: AutomodToxicityConfig;
  aws_rekognition_config?: AIImageConfig;
  block_list_config?: BlockListConfig;
  bodyguard_config?: AITextConfig;
  engine?: ModerationEngineConfigRequest;
  flood_config?: FloodConfig;
  google_vision_config?: GoogleVisionConfig;
  intent_config?: IntentConfigRequest;
  llm_config?: LLMConfig;
  rule_builder_config?: RuleBuilderConfig;
  /**
   * User request object
   */
  user?: UserRequest;
  velocity_filter_config?: VelocityFilterConfig;
  video_call_rule_config?: VideoCallRuleConfig;
}

export interface UpsertConfigResponse {
  duration: string;
  config?: ConfigResponse;
}

export interface UpsertExternalStorageAWSS3Request {
  bucket: string;
  region: string;
  role_arn: string;
  path_prefix?: string;
}

export interface UpsertExternalStorageGCSRequest {
  bucket: string;
  credentials: string;
  path_prefix?: string;
}

export interface UpsertExternalStorageRequest {
  type: 'aws_s3' | 'gcs';
  aws_s3?: UpsertExternalStorageAWSS3Request;
  gcs?: UpsertExternalStorageGCSRequest;
}

export interface UpsertExternalStorageResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface UpsertModerationRuleRequest {
  /**
   * Unique rule name
   */
  name: string;
  /**
   * Type of rule: user, content, call, or flood
   */
  rule_type: string;
  /**
   * Duration before rule can trigger again (e.g. 24h, 7d)
   */
  cooldown_period?: string;
  /**
   * Optional description of the rule
   */
  description?: string;
  /**
   * Whether the rule is active
   */
  enabled?: boolean;
  /**
   * Logical operator between conditions/groups: AND or OR
   */
  logic?: string;
  /**
   * Team scope for the rule
   */
  team?: string;
  /**
   * Optional user ID to associate with the audit log entry
   */
  user_id?: string;
  /**
   * Escalation sequences for call rules
   */
  action_sequences?: Array<CallRuleActionSequence>;
  /**
   * Flat list of conditions (legacy)
   */
  conditions?: Array<RuleBuilderCondition>;
  /**
   * List of config keys this rule applies to
   */
  config_keys?: Array<string>;
  /**
   * Nested condition groups
   */
  groups?: Array<RuleBuilderConditionGroup>;
  action?: RuleBuilderAction;
  /**
   * User request object
   */
  user?: UserRequest;
}

export interface UpsertModerationRuleResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  rule?: ModerationRuleV2Response;
}

export interface UpsertModerationTemplateRequest {
  /**
   * Name of the moderation template
   */
  name: string;
  /**
   * Configuration for a feeds moderation template
   */
  config: FeedsModerationTemplateConfigPayload;
}

export interface UpsertModerationTemplateResponse {
  /**
   * When the template was created
   */
  created_at: TimestampNS;
  duration: string;
  /**
   * Name of the moderation template
   */
  name: string;
  /**
   * When the template was last updated
   */
  updated_at: TimestampNS;
  /**
   * Configuration for a feeds moderation template
   */
  config?: FeedsModerationTemplateConfigPayload;
}

export interface UpsertPushPreferencesRequest {
  /**
   * A list of push preferences for channels, calls, or the user.
   */
  preferences: Array<PushPreferenceInput>;
}

export interface UpsertPushPreferencesResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * The channel specific push notification preferences, only returned for channels you've edited.
   */
  user_channel_preferences: Record<
    string,
    Record<string, ChannelPushPreferencesResponse>
  >;
  /**
   * The user preferences, always returned regardless if you edited it
   */
  user_preferences: Record<string, PushPreferencesResponse>;
}

export interface UpsertPushProviderRequest {
  push_provider?: PushProviderRequest;
}

export interface UpsertPushProviderResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  push_provider: PushProviderResponse;
}

export interface UpsertPushTemplateRequest {
  /**
   * Event type. One of: message.new, message.updated, reaction.new, notification.reminder_due, feeds.activity.added, feeds.comment.added, feeds.activity.reaction.added, feeds.comment.reaction.added, feeds.follow.created, feeds.notification_feed.updated
   */
  event_type:
    | 'message.new'
    | 'message.updated'
    | 'reaction.new'
    | 'notification.reminder_due'
    | 'feeds.activity.added'
    | 'feeds.comment.added'
    | 'feeds.activity.reaction.added'
    | 'feeds.comment.reaction.added'
    | 'feeds.follow.created'
    | 'feeds.notification_feed.updated';
  /**
   * Push provider type. One of: firebase, apn, huawei, xiaomi
   */
  push_provider_type: PushProviderName;
  /**
   * Whether to send push notification for this event
   */
  enable_push?: boolean;
  /**
   * Push provider name
   */
  push_provider_name?: string;
  /**
   * Push template
   */
  template?: string;
}

export interface UpsertPushTemplateResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  template?: PushTemplateResponse;
}

export interface UpsertSetupSessionRequest {
  /**
   * The current step of the setup wizard. One of: welcome, input, configure, live
   */
  current_step: SetupStep;
  /**
   * The status of the setup session. One of: in_progress, completed
   */
  status: SetupStatus;
  /**
   * Per-step data keyed by step name (welcome, input, configure, live)
   */
  setup_data?: Record<string, any>;
}

export interface UpsertSetupSessionResponse {
  duration: string;
  setup_session?: SetupSession;
}

export interface UpsertUserInterestsRequest {
  /**
   * Interest tags to add or update (1-50)
   */
  interests: Array<UserInterestRequest>;
}

export interface UpsertUserInterestsResponse {
  duration: string;
  /**
   * All interest tags of the user after the write
   */
  interests: Array<InterestTagResponse>;
}

export interface User {
  id: string;
  data?: Record<string, any>;
}

export interface UserBannedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  user: UserResponseCommonFields;
  /**
   * The type of event: "user.banned" in this case
   */
  type: string;
  /**
   * Whether the ban also applies to channels created later by the same creator. Without a channel, check user.banned to tell a global ban from a future-channels-only ban
   */
  ban_from_future_channels?: boolean;
  /**
   * The ID of the channel where the target user was banned
   */
  channel_id?: string;
  channel_member_count?: number;
  channel_message_count?: number;
  /**
   * The type of the channel where the target user was banned
   */
  channel_type?: string;
  /**
   * The CID of the channel where the target user was banned
   */
  cid?: string;
  /**
   * The expiration date of the ban
   */
  expiration?: TimestampNS;
  /**
   * The reason for the ban
   */
  reason?: string;
  received_at?: TimestampNS;
  /**
   * ID of the review queue item (flagged message) that triggered the ban, if the ban was applied from the moderation review queue
   */
  review_queue_item_id?: string;
  /**
   * Whether the user was shadow banned
   */
  shadow?: boolean;
  /**
   * The team of the channel where the target user was banned
   */
  team?: string;
  total_bans?: number;
  channel_custom?: Record<string, any>;
  created_by?: UserResponseCommonFields;
}

export interface UserChannelBanCountRuleParameters {
  banned_by?: string;
  threshold?: number;
  time_window?: string;
}

export interface UserChannelCountRuleParameters {
  threshold?: number;
  time_window?: string;
}

export interface UserClaimedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  claimed_by: UserResponseCommonFields;
  custom: Record<string, any>;
  user: UserResponseCommonFields;
  /**
   * The type of event: "user.claimed" in this case
   */
  type: string;
  received_at?: TimestampNS;
}

export interface UserCreatedWithinParameters {
  max_age?: string;
}

export interface UserCustomEventRequest {
  type: string;
  custom?: Record<string, any>;
}

export interface UserCustomPropertyParameters {
  expected_value?: any;
  operator?: string;
  property_key?: string;
}

export interface UserDeactivatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  user: UserResponseCommonFields;
  /**
   * The type of event: "user.deactivated" in this case
   */
  type: string;
  received_at?: TimestampNS;
  created_by?: UserResponseCommonFields;
}

export interface UserDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The type of deletion that was used for the user's conversations. One of: hard, soft, pruning, (empty string)
   */
  delete_conversation: string;
  /**
   * Whether the user's conversation channels were deleted
   */
  delete_conversation_channels: boolean;
  /**
   * The type of deletion that was used for the user's messages. One of: hard, soft, pruning, (empty string)
   */
  delete_messages: string;
  /**
   * The type of deletion that was used for the user. One of: hard, soft, pruning, (empty string)
   */
  delete_user: string;
  /**
   * Whether the user was hard deleted
   */
  hard_delete: boolean;
  /**
   * Whether the user's messages were marked as deleted
   */
  mark_messages_deleted: boolean;
  custom: Record<string, any>;
  user: UserResponseCommonFields;
  /**
   * The type of event: "user.deleted" in this case
   */
  type: string;
  received_at?: TimestampNS;
}

export interface UserFeedbackReport {
  unreported_count: number;
  count_by_rating: Record<string, number>;
}

export interface UserFeedbackReportResponse {
  daily: Array<DailyAggregateUserFeedbackReportResponse>;
}

export interface UserFeedbackResponse {
  cid: string;
  rating: number;
  reason: string;
  sdk: string;
  sdk_version: string;
  session_id: string;
  user_id: string;
  platform: PlatformDataResponse;
  custom?: Record<string, any>;
}

export interface UserFlaggedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The reason for the flag
   */
  reason: string;
  /**
   * The total number of flags for the user
   */
  total_flags: number;
  user: UserResponseCommonFields;
  /**
   * The type of event: "user.flagged" in this case
   */
  type: string;
  received_at?: TimestampNS;
  /**
   * Custom data
   */
  custom?: Record<string, any>;
  target_user?: UserResponseCommonFields;
}

export interface UserGroup {
  app_pk: number;
  created_at: TimestampNS;
  id: string;
  name: string;
  updated_at: TimestampNS;
  created_by?: string;
  description?: string;
  team_id?: string;
  members?: Array<UserGroupMember>;
}

export interface UserGroupCreatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  /**
   * The type of event: "user_group.created" in this case
   */
  type: string;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
  user_group?: UserGroup;
}

export interface UserGroupDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  /**
   * The type of event: "user_group.deleted" in this case
   */
  type: string;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
  user_group?: UserGroup;
}

export interface UserGroupMember {
  app_pk: number;
  created_at: TimestampNS;
  group_id: string;
  is_admin: boolean;
  user_id: string;
}

export interface UserGroupMemberAddedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The user IDs that were added
   */
  members: Array<string>;
  custom: Record<string, any>;
  /**
   * The type of event: "user_group.member_added" in this case
   */
  type: string;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
  user_group?: UserGroup;
}

export interface UserGroupMemberRemovedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The user IDs that were removed
   */
  members: Array<string>;
  custom: Record<string, any>;
  /**
   * The type of event: "user_group.member_removed" in this case
   */
  type: string;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
  user_group?: UserGroup;
}

export interface UserGroupResponse {
  created_at: TimestampNS;
  id: string;
  name: string;
  updated_at: TimestampNS;
  created_by?: string;
  description?: string;
  team_id?: string;
  members?: Array<UserGroupMember>;
}

export interface UserGroupUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  /**
   * The type of event: "user_group.updated" in this case
   */
  type: string;
  received_at?: TimestampNS;
  user?: UserResponseCommonFields;
  user_group?: UserGroup;
}

export interface UserIdenticalContentCountParameters {
  threshold?: number;
  time_window?: string;
}

export interface UserIdenticalImageCountParameters {
  match?: string;
  similarity_distance?: number;
  threshold?: number;
  time_window?: string;
}

export interface UserInterestRequest {
  /**
   * The interest tag; trimmed and lower-cased like activity interest_tags. Avoid commas: removing interests takes a comma-separated list, so a tag that contains a comma cannot be removed
   */
  tag: string;
  /**
   * Ranking weight between -1.0 (dislike) and 1.0 (like). Defaults to 1.0
   */
  weight?: number;
}

export interface UserMessagesDeletedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  user: UserResponseCommonFields;
  /**
   * The type of event: "user.messages.deleted" in this case
   */
  type: string;
  /**
   * The ID of the channel where the target user's messages were deleted
   */
  channel_id?: string;
  channel_member_count?: number;
  channel_message_count?: number;
  /**
   * The type of the channel where the target user's messages were deleted
   */
  channel_type?: string;
  /**
   * The CID of the channel where the target user's messages were deleted
   */
  cid?: string;
  /**
   * Whether Messages were hard deleted
   */
  hard_delete?: boolean;
  received_at?: TimestampNS;
  /**
   * The team of the channel where the target user's messages were deleted
   */
  team?: string;
  channel_custom?: Record<string, any>;
}

export interface UserMuteResponse {
  created_at: TimestampNS;
  updated_at: TimestampNS;
  expires?: TimestampNS;
  /**
   * User response object
   */
  target?: UserResponse;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface UserMutedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  user: UserResponseCommonFields;
  /**
   * The type of event: "user.muted" in this case
   */
  type: string;
  received_at?: TimestampNS;
  /**
   * The target users that were muted
   */
  target_users?: Array<UserResponseCommonFields>;
  target_user?: UserResponseCommonFields;
}

export interface UserRatingReportResponse {
  average: number;
  count: number;
}

export interface UserReactionCountRuleParameters {
  count?: string;
  threshold?: number;
  time_window?: string;
}

export interface UserReactivatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  user: UserResponseCommonFields;
  /**
   * The type of event: "user.reactivated" in this case
   */
  type: string;
  received_at?: TimestampNS;
  created_by?: UserResponseCommonFields;
}

export interface UserRequest {
  /**
   * User ID
   */
  id: string;
  /**
   * User's profile image URL
   */
  image?: string;
  invisible?: boolean;
  language?: string;
  /**
   * Optional name of user
   */
  name?: string;
  /**
   * User's global role
   */
  role?: string;
  /**
   * List of teams the user belongs to
   */
  teams?: Array<string>;
  /**
   * Custom user data
   */
  custom?: Record<string, any>;
  /**
   * The privacy settings of the user.
   */
  privacy_settings?: PrivacySettingsResponse;
  /**
   * Map of team-specific roles for the user
   */
  teams_role?: Record<string, string>;
}

export interface UserResponse {
  /**
   * Whether a user is banned or not
   */
  banned: boolean;
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * Unique user identifier
   */
  id: string;
  invisible: boolean;
  /**
   * Preferred language of a user
   */
  language: string;
  /**
   * Whether a user online or not
   */
  online: boolean;
  /**
   * Determines the set of user permissions
   */
  role: string;
  /**
   * Whether a user is shadow banned
   */
  shadow_banned: boolean;
  /**
   * Date/time of the last update
   */
  updated_at: TimestampNS;
  blocked_user_ids: Array<string>;
  /**
   * List of teams user is a part of
   */
  teams: Array<string>;
  /**
   * Custom data for this object
   */
  custom: Record<string, any>;
  avg_response_time?: number;
  /**
   * Date when ban expires
   */
  ban_expires?: TimestampNS;
  bypass_moderation?: boolean;
  /**
   * Date of deactivation
   */
  deactivated_at?: TimestampNS;
  /**
   * Date/time of deletion
   */
  deleted_at?: TimestampNS;
  image?: string;
  /**
   * Date of last activity
   */
  last_active?: TimestampNS;
  /**
   * Optional name of user
   */
  name?: string;
  /**
   * Revocation date for tokens
   */
  revoke_tokens_issued_before?: TimestampNS;
  /**
   * List of devices user is using
   */
  devices?: Array<DeviceResponse>;
  /**
   * The privacy settings of the user.
   */
  privacy_settings?: PrivacySettingsResponse;
  push_notifications?: PushNotificationSettingsResponse;
  teams_role?: Record<string, string>;
}

export interface UserResponseCommonFields {
  banned: boolean;
  created_at: TimestampNS;
  id: string;
  language: string;
  online: boolean;
  role: string;
  updated_at: TimestampNS;
  blocked_user_ids: Array<string>;
  teams: Array<string>;
  custom: Record<string, any>;
  avg_response_time?: number;
  deactivated_at?: TimestampNS;
  deleted_at?: TimestampNS;
  image?: string;
  last_active?: TimestampNS;
  name?: string;
  revoke_tokens_issued_before?: TimestampNS;
  teams_role?: Record<string, string>;
}

export interface UserResponsePrivacyFields {
  banned: boolean;
  created_at: TimestampNS;
  id: string;
  language: string;
  online: boolean;
  role: string;
  updated_at: TimestampNS;
  blocked_user_ids: Array<string>;
  teams: Array<string>;
  custom: Record<string, any>;
  avg_response_time?: number;
  deactivated_at?: TimestampNS;
  deleted_at?: TimestampNS;
  image?: string;
  invisible?: boolean;
  last_active?: TimestampNS;
  name?: string;
  revoke_tokens_issued_before?: TimestampNS;
  /**
   * The privacy settings of the user.
   */
  privacy_settings?: PrivacySettingsResponse;
  teams_role?: Record<string, string>;
}

export interface UserRoleParameters {
  operator?: string;
  role?: string;
}

export interface UserRuleParameters {
  max_age?: string;
}

export interface UserUnbannedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  user: UserResponseCommonFields;
  /**
   * The type of event: "user.unbanned" in this case
   */
  type: string;
  /**
   * The ID of the channel where the target user was unbanned
   */
  channel_id?: string;
  channel_member_count?: number;
  channel_message_count?: number;
  /**
   * The type of the channel where the target user was unbanned
   */
  channel_type?: string;
  /**
   * The CID of the channel where the target user was unbanned
   */
  cid?: string;
  received_at?: TimestampNS;
  /**
   * Whether the target user was shadow unbanned
   */
  shadow?: boolean;
  /**
   * The team of the channel where the target user was unbanned
   */
  team?: string;
  channel_custom?: Record<string, any>;
  created_by?: UserResponseCommonFields;
}

export interface UserUnmutedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  user: UserResponseCommonFields;
  /**
   * The type of event: "user.unmuted" in this case
   */
  type: string;
  received_at?: TimestampNS;
  /**
   * The target users that were unmuted
   */
  target_users?: Array<UserResponseCommonFields>;
  target_user?: UserResponseCommonFields;
}

export interface UserUnreadReminderEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  /**
   * The channels with unread messages
   */
  channels: Record<string, ChannelMessagesResponse>;
  custom: Record<string, any>;
  user: UserResponseCommonFields;
  /**
   * The type of event: "user.unread_message_reminder" in this case
   */
  type: string;
  received_at?: TimestampNS;
}

export interface UserUpdatedEvent {
  /**
   * Date/time of creation
   */
  created_at: TimestampNS;
  custom: Record<string, any>;
  user: UserResponsePrivacyFields;
  /**
   * The type of event: "user.updated" in this case
   */
  type: string;
  received_at?: TimestampNS;
}

export interface ValidateExternalStorageResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
}

export interface VelocityFilterConfig {
  advanced_filters?: boolean;
  async?: boolean;
  cascading_actions?: boolean;
  cids_per_user?: number;
  enabled?: boolean;
  first_message_only?: boolean;
  rules?: Array<VelocityFilterConfigRule>;
}

export interface VelocityFilterConfigRule {
  action: 'flag' | 'shadow' | 'remove' | 'ban';
  ban_duration?: number;
  cascading_action?: 'flag' | 'shadow' | 'remove' | 'ban';
  cascading_threshold?: number;
  check_message_context?: boolean;
  fast_spam_threshold?: number;
  fast_spam_ttl?: number;
  ip_ban?: boolean;
  probation_period?: number;
  shadow_ban?: boolean;
  slow_spam_ban_duration?: number;
  slow_spam_threshold?: number;
  slow_spam_ttl?: number;
  url_only?: boolean;
}

export interface VideoCallRuleConfig {
  flag_all_labels?: boolean;
  flagged_labels?: Array<string>;
  rules?: Array<HarmConfig>;
}

export type VideoCodec = 'h264' | 'vp8';

export interface VideoContentParameters {
  label_operator?: string;
  harm_labels?: Array<string>;
}

export interface VideoReactionOverTimeResponse {
  by_minute?: Array<CountByMinuteResponse>;
}

export interface VideoReactionResponse {
  type: string;
  /**
   * User response object
   */
  user: UserResponse;
  emoji_code?: string;
  custom?: Record<string, any>;
}

export interface VideoReactionsResponse {
  reaction: string;
  count_over_time?: VideoReactionOverTimeResponse;
}

export interface VideoRuleParameters {
  threshold?: number;
  time_window?: string;
  harm_labels?: Array<string>;
}

export interface VideoSettings {
  access_request_enabled: boolean;
  camera_default_on: boolean;
  /**
   * Which camera a call opens with.
   */
  camera_facing: CameraFacing;
  enabled: boolean;
  target_resolution: TargetResolution;
}

export interface VideoSettingsRequest {
  access_request_enabled?: boolean;
  camera_default_on?: boolean;
  /**
   * Which camera a call opens with.
   */
  camera_facing?: CameraFacing;
  enabled?: boolean;
  target_resolution?: TargetResolution;
}

export interface VideoSettingsResponse {
  access_request_enabled: boolean;
  camera_default_on: boolean;
  /**
   * Which camera a call opens with.
   */
  camera_facing: CameraFacing;
  enabled: boolean;
  target_resolution: TargetResolution;
}

export interface ViewerBehavior {
  connection_duration_p50_s: number;
  connections_per_viewer_mean: number;
  median_watch_min: number;
  note: string;
  p90_watch_min: number;
  bounce_rate_pct?: number;
  connections_under_30s_pct?: number;
  return_visit_rate_pct?: number;
}

export interface VoteData {
  answer_text?: string;
  option_id?: string;
}

export type VotingVisibility = 'anonymous' | 'public';

export type WHEvent =
  | ({ type: '*' } & CustomEvent)
  | ({ type: 'appeal.accepted' } & AppealAcceptedEvent)
  | ({ type: 'appeal.created' } & AppealCreatedEvent)
  | ({ type: 'appeal.rejected' } & AppealRejectedEvent)
  | ({ type: 'call.accepted' } & CallAcceptedEvent)
  | ({ type: 'call.blocked_user' } & BlockedUserEvent)
  | ({ type: 'call.closed_caption' } & ClosedCaptionEvent)
  | ({ type: 'call.closed_captions_failed' } & CallClosedCaptionsFailedEvent)
  | ({ type: 'call.closed_captions_started' } & CallClosedCaptionsStartedEvent)
  | ({ type: 'call.closed_captions_stopped' } & CallClosedCaptionsStoppedEvent)
  | ({ type: 'call.created' } & CallCreatedEvent)
  | ({ type: 'call.deleted' } & CallDeletedEvent)
  | ({ type: 'call.dtmf' } & CallDTMFEvent)
  | ({ type: 'call.ended' } & CallEndedEvent)
  | ({ type: 'call.frame_recording_failed' } & CallFrameRecordingFailedEvent)
  | ({ type: 'call.frame_recording_ready' } & CallFrameRecordingFrameReadyEvent)
  | ({ type: 'call.frame_recording_started' } & CallFrameRecordingStartedEvent)
  | ({ type: 'call.frame_recording_stopped' } & CallFrameRecordingStoppedEvent)
  | ({ type: 'call.hls_broadcasting_failed' } & CallHLSBroadcastingFailedEvent)
  | ({
      type: 'call.hls_broadcasting_started';
    } & CallHLSBroadcastingStartedEvent)
  | ({
      type: 'call.hls_broadcasting_stopped';
    } & CallHLSBroadcastingStoppedEvent)
  | ({ type: 'call.kicked_user' } & KickedUserEvent)
  | ({ type: 'call.live_started' } & CallLiveStartedEvent)
  | ({ type: 'call.member_added' } & CallMemberAddedEvent)
  | ({ type: 'call.member_removed' } & CallMemberRemovedEvent)
  | ({ type: 'call.member_updated' } & CallMemberUpdatedEvent)
  | ({
      type: 'call.member_updated_permission';
    } & CallMemberUpdatedPermissionEvent)
  | ({ type: 'call.missed' } & CallMissedEvent)
  | ({ type: 'call.moderation_blur' } & CallModerationBlurEvent)
  | ({ type: 'call.moderation_warning' } & CallModerationWarningEvent)
  | ({ type: 'call.notification' } & CallNotificationEvent)
  | ({ type: 'call.permission_request' } & PermissionRequestEvent)
  | ({ type: 'call.permissions_updated' } & UpdatedCallPermissionsEvent)
  | ({ type: 'call.reaction_new' } & CallReactionEvent)
  | ({ type: 'call.recording_failed' } & CallRecordingFailedEvent)
  | ({ type: 'call.recording_ready' } & CallRecordingReadyEvent)
  | ({ type: 'call.recording_started' } & CallRecordingStartedEvent)
  | ({ type: 'call.recording_stopped' } & CallRecordingStoppedEvent)
  | ({ type: 'call.rejected' } & CallRejectedEvent)
  | ({ type: 'call.ring' } & CallRingEvent)
  | ({ type: 'call.ring_settled' } & CallRingSettledEvent)
  | ({ type: 'call.rtmp_broadcast_failed' } & CallRtmpBroadcastFailedEvent)
  | ({ type: 'call.rtmp_broadcast_started' } & CallRtmpBroadcastStartedEvent)
  | ({ type: 'call.rtmp_broadcast_stopped' } & CallRtmpBroadcastStoppedEvent)
  | ({ type: 'call.session_ended' } & CallSessionEndedEvent)
  | ({
      type: 'call.session_participant_count_updated';
    } & CallSessionParticipantCountsUpdatedEvent)
  | ({
      type: 'call.session_participant_joined';
    } & CallSessionParticipantJoinedEvent)
  | ({
      type: 'call.session_participant_left';
    } & CallSessionParticipantLeftEvent)
  | ({ type: 'call.session_started' } & CallSessionStartedEvent)
  | ({ type: 'call.stats_report_ready' } & CallStatsReportReadyEvent)
  | ({ type: 'call.transcription_failed' } & CallTranscriptionFailedEvent)
  | ({ type: 'call.transcription_ready' } & CallTranscriptionReadyEvent)
  | ({ type: 'call.transcription_started' } & CallTranscriptionStartedEvent)
  | ({ type: 'call.transcription_stopped' } & CallTranscriptionStoppedEvent)
  | ({ type: 'call.unblocked_user' } & UnblockedUserEvent)
  | ({ type: 'call.updated' } & CallUpdatedEvent)
  | ({ type: 'call.user_feedback_submitted' } & CallUserFeedbackSubmittedEvent)
  | ({ type: 'call.user_muted' } & CallUserMutedEvent)
  | ({ type: 'campaign.completed' } & CampaignCompletedEvent)
  | ({ type: 'campaign.started' } & CampaignStartedEvent)
  | ({ type: 'channel.created' } & ChannelCreatedEvent)
  | ({ type: 'channel.deleted' } & ChannelDeletedEvent)
  | ({ type: 'channel.forked' } & ChannelForkedEvent)
  | ({ type: 'channel.frozen' } & ChannelFrozenEvent)
  | ({ type: 'channel.hidden' } & ChannelHiddenEvent)
  | ({ type: 'channel.max_streak_changed' } & MaxStreakChangedEvent)
  | ({ type: 'channel.muted' } & ChannelMutedEvent)
  | ({ type: 'channel.rewound' } & ChannelRewoundEvent)
  | ({ type: 'channel.truncated' } & ChannelTruncatedEvent)
  | ({ type: 'channel.unfrozen' } & ChannelUnFrozenEvent)
  | ({ type: 'channel.unmuted' } & ChannelUnmutedEvent)
  | ({ type: 'channel.updated' } & ChannelUpdatedEvent)
  | ({ type: 'channel.visible' } & ChannelVisibleEvent)
  | ({ type: 'channel_batch_update.completed' } & ChannelBatchCompletedEvent)
  | ({ type: 'channel_batch_update.started' } & ChannelBatchStartedEvent)
  | ({ type: 'custom' } & CustomVideoEvent)
  | ({ type: 'export.bulk_image_moderation.error' } & AsyncExportErrorEvent)
  | ({
      type: 'export.bulk_image_moderation.success';
    } & AsyncBulkImageModerationEvent)
  | ({ type: 'export.channels.error' } & AsyncExportErrorEvent)
  | ({ type: 'export.channels.success' } & AsyncExportChannelsEvent)
  | ({ type: 'export.label_results.error' } & AsyncExportErrorEvent)
  | ({ type: 'export.label_results.success' } & AsyncExportLabelResultsEvent)
  | ({ type: 'export.messages.error' } & AsyncExportErrorEvent)
  | ({ type: 'export.messages.success' } & AsyncExportMessagesSuccessEvent)
  | ({ type: 'export.moderation_logs.error' } & AsyncExportErrorEvent)
  | ({
      type: 'export.moderation_logs.success';
    } & AsyncExportModerationLogsEvent)
  | ({ type: 'export.review_queue.error' } & AsyncExportErrorEvent)
  | ({ type: 'export.review_queue.success' } & AsyncExportReviewQueueEvent)
  | ({ type: 'export.users.error' } & AsyncExportErrorEvent)
  | ({ type: 'export.users.success' } & AsyncExportUsersEvent)
  | ({ type: 'feeds.activity.added' } & ActivityAddedEvent)
  | ({ type: 'feeds.activity.deleted' } & ActivityDeletedEvent)
  | ({ type: 'feeds.activity.feedback' } & ActivityFeedbackEvent)
  | ({ type: 'feeds.activity.marked' } & ActivityMarkEvent)
  | ({ type: 'feeds.activity.pinned' } & ActivityPinnedEvent)
  | ({ type: 'feeds.activity.reaction.added' } & ActivityReactionAddedEvent)
  | ({ type: 'feeds.activity.reaction.deleted' } & ActivityReactionDeletedEvent)
  | ({ type: 'feeds.activity.reaction.updated' } & ActivityReactionUpdatedEvent)
  | ({
      type: 'feeds.activity.removed_from_feed';
    } & ActivityRemovedFromFeedEvent)
  | ({ type: 'feeds.activity.restored' } & ActivityRestoredEvent)
  | ({ type: 'feeds.activity.unpinned' } & ActivityUnpinnedEvent)
  | ({ type: 'feeds.activity.updated' } & ActivityUpdatedEvent)
  | ({ type: 'feeds.bookmark.added' } & BookmarkAddedEvent)
  | ({ type: 'feeds.bookmark.deleted' } & BookmarkDeletedEvent)
  | ({ type: 'feeds.bookmark.updated' } & BookmarkUpdatedEvent)
  | ({ type: 'feeds.bookmark_folder.deleted' } & BookmarkFolderDeletedEvent)
  | ({ type: 'feeds.bookmark_folder.updated' } & BookmarkFolderUpdatedEvent)
  | ({ type: 'feeds.comment.added' } & CommentAddedEvent)
  | ({ type: 'feeds.comment.deleted' } & CommentDeletedEvent)
  | ({ type: 'feeds.comment.feedback' } & CommentFeedbackEvent)
  | ({ type: 'feeds.comment.reaction.added' } & CommentReactionAddedEvent)
  | ({ type: 'feeds.comment.reaction.deleted' } & CommentReactionDeletedEvent)
  | ({ type: 'feeds.comment.reaction.updated' } & CommentReactionUpdatedEvent)
  | ({ type: 'feeds.comment.restored' } & CommentRestoredEvent)
  | ({ type: 'feeds.comment.updated' } & CommentUpdatedEvent)
  | ({ type: 'feeds.export.error' } & AsyncExportErrorEvent)
  | ({ type: 'feeds.export.success' } & AsyncExportFeedsSuccessEvent)
  | ({ type: 'feeds.feed.created' } & FeedCreatedEvent)
  | ({ type: 'feeds.feed.deleted' } & FeedDeletedEvent)
  | ({ type: 'feeds.feed.updated' } & FeedUpdatedEvent)
  | ({ type: 'feeds.feed_group.changed' } & FeedGroupChangedEvent)
  | ({ type: 'feeds.feed_group.deleted' } & FeedGroupDeletedEvent)
  | ({ type: 'feeds.feed_group.restored' } & FeedGroupRestoredEvent)
  | ({ type: 'feeds.feed_member.added' } & FeedMemberAddedEvent)
  | ({ type: 'feeds.feed_member.removed' } & FeedMemberRemovedEvent)
  | ({ type: 'feeds.feed_member.updated' } & FeedMemberUpdatedEvent)
  | ({ type: 'feeds.follow.created' } & FollowCreatedEvent)
  | ({ type: 'feeds.follow.deleted' } & FollowDeletedEvent)
  | ({ type: 'feeds.follow.updated' } & FollowUpdatedEvent)
  | ({ type: 'feeds.notification_feed.updated' } & NotificationFeedUpdatedEvent)
  | ({ type: 'feeds.scheduled_activity.failed' } & ScheduledActivityFailedEvent)
  | ({
      type: 'feeds.scheduled_activity.published';
    } & ScheduledActivityPublishedEvent)
  | ({ type: 'feeds.stories_feed.updated' } & StoriesFeedUpdatedEvent)
  | ({ type: 'flag.updated' } & FlagUpdatedEvent)
  | ({ type: 'import.error' } & AsyncImportErrorEvent)
  | ({ type: 'import.success' } & AsyncImportSuccessEvent)
  | ({ type: 'ingress.error' } & IngressErrorEvent)
  | ({ type: 'ingress.started' } & IngressStartedEvent)
  | ({ type: 'ingress.stopped' } & IngressStoppedEvent)
  | ({ type: 'ingress.stream_key.rejected' } & IngressStreamKeyRejectedEvent)
  | ({ type: 'member.added' } & MemberAddedEvent)
  | ({ type: 'member.removed' } & MemberRemovedEvent)
  | ({ type: 'member.updated' } & MemberUpdatedEvent)
  | ({ type: 'message.deleted' } & MessageDeletedEvent)
  | ({ type: 'message.flagged' } & MessageFlaggedEvent)
  | ({ type: 'message.new' } & MessageNewEvent)
  | ({ type: 'message.pending' } & PendingMessageEvent)
  | ({ type: 'message.read' } & MessageReadEvent)
  | ({ type: 'message.schema_violation' } & MessageSchemaViolationEvent)
  | ({ type: 'message.unblocked' } & MessageUnblockedEvent)
  | ({ type: 'message.undeleted' } & MessageUndeletedEvent)
  | ({ type: 'message.updated' } & MessageUpdatedEvent)
  | ({ type: 'moderation.analysis.failed' } & ModerationAnalysisFailedEvent)
  | ({ type: 'moderation.custom_action' } & ModerationCustomActionEvent)
  | ({ type: 'moderation.flagged' } & ModerationFlaggedEvent)
  | ({
      type: 'moderation.image_analysis.complete';
    } & ModerationImageAnalysisCompleteEvent)
  | ({ type: 'moderation.mark_reviewed' } & ModerationMarkReviewedEvent)
  | ({ type: 'moderation.nora_insight' } & NoraInsightEvent)
  | ({
      type: 'moderation.text_analysis.complete';
    } & ModerationTextAnalysisCompleteEvent)
  | ({ type: 'moderation_check.completed' } & ModerationCheckCompletedEvent)
  | ({ type: 'moderation_rule.triggered' } & ModerationRulesTriggeredEvent)
  | ({ type: 'notification.mark_unread' } & NotificationMarkUnreadEvent)
  | ({ type: 'notification.reminder_due' } & ReminderNotificationEvent)
  | ({
      type: 'notification.thread_message_new';
    } & NotificationThreadMessageNewEvent)
  | ({ type: 'poll.closed' } & PollClosedEvent)
  | ({ type: 'poll.deleted' } & PollDeletedEvent)
  | ({ type: 'poll.updated' } & PollUpdatedEvent)
  | ({ type: 'poll.vote_casted' } & PollVoteCastedEvent)
  | ({ type: 'poll.vote_changed' } & PollVoteChangedEvent)
  | ({ type: 'poll.vote_removed' } & PollVoteRemovedEvent)
  | ({ type: 'reaction.deleted' } & ReactionDeletedEvent)
  | ({ type: 'reaction.new' } & ReactionNewEvent)
  | ({ type: 'reaction.schema_violation' } & ReactionSchemaViolationEvent)
  | ({ type: 'reaction.updated' } & ReactionUpdatedEvent)
  | ({ type: 'reminder.created' } & ReminderCreatedEvent)
  | ({ type: 'reminder.deleted' } & ReminderDeletedEvent)
  | ({ type: 'reminder.updated' } & ReminderUpdatedEvent)
  | ({ type: 'retention.channels.deleted' } & RetentionChannelsDeletedEvent)
  | ({ type: 'review_queue_item.new' } & ReviewQueueItemNewEvent)
  | ({ type: 'review_queue_item.updated' } & ReviewQueueItemUpdatedEvent)
  | ({ type: 'scheduled_message.failed' } & ScheduledMessageFailedEvent)
  | ({ type: 'scheduled_message.sent' } & ScheduledMessageSentEvent)
  | ({ type: 'thread.updated' } & ThreadUpdatedEvent)
  | ({ type: 'user.banned' } & UserBannedEvent)
  | ({ type: 'user.claimed' } & UserClaimedEvent)
  | ({ type: 'user.deactivated' } & UserDeactivatedEvent)
  | ({ type: 'user.deleted' } & UserDeletedEvent)
  | ({ type: 'user.flagged' } & UserFlaggedEvent)
  | ({ type: 'user.messages.deleted' } & UserMessagesDeletedEvent)
  | ({ type: 'user.muted' } & UserMutedEvent)
  | ({ type: 'user.reactivated' } & UserReactivatedEvent)
  | ({ type: 'user.unbanned' } & UserUnbannedEvent)
  | ({ type: 'user.unmuted' } & UserUnmutedEvent)
  | ({ type: 'user.unread_message_reminder' } & UserUnreadReminderEvent)
  | ({ type: 'user.updated' } & UserUpdatedEvent)
  | ({ type: 'user_group.created' } & UserGroupCreatedEvent)
  | ({ type: 'user_group.deleted' } & UserGroupDeletedEvent)
  | ({ type: 'user_group.member_added' } & UserGroupMemberAddedEvent)
  | ({ type: 'user_group.member_removed' } & UserGroupMemberRemovedEvent)
  | ({ type: 'user_group.updated' } & UserGroupUpdatedEvent);

export interface WHIPIngress {
  /**
   * URL for a new whip input, every time a new link is created
   */
  address: string;
}

export interface WSEvent {
  created_at: TimestampNS;
  type: string;
  custom: Record<string, any>;
  automoderation?: boolean;
  channel_id?: string;
  channel_last_message_at?: TimestampNS;
  channel_type?: string;
  cid?: string;
  connection_id?: string;
  parent_id?: string;
  reason?: string;
  team?: string;
  thread_id?: string;
  user_id?: string;
  watcher_count?: number;
  /**
   * Response from AI moderation
   */
  automoderation_scores?: ModerationResponse;
  /**
   * Represents channel in chat
   */
  channel?: ChannelResponse;
  /**
   * User response object
   */
  created_by?: UserResponse;
  me?: OwnUserResponse;
  member?: ChannelMemberResponse;
  /**
   * Represents any chat message
   */
  message?: MessageResponse;
  message_update?: MessageUpdate;
  poll?: PollResponseData;
  poll_vote?: PollVoteResponseData;
  reaction?: ReactionResponse;
  thread?: ThreadResponse;
  /**
   * User response object
   */
  user?: UserResponse;
}

export interface WebhookFailoverConfig {
  gcs_bucket?: string;
  gcs_credentials?: string;
  gcs_path?: string;
  s3_api_key?: string;
  s3_bucket?: string;
  s3_path?: string;
  s3_region?: string;
  s3_role_arn?: string;
  s3_secret?: string;
  type?: string;
}

export interface WrappedUnreadCountsResponse {
  /**
   * Duration of the request in milliseconds
   */
  duration: string;
  /**
   * The total number of unread messages.
   */
  total_unread_count: number;
  /**
   * The total number of unread threads.
   */
  total_unread_threads_count: number;
  /**
   * The unread information per channel type.
   */
  channel_type: Array<UnreadCountsChannelType>;
  /**
   * The unread information per channel.
   */
  channels: Array<UnreadCountsChannel>;
  /**
   * The unread information per thread.
   */
  threads: Array<UnreadCountsThread>;
  /**
   * The total number of unread messages grouped by team.
   */
  total_unread_count_by_team?: Record<string, number>;
}

export interface XiaomiConfig {
  disabled?: boolean;
  package_name?: string;
  secret?: string;
}

export interface XiaomiConfigFields {
  enabled: boolean;
  package_name?: string;
  secret?: string;
}
