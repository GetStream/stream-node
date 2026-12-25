# Changelog

## [0.9.12](https://github.com/GetStream/stream-node/compare/v0.9.11...v0.9.12) (2026-12-24)


### Features

* Add visible_activity_count to feed responses and getFeedCounts ([#440](https://github.com/GetStream/stream-node/issues/440)) ([b4221f7](https://github.com/GetStream/stream-node/commit/b4221f7fb467291ca20d91570812864609be4d3c))

## [0.9.11](https://github.com/GetStream/stream-node/compare/v0.9.10...v0.9.11) (2026-12-18)


### Features

* regenerate OpenAPI clients from openapi-v242.3.0 ([#437](https://github.com/GetStream/stream-node/issues/437)) ([ec5c8f8](https://github.com/GetStream/stream-node/commit/ec5c8f866d5c20afaff9341c14672ad00e5f1d24))

## [0.9.10](https://github.com/GetStream/stream-node/compare/v0.9.9...v0.9.10) (2026-12-16)


### Features

* add `refreshGuest` to renew a guest access token ([79e6f6d](https://github.com/GetStream/stream-node/commit/79e6f6d72b1383bb9a0bccb96a89125692852c45))
* **chat:** add `exportMessages` to export an app's messages in a time window to CSV files ([79e6f6d](https://github.com/GetStream/stream-node/commit/79e6f6d72b1383bb9a0bccb96a89125692852c45))
* **chat:** messages can reference Feeds collections with `collection_refs`, and reads return their current data in `collections` ([79e6f6d](https://github.com/GetStream/stream-node/commit/79e6f6d72b1383bb9a0bccb96a89125692852c45))
* **chat:** retention policies accept the `old-messages-by-type` type ([79e6f6d](https://github.com/GetStream/stream-node/commit/79e6f6d72b1383bb9a0bccb96a89125692852c45))
* **moderation:** add `queryNoraInsights`, `dismissNoraInsight`, `bulkDismissNoraInsights` and `markNoraInsightApplied` ([79e6f6d](https://github.com/GetStream/stream-node/commit/79e6f6d72b1383bb9a0bccb96a89125692852c45))


### Bug Fixes

* **moderation:** `AgentReviewResponse.status` lists only `done`, `failed` and `skipped`, the values the API returns ([79e6f6d](https://github.com/GetStream/stream-node/commit/79e6f6d72b1383bb9a0bccb96a89125692852c45))

## [0.9.9](https://github.com/GetStream/stream-node/compare/v0.9.8...v0.9.9) (2026-12-10)


### Features

* **feeds:** add activity_copy_after to FollowRequest ([#429](https://github.com/GetStream/stream-node/issues/429)) ([c00f81e](https://github.com/GetStream/stream-node/commit/c00f81e6ff3064568f5a3141f842d56ff814f073))
* regenerate OpenAPI clients from chat v241.41.3 ([#428](https://github.com/GetStream/stream-node/issues/428)) ([bf598f0](https://github.com/GetStream/stream-node/commit/bf598f086341b170c3ef8305b2e0f34074718e9b))


### Bug Fixes

* **security:** custom claims cannot override the user ID in user tokens [SEC-2525] ([#421](https://github.com/GetStream/stream-node/issues/421)) ([ac55b02](https://github.com/GetStream/stream-node/commit/ac55b0227737330dd0ed60c874abee1cf756dafc))

## [0.9.8](https://github.com/GetStream/stream-node/compare/v0.9.7...v0.9.8) (2026-11-26)


### Bug Fixes

* **http:** reject empty and dot-segment path parameters ([#407](https://github.com/GetStream/stream-node/issues/407)) ([82aac97](https://github.com/GetStream/stream-node/commit/82aac97181dbf825ecfb38397dc7876c99eff51b))
* **security:** drop unused release write permission and scope CI secrets [SEC-2544] ([#414](https://github.com/GetStream/stream-node/issues/414)) ([4f3b2df](https://github.com/GetStream/stream-node/commit/4f3b2df31283dae1d0fe172227db6fd816f2a782))
* **security:** keep response metadata on timeout errors, document upload timeouts [SEC-2535] ([#416](https://github.com/GetStream/stream-node/issues/416)) ([055157c](https://github.com/GetStream/stream-node/commit/055157ca86c28cc75f11107f294c352884bb2f9a))
* **security:** keep the postinstall hook out of the published package [SEC-2534] ([#415](https://github.com/GetStream/stream-node/issues/415)) ([40540ac](https://github.com/GetStream/stream-node/commit/40540ac749f884b509a9e7b3a84dd6bf58f0e261))
* **security:** reject reserved claims in user tokens [SEC-2525] ([#418](https://github.com/GetStream/stream-node/issues/418)) ([d063d6a](https://github.com/GetStream/stream-node/commit/d063d6abc94b93fed401fdbf345ee695af3f9e76))
* **security:** scope and expire SRT ingest tokens [SEC-2523] ([#417](https://github.com/GetStream/stream-node/issues/417)) ([d561699](https://github.com/GetStream/stream-node/commit/d5616991e0e5a2d797da98a35dd662bd23484dbf))
* **webhook:** reject empty secret or signature in HMAC verification ([#408](https://github.com/GetStream/stream-node/issues/408)) ([95da730](https://github.com/GetStream/stream-node/commit/95da7304bd105356761acc5c0b87a0dddc6271ff))

## [0.9.7](https://github.com/GetStream/stream-node/compare/v0.9.6...v0.9.7) (2026-11-25)


### Features

* **feeds:** add create_system_feeds to AddActivity and UpsertActivities ([#413](https://github.com/GetStream/stream-node/issues/413)) ([f3309c5](https://github.com/GetStream/stream-node/commit/f3309c57fdafd75abca98fcb9b850a621a38e4d6))
* regenerate OpenAPI clients from chat v241.21.0 ([#410](https://github.com/GetStream/stream-node/issues/410)) ([e07dbb4](https://github.com/GetStream/stream-node/commit/e07dbb41d17d4e5aaa2e7f4c398916cbb023cbf9))

## [0.9.6](https://github.com/GetStream/stream-node/compare/v0.9.5...v0.9.6) (2026-11-19)


### Features

* add queryFeedsReactions ([#401](https://github.com/GetStream/stream-node/issues/401)) ([ec57879](https://github.com/GetStream/stream-node/commit/ec578790278757551a80749560b226d26e3f561d))

## [0.9.5](https://github.com/GetStream/stream-node/compare/v0.9.4...v0.9.5) (2026-11-18)


### Features

* add scheduled activities (FEEDS-2164) ([#385](https://github.com/GetStream/stream-node/issues/385)) ([9cf22e6](https://github.com/GetStream/stream-node/commit/9cf22e6aada60f422eff4db46086211aba6b1f00))

## [0.9.4](https://github.com/GetStream/stream-node/compare/v0.9.3...v0.9.4) (2026-11-18)


### Features

* add skip_feed_creation to GetOrCreateFeedRequest ([#396](https://github.com/GetStream/stream-node/issues/396)) ([54d7fe1](https://github.com/GetStream/stream-node/commit/54d7fe162b8cdf85244ed438af48d7ef92498558))

## [0.9.3](https://github.com/GetStream/stream-node/compare/v0.9.2...v0.9.3) (2026-11-13)


### Bug Fixes

* limit decompressed webhook payloads to 10 MiB, configurable with webhookConfig.maxPayloadBytes ([#394](https://github.com/GetStream/stream-node/issues/394)) ([3de82bd](https://github.com/GetStream/stream-node/commit/3de82bda9eff5a2531c3d90086bb221e01a2f3e7))

## [0.9.2](https://github.com/GetStream/stream-node/compare/v0.9.1...v0.9.2) (2026-11-13)


### Features

* regenerate OpenAPI clients from latest spec ([#392](https://github.com/GetStream/stream-node/issues/392)) ([315e419](https://github.com/GetStream/stream-node/commit/315e419fd043f8758bdb75b887395273d1a8e7d6))

## [0.9.1](https://github.com/GetStream/stream-node/compare/v0.9.0...v0.9.1) (2026-11-09)


### Features

* deprecate connectOpenAi in favour of Vision Agents ([#381](https://github.com/GetStream/stream-node/issues/381)) ([bdae28d](https://github.com/GetStream/stream-node/commit/bdae28d3c3b69f57196b12c519ae71038c36153b))
* expose the parsed API error on StreamError ([#388](https://github.com/GetStream/stream-node/issues/388)) ([13770c8](https://github.com/GetStream/stream-node/commit/13770c82dd505bf97bb55315625bdae6a378270e))

## [0.9.0](https://github.com/GetStream/stream-node/compare/v0.8.15...v0.9.0) (2026-11-06)


### ⚠ BREAKING CHANGES

* remove date transofrmator ([#349](https://github.com/GetStream/stream-node/issues/349))

### Features

* remove date transofrmator ([#349](https://github.com/GetStream/stream-node/issues/349)) ([95d3ba6](https://github.com/GetStream/stream-node/commit/95d3ba6cdd840ca7eb9ec4a4999466b2f4b09bb9))

## [0.8.15](https://github.com/GetStream/stream-node/compare/v0.8.14...v0.8.15) (2026-10-28)


### Features

* add viewer_location_radius_km to activity selector config ([#382](https://github.com/GetStream/stream-node/issues/382)) ([7b32187](https://github.com/GetStream/stream-node/commit/7b3218778de3fb7b8e584a461e991de49df5702c))

## [0.8.14](https://github.com/GetStream/stream-node/compare/v0.8.13...v0.8.14) (2026-10-22)


### Features

* add comments, reactions and collections to QueryFeedsUsageStatsResponse ([#379](https://github.com/GetStream/stream-node/issues/379)) ([4572577](https://github.com/GetStream/stream-node/commit/457257701f3aed84c4a0ce17ff7d9f67ed4a552c))

## [0.8.13](https://github.com/GetStream/stream-node/compare/v0.8.12...v0.8.13) (2026-10-16)


### Features

* add viewer_location to GetOrCreateFeedRequest ([#372](https://github.com/GetStream/stream-node/issues/372)) ([5983bdc](https://github.com/GetStream/stream-node/commit/5983bdcb143fde71ae70d5857b08b4c7677bf8c6))


### Bug Fixes

* SDK issues from running chat docs snippets; chat docs snippet runner ([#373](https://github.com/GetStream/stream-node/issues/373)) ([bd78f75](https://github.com/GetStream/stream-node/commit/bd78f7595d7d4514f08575e8af63378fa3bc6677))

## [0.8.12](https://github.com/GetStream/stream-node/compare/v0.8.11...v0.8.12) (2026-10-09)


### Features

* add selector time_budget_ms and degraded_selectors ([#371](https://github.com/GetStream/stream-node/issues/371)) ([b60a393](https://github.com/GetStream/stream-node/commit/b60a39319672a283e0e2407102b4f508a7a376d2))
* update to latest API spec ([#368](https://github.com/GetStream/stream-node/issues/368)) ([f2d53d2](https://github.com/GetStream/stream-node/commit/f2d53d2fa0e7e800bfa04f90f97f434d16ec79b0))


### Bug Fixes

* don't encode validity_in_seconds in user/call token payloads ([#366](https://github.com/GetStream/stream-node/issues/366)) ([e74fad5](https://github.com/GetStream/stream-node/commit/e74fad5d59382f9138a2eadb568edde25501034e))
* file type in uploadChannelImage/uploadChannelFile methods ([#370](https://github.com/GetStream/stream-node/issues/370)) ([3748509](https://github.com/GetStream/stream-node/commit/3748509b8295cecc98e6917c5811bc405c8f21cd))

## [0.8.11](https://github.com/GetStream/stream-node/compare/v0.8.10...v0.8.11) (2026-10-05)


### Features

* add include_moderated_activities and feeds read scope flags ([#364](https://github.com/GetStream/stream-node/issues/364)) ([c9dbd11](https://github.com/GetStream/stream-node/commit/c9dbd11e213ac4480fc608e39ea3ec32d2ae0379))

## [0.8.10](https://github.com/GetStream/stream-node/compare/v0.8.9...v0.8.10) (2026-10-01)


### Features

* Add include_soft_deleted_comments ([#362](https://github.com/GetStream/stream-node/issues/362)) ([0702ce4](https://github.com/GetStream/stream-node/commit/0702ce427afcdfecdc1b877b095c09cc422a8bb8))

## [0.8.9](https://github.com/GetStream/stream-node/compare/v0.8.8...v0.8.9) (2026-09-29)


### Features

* [FEEDS-1965] add top_level_comment_count to feeds getActivity and getComments ([#359](https://github.com/GetStream/stream-node/issues/359)) ([bf251c5](https://github.com/GetStream/stream-node/commit/bf251c58a1d1d12b87e49612760184027e121d78))
* regenerate with the flat sendRequest response and no default JSON content type ([#357](https://github.com/GetStream/stream-node/issues/357)) ([9d50ab4](https://github.com/GetStream/stream-node/commit/9d50ab4f4f6a3038649cb1bd4e599af37dd06ae5))

## [0.8.8](https://github.com/GetStream/stream-node/compare/v0.8.7...v0.8.8) (2026-09-24)


### Features

* Add include_soft_deleted_comments ([#355](https://github.com/GetStream/stream-node/issues/355)) ([2b5287f](https://github.com/GetStream/stream-node/commit/2b5287f46842aa79cf16b1e84cccdbf4e4fda6e5))
* update to latest API spec ([#353](https://github.com/GetStream/stream-node/issues/353)) ([0897638](https://github.com/GetStream/stream-node/commit/08976387a19ad7d12988db5f8c3e99a6415492f7))

## [0.8.7](https://github.com/GetStream/stream-node/compare/v0.8.6...v0.8.7) (2026-09-21)


### Features

* **feeds:** add reaction write outcome fields ([#350](https://github.com/GetStream/stream-node/issues/350)) ([70d6cbb](https://github.com/GetStream/stream-node/commit/70d6cbb6428c1b6e48cd5571b03c244f4250e0ec))
* update to API spec v238.16.2 ([#348](https://github.com/GetStream/stream-node/issues/348)) ([11ceeda](https://github.com/GetStream/stream-node/commit/11ceedad5fcfb7564436a3efd9a39425c1d91697))

## [0.8.6](https://github.com/GetStream/stream-node/compare/v0.8.5...v0.8.6) (2026-09-07)


### Features

* **feeds:** regenerate for the activity selector feed_groups scope ([#344](https://github.com/GetStream/stream-node/issues/344)) ([02fbab6](https://github.com/GetStream/stream-node/commit/02fbab614872d8109e4f85fbe98fdc60474077c0))

## [0.8.5](https://github.com/GetStream/stream-node/compare/v0.8.4...v0.8.5) (2026-09-04)


### Features

* Bounded tag vocabulary for activity processors (constrain LLM auto-ta… ([#345](https://github.com/GetStream/stream-node/issues/345)) ([4205d5a](https://github.com/GetStream/stream-node/commit/4205d5a3dbd3ab4c1dc7220ae9eacdf3c2695315))

## [0.8.4](https://github.com/GetStream/stream-node/compare/v0.8.3...v0.8.4) (2026-09-01)


### Features

* add default_follower_role to feed group API ([#342](https://github.com/GetStream/stream-node/issues/342)) ([c43a480](https://github.com/GetStream/stream-node/commit/c43a4803f2795fc884eeb7e614ebbfd9e355db6f))

## [0.8.3](https://github.com/GetStream/stream-node/compare/v0.8.2...v0.8.3) (2026-08-24)


### Features

* add activity processor tag extraction thresholds ([#339](https://github.com/GetStream/stream-node/issues/339)) ([740fda1](https://github.com/GetStream/stream-node/commit/740fda1c5ac263da4fdbdcb76e55731dfd0aa48b))

## [0.8.2](https://github.com/GetStream/stream-node/compare/v0.8.1...v0.8.2) (2026-08-21)


### Features

* feed counts endpoint ([#335](https://github.com/GetStream/stream-node/issues/335)) ([cd55e36](https://github.com/GetStream/stream-node/commit/cd55e36bb548ca928eccc0a8f2bca30f985062d7))


### Bug Fixes

* JSON-encode object fields in multipart request bodies ([#337](https://github.com/GetStream/stream-node/issues/337)) ([5ed3f5b](https://github.com/GetStream/stream-node/commit/5ed3f5b6ef627fdb1497bb6fbf669db213c31b0e))

## [0.8.1](https://github.com/GetStream/stream-node/compare/v0.8.0...v0.8.1) (2026-08-18)


### Features

* update to open api version 235.20.1 ([#333](https://github.com/GetStream/stream-node/issues/333)) ([d212346](https://github.com/GetStream/stream-node/commit/d2123464fa3eb2d71d80827f67f59de8dcbe396a))

## [0.8.0](https://github.com/GetStream/stream-node/compare/v0.7.64...v0.8.0) (2026-08-18)


### ⚠ BREAKING CHANGES

* minimum supported Node.js is now 22.12.0. Node 18 went EOL in April 2025, Node 20 in April 2026.

### Features

* modernize the toolchain and drop EOL Node versions ([#331](https://github.com/GetStream/stream-node/issues/331)) ([dbabec0](https://github.com/GetStream/stream-node/commit/dbabec0f003e086a2d19b1a1bf4ff635c4f214cd))

## [0.7.64](https://github.com/GetStream/stream-node/compare/v0.7.63...v0.7.64) (2026-08-18)


### Features

* update to open api version 233.25.1 ([#326](https://github.com/GetStream/stream-node/issues/326)) ([618728a](https://github.com/GetStream/stream-node/commit/618728a0d57e9667d470a7f18a128471c6b7ce8c))
* update to open api version 235.16.3 ([#328](https://github.com/GetStream/stream-node/issues/328)) ([d4f0c22](https://github.com/GetStream/stream-node/commit/d4f0c22a3bbe780a3ffa15cdcf98747cb195e596))


### Bug Fixes

* correct query param serialization for arrays, dates and null ([#329](https://github.com/GetStream/stream-node/issues/329)) ([7f228fc](https://github.com/GetStream/stream-node/commit/7f228fc6489a38a02a6b8e0d40072dd66d404030))
* order "types" first in package.json exports ([#330](https://github.com/GetStream/stream-node/issues/330)) ([747e0c6](https://github.com/GetStream/stream-node/commit/747e0c6dc279ba8bd852e0db0d702fccfd436151))

## [0.7.63](https://github.com/GetStream/stream-node/compare/v0.7.62...v0.7.63) (2026-07-23)


### Features

* update to open api version 233.9.1 ([#324](https://github.com/GetStream/stream-node/issues/324)) ([56cbcdd](https://github.com/GetStream/stream-node/commit/56cbcdd13b293ace14b6145508c1250df1021935)), closes [#323](https://github.com/GetStream/stream-node/issues/323)

## [0.7.62](https://github.com/GetStream/stream-node/compare/v0.7.61...v0.7.62) (2026-07-06)


### Bug Fixes

* remove uuid as a dependency ([#318](https://github.com/GetStream/stream-node/issues/318)) ([eecbd6b](https://github.com/GetStream/stream-node/commit/eecbd6b18823ee6e160369d4d5a3b4624f6182e1))

## [0.7.61](https://github.com/GetStream/stream-node/compare/v0.7.60...v0.7.61) (2026-06-29)


### Bug Fixes

* allow @stream-io/openai-realtime-api ~0.4.0 as peer dependency ([df76feb](https://github.com/GetStream/stream-node/commit/df76feb442bf30d18d8392fba81565c3c5d0a7df))

## [0.7.60](https://github.com/GetStream/stream-node/compare/v0.7.59...v0.7.60) (2026-06-26)


### Features

* Add batch query activity and comment reactions endpoints ([#310](https://github.com/GetStream/stream-node/issues/310)) ([3185b46](https://github.com/GetStream/stream-node/commit/3185b46463b81d0962509037b3312ff3bafd58af))

## [0.7.59](https://github.com/GetStream/stream-node/compare/v0.7.58...v0.7.59) (2026-05-22)


### Features

* new endpoint for retrieving user interests ([#305](https://github.com/GetStream/stream-node/issues/305)) ([6b31470](https://github.com/GetStream/stream-node/commit/6b31470dfea3a5c6d0527a059be672fc6c969c30))

## [0.7.58](https://github.com/GetStream/stream-node/compare/v0.7.57...v0.7.58) (2026-05-20)


### Features

* Add get or create follow and unfollow endpoints and fix generate command ([#297](https://github.com/GetStream/stream-node/issues/297)) ([0f3f5ab](https://github.com/GetStream/stream-node/commit/0f3f5abedeb21d621f4c270a31f7f3ec3fd3307a))

## [0.7.57](https://github.com/GetStream/stream-node/compare/v0.7.56...v0.7.57) (2026-05-15)


### Features

* new opt-in (purge_user_activities) on DeleteFeedRequest ([#296](https://github.com/GetStream/stream-node/issues/296)) ([eb7744f](https://github.com/GetStream/stream-node/commit/eb7744f69dc85701a6c6cd490f2c97c74529c0ab))
* **webhooks:** verifyAndParse* API for compressed payloads (CHA-3071) ([#294](https://github.com/GetStream/stream-node/issues/294)) ([5aa6e03](https://github.com/GetStream/stream-node/commit/5aa6e0326da85f7fec92e6541714dba833bc61de))

## [0.7.56](https://github.com/GetStream/stream-node/compare/v0.7.55...v0.7.56) (2026-04-24)


### Features

* add query revision endpoint for querying audit logs for activities an… ([#292](https://github.com/GetStream/stream-node/issues/292)) ([84d1670](https://github.com/GetStream/stream-node/commit/84d1670b63eaa0cc08c792f32fcfe8c25f5d282b))

## [0.7.55](https://github.com/GetStream/stream-node/compare/v0.7.54...v0.7.55) (2026-04-20)


### Features

* [FEEDS-1415] exclude owner activities ([#289](https://github.com/GetStream/stream-node/issues/289)) ([ab8a09b](https://github.com/GetStream/stream-node/commit/ab8a09b7c93f1c276b56055ff3322a27e616bf20))

## [0.7.54](https://github.com/GetStream/stream-node/compare/v0.7.53...v0.7.54) (2026-04-17)


### Features

* [FEEDS-1413] support automatic user creation in follows ([#287](https://github.com/GetStream/stream-node/issues/287)) ([9ac6744](https://github.com/GetStream/stream-node/commit/9ac67441b73af00d3986c9b63bf1992c50dfc9df))

## [0.7.53](https://github.com/GetStream/stream-node/compare/v0.7.52...v0.7.53) (2026-04-17)


### Features

* add bookmark for comments ([#285](https://github.com/GetStream/stream-node/issues/285)) ([6d1615a](https://github.com/GetStream/stream-node/commit/6d1615a88b74b684bd7e52246eea5294a7bcd484))
* update to open api version 225.16.0 ([#283](https://github.com/GetStream/stream-node/issues/283)) ([5349ec1](https://github.com/GetStream/stream-node/commit/5349ec18ee462b70ffd01d95c8270c135fcf8aaa))

## [0.7.52](https://github.com/GetStream/stream-node/compare/v0.7.51...v0.7.52) (2026-04-07)


### Features

* Add include_flat_activities to enrichment options ([#279](https://github.com/GetStream/stream-node/issues/279)) ([38522e0](https://github.com/GetStream/stream-node/commit/38522e00c7644ab2b7117e1d1f1020a03b4c1127))

## [0.7.51](https://github.com/GetStream/stream-node/compare/v0.7.50...v0.7.51) (2026-04-02)


### Features

* Add activity_copy_limit for follow ([#277](https://github.com/GetStream/stream-node/issues/277)) ([2cf3738](https://github.com/GetStream/stream-node/commit/2cf373862b27685093e8f0f3a9f16c70c4db4b28))

## [0.7.50](https://github.com/GetStream/stream-node/compare/v0.7.49...v0.7.50) (2026-03-31)


### Features

* [CHA-2563] regenerate OpenAPI client with retention policy endpoints ([#274](https://github.com/GetStream/stream-node/issues/274)) ([2136d55](https://github.com/GetStream/stream-node/commit/2136d556fed806010e674616fbb08943bd88539d))

## [0.7.49](https://github.com/GetStream/stream-node/compare/v0.7.48...v0.7.49) (2026-03-27)


### Features

* Add custom to trigger and target for notifications and description to… ([#272](https://github.com/GetStream/stream-node/issues/272)) ([108a282](https://github.com/GetStream/stream-node/commit/108a2827b7cca416503e4bfafc90a7e381979b30))

## [0.7.48](https://github.com/GetStream/stream-node/compare/v0.7.47...v0.7.48) (2026-03-25)


### Features

* Add keep_history flag when unfollowing ([#270](https://github.com/GetStream/stream-node/issues/270)) ([2ab6c4c](https://github.com/GetStream/stream-node/commit/2ab6c4c5abde4dc6d042fd4bf994ec80a2766d4b))

## [0.7.47](https://github.com/GetStream/stream-node/compare/v0.7.46...v0.7.47) (2026-03-23)


### Features

* Add id_around for getComments and getCommentReplies ([#268](https://github.com/GetStream/stream-node/issues/268)) ([12fff5a](https://github.com/GetStream/stream-node/commit/12fff5aa8788a059b04315e32cee64f5aefe40e7))

## [0.7.46](https://github.com/GetStream/stream-node/compare/v0.7.45...v0.7.46) (2026-03-23)


### Features

* Include "score vars" and ranking expression in getOrCreateFeed response ([#262](https://github.com/GetStream/stream-node/issues/262)) ([601c6dc](https://github.com/GetStream/stream-node/commit/601c6dc034ceab444548b5ba4407b035c468c36d))

## [0.7.45](https://github.com/GetStream/stream-node/compare/v0.7.44...v0.7.45) (2026-03-20)


### Features

* [FEEDS-1339] restore feeds comments ([#265](https://github.com/GetStream/stream-node/issues/265)) ([bee8375](https://github.com/GetStream/stream-node/commit/bee8375027232a64e9afff920b312abde159fb4d))

## [0.7.44](https://github.com/GetStream/stream-node/compare/v0.7.43...v0.7.44) (2026-03-04)


### Features

* Add optional enrich_own_fields param to endpoints ([#260](https://github.com/GetStream/stream-node/issues/260)) ([33ef3e5](https://github.com/GetStream/stream-node/commit/33ef3e517bcb5bae984c860df09e92c24f23d9ee))

## [0.7.43](https://github.com/GetStream/stream-node/compare/v0.7.42...v0.7.43) (2026-03-02)


### Features

* update to latest open API spec ([#258](https://github.com/GetStream/stream-node/issues/258)) ([806f450](https://github.com/GetStream/stream-node/commit/806f4507248c334d6af7ac36f1b02c40c0795aff))

## [0.7.42](https://github.com/GetStream/stream-node/compare/v0.7.41...v0.7.42) (2026-02-18)


### Features

* New endpoint queryPinnedActivities ([#256](https://github.com/GetStream/stream-node/issues/256)) ([509da14](https://github.com/GetStream/stream-node/commit/509da1411857f6e5a36d7f05f34d1f049fc30c5d))

## [0.7.41](https://github.com/GetStream/stream-node/compare/v0.7.40...v0.7.41) (2026-02-16)


### Features

* upgrade to api spec v129.24.0 ([#254](https://github.com/GetStream/stream-node/issues/254)) ([3bee1d9](https://github.com/GetStream/stream-node/commit/3bee1d93ddb56c09fd57a0045e66cdcc03e89fc9))

## [0.7.40](https://github.com/GetStream/stream-node/compare/v0.7.39...v0.7.40) (2026-02-03)


### Features

* Add parent_activity to activity for NotificationTarget ([#249](https://github.com/GetStream/stream-node/issues/249)) ([ac3dd69](https://github.com/GetStream/stream-node/commit/ac3dd69f8ccd3e4e34278a4e95b310d66dc0528c))

## [0.7.39](https://github.com/GetStream/stream-node/compare/v0.7.38...v0.7.39) (2026-02-03)


### Features

* add request field `run_activity_processors` to enable customer setting this when changing activity text/images ([#250](https://github.com/GetStream/stream-node/issues/250)) ([80f0126](https://github.com/GetStream/stream-node/commit/80f0126a3594774d6133449c36bb9a5605fe3402))

## [0.7.38](https://github.com/GetStream/stream-node/compare/v0.7.37...v0.7.38) (2026-01-29)


### Bug Fixes

* Feeds 1117 support restoring soft deleted activities ([#247](https://github.com/GetStream/stream-node/issues/247)) ([2221b65](https://github.com/GetStream/stream-node/commit/2221b65e2b20ab0814dfab0167a057eee2ed6de1))

## [0.7.37](https://github.com/GetStream/stream-node/compare/v0.7.36...v0.7.37) (2026-01-29)


### Features

* new endpoint for restoring soft deleted activities ([#245](https://github.com/GetStream/stream-node/issues/245)) ([fe6ff15](https://github.com/GetStream/stream-node/commit/fe6ff15fd4169e39c49b0ea70f68393687d1372e))

## [0.7.36](https://github.com/GetStream/stream-node/compare/v0.7.35...v0.7.36) (2026-01-23)


### Features

* [FEEDS-1039] handle deletion of mention noti activities when deleting activity ([#243](https://github.com/GetStream/stream-node/issues/243)) ([99ba5fe](https://github.com/GetStream/stream-node/commit/99ba5fe8540997cc1557a0b6c1cb5716f468affc))
* add edited_at field in comment response ([#242](https://github.com/GetStream/stream-node/issues/242)) ([313f521](https://github.com/GetStream/stream-node/commit/313f521c6ad07b81a298f1033dbf631fe9b72f3d))

## [0.7.35](https://github.com/GetStream/stream-node/compare/v0.7.34...v0.7.35) (2026-01-22)


### Features

* [FEEDS-1039] regenerate SDK ([#238](https://github.com/GetStream/stream-node/issues/238)) ([9d9cf0c](https://github.com/GetStream/stream-node/commit/9d9cf0cd627d6cf2e444588da75a1ef0ff6db81a))

## [0.7.34](https://github.com/GetStream/stream-node/compare/v0.7.33...v0.7.34) (2026-01-21)


### Features

* Add selector_source to activity for ranking ([#239](https://github.com/GetStream/stream-node/issues/239)) ([e9c2337](https://github.com/GetStream/stream-node/commit/e9c2337666b8f9d93337096f91814a74de6a0bc6))

## [0.7.33](https://github.com/GetStream/stream-node/compare/v0.7.32...v0.7.33) (2026-01-09)


### Bug Fixes

* update readme to test trusted publisher release flow ([fef0196](https://github.com/GetStream/stream-node/commit/fef019654632292d29bf67e4a388fa96cd2ce07f))

## [0.7.32](https://github.com/GetStream/stream-node/compare/v0.7.31...v0.7.32) (2025-12-26)


### Features

* Add notification_created when create_notification_activity is sent ([#233](https://github.com/GetStream/stream-node/issues/233)) ([1fabf4d](https://github.com/GetStream/stream-node/commit/1fabf4df2096fc79eb74aaa635ee5841b0f05646))

## [0.7.31](https://github.com/GetStream/stream-node/compare/v0.7.30...v0.7.31) (2025-12-26)


### Features

* Add attachments to update comment request ([#231](https://github.com/GetStream/stream-node/issues/231)) ([a30dbee](https://github.com/GetStream/stream-node/commit/a30dbeecc172f01df2daa690ac6a640154c364e1))

## [0.7.30](https://github.com/GetStream/stream-node/compare/v0.7.29...v0.7.30) (2025-12-23)


### Features

* return updated poll on cast/remove poll vote ([#229](https://github.com/GetStream/stream-node/issues/229)) ([bff522e](https://github.com/GetStream/stream-node/commit/bff522e2cdda0c0895f18aa7b1f9f9b81384835f))

## [0.7.29](https://github.com/GetStream/stream-node/compare/v0.7.28...v0.7.29) (2025-12-22)


### Features

* Feeds 963 expand updateable fields for feeds ([#227](https://github.com/GetStream/stream-node/issues/227)) ([f5161b7](https://github.com/GetStream/stream-node/commit/f5161b71fcdbaa5b9d2a24f1f30ef78e0843c66f))

## [0.7.28](https://github.com/GetStream/stream-node/compare/v0.7.27...v0.7.28) (2025-12-18)


### Bug Fixes

* change own_followings from opt_out to opt_in ([#225](https://github.com/GetStream/stream-node/issues/225)) ([511c7ab](https://github.com/GetStream/stream-node/commit/511c7ab79c8fb908bd65fb8428e3e17f36378b33))

## [0.7.27](https://github.com/GetStream/stream-node/compare/v0.7.26...v0.7.27) (2025-12-16)


### Features

* added new field `own_followings` ([#223](https://github.com/GetStream/stream-node/issues/223)) ([dd77a09](https://github.com/GetStream/stream-node/commit/dd77a09601ddb9ea083862d39b00c3126468692c))

## [0.7.26](https://github.com/GetStream/stream-node/compare/v0.7.25...v0.7.26) (2025-12-08)


### Features

* update to latest API spec, deprecate followBatch and unfollowBatch ([#221](https://github.com/GetStream/stream-node/issues/221)) ([691ec6b](https://github.com/GetStream/stream-node/commit/691ec6bc580090799cf7787e40deab1969822db0))

## [0.7.25](https://github.com/GetStream/stream-node/compare/v0.7.24...v0.7.25) (2025-12-05)


### Bug Fixes

* bump jsonwebtoken to 9.0.3 ([#219](https://github.com/GetStream/stream-node/issues/219)) ([c3fbe75](https://github.com/GetStream/stream-node/commit/c3fbe756c3d77855e074c7010ec98586e31f8192))

## [0.7.24](https://github.com/GetStream/stream-node/compare/v0.7.23...v0.7.24) (2025-12-02)


### Features

* New field params in activity selector config ([#217](https://github.com/GetStream/stream-node/issues/217)) ([29d4dee](https://github.com/GetStream/stream-node/commit/29d4dee8ff458a339196e247c72f1d35f4128c2b))

## [0.7.23](https://github.com/GetStream/stream-node/compare/v0.7.22...v0.7.23) (2025-12-02)


### Features

* added new field `params` to activity selector config ([#215](https://github.com/GetStream/stream-node/issues/215)) ([541c4cc](https://github.com/GetStream/stream-node/commit/541c4cc35ff47d35ef2a72277c015d5441b66234))

## [0.7.22](https://github.com/GetStream/stream-node/compare/v0.7.21...v0.7.22) (2025-11-27)


### Features

* update to latest API spec ([e0276e4](https://github.com/GetStream/stream-node/commit/e0276e47d7c88f75a6f4df7793d4bb72aecaa40e))

## [0.7.21](https://github.com/GetStream/stream-node/compare/v0.7.20...v0.7.21) (2025-11-19)


### Features

* Add url enrichment fields for activities and comments ([#210](https://github.com/GetStream/stream-node/issues/210)) ([4f6617a](https://github.com/GetStream/stream-node/commit/4f6617aac2e56622fe18a37f001f58783b7be794))

## [0.7.20](https://github.com/GetStream/stream-node/compare/v0.7.19...v0.7.20) (2025-11-14)


### Features

* ring individual members ([#105](https://github.com/GetStream/stream-node/issues/105)) ([04ac57e](https://github.com/GetStream/stream-node/commit/04ac57e014fc258829e5e6f58eacdc64c61d9c2a))

## [0.7.19](https://github.com/GetStream/stream-node/compare/v0.7.18...v0.7.19) (2025-11-11)


### Features

* [FEEDS-849] Feeds collections ([#204](https://github.com/GetStream/stream-node/issues/204)) ([28b7d92](https://github.com/GetStream/stream-node/commit/28b7d92d54725853d9c48c37ecccbe89d7ebeeb8))

## [0.7.18](https://github.com/GetStream/stream-node/compare/v0.7.17...v0.7.18) (2025-11-10)


### Features

* [FEEDS-947] add support for querying private activities ([#205](https://github.com/GetStream/stream-node/issues/205)) ([b3c2ddc](https://github.com/GetStream/stream-node/commit/b3c2ddc85686e15bee6bc97262fb1c3ee6e1dc17))

## [0.7.17](https://github.com/GetStream/stream-node/compare/v0.7.16...v0.7.17) (2025-10-30)


### Features

* [FEEDS-702] Gen new openapi spec to include the `restrict_replies` field ([#200](https://github.com/GetStream/stream-node/issues/200)) ([950bfb0](https://github.com/GetStream/stream-node/commit/950bfb0f1d818e876ec07550bbd654f672a2b059))

## [0.7.16](https://github.com/GetStream/stream-node/compare/v0.7.15...v0.7.16) (2025-10-30)


### Features

* update to latest open api spec ([#201](https://github.com/GetStream/stream-node/issues/201)) ([1b587e3](https://github.com/GetStream/stream-node/commit/1b587e3ad8f6cd29b14755de9ad07bbc27fe38d5))

## [0.7.15](https://github.com/GetStream/stream-node/compare/v0.7.14...v0.7.15) (2025-10-22)


### Bug Fixes

* [FEEDS-819]make user id mandatory in update comment ([#197](https://github.com/GetStream/stream-node/issues/197)) ([4d6479e](https://github.com/GetStream/stream-node/commit/4d6479e5f3832144948d15c9f76db58679d30194))

## [0.7.14](https://github.com/GetStream/stream-node/compare/v0.7.13...v0.7.14) (2025-10-22)


### Features

* update to API spec v198.27.2 ([#195](https://github.com/GetStream/stream-node/issues/195)) ([9c474de](https://github.com/GetStream/stream-node/commit/9c474de3ce2bc38539e5fb8e9733b8f114638818))

## [0.7.13](https://github.com/GetStream/stream-node/compare/v0.7.12...v0.7.13) (2025-10-21)


### Features

* regenerate API clients from OpenAPI specs and fix duplicate cutoff_time ([#191](https://github.com/GetStream/stream-node/issues/191)) ([8976b59](https://github.com/GetStream/stream-node/commit/8976b59bdf8fd7a6c997687a8f97571f884677cc))

## [0.7.12](https://github.com/GetStream/stream-node/compare/v0.7.11...v0.7.12) (2025-10-16)


### Bug Fixes

* cutoff time on req should be string ([#189](https://github.com/GetStream/stream-node/issues/189)) ([55ccb83](https://github.com/GetStream/stream-node/commit/55ccb83da0a65c9d95a831c9e9f82a4f838470af))

## [0.7.11](https://github.com/GetStream/stream-node/compare/v0.7.10...v0.7.11) (2025-10-14)


### Bug Fixes

* Feeds usage stats endpoint plus cutoff time ([#186](https://github.com/GetStream/stream-node/issues/186)) ([527f09a](https://github.com/GetStream/stream-node/commit/527f09a4a1ca0078cd6aa797085c8e04fe41d212))

## [0.7.10](https://github.com/GetStream/stream-node/compare/v0.7.9...v0.7.10) (2025-10-13)


### Features

* change cutoff_time in feed group/view request to be string, and on … ([#184](https://github.com/GetStream/stream-node/issues/184)) ([75f978a](https://github.com/GetStream/stream-node/commit/75f978a512f4e3f4794cd54e4c047e33fd83b847))

## [0.7.9](https://github.com/GetStream/stream-node/compare/v0.7.8...v0.7.9) (2025-10-10)


### Features

* [FEEDS-831] add support for soft deleted feed groups ([#182](https://github.com/GetStream/stream-node/issues/182)) ([006f170](https://github.com/GetStream/stream-node/commit/006f170d9c032c81139db2b03a5b8cb11d059572))

## [0.7.8](https://github.com/GetStream/stream-node/compare/v0.7.7...v0.7.8) (2025-10-10)


### Features

* Added individual activities array to stories feed updated event ([#180](https://github.com/GetStream/stream-node/issues/180)) ([db36a8e](https://github.com/GetStream/stream-node/commit/db36a8e9298da82d7e18a577eb79d7a00d62a803))

## [0.7.7](https://github.com/GetStream/stream-node/compare/v0.7.6...v0.7.7) (2025-10-09)


### Features

* [FEEDS-795] add updateFeedVisibility ([#178](https://github.com/GetStream/stream-node/issues/178)) ([735a934](https://github.com/GetStream/stream-node/commit/735a934701df4e4c4e5e05c1b3ab7786bfef8e7f))

## [0.7.6](https://github.com/GetStream/stream-node/compare/v0.7.5...v0.7.6) (2025-10-02)


### Bug Fixes

* rename addReaction method to addActivityReaction ([#176](https://github.com/GetStream/stream-node/issues/176)) ([69b9233](https://github.com/GetStream/stream-node/commit/69b9233cd0bcfa1351bfad0b13134e2662cc2585))

## [0.7.5](https://github.com/GetStream/stream-node/compare/v0.7.4...v0.7.5) (2025-10-02)


### Bug Fixes

* stories config ([#174](https://github.com/GetStream/stream-node/issues/174)) ([232d044](https://github.com/GetStream/stream-node/commit/232d0446cddd6cdc5f75347f34dd5555ff355887))

## [0.7.4](https://github.com/GetStream/stream-node/compare/v0.7.3...v0.7.4) (2025-10-02)


### Features

* stories feed implementation ([#170](https://github.com/GetStream/stream-node/issues/170)) ([ca75fb5](https://github.com/GetStream/stream-node/commit/ca75fb5706fe1ed49df6f21c921e67059612579d))


### Bug Fixes

* removed expiration from stories config ([#172](https://github.com/GetStream/stream-node/issues/172)) ([a30b855](https://github.com/GetStream/stream-node/commit/a30b855f37335396fd24ff53c99225b955abbc73))

## [0.7.3](https://github.com/GetStream/stream-node/compare/v0.7.2...v0.7.3) (2025-09-30)


### Features

* hifi audio support ([#167](https://github.com/GetStream/stream-node/issues/167)) ([e48f890](https://github.com/GetStream/stream-node/commit/e48f890aaeabeb601a32a80739897b1911e97ec5))

## [0.7.2](https://github.com/GetStream/stream-node/compare/v0.7.1...v0.7.2) (2025-09-30)


### Features

* add createSRTCredetials method to StreamCall ([#165](https://github.com/GetStream/stream-node/issues/165)) ([2a9d950](https://github.com/GetStream/stream-node/commit/2a9d950a2ef9b66f6fc7f0dd5e1a296f49328f5f))

## [0.7.1](https://github.com/GetStream/stream-node/compare/v0.7.0...v0.7.1) (2025-09-30)


### Features

* change cutoff_time in feed group/view request to be string, and on response to be time or omitted ([#161](https://github.com/GetStream/stream-node/issues/161)) ([c449e35](https://github.com/GetStream/stream-node/commit/c449e356d7d6ec0ff88762ce31d36dcffc9075f7))

## [0.7.0](https://github.com/GetStream/stream-node/compare/v0.6.7...v0.7.0) (2025-09-24)


### ⚠ BREAKING CHANGES

* [FEEDS-782] Move own_ to FeedResponse ([#159](https://github.com/GetStream/stream-node/issues/159))

### Features

* [FEEDS-782] Move own_ to FeedResponse ([#159](https://github.com/GetStream/stream-node/issues/159)) ([04129f9](https://github.com/GetStream/stream-node/commit/04129f9bc399b2824ed9c37271ac18822c98f999))

## [0.6.7](https://github.com/GetStream/stream-node/compare/v0.6.6...v0.6.7) (2025-09-16)


### Features

* [FEEDS-767] add feed_visibility methods ([#154](https://github.com/GetStream/stream-node/issues/154)) ([75586d3](https://github.com/GetStream/stream-node/commit/75586d3fea121a74018308456e0c9e45a09ccaf7))
* update to version 193.9.1 ([#151](https://github.com/GetStream/stream-node/issues/151)) ([cde1438](https://github.com/GetStream/stream-node/commit/cde14380153430ed060a49758d11eb9f7eb4d046))

## [0.6.6](https://github.com/GetStream/stream-node/compare/v0.6.5...v0.6.6) (2025-09-10)


### Features

* Added user_count_truncated ([#150](https://github.com/GetStream/stream-node/issues/150)) ([97a0c03](https://github.com/GetStream/stream-node/commit/97a0c038d29873aa889a30866c665f2bf4ae3898))

## [0.6.5](https://github.com/GetStream/stream-node/compare/v0.6.4...v0.6.5) (2025-09-04)


### Bug Fixes

* Add task id in delete feed response ([#148](https://github.com/GetStream/stream-node/issues/148)) ([aa1c5eb](https://github.com/GetStream/stream-node/commit/aa1c5eb9c3dbd7f0e5f2cbcbba16f90a42536c2e))

## [0.6.4](https://github.com/GetStream/stream-node/compare/v0.6.3...v0.6.4) (2025-09-03)


### Features

* add DeleteFeedTaskID in DeleteFeedResponse ([#146](https://github.com/GetStream/stream-node/issues/146)) ([ec9464f](https://github.com/GetStream/stream-node/commit/ec9464fa729acde5042d833e364246083d3f4eb2))

## [0.6.3](https://github.com/GetStream/stream-node/compare/v0.6.2...v0.6.3) (2025-09-01)


### Features

* [CHA-1153] adding channel message count ([#136](https://github.com/GetStream/stream-node/issues/136)) ([446d9e5](https://github.com/GetStream/stream-node/commit/446d9e5e08dea93b2a762417de048d6f799f2d21))
* update to api spec v191.7.0 ([#145](https://github.com/GetStream/stream-node/issues/145)) ([38c971f](https://github.com/GetStream/stream-node/commit/38c971fe4c4388c9b855d2d5bb1b6ebe6003aaaf))

## [0.6.2](https://github.com/GetStream/stream-node/compare/v0.6.1...v0.6.2) (2025-08-21)


### Features

* Kick user & upgrade to the latest OpenAPI ([#140](https://github.com/GetStream/stream-node/issues/140)) ([9dfe81f](https://github.com/GetStream/stream-node/commit/9dfe81f9c733cb66346c97053fe6e86ab90e0c05))

## [0.6.1](https://github.com/GetStream/stream-node/compare/v0.6.0...v0.6.1) (2025-08-19)


### Features

* add membership level in FeedMemberResponse ([#137](https://github.com/GetStream/stream-node/issues/137)) ([db7aa1e](https://github.com/GetStream/stream-node/commit/db7aa1e9fe06108de73f12db969360541096d879))


### Bug Fixes

* extend openai-realtime-api version range ([#138](https://github.com/GetStream/stream-node/issues/138)) ([bc65845](https://github.com/GetStream/stream-node/commit/bc6584524386f4a35ec39379548dd99ae1cbcd35))

## [0.6.0](https://github.com/GetStream/stream-node/compare/v0.5.1...v0.6.0) (2025-08-18)


### ⚠ BREAKING CHANGES

* API naming review ([#130](https://github.com/GetStream/stream-node/issues/130))

### Features

* add method and request/response for new endpoint ([#126](https://github.com/GetStream/stream-node/issues/126)) ([40a65d2](https://github.com/GetStream/stream-node/commit/40a65d2b349fb2d1b38d0ae01a7281ec7b626d1a))
* API naming review ([#130](https://github.com/GetStream/stream-node/issues/130)) ([d15d50f](https://github.com/GetStream/stream-node/commit/d15d50f0114a087c33790c38e49b7edff853f3ac))
* new endpoint GetOrCreateFeedGroup ([#127](https://github.com/GetStream/stream-node/issues/127)) ([7c58c64](https://github.com/GetStream/stream-node/commit/7c58c648ce8d33eb3446e49ceb7f23ae3f32c824))

## [0.5.1](https://github.com/GetStream/stream-node/compare/v0.5.0...v0.5.1) (2025-07-25)


### Features

* No timeout for fileuploads ([#124](https://github.com/GetStream/stream-node/issues/124)) ([6bad4f0](https://github.com/GetStream/stream-node/commit/6bad4f084b459804899ffb6adbf740302a33d607))

## [0.5.0](https://github.com/GetStream/stream-node/compare/v0.4.26...v0.5.0) (2025-07-17)


### ⚠ BREAKING CHANGES

* add support for feeds v3 API ([#118](https://github.com/GetStream/stream-node/issues/118))

### Features

* add support for feeds v3 API ([#118](https://github.com/GetStream/stream-node/issues/118)) ([aa43a6b](https://github.com/GetStream/stream-node/commit/aa43a6b2666c81bff23ee0113c91f61568e5ccc2))

## [0.4.26](https://github.com/GetStream/stream-node/compare/v0.4.25...v0.4.26) (2025-07-16)

### Features

- Update to API spec 186.1.0 ([#120](https://github.com/GetStream/stream-node/issues/120)) ([e1d1f88](https://github.com/GetStream/stream-node/commit/e1d1f88d823f71d6386a1791e285bdbee2cbfb54))

## [0.4.25](https://github.com/GetStream/stream-node/compare/v0.4.24...v0.4.25) (2025-06-24)

### Features

- Update to API spec v179.7.0 ([#113](https://github.com/GetStream/stream-node/issues/113)) ([898ee9e](https://github.com/GetStream/stream-node/commit/898ee9e692b85075e60147835ff43de3f1179587))

## [0.4.24](https://github.com/GetStream/stream-node/compare/v0.4.23...v0.4.24) (2025-05-06)

### Features

- empty commit to trigger release ([c0890a8](https://github.com/GetStream/stream-node/commit/c0890a8d8b7adc96d4d81717220159321e924480))

## [0.4.23](https://github.com/GetStream/stream-node/compare/v0.4.22...v0.4.23) (2025-04-30)

### Features

- update to v171.1.7 ([#107](https://github.com/GetStream/stream-node/issues/107)) ([dd442f0](https://github.com/GetStream/stream-node/commit/dd442f0e6b9acc465781cb748e5c5a03dd51624c))

## [0.4.22](https://github.com/GetStream/stream-node/compare/v0.4.21...v0.4.22) (2025-04-09)

### Bug Fixes

- handle missing optional dependency in declarations ([#103](https://github.com/GetStream/stream-node/issues/103)) ([eb271c5](https://github.com/GetStream/stream-node/commit/eb271c5f3bfb6002d341323af25beabd15516ef2))

## [0.4.21](https://github.com/GetStream/stream-node/compare/v0.4.20...v0.4.21) (2025-04-08)

### Bug Fixes

- remove undici dependency ([#101](https://github.com/GetStream/stream-node/issues/101)) ([c943be1](https://github.com/GetStream/stream-node/commit/c943be1b2871b2b010dd4b29d690c46ecacda23b))

## [0.4.20](https://github.com/GetStream/stream-node/compare/v0.4.19...v0.4.20) (2025-04-07)

### Features

- set max connections to 100, allow integrators to configure Fetch API ([#98](https://github.com/GetStream/stream-node/issues/98)) ([b044b59](https://github.com/GetStream/stream-node/commit/b044b599867a69b33b3aa9d989d1c1e3277dc92f))

## [0.4.19](https://github.com/GetStream/stream-node/compare/v0.4.18...v0.4.19) (2025-03-17)

### Features

- update to API spec v163.0.0 ([#96](https://github.com/GetStream/stream-node/issues/96)) ([dcdfea8](https://github.com/GetStream/stream-node/commit/dcdfea8cfbf83b0ef3426426909c844424f682ab))

## [0.4.18](https://github.com/GetStream/stream-node/compare/v0.4.17...v0.4.18) (2025-03-10)

### Bug Fixes

- support realtime AI model overrides ([#94](https://github.com/GetStream/stream-node/issues/94)) ([1071f75](https://github.com/GetStream/stream-node/commit/1071f75aaf7ffb029f8c3c4c06465e81abf341d6))

## [0.4.17](https://github.com/GetStream/stream-node/compare/v0.4.16...v0.4.17) (2025-03-06)

### Bug Fixes

- use an exact version of @stream-io/openai-realtime-api ([#92](https://github.com/GetStream/stream-node/issues/92)) ([d6f0419](https://github.com/GetStream/stream-node/commit/d6f0419f924bfdadbb44d2b12b44a664bb4b39a6))

## [0.4.16](https://github.com/GetStream/stream-node/compare/v0.4.15...v0.4.16) (2025-02-25)

### Bug Fixes

- update changelog ([#89](https://github.com/GetStream/stream-node/issues/89)) ([1b46c91](https://github.com/GetStream/stream-node/commit/1b46c919ccc5a98414ca441b833020743217e95d))

## [0.4.15](https://github.com/GetStream/stream-node/compare/v0.4.14...v0.4.15) (2025-02-25)

### Features

- update to API spec 157.6.2 ([#87](https://github.com/GetStream/stream-node/issues/87)) ([92cdde4](https://github.com/GetStream/stream-node/commit/92cdde47ca016f70816eb363d8d6123f254b5411))

`start_rtmp_broadcasts` option is removed from `goLive` call (it didn't do anything, so it's safe to remove)

`client.chat.getExportChannelsStatus` is removed, you can use the `client.getTask` instead, or the new `export.channels.success` and `export.channels.error` Webhook events

## [0.4.14](https://github.com/GetStream/stream-node/compare/v0.4.13...v0.4.14) (2025-02-18)

### Features

- add a method to connect OpenAI agent to call ([#82](https://github.com/GetStream/stream-node/issues/82)) ([b9fc11f](https://github.com/GetStream/stream-node/commit/b9fc11f7a485d41917314dd4dd9a309475fb4b58))

## [0.4.13](https://github.com/GetStream/stream-node/compare/v0.4.12...v0.4.13) (2025-02-10)

### Features

- update to API version 155.0.0 ([#83](https://github.com/GetStream/stream-node/issues/83)) ([04a176a](https://github.com/GetStream/stream-node/commit/04a176a68e8239f89a03aff4cfe209af66902c7c))

## [0.4.12](https://github.com/GetStream/stream-node/compare/v0.4.11...v0.4.12) (2025-02-03)

### Features

- update to api spec v151.0.1 ([#80](https://github.com/GetStream/stream-node/issues/80)) ([73efff2](https://github.com/GetStream/stream-node/commit/73efff2debf78dc95dde4e91b8de3ed0b264dadd))

## [0.4.11](https://github.com/GetStream/stream-node/compare/v0.4.10...v0.4.11) (2025-01-27)

### Features

- update to api spec v147.3.0 ([#78](https://github.com/GetStream/stream-node/issues/78)) ([147bddb](https://github.com/GetStream/stream-node/commit/147bddb7aaee2981cf808c79b702c7682115eecb))

## [0.4.10](https://github.com/GetStream/stream-node/compare/v0.4.9...v0.4.10) (2025-01-22)

### Features

- [VID-300] Query user feedback API endpoint ([#75](https://github.com/GetStream/stream-node/issues/75)) ([71815d6](https://github.com/GetStream/stream-node/commit/71815d6acb7099d8bce91ece4db860003d20d836))

## [0.4.9](https://github.com/GetStream/stream-node/compare/v0.4.8...v0.4.9) (2025-01-14)

### Features

- update to API version 142.7.0 ([#73](https://github.com/GetStream/stream-node/issues/73)) ([d38b43d](https://github.com/GetStream/stream-node/commit/d38b43dac51fe61087d542a62c43fc6bd6864f92))

## [0.4.8](https://github.com/GetStream/stream-node/compare/v0.4.7...v0.4.8) (2025-01-10)

### Features

- Stable video-stats API: Get call report ([#71](https://github.com/GetStream/stream-node/issues/71)) ([16d5e4f](https://github.com/GetStream/stream-node/commit/16d5e4f62081312a8f60a374a52cfa25241ef4f6))

## [0.4.7](https://github.com/GetStream/stream-node/compare/v0.4.6...v0.4.7) (2025-01-07)

### Features

- update to API version 142.4.0 ([#69](https://github.com/GetStream/stream-node/issues/69)) ([c1a0d02](https://github.com/GetStream/stream-node/commit/c1a0d02b13581379875a7f8c5428ba9edad09d88))

## [0.4.6](https://github.com/GetStream/stream-node/compare/v0.4.5...v0.4.6) (2024-12-30)

### Features

- add closed caption endpoints ([#67](https://github.com/GetStream/stream-node/issues/67)) ([c1820f2](https://github.com/GetStream/stream-node/commit/c1820f20be4ab5969bb17a04fbf5ae417b40e846))

## [0.4.5](https://github.com/GetStream/stream-node/compare/v0.4.4...v0.4.5) (2024-12-06)

### Features

- update open api to latest version ([#65](https://github.com/GetStream/stream-node/issues/65)) ([8393378](https://github.com/GetStream/stream-node/commit/8393378dbd47985a88dcf1247a05d975696a39ed))

## [0.4.4](https://github.com/GetStream/stream-node/compare/v0.4.3...v0.4.4) (2024-10-02)

### Bug Fixes

- node js esm module import ([#61](https://github.com/GetStream/stream-node/issues/61)) ([3a0d9a6](https://github.com/GetStream/stream-node/commit/3a0d9a61679e249f765912a92613db65963d40da))

## [0.4.3](https://github.com/GetStream/stream-node/compare/v0.4.2...v0.4.3) (2024-09-18)

### Features

- update to api version 131.1.1 ([#58](https://github.com/GetStream/stream-node/issues/58)) ([6e84e26](https://github.com/GetStream/stream-node/commit/6e84e26ab9ac6c5d0134b80add189976a1914168))

## [0.4.2](https://github.com/GetStream/stream-node/compare/v0.4.1...v0.4.2) (2024-09-17)

### Bug Fixes

- parse non-JSON response objects correctly ([#56](https://github.com/GetStream/stream-node/issues/56)) ([232f240](https://github.com/GetStream/stream-node/commit/232f2403899cd95621a47ef021b198f560b5d036))

## [0.4.1](https://github.com/GetStream/stream-node/compare/v0.4.0...v0.4.1) (2024-09-09)

### Features

- RTMP broadcasts list endpoint ([#53](https://github.com/GetStream/stream-node/issues/53)) ([8851dab](https://github.com/GetStream/stream-node/commit/8851dab3f5afd6f6739518b4d38c1baeeb5c79a9))

## [0.4.0](https://github.com/GetStream/stream-node/compare/v0.3.1...v0.4.0) (2024-08-30)

### ⚠ BREAKING CHANGES

- use unified API spec, and go generator ([#39](https://github.com/GetStream/stream-node/issues/39))

### Features

- use unified API spec, and go generator ([#39](https://github.com/GetStream/stream-node/issues/39)) ([1bba83d](https://github.com/GetStream/stream-node/commit/1bba83dd3f5536c4989c4d566c1969bce3b29423))

## [0.3.1](https://github.com/GetStream/stream-node/compare/v0.3.0...v0.3.1) (2024-08-28)

### Bug Fixes

- support modern esm and types resolution ([#48](https://github.com/GetStream/stream-node/issues/48)) ([78e3c9f](https://github.com/GetStream/stream-node/commit/78e3c9f01e907d680e9db4dc802d8fbc0ac4bde6))

## [0.3.0](https://github.com/GetStream/stream-node/compare/v0.2.6...v0.3.0) (2024-06-28)

### ⚠ BREAKING CHANGES

- update to latest open api ([#42](https://github.com/GetStream/stream-node/issues/42))

### Features

- update to latest open api ([#42](https://github.com/GetStream/stream-node/issues/42)) ([73df541](https://github.com/GetStream/stream-node/commit/73df541301e383cf2fc38538f2d588a07537688a))

## [0.2.6](https://github.com/GetStream/stream-node/compare/v0.2.5...v0.2.6) (2024-06-20)

### Features

- implement delete call endpoint ([#45](https://github.com/GetStream/stream-node/issues/45)) ([96884a3](https://github.com/GetStream/stream-node/commit/96884a3ec4da1901dd9f135d6c7ab0111851d5d1))

## [0.2.5](https://github.com/GetStream/stream-node/compare/v0.2.4...v0.2.5) (2024-06-04)

### Features

- session timers ([#43](https://github.com/GetStream/stream-node/issues/43)) ([68d8c0d](https://github.com/GetStream/stream-node/commit/68d8c0d1348fc12ccca07446ac69606b01f859d9))

## [0.2.4](https://github.com/GetStream/stream-node/compare/v0.2.3...v0.2.4) (2024-05-30)

### Bug Fixes

- iat can be in the future ([#40](https://github.com/GetStream/stream-node/issues/40)) ([483d4c4](https://github.com/GetStream/stream-node/commit/483d4c4b01e313520a872fb91d906b2d8144b581))

## [0.2.3](https://github.com/GetStream/stream-node/compare/v0.2.2...v0.2.3) (2024-05-23)

### Features

- add call stats query endpoints ([#37](https://github.com/GetStream/stream-node/issues/37)) ([f2c3ec9](https://github.com/GetStream/stream-node/commit/f2c3ec981bc42c4741cf23cffe571eef68b345af))

## [0.2.2](https://github.com/GetStream/stream-node/compare/v0.2.1...v0.2.2) (2024-05-21)

### Features

- add option to provide role for call token ([#35](https://github.com/GetStream/stream-node/issues/35)) ([befe685](https://github.com/GetStream/stream-node/commit/befe68549f9e5fc4c43d63377098de57b39ca1c4))

## [0.2.1](https://github.com/GetStream/stream-node/compare/v0.2.0...v0.2.1) (2024-05-15)

### Bug Fixes

- custom event signature ([#32](https://github.com/GetStream/stream-node/issues/32)) ([5e02b9b](https://github.com/GetStream/stream-node/commit/5e02b9bb333c5f7fa2a171e60a02ce997091c2ad))

## [0.2.0](https://github.com/GetStream/stream-node/compare/v0.1.13...v0.2.0) (2024-05-14)

### ⚠ BREAKING CHANGES

- upgrade to API v113.0.0 ([#28](https://github.com/GetStream/stream-node/issues/28))

### Features

- delete recording and transcription methods ([#30](https://github.com/GetStream/stream-node/issues/30)) ([beb89ac](https://github.com/GetStream/stream-node/commit/beb89ac2f4470e0255b4a8c99cc5e1f5e9bb27d8))
- upgrade to API v113.0.0 ([#28](https://github.com/GetStream/stream-node/issues/28)) ([cc0d00d](https://github.com/GetStream/stream-node/commit/cc0d00ddfa18eaa01907310382cbce125655f586))

## [0.1.13](https://github.com/GetStream/stream-node/compare/v0.1.12...v0.1.13) (2024-03-26)

### Features

- listTranscriptions API ([#24](https://github.com/GetStream/stream-node/issues/24)) ([a170fd6](https://github.com/GetStream/stream-node/commit/a170fd6133b1fbeb01ba27987ffb8b50dd2c95fc))

## [0.1.12](https://github.com/GetStream/stream-node/compare/v0.1.11...v0.1.12) (2024-03-08)

### Features

- update video to api v100.4.3 ([#22](https://github.com/GetStream/stream-node/issues/22)) ([2424b2d](https://github.com/GetStream/stream-node/commit/2424b2db10353dc46cd9c78c543666732228d5c7))

### Bug Fixes

- basePath not stored properly ([#20](https://github.com/GetStream/stream-node/issues/20)) ([3221ba0](https://github.com/GetStream/stream-node/commit/3221ba0ec1fe0bf002c6cf21794f23f1d6a818fd))

## [0.1.11](https://github.com/GetStream/stream-node/compare/v0.1.10...v0.1.11) (2024-02-29)

### Bug Fixes

- add missing dependencies ([#18](https://github.com/GetStream/stream-node/issues/18)) ([5a1a75b](https://github.com/GetStream/stream-node/commit/5a1a75b8125be825788f3f520f29ac1d6024b2b7))
- persist [@ts-expect-error](https://github.com/ts-expect-error) comments in typing files ([#16](https://github.com/GetStream/stream-node/issues/16)) ([b1d3051](https://github.com/GetStream/stream-node/commit/b1d3051d8146031f7cb6b5f88bc07ee5a916d921))

## [0.1.10](https://github.com/GetStream/stream-node/compare/v0.1.9...v0.1.10) (2024-02-12)

### Features

- add verifyWebhook method ([#12](https://github.com/GetStream/stream-node/issues/12)) ([e79f53c](https://github.com/GetStream/stream-node/commit/e79f53cdbed202428a99b5a0cf7df6baf200333c))
- update open api and implement external storage endpoints ([#15](https://github.com/GetStream/stream-node/issues/15)) ([fcd75e0](https://github.com/GetStream/stream-node/commit/fcd75e06d7a1c55021dc2ee47e12415e5b18a1b5))

## [0.1.9](https://github.com/GetStream/stream-node/compare/v0.1.8...v0.1.9) (2023-12-01)

### Features

- update open api ([#10](https://github.com/GetStream/stream-node/issues/10)) ([05fbbf6](https://github.com/GetStream/stream-node/commit/05fbbf667039079b97f04ffef850bf624256fb09))

## [0.1.8](https://github.com/GetStream/stream-node/compare/v0.1.7...v0.1.8) (2023-12-01)

### Features

- Update open api ([4c461e7](https://github.com/GetStream/stream-node/commit/4c461e7e0d46a5c3c214d31934ac4ebc8b2a4ede))
