# Graph Report - console  (2026-12-03)

## Corpus Check
- 580 files · ~272,125 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 5, .example 4, .mdc 3)

## Summary
- 3648 nodes · 11666 edges · 123 communities (119 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 251 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3352b821`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notifications-page.tsx
- dashboard-page.tsx
- client.ts
- create-word.ts
- word-form-blocks.tsx
- router.tsx
- formatDateTime
- use-campaigns.ts
- create-word-page.tsx
- describe-suggestion-changes.ts
- useCursorList
- search-miss-api.ts
- antd
- places-page.tsx
- web-analytics.ts
- comments-page.tsx
- layanan-api.ts
- TrendChart
- use-cashflow.ts
- contribution-review-panel.tsx
- users-page.tsx
- vote-admin-api.ts
- import-words-drawer.tsx
- audit-changes-cell.tsx
- audio-capture-ui.tsx
- application/correct-contribution.ts
- discussion-detail-page.tsx
- wa-api.ts
- mobile-tab.tsx
- word-groups-page.tsx
- normalize-word-detail.ts
- word-api.ts
- compilerOptions
- kbbi-definition-picker-modal.tsx
- comment-api.ts
- package.json
- announcement-api.ts
- @tanstack/react-query
- usaha-page.tsx
- word-report-detail-page.tsx
- map-picker.tsx
- place-categories-page.tsx
- date-range.ts
- parse-import-csv.ts
- compilerOptions
- console-layout.tsx
- comment-blocklist-page.tsx
- karya-api.ts
- error.ts
- session.ts
- community-page.tsx
- regions-page.tsx
- verifier-application-api.ts
- normalizeError
- encyclopedia-api.ts
- devDependencies
- contribution.ts
- cashflow-dialogs.tsx
- place-drawer.tsx
- events-page.tsx
- bug-report-api.ts
- import-sheet.tsx
- ColdHostGate
- system-email-page.tsx
- client
- achievements-page.tsx
- cashflow.ts
- use-category-crud.ts
- lemma-merges-page.tsx
- system-database-page.tsx
- use-culinary.ts
- word-vote-count.tsx
- culinary-moderation-api.ts
- use-public-profile.ts
- dependencies
- scripts
- SambasKu Admin
- baleho-page.tsx
- word-of-day-manage-page.tsx
- culinary-api.ts
- culinary-proposal-drawer.tsx
- word-detail-page.tsx
- pantun-reports-page.tsx
- culinary-categories-page.tsx
- pantun-moderation-page.tsx
- import-attribution-fields.tsx
- mobile-release-page.tsx
- PlaceViewsPage
- encyclopedia-page.tsx
- content-reports-page.tsx
- culinary-page.tsx
- jinye-reports-page.tsx
- MemoryStorage
- jwt.test.ts
- vite.config.ts
- profile-covers-page.tsx
- blocklist-api.ts
- word-views-mappers.ts
- change-password-form.tsx
- tsconfig.json
- stickers-page.tsx
- usaha-api.ts
- word-images-field.tsx
- transaksi-tab.tsx
- jinye-moderation-page.tsx
- translations-page.tsx
- usaha-categories-page.tsx
- usaha-contribution-api.ts
- top-users-tab.tsx
- supabase-health-api.ts
- api-host-switcher.tsx
- article-drawer.tsx
- usaha-moderation-api.ts
- usaha-drawer.tsx
- system-whatsapp-page.tsx
- word-suggestion-api.ts
- encyclopedia-categories-page.tsx
- periksa-kata-stats-api.ts
- main.tsx
- use-culinary-views.ts
- use-usaha-views.ts
- engines

## God Nodes (most connected - your core abstractions)
1. `normalizeError()` - 249 edges
2. `antd` - 190 edges
3. `PageHeader()` - 173 edges
4. `react` - 163 edges
5. `useAuth()` - 144 edges
6. `formatDateTime()` - 137 edges
7. `@tanstack/react-query` - 132 edges
8. `@ant-design/icons` - 121 edges
9. `client` - 87 edges
10. `DataTable()` - 69 edges

## Surprising Connections (you probably didn't know these)
- `FcmTrendChart()` --calls--> `formatYmd()`  [EXTRACTED]
  src/features/fcm-analytics/presentation/components/fcm-trend-chart.tsx → console/src/features/web-analytics/domain/date-range.ts
- `TopUsersTab()` --indirect_call--> `fmtInt()`  [INFERRED]
  console/src/features/app-engagement/presentation/top-users-tab.tsx → console/src/features/fcm-analytics/presentation/components/format.ts
- `useCashflowSummary()` --indirect_call--> `getSummaryRequest()`  [INFERRED]
  console/src/features/cashflow/application/use-cashflow.ts → console/src/features/cashflow/infrastructure/cashflow-api.ts
- `useCashflowLoans()` --indirect_call--> `listLoansRequest()`  [INFERRED]
  console/src/features/cashflow/application/use-cashflow.ts → console/src/features/cashflow/infrastructure/cashflow-api.ts
- `useCashflowPengingat()` --indirect_call--> `listPengingatRequest()`  [INFERRED]
  console/src/features/cashflow/application/use-cashflow.ts → console/src/features/cashflow/infrastructure/cashflow-api.ts

## Import Cycles
- None detected.

## Communities (123 total, 4 thin omitted)

### Community 0 - "notifications-page.tsx"
Cohesion: 0.08
Nodes (42): APP_ENGAGEMENT_SECTION_LABELS, APP_ENGAGEMENT_SECTIONS, AppEngagementSection, daysFromTrafficRange(), FCM_SECTION_LABELS, FCM_SECTIONS, FcmDelivery, FcmEngagement (+34 more)

### Community 1 - "dashboard-page.tsx"
Cohesion: 0.06
Nodes (58): ensureDailyActivityLast30Days(), normalizeDashboardStats(), shiftCalendarDate(), wibDateString(), buildTodayVsYesterday(), formatDelta(), METRICS, TodayMetricKey (+50 more)

### Community 2 - "client.ts"
Cohesion: 0.08
Nodes (39): applyActiveTier(), authClient, BASE_CONFIG, OnAuthExpiredHandler, refreshTokenRequest(), RefreshTokenResult, releaseCold(), RetryableRequestConfig (+31 more)

### Community 3 - "create-word.ts"
Cohesion: 0.06
Nodes (55): buildCreateWordBody(), buildExample(), buildImages(), buildInlineWord(), buildMeaningOverride(), buildMeanings(), buildPronunciation(), buildVariants() (+47 more)

### Community 4 - "word-form-blocks.tsx"
Cohesion: 0.06
Nodes (53): DefaultLanguageIds, mergeAudiosForExamples(), isPlaceholder(), swapMeaningTexts(), PendingExampleAudioDraft, UploadPendingAudiosResult, useDeletePronunciationAudio(), useUploadPronunciationAudio() (+45 more)

### Community 5 - "router.tsx"
Cohesion: 0.02
Nodes (95): abuseLegacyRoute, abuseRoute, achievementsRoute, announcementsRoute, auditLogsRoute, balehoRoute, baseLayoutRoute, bugReportsRoute (+87 more)

### Community 6 - "formatDateTime"
Cohesion: 0.05
Nodes (77): @tanstack/react-table, formatEpoch(), platformLabel(), BugReportsPage(), columnHelper, STATUS_TABS, StatusTab, useCulinaryClaims() (+69 more)

### Community 7 - "use-campaigns.ts"
Cohesion: 0.05
Nodes (86): docsKey(), settingsKey, useLegalDocuments(), useLegalMutations(), useLegalSettings(), AppSettingItem, AppSettingType, LegalDocument (+78 more)

### Community 8 - "create-word-page.tsx"
Cohesion: 0.12
Nodes (44): useDialectLabel(), CorrectContributionDrawer(), CorrectExampleForm(), CorrectMeaningForm(), CorrectPronunciationForm(), CorrectWordAudioForm(), CorrectWordForm(), CorrectWordImageForm() (+36 more)

### Community 9 - "describe-suggestion-changes.ts"
Cohesion: 0.08
Nodes (51): useWordSuggestionList(), asRecord(), describeExample(), describeMeaning(), describePronunciation(), describeSuggestionChanges(), DescribeSuggestionInput, joinTexts() (+43 more)

### Community 10 - "useCursorList"
Cohesion: 0.07
Nodes (65): AnonAbuseFilters, useAnonAbuseEvents(), useAnonMutes(), useLiftAnonMute(), useLiftUserMute(), UserAbuseFilters, useUserAbuseEvents(), useUserAbuseHistory() (+57 more)

### Community 11 - "search-miss-api.ts"
Cohesion: 0.09
Nodes (35): TopSearchMissesPanelProps, normalizeSearchMissListItem(), useBulkDismissSearchMiss(), useDismissSearchMiss(), ResolveSearchMissVariables, useResolveSearchMiss(), useSearchMissList(), UseSearchMissListArgs (+27 more)

### Community 12 - "antd"
Cohesion: 0.08
Nodes (53): @ant-design/icons, antd, react, AuditFilters, AuditLogsPage(), columnHelper, shortUlid(), FormValues (+45 more)

### Community 13 - "places-page.tsx"
Cohesion: 0.14
Nodes (30): useCreatePlace(), useDeletePlace(), usePlaceList(), usePlaceViews(), usePlaceViewsReport(), useUpdatePlace(), Place, createPlaceRequest() (+22 more)

### Community 14 - "web-analytics.ts"
Cohesion: 0.09
Nodes (59): describeRequestError(), ProviderView, resolveProviderView(), useWebAnalytics(), BreakdownRow, CHANNEL_LABELS, ChannelRow, DateRangeWire (+51 more)

### Community 15 - "comments-page.tsx"
Cohesion: 0.11
Nodes (24): @tanstack/react-router, censorCommentImageRequest(), columnHelper, CommentsPage(), TabKey, useTopPendingContributions(), ENTITY_TYPE_LABELS, titleFor() (+16 more)

### Community 16 - "layanan-api.ts"
Cohesion: 0.07
Nodes (55): fillTrendDays(), LayananViewsKpis, toLayananViewsKpis(), createLayananCategoryItemRequest(), deleteLayananCategoryItemRequest(), LAYANAN_CATEGORY_ICON_OPTIONS, LayananCategoryInput, LayananCategoryItem (+47 more)

### Community 17 - "TrendChart"
Cohesion: 0.08
Nodes (55): @ant-design/plots, describePlayRequestError(), PlayView, resolvePlayView(), usePlayAnalytics(), DateRangeWire, PLAY_SECTION_LABELS, PLAY_SECTIONS (+47 more)

### Community 18 - "use-cashflow.ts"
Cohesion: 0.07
Nodes (57): KEY, useBatalkan(), useBayarKewajiban(), useCashflowKewajiban(), useCashflowLampiran(), useCashflowMutation(), useCatatKeluar(), useCatatMasuk() (+49 more)

### Community 19 - "contribution-review-panel.tsx"
Cohesion: 0.18
Nodes (14): adjacentPendingId(), nextPendingId(), ReviewCommitInput, CONTRIBUTION_STATUS_LABELS, WordImageView, DEFAULT_REJECT_REASON_PRESET, REJECT_REASON_PRESET_IDS, REJECT_REASON_PRESETS (+6 more)

### Community 20 - "users-page.tsx"
Cohesion: 0.06
Nodes (70): key, systemKey, useLeaderboardExclusionMutations(), useLeaderboardExclusions(), useLeaderboardSystemExclusionMutations(), useLeaderboardSystemUsers(), addLeaderboardExclusion(), LeaderboardExclusionMutationWire (+62 more)

### Community 21 - "vote-admin-api.ts"
Cohesion: 0.14
Nodes (24): useAdminVoteList(), UseAdminVoteListArgs, useDeleteAdminVote(), ResetTargetVotesArgs, useResetTargetVotes(), useTopTargetVotes(), normalizeAdminTopTarget(), normalizeAdminVoteListItem() (+16 more)

### Community 22 - "import-words-drawer.tsx"
Cohesion: 0.14
Nodes (26): importWordsRequest(), saveWordImportSessionRequest(), activeMeanings(), applyResultCounters(), blankRows(), clearImportMarks(), emptyCounters(), emptyMeaning() (+18 more)

### Community 23 - "audit-changes-cell.tsx"
Cohesion: 0.18
Nodes (16): useAuditLogList(), AuditChange, diffChanges(), formatValue(), stableStringify(), AUDIT_ACTION_TAG_COLOR, AUDIT_ACTIONS, AuditLogListItem (+8 more)

### Community 24 - "audio-capture-ui.tsx"
Cohesion: 0.11
Nodes (33): audioBufferToWavBlob(), decodeAudioBlob(), detectSpeechBounds(), extractWaveformPeaks(), sliceAudioBuffer(), SpeechBounds, trimAudioBlob(), TrimAudioResult (+25 more)

### Community 25 - "application/correct-contribution.ts"
Cohesion: 0.13
Nodes (28): buildCorrectContribution(), buildCorrectExampleBody(), buildCorrectMeaningBody(), buildCorrectPronunciationBody(), buildCorrectWordAudioBody(), buildCorrectWordBody(), buildCorrectWordImageBody(), CorrectDecisionExtra (+20 more)

### Community 26 - "discussion-detail-page.tsx"
Cohesion: 0.10
Nodes (39): useDiscussionDetail(), useDiscussionList(), invalidateAll(), useApproveDiscussion(), usePinDiscussionReply(), useRejectDiscussion(), useTakedownDiscussion(), useTakedownDiscussionReply() (+31 more)

### Community 27 - "wa-api.ts"
Cohesion: 0.24
Nodes (14): useWaLogs(), useWaMutations(), WaLog, WaTemplate, WaTemplateParam, WaTestSendResult, WaUsage, createWaTemplateRequest() (+6 more)

### Community 28 - "mobile-tab.tsx"
Cohesion: 0.12
Nodes (39): InternalStatsTab(), pct(), describeFcmRequestError(), FcmView, resolveFcmView(), useFcmAnalytics(), DateRangeWire, DeliveryTab() (+31 more)

### Community 29 - "word-groups-page.tsx"
Cohesion: 0.13
Nodes (32): KEY, useAddWordGroupMember(), useAllWordGroups(), useCreateWordGroup(), useDeleteWordGroup(), usePickWords(), useRemoveWordGroupMember(), useUpdateWordGroup() (+24 more)

### Community 30 - "normalize-word-detail.ts"
Cohesion: 0.18
Nodes (19): audio(), enumOr(), example(), intOr(), intOrNull(), meaning(), normalizeWordDetail(), record() (+11 more)

### Community 31 - "word-api.ts"
Cohesion: 0.05
Nodes (62): useBulkWordsAction(), useApplyCommaSplit(), useCommaSplits(), useMarkCommaLiteral(), useCreateWord(), useDeleteWord(), useDuplicateWordGroups(), useMergeDuplicateWords() (+54 more)

### Community 32 - "compilerOptions"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection, moduleResolution (+15 more)

### Community 33 - "kbbi-definition-picker-modal.tsx"
Cohesion: 0.32
Nodes (8): useLookupLemmaDefinition(), LemmaDefinitionEntry, LemmaDefinitionLookupResult, LemmaDefinitionSense, LemmaDefinitionSuggestion, lookupLemmaDefinitionRequest(), KbbiDefinitionPickerModalProps, KbbiPickerBody()

### Community 34 - "comment-api.ts"
Cohesion: 0.09
Nodes (39): useApproveCommentImage(), useCommentList(), UseCommentListArgs, useLatestComments(), useRejectCommentImage(), useTakedownComment(), useUncensorComment(), useWordComments() (+31 more)

### Community 35 - "package.json"
Cohesion: 0.11
Nodes (21): description, name, private, type, version, antd-img-crop, eslint, eslint-config-prettier (+13 more)

### Community 36 - "announcement-api.ts"
Cohesion: 0.19
Nodes (18): useAnnouncementList(), useCreateAnnouncement(), useDeleteAnnouncement(), useUpdateAnnouncement(), ACTION_URL_ALLOWED_HOSTS, Announcement, AnnouncementBodyType, AnnouncementInput (+10 more)

### Community 37 - "@tanstack/react-query"
Cohesion: 0.14
Nodes (25): @tanstack/react-query, ContributionListData, dropContributionFromListCaches(), invalidateContributionLists(), isContributionListQuery(), listAcceptsItem(), ListFilter, restoreContributionToListFront() (+17 more)

### Community 38 - "usaha-page.tsx"
Cohesion: 0.12
Nodes (33): useCreateUsaha(), useDeleteUsaha(), useRestoreUsaha(), useRestrictUsaha(), useReviewUsahaClaim(), useReviewUsahaContribution(), useUpdateUsaha(), useUsahaCategories() (+25 more)

### Community 39 - "word-report-detail-page.tsx"
Cohesion: 0.13
Nodes (27): useDismissWordReport(), useInvalidateReports(), useMarkWordReportCorrected(), useTakedownFromReport(), useWordReport(), useWordReportList(), noteRequired(), WORD_REPORT_RESOLUTION_LABELS (+19 more)

### Community 40 - "map-picker.tsx"
Cohesion: 0.21
Nodes (16): OPENFREEMAP_STYLE_BRIGHT, createPin(), DEFAULT_CENTER, ensureMapWorker(), MapPicker(), MapPickerProps, getJson(), MapBias (+8 more)

### Community 41 - "place-categories-page.tsx"
Cohesion: 0.23
Nodes (17): useAllPlaceCategories(), useCreatePlaceCategory(), useDeletePlaceCategory(), useUpdatePlaceCategory(), PlaceCategoryItem, PlaceCategoryStatus, createPlaceCategoryRequest(), deletePlaceCategoryRequest() (+9 more)

### Community 42 - "date-range.ts"
Cohesion: 0.32
Nodes (9): deltaTone, formatPercentChange(), parseTrafficSearch(), percentChange(), toRangeQuery(), TrafficSearch, RangePreset, WebAnalyticsSection (+1 more)

### Community 43 - "parse-import-csv.ts"
Cohesion: 0.15
Nodes (18): ARTI_CONTOH_HEADERS, cell(), DEFINITION_HEADERS, Delimiter, detectDelimiter(), EXAMPLE_HEADERS, headerKey(), importTemplateCsv() (+10 more)

### Community 44 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+11 more)

### Community 45 - "console-layout.tsx"
Cohesion: 0.11
Nodes (22): useLogout(), ROLE_LABELS, UserRole, useOpenContentReportCount(), ANALYTICS_ROUTES, AnalyticsRoute, BREADCRUMB_LABELS, ConsoleLayout() (+14 more)

### Community 46 - "comment-blocklist-page.tsx"
Cohesion: 0.35
Nodes (9): bulkResultTone(), formatBulkResultMessage(), detectDelimiter(), HEADER_LABELS, parseDelimited(), splitBlocklistText(), wordsFromWordlist(), columnHelper (+1 more)

### Community 47 - "karya-api.ts"
Cohesion: 0.08
Nodes (43): key, useAdminKarya(), useKaryaMutations(), useKaryaQueue(), useKaryaViews(), useKaryaViewsReport(), AccessLinkWire, approveKaryaContribution() (+35 more)

### Community 48 - "error.ts"
Cohesion: 0.23
Nodes (7): axios, vitest, ApiError, AuthExpiredError, isAuthExpiredError(), ApiErrorEnvelope, ApiFieldError

### Community 49 - "session.ts"
Cohesion: 0.10
Nodes (30): consoleLayoutRoute, loginRoute, rootRoute, revokeUnauthorizedConsoleSession(), cachedUser, contributorUser, ensureConsoleRoleAllowed(), tryRestoreSession() (+22 more)

### Community 50 - "community-page.tsx"
Cohesion: 0.12
Nodes (39): useCommunityOrgs(), useCommunityProposals(), useReviewCommunityProposal(), useSaveCommunityOrg(), useSetCommunityOrgStatus(), CommunityCategory, CommunityFeaturedKind, CommunityOrg (+31 more)

### Community 51 - "regions-page.tsx"
Cohesion: 0.17
Nodes (22): useAllRegions(), useCreateRegion(), useDeleteRegion(), useUpdateRegion(), Region, RegionStatus, RegionType, createRegionRequest() (+14 more)

### Community 52 - "verifier-application-api.ts"
Cohesion: 0.13
Nodes (22): ReviewVerifierApplicationResult, useReviewVerifierApplication(), VerifierApplicationDecision, useUpdateVerifierScreenshot(), useVerifierApplicationDetail(), useVerifierApplicationList(), ApproveVerifierApplicationResult, ListVerifierApplicationsParams (+14 more)

### Community 53 - "normalizeError"
Cohesion: 0.19
Nodes (33): useCashflowLoans(), useCashflowPengingat(), useCashflowRekening(), useCashflowSummary(), formatRupiah(), newIdempotencyKey(), BayarKewajibanDialog(), BerhentiDialog() (+25 more)

### Community 54 - "encyclopedia-api.ts"
Cohesion: 0.09
Nodes (33): AdminArticleDetail, AdminArticleListItem, ARTICLE_REPORT_REASONS, ArticleAuthorRef, ArticleContribution, ArticlePayload, ArticlePayloadValues, ArticleReportListItem (+25 more)

### Community 55 - "devDependencies"
Cohesion: 0.12
Nodes (16): devDependencies, eslint, eslint-config-prettier, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, prettier (+8 more)

### Community 56 - "contribution.ts"
Cohesion: 0.10
Nodes (38): AnyRecord, asString(), CHILD_FIELD_KEYS, ChildEntityLike, fieldKeysFor(), isWordEntityPayload(), normalizeChildEntity(), normalizeContributionDetail() (+30 more)

### Community 57 - "cashflow-dialogs.tsx"
Cohesion: 0.12
Nodes (29): useCreateKategori(), useCreateRekening(), CashTipe, CashTransaksi, KategoriTransaksi, Kewajiban, Loan, PengingatItem (+21 more)

### Community 58 - "place-drawer.tsx"
Cohesion: 0.15
Nodes (19): PlaceCategory, PlaceImage, PlaceImageAttribution, PlaceRelation, PlaceSource, PlaceStatus, PlaceType, PlaceWire (+11 more)

### Community 59 - "events-page.tsx"
Cohesion: 0.08
Nodes (57): useCreateEvent(), useDeleteEvent(), useEventCategories(), useEventContributions(), useEventList(), usePendingEventContributions(), useReviewEventContribution(), useSetEventCancelled() (+49 more)

### Community 60 - "bug-report-api.ts"
Cohesion: 0.24
Nodes (11): useBugReportList(), useResolveBugReport(), BUG_REPORT_STATUS_LABELS, BUG_REPORT_STATUS_TAG_COLOR, BUG_REPORT_STATUSES, BugReportImage, BugReportListItem, BugReportStatus (+3 more)

### Community 61 - "import-sheet.tsx"
Cohesion: 0.20
Nodes (14): ACTION_WIDTH, ColId, colWidth(), DEFAULT_TEXT_WIDTH, fitTextarea(), ImportSheet(), isTextCol(), loadTextWidths() (+6 more)

### Community 62 - "ColdHostGate"
Cohesion: 0.18
Nodes (6): abortError(), AbortLike, COLD_HOST_MAX_IN_FLIGHT, ColdHostGate, Waiter, acquireColdSlot()

### Community 63 - "system-email-page.tsx"
Cohesion: 0.27
Nodes (14): useEmailLogs(), useEmailQuotas(), useSendTestEmail(), EmailLog, EmailLogStatus, EmailQuota, EmailTestResult, listEmailLogsRequest() (+6 more)

### Community 64 - "client"
Cohesion: 0.12
Nodes (22): uploadVerifierScreenshot(), WordOfDayMeaningWire, useUploadWordImage(), UploadedImage, uploadWordImage(), ImageDecisionWire, multipartTransform, client (+14 more)

### Community 65 - "achievements-page.tsx"
Cohesion: 0.07
Nodes (61): useAchievementList(), useCreateAchievement(), useDeleteAchievement(), useGrantAchievement(), usePreviewAchievement(), useRecipients(), useRevokeAward(), useScanAchievement() (+53 more)

### Community 66 - "cashflow.ts"
Cohesion: 0.10
Nodes (25): useCashflowLookup(), CashflowSummary, disableTanggalDepan(), KewajibanRecurrence, KODE_KATEGORI_JASA, LOAN_STATUS_LABEL, LoanStatus, LookupItem (+17 more)

### Community 67 - "use-category-crud.ts"
Cohesion: 0.26
Nodes (11): CategoryInput, createCategoryRequest(), deleteCategoryRequest(), listCategoriesRequest(), updateCategoryRequest(), useCategoryList(), useCreateCategory(), useDeleteCategory() (+3 more)

### Community 68 - "lemma-merges-page.tsx"
Cohesion: 0.16
Nodes (21): useApproveLemmaMerge(), useLemmaMergeDetail(), useRejectLemmaMerge(), useLemmaMergeList(), LEMMA_MERGE_STATUS_LABELS, LemmaMergeDetail, LemmaMergeListItem, LemmaMergeStatus (+13 more)

### Community 69 - "system-database-page.tsx"
Cohesion: 0.23
Nodes (17): listKey, useDatabaseBackupLogs(), useTriggerDatabaseBackup(), BackupLogListResult, DatabaseBackupLog, DatabaseBackupLogStatus, isBackupActive(), TriggerBackupResult (+9 more)

### Community 70 - "use-culinary.ts"
Cohesion: 0.10
Nodes (35): useCreateCuisine(), useCreatePlace(), useCuisines(), useCulinaryContributions(), useCulinaryPlaces(), useDeleteCuisine(), useDeletePlace(), usePendingCulinaryContributions() (+27 more)

### Community 71 - "word-vote-count.tsx"
Cohesion: 0.17
Nodes (21): isVoteCountsReader(), sumVoteCounts(), toVoteCountMap(), useVoteCounts(), VoteCountsMap, useWordVoters(), UseWordVotersArgs, buildTargetsQuery() (+13 more)

### Community 72 - "culinary-moderation-api.ts"
Cohesion: 0.15
Nodes (15): useReviewCulinaryClaim(), CulinaryClaim, CulinaryClaimStatus, CulinaryReport, CulinaryReportStatus, approveCulinaryClaimRequest(), ClaimWire, CULINARY_CLAIM_REJECT_OPTIONS (+7 more)

### Community 73 - "use-public-profile.ts"
Cohesion: 0.29
Nodes (10): getPublicActivityRequest(), getPublicProfileRequest(), usePublicActivity(), usePublicProfile(), normalizePublicActivity(), normalizePublicProfile(), PublicActivityItem, PublicActivityWire (+2 more)

### Community 74 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, @ant-design/icons, @ant-design/plots, antd, antd-img-crop, axios, dayjs, lottie-react (+7 more)

### Community 75 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, build:staging, dev, format, lint, lint:fix, preview (+4 more)

### Community 76 - "SambasKu Admin"
Cohesion: 0.15
Nodes (12): Aset media, Deploy Production, Deploy Staging, Dikerjakan dengan AI, Fitur utama, Kenapa custom domain wajib, Routing SPA, SambasKu Admin (+4 more)

### Community 77 - "baleho-page.tsx"
Cohesion: 0.18
Nodes (22): key, useAdminBaleho(), useBalehoMutations(), approveBaleho(), BalehoPlacementStatus, BalehoPlacementWire, fetchPaymentProofBlob(), listAdminBaleho() (+14 more)

### Community 78 - "word-of-day-manage-page.tsx"
Cohesion: 0.14
Nodes (23): adminKey(), historyKey, useAdminWordOfDay(), useClearAdminWordOfDay(), useSetAdminWordOfDay(), useWordOfDayHistory(), firstSense(), normalize() (+15 more)

### Community 79 - "culinary-api.ts"
Cohesion: 0.16
Nodes (24): Cuisine, CuisinePlaceLink, CulinaryAvailability, CulinaryCategoryRef, CulinaryDuplicateCandidate, CulinaryImage, CulinaryImageAttribution, CulinaryOperationalStatus (+16 more)

### Community 80 - "culinary-proposal-drawer.tsx"
Cohesion: 0.24
Nodes (13): CulinaryContribution, CulinaryContributionKind, CulinaryContributionStatus, ContributionWire, CULINARY_CONTRIBUTION_KIND_LABEL, CULINARY_CONTRIBUTION_REJECT_REASON_OPTIONS, CULINARY_CONTRIBUTION_STATUS_LABEL, CULINARY_FIELD_LABEL (+5 more)

### Community 81 - "word-detail-page.tsx"
Cohesion: 0.07
Nodes (50): AuditTimeline(), WordComments(), ContributionEntityView(), DialectLabel, ENTITY_STATUS_TAG_COLOR, ExampleDetail(), MeaningDetail(), PairGrid() (+42 more)

### Community 82 - "pantun-reports-page.tsx"
Cohesion: 0.22
Nodes (15): usePantunReports(), useResolvePantunReport(), listPantunReportsRequest(), PANTUN_REPORT_REASON_LABEL, PANTUN_REPORT_TARGET_LABEL, PantunReport, PantunReportResolution, PantunReportStatus (+7 more)

### Community 83 - "culinary-categories-page.tsx"
Cohesion: 0.26
Nodes (15): createCulinaryCategoryItemRequest(), CulinaryCategoryInput, deleteCulinaryCategoryItemRequest(), listCulinaryCategoryItemsRequest(), mapItem(), updateCulinaryCategoryItemRequest(), useAllCulinaryCategoryItems(), useCreateCulinaryCategoryItem() (+7 more)

### Community 84 - "pantun-moderation-page.tsx"
Cohesion: 0.25
Nodes (10): usePantuns(), useTakedownPantun(), listPantunsRequest(), PantunRow, PantunWire, takedownPantunRequest(), columnHelper, PantunModerationPage() (+2 more)

### Community 85 - "import-attribution-fields.tsx"
Cohesion: 0.25
Nodes (7): WordImportSupportType, EMPTY_IMPORT_SUPPORT, HistoryOption, ImportAttributionFields(), ImportSupportDraft, SUPPORT_TYPE_OPTIONS, UserOption

### Community 86 - "mobile-release-page.tsx"
Cohesion: 0.33
Nodes (10): listKey, useMobileReleases(), useUpsertMobileRelease(), MobileRelease, MobileReleasePlatform, listMobileReleasesRequest(), mapRelease(), upsertMobileReleaseRequest() (+2 more)

### Community 87 - "PlaceViewsPage"
Cohesion: 0.39
Nodes (6): fillTrendDays(), PlaceViewsKpis, toPlaceViewsKpis(), PlaceViewsReport, PlaceViewsPage(), report

### Community 88 - "encyclopedia-page.tsx"
Cohesion: 0.17
Nodes (20): useAdminArticleList(), useArticleRevisions(), useCategoryOptions(), useDeleteAdminArticle(), useRestoreArticleRevision(), useArticleViews(), useArticleViewsReport(), ARTICLE_STATUS_COLOR (+12 more)

### Community 89 - "content-reports-page.tsx"
Cohesion: 0.16
Nodes (20): useContentReports(), useResolveContentReport(), CONTENT_REPORT_REASON_LABEL, CONTENT_REPORT_TARGET_LABEL, ContentReport, ContentReportResolution, ContentReportSnapshot, ContentReportStatus (+12 more)

### Community 90 - "culinary-page.tsx"
Cohesion: 0.17
Nodes (20): useCulinaryCategories(), listCulinaryDuplicatesRequest(), uploadCulinaryImage(), CuisineDrawer(), CuisineImagesField(), CULINARY_OPERATIONAL_STATUS_OPTIONS, CULINARY_PLACE_TYPE_OPTIONS, CULINARY_PUBLISH_STATUS_OPTIONS (+12 more)

### Community 91 - "jinye-reports-page.tsx"
Cohesion: 0.20
Nodes (16): useJinyeReports(), useResolveJinyeReport(), JINYE_REPORT_REASON_LABEL, JINYE_REPORT_TARGET_LABEL, JinyeReport, JinyeReportResolution, JinyeReportStatus, JinyeReportTarget (+8 more)

### Community 93 - "jwt.test.ts"
Cohesion: 0.38
Nodes (4): RFC-4648, base64UrlDecode(), decodeJwtClaims(), JwtClaims

### Community 94 - "vite.config.ts"
Cohesion: 0.33
Nodes (4): vite, @vitejs/plugin-react, consoleRoot, repoRoot

### Community 95 - "profile-covers-page.tsx"
Cohesion: 0.30
Nodes (15): queryKey(), useActivateProfileCover(), useCreateProfileCover(), useDeleteProfileCover(), useProfileCoverList(), PROFILE_COVER_SPECS, ProfileCover, ProfileCoverVariant (+7 more)

### Community 96 - "blocklist-api.ts"
Cohesion: 0.32
Nodes (8): useBlocklistList(), useBulkCreateBlocklistWords(), useDeleteBlocklistWord(), BlocklistWordItem, BulkBlocklistResult, bulkCreateBlocklistRequest(), deleteBlocklistRequest(), listBlocklistRequest()

### Community 97 - "word-views-mappers.ts"
Cohesion: 0.18
Nodes (15): useWordViewSeries(), useWordViewsReport(), fillTrendDays(), fillTrendPoints(), fillWordSeriesDays(), toWordViewsKpis(), WordViewsKpis, getWordViewSeriesRequest() (+7 more)

### Community 98 - "change-password-form.tsx"
Cohesion: 0.43
Nodes (5): useChangePassword(), ChangePasswordInput, changePasswordRequest(), ChangePasswordForm(), ChangePasswordValues

### Community 101 - "stickers-page.tsx"
Cohesion: 0.29
Nodes (14): useCreateSticker(), useDeleteSticker(), useStickerList(), useUpdateSticker(), Sticker, StickerInput, StickerPatch, createSticker() (+6 more)

### Community 102 - "usaha-api.ts"
Cohesion: 0.25
Nodes (16): Usaha, UsahaCategory, UsahaCategoryRef, UsahaClaimEvidenceImage, UsahaDuplicateCandidate, UsahaItem, UsahaKind, UsahaOperationalStatus (+8 more)

### Community 103 - "word-images-field.tsx"
Cohesion: 0.22
Nodes (15): WordImageFormValue, listShareBackgrounds(), ListShareBackgroundsResult, ShareBackgroundItem, STOCK_PHOTO_PROVIDERS, STOCK_PROVIDER_LABELS, StockPhotoProvider, MediaExplorerModal() (+7 more)

### Community 104 - "transaksi-tab.tsx"
Cohesion: 0.16
Nodes (16): dayjs, useCashflowKategori(), useCashflowTransaksi(), BATAS_TRANSAKSI, listKategoriRequest(), listTransaksiRequest(), donaturLabel(), HariGroup (+8 more)

### Community 105 - "jinye-moderation-page.tsx"
Cohesion: 0.21
Nodes (14): useJinyeList(), useTakedownJinye(), imagePreviewUrl(), JinyeRow, JinyeStatus, JinyeWire, listJinyeRequest(), takedownJinyeRequest() (+6 more)

### Community 106 - "translations-page.tsx"
Cohesion: 0.24
Nodes (14): useResolveTranslation(), useTranslations(), listTranslationsRequest(), mapWire(), resolveTranslationRequest(), Translation, TranslationReff, TranslationResolveAction (+6 more)

### Community 107 - "usaha-categories-page.tsx"
Cohesion: 0.26
Nodes (15): createUsahaCategoryItemRequest(), deleteUsahaCategoryItemRequest(), listUsahaCategoryItemsRequest(), mapItem(), updateUsahaCategoryItemRequest(), UsahaCategoryInput, useAllUsahaCategoryItems(), useCreateUsahaCategoryItem() (+7 more)

### Community 108 - "usaha-contribution-api.ts"
Cohesion: 0.20
Nodes (15): usePendingUsahaContributions(), UsahaContribution, UsahaContributionKind, UsahaContributionStatus, ContributionWire, listUsahaContributionsRequest(), mapContribution(), USAHA_CONTRIBUTION_KIND_LABEL (+7 more)

### Community 109 - "top-users-tab.tsx"
Cohesion: 0.29
Nodes (9): useAppEngagementStats(), useAppEngagementTopUsers(), TopUserRow, TopUserSort, TopUsersReport, EngagementStatsWire, getAppEngagementStats(), getAppEngagementTopUsers() (+1 more)

### Community 110 - "supabase-health-api.ts"
Cohesion: 0.22
Nodes (11): listKey, useSupabaseHealthChecks(), useTriggerSupabasePing(), SupabaseHealthCheck, SupabaseHealthCheckListResult, SupabaseHealthEnv, listSupabaseHealthChecksRequest(), mapHealthCheck() (+3 more)

### Community 111 - "api-host-switcher.tsx"
Cohesion: 0.33
Nodes (11): activeTierSnapshot(), getForcedTierIndex(), hasFallbacks(), setForcedTier(), subscribeTier(), tiers, ApiHostSwitcher(), forcedSnapshot() (+3 more)

### Community 112 - "article-drawer.tsx"
Cohesion: 0.26
Nodes (10): useCreateAdminArticle(), useUpdateAdminArticle(), ArticleStatus, createAdminArticleRequest(), getArticleBySlugRequest(), updateAdminArticleRequest(), ArticleDrawer(), FormValues (+2 more)

### Community 113 - "usaha-moderation-api.ts"
Cohesion: 0.20
Nodes (11): UsahaClaim, UsahaClaimStatus, UsahaReport, UsahaReportStatus, ClaimWire, listUsahaClaimsRequest(), listUsahaReportsRequest(), ReportWire (+3 more)

### Community 114 - "usaha-drawer.tsx"
Cohesion: 0.33
Nodes (9): useUsahaContributionHistory(), uploadUsahaImage(), CoverField(), HISTORY_STATUS_COLOR, historySummary(), slugify(), USAHA_KIND_OPTIONS, UsahaChangeHistory() (+1 more)

### Community 115 - "system-whatsapp-page.tsx"
Cohesion: 0.40
Nodes (9): useWaTemplates(), useWaUsage(), EVENT_LABELS, eventLabel(), QuotaTab(), SystemWhatsAppPage(), Tab, TemplateTab() (+1 more)

### Community 116 - "word-suggestion-api.ts"
Cohesion: 0.38
Nodes (8): useApproveWordSuggestion(), useRejectWordSuggestion(), useWordSuggestionDetail(), approveWordSuggestionRequest(), getWordSuggestionDetailRequest(), rejectWordSuggestionRequest(), buildCensoredApproveFormData(), postMultipartApprove()

### Community 117 - "encyclopedia-categories-page.tsx"
Cohesion: 0.43
Nodes (7): EncyclopediaCategoryItem, createCategoryRequest(), listCategoriesRequest(), updateCategoryRequest(), EncyclopediaCategoriesPage(), FormValues, slugify()

### Community 118 - "periksa-kata-stats-api.ts"
Cohesion: 0.46
Nodes (5): usePeriksaKataStats(), PeriksaKataStatsDays, PeriksaKataStatsSummaryWire, PeriksaKataStatsWire, getPeriksaKataStats()

### Community 119 - "main.tsx"
Cohesion: 0.33
Nodes (4): react-dom, queryClient, router, setOnAuthExpired()

### Community 120 - "use-culinary-views.ts"
Cohesion: 0.60
Nodes (4): useCuisineViews(), useCuisineViewsReport(), getCuisineViewsReportRequest(), listCuisineViewsRequest()

### Community 121 - "use-usaha-views.ts"
Cohesion: 0.60
Nodes (4): useUsahaViews(), useUsahaViewsReport(), getUsahaViewsReportRequest(), listUsahaViewsRequest()

## Knowledge Gaps
- **734 isolated node(s):** `name`, `version`, `description`, `type`, `private` (+729 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 784 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `antd` connect `antd` to `notifications-page.tsx`, `dashboard-page.tsx`, `client.ts`, `word-form-blocks.tsx`, `formatDateTime`, `use-campaigns.ts`, `create-word-page.tsx`, `describe-suggestion-changes.ts`, `useCursorList`, `search-miss-api.ts`, `places-page.tsx`, `web-analytics.ts`, `comments-page.tsx`, `layanan-api.ts`, `TrendChart`, `use-cashflow.ts`, `contribution-review-panel.tsx`, `users-page.tsx`, `import-words-drawer.tsx`, `audit-changes-cell.tsx`, `audio-capture-ui.tsx`, `discussion-detail-page.tsx`, `mobile-tab.tsx`, `word-groups-page.tsx`, `word-api.ts`, `kbbi-definition-picker-modal.tsx`, `comment-api.ts`, `package.json`, `announcement-api.ts`, `@tanstack/react-query`, `usaha-page.tsx`, `word-report-detail-page.tsx`, `map-picker.tsx`, `place-categories-page.tsx`, `console-layout.tsx`, `comment-blocklist-page.tsx`, `karya-api.ts`, `session.ts`, `community-page.tsx`, `regions-page.tsx`, `normalizeError`, `encyclopedia-api.ts`, `cashflow-dialogs.tsx`, `place-drawer.tsx`, `events-page.tsx`, `import-sheet.tsx`, `system-email-page.tsx`, `achievements-page.tsx`, `cashflow.ts`, `lemma-merges-page.tsx`, `system-database-page.tsx`, `word-vote-count.tsx`, `baleho-page.tsx`, `word-of-day-manage-page.tsx`, `culinary-proposal-drawer.tsx`, `word-detail-page.tsx`, `pantun-reports-page.tsx`, `culinary-categories-page.tsx`, `pantun-moderation-page.tsx`, `import-attribution-fields.tsx`, `mobile-release-page.tsx`, `encyclopedia-page.tsx`, `content-reports-page.tsx`, `culinary-page.tsx`, `jinye-reports-page.tsx`, `profile-covers-page.tsx`, `word-views-mappers.ts`, `change-password-form.tsx`, `stickers-page.tsx`, `word-images-field.tsx`, `transaksi-tab.tsx`, `jinye-moderation-page.tsx`, `translations-page.tsx`, `usaha-categories-page.tsx`, `usaha-contribution-api.ts`, `top-users-tab.tsx`, `api-host-switcher.tsx`, `article-drawer.tsx`, `usaha-drawer.tsx`, `system-whatsapp-page.tsx`, `encyclopedia-categories-page.tsx`, `main.tsx`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Why does `@tanstack/react-query` connect `@tanstack/react-query` to `notifications-page.tsx`, `dashboard-page.tsx`, `word-form-blocks.tsx`, `use-campaigns.ts`, `create-word-page.tsx`, `useCursorList`, `search-miss-api.ts`, `antd`, `places-page.tsx`, `web-analytics.ts`, `comments-page.tsx`, `layanan-api.ts`, `TrendChart`, `use-cashflow.ts`, `users-page.tsx`, `vote-admin-api.ts`, `import-words-drawer.tsx`, `discussion-detail-page.tsx`, `wa-api.ts`, `word-groups-page.tsx`, `normalize-word-detail.ts`, `word-api.ts`, `kbbi-definition-picker-modal.tsx`, `comment-api.ts`, `package.json`, `announcement-api.ts`, `usaha-page.tsx`, `word-report-detail-page.tsx`, `place-categories-page.tsx`, `console-layout.tsx`, `karya-api.ts`, `session.ts`, `community-page.tsx`, `regions-page.tsx`, `verifier-application-api.ts`, `encyclopedia-api.ts`, `contribution.ts`, `events-page.tsx`, `bug-report-api.ts`, `system-email-page.tsx`, `client`, `achievements-page.tsx`, `use-category-crud.ts`, `lemma-merges-page.tsx`, `system-database-page.tsx`, `use-culinary.ts`, `word-vote-count.tsx`, `use-public-profile.ts`, `baleho-page.tsx`, `word-of-day-manage-page.tsx`, `word-detail-page.tsx`, `pantun-reports-page.tsx`, `culinary-categories-page.tsx`, `pantun-moderation-page.tsx`, `mobile-release-page.tsx`, `encyclopedia-page.tsx`, `content-reports-page.tsx`, `culinary-page.tsx`, `jinye-reports-page.tsx`, `profile-covers-page.tsx`, `blocklist-api.ts`, `word-views-mappers.ts`, `change-password-form.tsx`, `stickers-page.tsx`, `jinye-moderation-page.tsx`, `translations-page.tsx`, `usaha-categories-page.tsx`, `top-users-tab.tsx`, `supabase-health-api.ts`, `word-suggestion-api.ts`, `encyclopedia-categories-page.tsx`, `periksa-kata-stats-api.ts`, `main.tsx`, `use-culinary-views.ts`, `use-usaha-views.ts`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Why does `react` connect `antd` to `notifications-page.tsx`, `dashboard-page.tsx`, `word-form-blocks.tsx`, `formatDateTime`, `use-campaigns.ts`, `create-word-page.tsx`, `describe-suggestion-changes.ts`, `useCursorList`, `search-miss-api.ts`, `places-page.tsx`, `web-analytics.ts`, `comments-page.tsx`, `layanan-api.ts`, `TrendChart`, `use-cashflow.ts`, `contribution-review-panel.tsx`, `users-page.tsx`, `import-words-drawer.tsx`, `audit-changes-cell.tsx`, `audio-capture-ui.tsx`, `discussion-detail-page.tsx`, `mobile-tab.tsx`, `word-groups-page.tsx`, `word-api.ts`, `kbbi-definition-picker-modal.tsx`, `comment-api.ts`, `package.json`, `announcement-api.ts`, `@tanstack/react-query`, `usaha-page.tsx`, `word-report-detail-page.tsx`, `map-picker.tsx`, `place-categories-page.tsx`, `console-layout.tsx`, `comment-blocklist-page.tsx`, `karya-api.ts`, `community-page.tsx`, `regions-page.tsx`, `normalizeError`, `encyclopedia-api.ts`, `cashflow-dialogs.tsx`, `place-drawer.tsx`, `events-page.tsx`, `import-sheet.tsx`, `system-email-page.tsx`, `client`, `achievements-page.tsx`, `cashflow.ts`, `lemma-merges-page.tsx`, `system-database-page.tsx`, `word-vote-count.tsx`, `baleho-page.tsx`, `word-of-day-manage-page.tsx`, `culinary-proposal-drawer.tsx`, `word-detail-page.tsx`, `pantun-reports-page.tsx`, `culinary-categories-page.tsx`, `pantun-moderation-page.tsx`, `import-attribution-fields.tsx`, `mobile-release-page.tsx`, `encyclopedia-page.tsx`, `content-reports-page.tsx`, `culinary-page.tsx`, `jinye-reports-page.tsx`, `profile-covers-page.tsx`, `word-views-mappers.ts`, `change-password-form.tsx`, `stickers-page.tsx`, `word-images-field.tsx`, `transaksi-tab.tsx`, `jinye-moderation-page.tsx`, `translations-page.tsx`, `usaha-categories-page.tsx`, `usaha-contribution-api.ts`, `top-users-tab.tsx`, `api-host-switcher.tsx`, `article-drawer.tsx`, `usaha-drawer.tsx`, `system-whatsapp-page.tsx`, `encyclopedia-categories-page.tsx`, `main.tsx`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _734 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notifications-page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07510204081632653 - nodes in this community are weakly interconnected._
- **Should `dashboard-page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05527805527805528 - nodes in this community are weakly interconnected._
- **Should `client.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07607843137254902 - nodes in this community are weakly interconnected._