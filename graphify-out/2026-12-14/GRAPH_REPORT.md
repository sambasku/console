# Graph Report - console  (2026-12-14)

## Corpus Check
- 588 files · ~277,876 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 5, .example 4, .mdc 3)

## Summary
- 3717 nodes · 11935 edges · 141 communities (137 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 254 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6ef4d202`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notifications-page.tsx
- dashboard-page.tsx
- failover.ts
- create-word.ts
- word-form-blocks.tsx
- router.tsx
- antd
- use-campaigns.ts
- create-word-page.tsx
- describe-suggestion-changes.ts
- abuse-page.tsx
- search-miss-api.ts
- PageHeader
- places-page.tsx
- web-analytics.ts
- top-pending-contributions-panel.tsx
- layanan-api.ts
- play-analytics-page.tsx
- use-cashflow.ts
- contribution-review-panel.tsx
- users-page.tsx
- vote-moderation-page.tsx
- import-words-drawer.tsx
- audit-logs-page.tsx
- audio-capture-ui.tsx
- application/correct-contribution.ts
- discussion-detail-page.tsx
- wa-api.ts
- tutur-adat-api.ts
- word-groups-page.tsx
- vitest
- word-api.ts
- compilerOptions
- use-lookup-lemma-definition.ts
- comments-page.tsx
- package.json
- announcements-page.tsx
- review-submit-queue.ts
- usaha-page.tsx
- @tanstack/react-router
- map-picker.tsx
- place-categories-page.tsx
- web-analytics-page.tsx
- parse-import-csv.ts
- compilerOptions
- console-layout.tsx
- comment-blocklist-page.tsx
- karya-api.ts
- client.ts
- try-restore-session.test.ts
- community-page.tsx
- use-regions.ts
- verifier-application-api.ts
- cashflow-page.tsx
- encyclopedia.ts
- devDependencies
- contribution-mappers.ts
- cashflow-dialogs.tsx
- place-drawer.tsx
- events-page.tsx
- bug-reports-page.tsx
- import-sheet.tsx
- ColdHostGate
- system-email-page.tsx
- compress-image.ts
- achievements-page.tsx
- catat-transaksi-dialog.tsx
- categories-page.tsx
- lemma-merge-detail-page.tsx
- system-database-page.tsx
- culinary-page.tsx
- word-vote-count.tsx
- use-culinary.ts
- use-public-profile.ts
- dependencies
- scripts
- SambasKu Admin
- baleho-page.tsx
- word-of-day-manage-page.tsx
- culinary-api.ts
- culinary-proposal-drawer.tsx
- word-detail-page.tsx
- pantun-report-api.ts
- culinary-categories-page.tsx
- pantun-api.ts
- import-attribution-fields.tsx
- mobile-release-api.ts
- place-views-page.tsx
- encyclopedia-page.tsx
- content-reports-page.tsx
- event-drawer.tsx
- jinye-reports-page.tsx
- MemoryStorage
- jwt.test.ts
- vite.config.ts
- profile-covers-page.tsx
- use-blocklist-mutations.ts
- word-views-mappers.ts
- use-change-password.ts
- tsconfig.json
- sticker-api.ts
- search-tab.tsx
- word-images-field.tsx
- transaksi-tab.tsx
- jinye-api.ts
- translation-api.ts
- usaha-categories-page.tsx
- usaha-drawer.tsx
- chat-moderation-page.tsx
- supabase-health-api.ts
- normalizeError
- article-drawer.tsx
- encyclopedia-api.ts
- sponsorships-page.tsx
- system-whatsapp-page.tsx
- legal-page.tsx
- encyclopedia-categories-page.tsx
- periksa-kata-stats-api.ts
- @tanstack/react-query
- culinary-views-page.tsx
- usaha-api.ts
- TrendChart
- comment-api.ts
- contribution.ts
- ApiError
- event-contribution-api.ts
- leaderboard-exclusions-page.tsx
- cashflow-api.ts
- notification-campaigns-page.tsx
- use-api-clients.ts
- notification-templates-page.tsx
- comment.ts
- user.ts
- session.ts
- place-images-field.tsx
- image-censor-editor.tsx
- encyclopedia-contributions-page.tsx
- use-resolve-word-report.ts
- place-proposal-drawer.tsx
- refreshAccessTokenSingleFlight

## God Nodes (most connected - your core abstractions)
1. `normalizeError()` - 259 edges
2. `antd` - 194 edges
3. `PageHeader()` - 177 edges
4. `react` - 167 edges
5. `useAuth()` - 148 edges
6. `formatDateTime()` - 143 edges
7. `@tanstack/react-query` - 135 edges
8. `@ant-design/icons` - 124 edges
9. `client` - 89 edges
10. `DataTable()` - 69 edges

## Surprising Connections (you probably didn't know these)
- `CatatTransaksiDialog()` --indirect_call--> `newIdempotencyKey()`  [INFERRED]
  src/features/cashflow/presentation/catat-transaksi-dialog.tsx → src/features/cashflow/infrastructure/cashflow-api.ts
- `useCreateTemplate()` --indirect_call--> `createTemplateRequest()`  [INFERRED]
  src/features/notification-campaigns/application/use-campaigns.ts → src/features/notification-campaigns/infrastructure/campaign-api.ts
- `useDeleteTemplate()` --indirect_call--> `deleteTemplateRequest()`  [INFERRED]
  src/features/notification-campaigns/application/use-campaigns.ts → src/features/notification-campaigns/infrastructure/campaign-api.ts
- `RatingsTab()` --indirect_call--> `fmtRating()`  [INFERRED]
  src/features/play-analytics/presentation/components/ratings-tab.tsx → src/features/play-analytics/presentation/components/format.ts
- `useCreateRegion()` --indirect_call--> `createRegionRequest()`  [INFERRED]
  src/features/regions/application/use-regions.ts → src/features/regions/infrastructure/region-api.ts

## Import Cycles
- None detected.

## Communities (141 total, 4 thin omitted)

### Community 0 - "notifications-page.tsx"
Cohesion: 0.05
Nodes (83): useAppEngagementStats(), useAppEngagementTopUsers(), APP_ENGAGEMENT_SECTION_LABELS, APP_ENGAGEMENT_SECTIONS, AppEngagementSection, TopUserRow, TopUserSort, TopUsersReport (+75 more)

### Community 1 - "dashboard-page.tsx"
Cohesion: 0.06
Nodes (48): ensureDailyActivityLast30Days(), normalizeDashboardStats(), shiftCalendarDate(), wibDateString(), buildTodayVsYesterday(), formatDelta(), METRICS, TodayMetricKey (+40 more)

### Community 2 - "failover.ts"
Cohesion: 0.08
Nodes (44): applyActiveTier(), authClient, releaseCold(), retryOnNextTier(), activeTier(), activeTierSnapshot(), advanceTier(), ApiTier (+36 more)

### Community 3 - "create-word.ts"
Cohesion: 0.07
Nodes (50): buildCreateWordBody(), buildExample(), buildImages(), buildInlineWord(), buildMeaningOverride(), buildMeanings(), buildPronunciation(), buildVariants() (+42 more)

### Community 4 - "word-form-blocks.tsx"
Cohesion: 0.05
Nodes (50): DefaultLanguageIds, mergeAudiosForExamples(), matchWordClassId(), isPlaceholder(), swapMeaningTexts(), useDeletePronunciationAudio(), AFFIX_TYPES, EXAMPLE_SOURCE_TYPES (+42 more)

### Community 5 - "router.tsx"
Cohesion: 0.02
Nodes (98): abuseLegacyRoute, abuseRoute, achievementsRoute, announcementsRoute, auditLogsRoute, balehoRoute, baseLayoutRoute, bugReportsRoute (+90 more)

### Community 6 - "antd"
Cohesion: 0.06
Nodes (76): @ant-design/icons, antd, react, @tanstack/react-table, useCulinaryClaims(), useCulinaryReports(), useResolveCulinaryReport(), columnHelper (+68 more)

### Community 7 - "use-campaigns.ts"
Cohesion: 0.15
Nodes (29): useCampaignDetail(), useCancelCampaign(), useCreateCampaign(), useEstimateAudience(), useRetryCampaign(), useSendCampaign(), CampaignAudienceType, CampaignStatus (+21 more)

### Community 8 - "create-word-page.tsx"
Cohesion: 0.10
Nodes (52): wordEntityToFormValues(), useDialectLabel(), CorrectContributionDrawer(), CorrectExampleForm(), CorrectMeaningForm(), CorrectPronunciationForm(), CorrectWordAudioForm(), CorrectWordForm() (+44 more)

### Community 9 - "describe-suggestion-changes.ts"
Cohesion: 0.08
Nodes (51): useApproveWordSuggestion(), useRejectWordSuggestion(), useWordSuggestionDetail(), useWordSuggestionList(), asRecord(), describeExample(), describeMeaning(), describePronunciation() (+43 more)

### Community 10 - "abuse-page.tsx"
Cohesion: 0.12
Nodes (41): AnonAbuseFilters, useAnonAbuseEvents(), useAnonMutes(), useLiftAnonMute(), useLiftUserMute(), UserAbuseFilters, useUserAbuseEvents(), useUserAbuseHistory() (+33 more)

### Community 11 - "search-miss-api.ts"
Cohesion: 0.09
Nodes (35): TopSearchMissesPanelProps, normalizeSearchMissListItem(), useBulkDismissSearchMiss(), useDismissSearchMiss(), ResolveSearchMissVariables, useResolveSearchMiss(), useSearchMissList(), UseSearchMissListArgs (+27 more)

### Community 12 - "PageHeader"
Cohesion: 0.08
Nodes (38): fillTrendDays(), KaryaViewsKpis, toKaryaViewsKpis(), KaryaViewsPage(), KIND_LABEL, PERIODS, useMobileReleases(), MobileReleasePage() (+30 more)

### Community 13 - "places-page.tsx"
Cohesion: 0.22
Nodes (17): useCreatePlace(), useDeletePlace(), usePlaceList(), usePlaceViews(), useUpdatePlace(), createPlaceRequest(), deletePlaceRequest(), listPendingProposals() (+9 more)

### Community 14 - "web-analytics.ts"
Cohesion: 0.07
Nodes (31): describeRequestError(), ProviderView, BreakdownRow, CHANNEL_LABELS, ChannelRow, DateRangeWire, EventRow, Ga4Behavior (+23 more)

### Community 15 - "top-pending-contributions-panel.tsx"
Cohesion: 0.29
Nodes (9): useContributionList(), UseContributionListArgs, useTopPendingContributions(), ContributionListItem, ContributionStatus, listContributionsRequest(), titleFor(), TopPendingContributionsPanel() (+1 more)

### Community 16 - "layanan-api.ts"
Cohesion: 0.07
Nodes (55): fillTrendDays(), LayananViewsKpis, toLayananViewsKpis(), createLayananCategoryItemRequest(), deleteLayananCategoryItemRequest(), LAYANAN_CATEGORY_ICON_OPTIONS, LayananCategoryInput, LayananCategoryItem (+47 more)

### Community 17 - "play-analytics-page.tsx"
Cohesion: 0.12
Nodes (37): describePlayRequestError(), PlayView, resolvePlayView(), usePlayAnalytics(), DateRangeWire, PLAY_SECTION_LABELS, PLAY_SECTIONS, PlayCountryRow (+29 more)

### Community 18 - "use-cashflow.ts"
Cohesion: 0.13
Nodes (26): KEY, useBayarKewajiban(), useCashflowMutation(), useCatatKeluar(), useCatatMasuk(), useCreateKategori(), useCreateKewajiban(), useCreateRekening() (+18 more)

### Community 19 - "contribution-review-panel.tsx"
Cohesion: 0.13
Nodes (23): adjacentPendingId(), nextPendingId(), ReviewCommitInput, useReopenContribution(), CONTRIBUTION_STATUS_LABELS, ENTITY_TYPE_LABELS, ENTITY_TYPES, WordImageView (+15 more)

### Community 20 - "users-page.tsx"
Cohesion: 0.12
Nodes (37): UpdateRoleVariables, useCreateAdminUser(), useSetCanContribute(), useSetUserActive(), useSetUserSponsor(), useUpdateUserRole(), useUpdateUserTeam(), useVerifyUserEmail() (+29 more)

### Community 21 - "vote-moderation-page.tsx"
Cohesion: 0.13
Nodes (32): useAdminVoteList(), UseAdminVoteListArgs, useDeleteAdminVote(), ResetTargetVotesArgs, useResetTargetVotes(), useTopTargetVotes(), normalizeAdminTopTarget(), normalizeAdminVoteListItem() (+24 more)

### Community 22 - "import-words-drawer.tsx"
Cohesion: 0.12
Nodes (28): ImportWordPayload, ImportWordResultItem, importWordsRequest(), saveWordImportSessionRequest(), activeMeanings(), applyResultCounters(), blankRows(), clearImportMarks() (+20 more)

### Community 23 - "audit-logs-page.tsx"
Cohesion: 0.16
Nodes (20): useAuditLogList(), AuditChange, diffChanges(), formatValue(), stableStringify(), AUDIT_ACTION_TAG_COLOR, AUDIT_ACTIONS, AuditLogListItem (+12 more)

### Community 24 - "audio-capture-ui.tsx"
Cohesion: 0.09
Nodes (38): audioBufferToWavBlob(), decodeAudioBlob(), detectSpeechBounds(), extractWaveformPeaks(), sliceAudioBuffer(), SpeechBounds, trimAudioBlob(), TrimAudioResult (+30 more)

### Community 25 - "application/correct-contribution.ts"
Cohesion: 0.14
Nodes (26): buildCorrectContribution(), buildCorrectExampleBody(), buildCorrectMeaningBody(), buildCorrectPronunciationBody(), buildCorrectWordAudioBody(), buildCorrectWordBody(), buildCorrectWordImageBody(), CorrectDecisionExtra (+18 more)

### Community 26 - "discussion-detail-page.tsx"
Cohesion: 0.16
Nodes (24): useDiscussionDetail(), invalidateAll(), useApproveDiscussion(), usePinDiscussionReply(), useRejectDiscussion(), useTakedownDiscussion(), useTakedownDiscussionReply(), DISCUSSION_STATUS_LABELS (+16 more)

### Community 27 - "wa-api.ts"
Cohesion: 0.24
Nodes (14): useWaMutations(), useWaUsage(), WaLog, WaTemplate, WaTemplateParam, WaTestSendResult, WaUsage, createWaTemplateRequest() (+6 more)

### Community 28 - "tutur-adat-api.ts"
Cohesion: 0.09
Nodes (45): AdminEntryDetail, AdminEntryListItem, CONTRIBUTION_STATUS_COLOR, CONTRIBUTION_STATUS_LABEL, ContributionStatus, CursorPage, ENTRY_STATUS_COLOR, ENTRY_STATUS_LABEL (+37 more)

### Community 29 - "word-groups-page.tsx"
Cohesion: 0.13
Nodes (32): KEY, useAddWordGroupMember(), useAllWordGroups(), useCreateWordGroup(), useDeleteWordGroup(), usePickWords(), useRemoveWordGroupMember(), useUpdateWordGroup() (+24 more)

### Community 30 - "vitest"
Cohesion: 0.21
Nodes (16): vitest, audio(), enumOr(), example(), intOr(), intOrNull(), meaning(), normalizeWordDetail() (+8 more)

### Community 31 - "word-api.ts"
Cohesion: 0.07
Nodes (57): useBulkWordsAction(), useApplyCommaSplit(), useCommaSplits(), useMarkCommaLiteral(), useDeleteWord(), useDuplicateWordGroups(), useMergeDuplicateWords(), useWordList() (+49 more)

### Community 32 - "compilerOptions"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection, moduleResolution (+15 more)

### Community 33 - "use-lookup-lemma-definition.ts"
Cohesion: 0.38
Nodes (5): useLookupLemmaDefinition(), LemmaDefinitionEntry, LemmaDefinitionLookupResult, LemmaDefinitionSense, lookupLemmaDefinitionRequest()

### Community 34 - "comments-page.tsx"
Cohesion: 0.16
Nodes (21): useApproveCommentImage(), useCommentList(), useLatestComments(), useRejectCommentImage(), useTakedownComment(), useWordComments(), AdminCommentItem, TakedownCommentResult (+13 more)

### Community 35 - "package.json"
Cohesion: 0.12
Nodes (19): description, engines, node, name, private, type, version, eslint (+11 more)

### Community 36 - "announcements-page.tsx"
Cohesion: 0.21
Nodes (19): useAnnouncementList(), useCreateAnnouncement(), useDeleteAnnouncement(), useUpdateAnnouncement(), ACTION_URL_ALLOWED_HOSTS, Announcement, AnnouncementBodyType, AnnouncementInput (+11 more)

### Community 37 - "review-submit-queue.ts"
Cohesion: 0.20
Nodes (15): ContributionListData, dropContributionFromListCaches(), invalidateContributionLists(), isContributionListQuery(), listAcceptsItem(), ListFilter, restoreContributionToListFront(), ALREADY_REVIEWED_CODE (+7 more)

### Community 38 - "usaha-page.tsx"
Cohesion: 0.09
Nodes (41): useCreateUsaha(), useDeleteUsaha(), useRestoreUsaha(), useRestrictUsaha(), useReviewUsahaClaim(), useReviewUsahaContribution(), useUpdateUsaha(), useUsahaCategories() (+33 more)

### Community 39 - "@tanstack/react-router"
Cohesion: 0.10
Nodes (27): @tanstack/react-router, VERIFIER_APPLICATION_STATUS_LABELS, STATUS_TAG_COLOR, VerifierApplicationDetailPage(), columnHelper, STATUS_TABS, STATUS_TAG_COLOR, StatusTab (+19 more)

### Community 40 - "map-picker.tsx"
Cohesion: 0.17
Nodes (20): maplibre-gl, OPENFREEMAP_STYLE_BRIGHT, createPin(), DEFAULT_CENTER, ensureMapWorker(), MapPicker(), MapPickerProps, FieldProps (+12 more)

### Community 41 - "place-categories-page.tsx"
Cohesion: 0.23
Nodes (17): useAllPlaceCategories(), useCreatePlaceCategory(), useDeletePlaceCategory(), useUpdatePlaceCategory(), PlaceCategoryItem, PlaceCategoryStatus, createPlaceCategoryRequest(), deletePlaceCategoryRequest() (+9 more)

### Community 42 - "web-analytics-page.tsx"
Cohesion: 0.16
Nodes (18): COUNTRY_LABELS, fmtRating(), numericColumn, KpiGrid(), PlayKpiItem, deltaTone, formatPercentChange(), parseTrafficSearch() (+10 more)

### Community 43 - "parse-import-csv.ts"
Cohesion: 0.15
Nodes (18): ARTI_CONTOH_HEADERS, cell(), DEFINITION_HEADERS, Delimiter, detectDelimiter(), EXAMPLE_HEADERS, headerKey(), importTemplateCsv() (+10 more)

### Community 44 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+11 more)

### Community 45 - "console-layout.tsx"
Cohesion: 0.12
Nodes (18): ANALYTICS_ROUTES, AnalyticsRoute, BREADCRUMB_LABELS, ConsoleLayout(), EKSPLORASI_ROUTES, EksplorasiRoute, groupKeyForPath(), KAMUS_ROUTES (+10 more)

### Community 46 - "comment-blocklist-page.tsx"
Cohesion: 0.25
Nodes (13): bulkResultTone(), formatBulkResultMessage(), detectDelimiter(), HEADER_LABELS, parseDelimited(), splitBlocklistText(), wordsFromWordlist(), useBlocklistList() (+5 more)

### Community 47 - "karya-api.ts"
Cohesion: 0.07
Nodes (48): key, useAdminKarya(), useKaryaMutations(), useKaryaQueue(), useKaryaViews(), useKaryaViewsReport(), AccessLinkWire, approveKaryaContribution() (+40 more)

### Community 48 - "client.ts"
Cohesion: 0.11
Nodes (24): axios, approveContributionRequest(), ApproveDiscussionPayload, WordOfDayAdminSource, WordOfDayAdminView, WordOfDayHistoryRow, WordOfDayMeaningWire, approveWordSuggestionRequest() (+16 more)

### Community 49 - "try-restore-session.test.ts"
Cohesion: 0.23
Nodes (13): consoleLayoutRoute, loginRoute, rootRoute, revokeUnauthorizedConsoleSession(), cachedUser, contributorUser, ensureConsoleRoleAllowed(), tryRestoreSession() (+5 more)

### Community 50 - "community-page.tsx"
Cohesion: 0.12
Nodes (39): useCommunityOrgs(), useCommunityProposals(), useReviewCommunityProposal(), useSaveCommunityOrg(), useSetCommunityOrgStatus(), CommunityCategory, CommunityFeaturedKind, CommunityOrg (+31 more)

### Community 51 - "use-regions.ts"
Cohesion: 0.24
Nodes (14): useDeleteRegion(), Region, RegionStatus, RegionType, createRegionRequest(), deleteRegionRequest(), listAllRegionsRequest(), listRegionsRequest() (+6 more)

### Community 52 - "verifier-application-api.ts"
Cohesion: 0.13
Nodes (22): ReviewVerifierApplicationResult, useReviewVerifierApplication(), VerifierApplicationDecision, useUpdateVerifierScreenshot(), useVerifierApplicationDetail(), useVerifierApplicationList(), ApproveVerifierApplicationResult, ListVerifierApplicationsParams (+14 more)

### Community 53 - "cashflow-page.tsx"
Cohesion: 0.11
Nodes (29): useCashflowKewajiban(), useCashflowLoans(), useCashflowPengingat(), useCashflowRekening(), useCashflowSummary(), useHibahLoan(), LOAN_STATUS_LABEL, LoanStatus (+21 more)

### Community 54 - "encyclopedia.ts"
Cohesion: 0.13
Nodes (20): ARTICLE_REPORT_REASONS, ArticleAuthorRef, ArticlePayload, ArticleReportListItem, ArticleReportReason, ArticleRevision, ContributionArticleRef, CursorPage (+12 more)

### Community 55 - "devDependencies"
Cohesion: 0.12
Nodes (16): devDependencies, eslint, eslint-config-prettier, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, prettier (+8 more)

### Community 56 - "contribution-mappers.ts"
Cohesion: 0.20
Nodes (24): AnyRecord, asString(), CHILD_FIELD_KEYS, ChildEntityLike, fieldKeysFor(), isWordEntityPayload(), normalizeChildEntity(), normalizeContributionDetail() (+16 more)

### Community 57 - "cashflow-dialogs.tsx"
Cohesion: 0.16
Nodes (24): CashTipe, CashTransaksi, KategoriTransaksi, Kewajiban, Loan, PengingatItem, PERIODE_STATUS_LABEL, PeriodeStatus (+16 more)

### Community 58 - "place-drawer.tsx"
Cohesion: 0.18
Nodes (18): Place, PlaceCategory, PlaceImage, PlaceImageAttribution, PlaceRelation, PlaceSource, PlaceStatus, PlaceType (+10 more)

### Community 59 - "events-page.tsx"
Cohesion: 0.12
Nodes (36): useCreateEvent(), useDeleteEvent(), useEventContributions(), useEventList(), usePendingEventContributions(), useReviewEventContribution(), useSetEventCancelled(), useUpdateEvent() (+28 more)

### Community 60 - "bug-reports-page.tsx"
Cohesion: 0.21
Nodes (16): useBugReportList(), useResolveBugReport(), BUG_REPORT_STATUS_LABELS, BUG_REPORT_STATUS_TAG_COLOR, BUG_REPORT_STATUSES, BugReportImage, BugReportListItem, BugReportStatus (+8 more)

### Community 61 - "import-sheet.tsx"
Cohesion: 0.20
Nodes (14): ACTION_WIDTH, ColId, colWidth(), DEFAULT_TEXT_WIDTH, fitTextarea(), ImportSheet(), isTextCol(), loadTextWidths() (+6 more)

### Community 62 - "ColdHostGate"
Cohesion: 0.18
Nodes (6): abortError(), AbortLike, COLD_HOST_MAX_IN_FLIGHT, ColdHostGate, Waiter, acquireColdSlot()

### Community 63 - "system-email-page.tsx"
Cohesion: 0.27
Nodes (14): useEmailLogs(), useEmailQuotas(), useSendTestEmail(), EmailLog, EmailLogStatus, EmailQuota, EmailTestResult, listEmailLogsRequest() (+6 more)

### Community 64 - "compress-image.ts"
Cohesion: 0.21
Nodes (12): uploadVerifierScreenshot(), useUploadWordImage(), UploadedImage, uploadWordImage(), compressImageForUpload(), CompressImageOptions, decodeBitmap(), PHOTO_UPLOAD_MAX_HEIGHT (+4 more)

### Community 65 - "achievements-page.tsx"
Cohesion: 0.07
Nodes (64): lottie-react, @lottiefiles/dotlottie-react, useAchievementList(), useCreateAchievement(), useDeleteAchievement(), useGrantAchievement(), usePreviewAchievement(), useRecipients() (+56 more)

### Community 66 - "catat-transaksi-dialog.tsx"
Cohesion: 0.16
Nodes (16): useCashflowLookup(), disableTanggalDepan(), KODE_KATEGORI_JASA, PartyValue, rupiahInputFormatter(), rupiahInputParser(), lookupRequest(), CatatTransaksiDialog() (+8 more)

### Community 67 - "categories-page.tsx"
Cohesion: 0.28
Nodes (12): CategoryInput, createCategoryRequest(), deleteCategoryRequest(), listCategoriesRequest(), updateCategoryRequest(), useCategoryList(), useCreateCategory(), useDeleteCategory() (+4 more)

### Community 68 - "lemma-merge-detail-page.tsx"
Cohesion: 0.20
Nodes (16): useApproveLemmaMerge(), useLemmaMergeDetail(), useRejectLemmaMerge(), useLemmaMergeList(), LEMMA_MERGE_STATUS_LABELS, LemmaMergeDetail, LemmaMergeListItem, LemmaMergeStatus (+8 more)

### Community 69 - "system-database-page.tsx"
Cohesion: 0.23
Nodes (17): listKey, useDatabaseBackupLogs(), useTriggerDatabaseBackup(), BackupLogListResult, DatabaseBackupLog, DatabaseBackupLogStatus, isBackupActive(), TriggerBackupResult (+9 more)

### Community 70 - "culinary-page.tsx"
Cohesion: 0.08
Nodes (38): useCreateCuisine(), useCreatePlace(), useCuisines(), useCulinaryPlaces(), useRestoreCuisine(), useRestorePlace(), useRestrictCuisine(), useRestrictPlace() (+30 more)

### Community 71 - "word-vote-count.tsx"
Cohesion: 0.15
Nodes (23): isVoteCountsReader(), sumVoteCounts(), toVoteCountMap(), useVoteCounts(), VoteCountsMap, useWordVoters(), UseWordVotersArgs, buildTargetsQuery() (+15 more)

### Community 72 - "use-culinary.ts"
Cohesion: 0.11
Nodes (25): useCulinaryCategories(), useCulinaryContributions(), useDeleteCuisine(), useDeletePlace(), usePendingCulinaryContributions(), useReviewCulinaryClaim(), CulinaryClaim, CulinaryClaimStatus (+17 more)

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
Cohesion: 0.16
Nodes (20): adminKey(), historyKey, useAdminWordOfDay(), useClearAdminWordOfDay(), useSetAdminWordOfDay(), useWordOfDayHistory(), firstSense(), normalize() (+12 more)

### Community 79 - "culinary-api.ts"
Cohesion: 0.20
Nodes (23): Cuisine, CuisinePlaceLink, CulinaryAvailability, CulinaryCategoryRef, CulinaryDuplicateCandidate, CulinaryImage, CulinaryImageAttribution, CulinaryOperationalStatus (+15 more)

### Community 80 - "culinary-proposal-drawer.tsx"
Cohesion: 0.16
Nodes (19): useReviewCulinaryContribution(), CulinaryContribution, CulinaryContributionKind, CulinaryContributionStatus, uploadCulinaryImage(), approveCulinaryContributionRequest(), ContributionWire, CULINARY_CONTRIBUTION_KIND_LABEL (+11 more)

### Community 81 - "word-detail-page.tsx"
Cohesion: 0.06
Nodes (56): AuditTimeline(), ContributionEntityView(), DialectLabel, ENTITY_STATUS_TAG_COLOR, ExampleDetail(), MeaningDetail(), PairGrid(), PronunciationDetail() (+48 more)

### Community 82 - "pantun-report-api.ts"
Cohesion: 0.22
Nodes (12): usePantunReports(), useResolvePantunReport(), listPantunReportsRequest(), PANTUN_REPORT_REASON_LABEL, PANTUN_REPORT_TARGET_LABEL, PantunReport, PantunReportResolution, PantunReportStatus (+4 more)

### Community 83 - "culinary-categories-page.tsx"
Cohesion: 0.26
Nodes (15): createCulinaryCategoryItemRequest(), CulinaryCategoryInput, deleteCulinaryCategoryItemRequest(), listCulinaryCategoryItemsRequest(), mapItem(), updateCulinaryCategoryItemRequest(), useAllCulinaryCategoryItems(), useCreateCulinaryCategoryItem() (+7 more)

### Community 84 - "pantun-api.ts"
Cohesion: 0.31
Nodes (7): usePantuns(), useTakedownPantun(), listPantunsRequest(), PantunRow, PantunWire, takedownPantunRequest(), PantunModerationPage()

### Community 85 - "import-attribution-fields.tsx"
Cohesion: 0.22
Nodes (8): WordImportSupportType, EMPTY_IMPORT_SUPPORT, HistoryOption, ImportAttributionFields(), ImportSupportDraft, SUPPORT_TYPE_LABEL, SUPPORT_TYPE_OPTIONS, UserOption

### Community 86 - "mobile-release-api.ts"
Cohesion: 0.35
Nodes (8): listKey, useUpsertMobileRelease(), MobileRelease, MobileReleasePlatform, listMobileReleasesRequest(), mapRelease(), upsertMobileReleaseRequest(), WireMobileRelease

### Community 87 - "place-views-page.tsx"
Cohesion: 0.29
Nodes (9): fillTrendDays(), PlaceViewsKpis, toPlaceViewsKpis(), usePlaceViewsReport(), getPlaceViewsReportRequest(), PlaceViewsReport, PERIODS, PlaceViewsPage() (+1 more)

### Community 88 - "encyclopedia-page.tsx"
Cohesion: 0.10
Nodes (27): ArticleViewsKpis, fillTrendDays(), toArticleViewsKpis(), useAdminArticleList(), useCategoryOptions(), useArticleViews(), useArticleViewsReport(), ArticleViewsReport (+19 more)

### Community 89 - "content-reports-page.tsx"
Cohesion: 0.16
Nodes (21): useContentReports(), useOpenContentReportCount(), useResolveContentReport(), CONTENT_REPORT_REASON_LABEL, CONTENT_REPORT_TARGET_LABEL, ContentReport, ContentReportResolution, ContentReportSnapshot (+13 more)

### Community 90 - "event-drawer.tsx"
Cohesion: 0.17
Nodes (22): CuisineDrawer(), splitList(), useEventCategories(), listEventGoingsRequest(), uploadEventPoster(), EventDrawer(), PosterUrlsField(), slugify() (+14 more)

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
Cohesion: 0.27
Nodes (16): antd-img-crop, queryKey(), useActivateProfileCover(), useCreateProfileCover(), useDeleteProfileCover(), useProfileCoverList(), PROFILE_COVER_SPECS, ProfileCover (+8 more)

### Community 96 - "use-blocklist-mutations.ts"
Cohesion: 0.60
Nodes (4): useBulkCreateBlocklistWords(), useDeleteBlocklistWord(), bulkCreateBlocklistRequest(), deleteBlocklistRequest()

### Community 97 - "word-views-mappers.ts"
Cohesion: 0.19
Nodes (13): useWordViewSeries(), useWordViewsReport(), fillTrendDays(), fillTrendPoints(), fillWordSeriesDays(), WordViewsKpis, getWordViewSeriesRequest(), getWordViewsReportRequest() (+5 more)

### Community 98 - "use-change-password.ts"
Cohesion: 0.70
Nodes (3): useChangePassword(), ChangePasswordInput, changePasswordRequest()

### Community 101 - "sticker-api.ts"
Cohesion: 0.19
Nodes (15): useCreateSticker(), useDeleteSticker(), useStickerList(), useUpdateSticker(), Sticker, StickerInput, StickerPatch, StickerVisibility (+7 more)

### Community 102 - "search-tab.tsx"
Cohesion: 0.24
Nodes (25): resolveProviderView(), useWebAnalytics(), PageRow, QueryRow, RangeQuery, getWebAnalyticsRequest(), KpiGrid(), ProviderSection() (+17 more)

### Community 103 - "word-images-field.tsx"
Cohesion: 0.21
Nodes (14): WordImageFormValue, listShareBackgrounds(), ListShareBackgroundsResult, ShareBackgroundItem, STOCK_PHOTO_PROVIDERS, STOCK_PROVIDER_LABELS, StockPhotoProvider, MediaExplorerModal() (+6 more)

### Community 104 - "transaksi-tab.tsx"
Cohesion: 0.12
Nodes (25): dayjs, useCashflowKategori(), useCashflowLampiran(), useCashflowTransaksi(), useHapusLampiran(), useUploadLampiran(), CashLampiran, formatRupiah() (+17 more)

### Community 105 - "jinye-api.ts"
Cohesion: 0.31
Nodes (9): useJinyeList(), useTakedownJinye(), imagePreviewUrl(), JinyeRow, JinyeStatus, JinyeWire, listJinyeRequest(), takedownJinyeRequest() (+1 more)

### Community 106 - "translation-api.ts"
Cohesion: 0.28
Nodes (11): useResolveTranslation(), useTranslations(), listTranslationsRequest(), mapWire(), resolveTranslationRequest(), Translation, TranslationReff, TranslationResolveAction (+3 more)

### Community 107 - "usaha-categories-page.tsx"
Cohesion: 0.26
Nodes (15): createUsahaCategoryItemRequest(), deleteUsahaCategoryItemRequest(), listUsahaCategoryItemsRequest(), mapItem(), updateUsahaCategoryItemRequest(), UsahaCategoryInput, useAllUsahaCategoryItems(), useCreateUsahaCategoryItem() (+7 more)

### Community 108 - "usaha-drawer.tsx"
Cohesion: 0.09
Nodes (39): usePendingUsahaContributions(), useUsahaContributionHistory(), Usaha, UsahaCategory, UsahaCategoryRef, UsahaClaim, UsahaClaimEvidenceImage, UsahaContribution (+31 more)

### Community 109 - "chat-moderation-page.tsx"
Cohesion: 0.14
Nodes (23): useDeletedChatMessages(), usePublicChatMessages(), ChatMessageKind, DeletedChatMessage, describeMessageContent(), describePublicMessageContent(), KIND_LABELS, PublicChatMessage (+15 more)

### Community 110 - "supabase-health-api.ts"
Cohesion: 0.23
Nodes (10): listKey, useTriggerSupabasePing(), SupabaseHealthCheck, SupabaseHealthCheckListResult, SupabaseHealthEnv, listSupabaseHealthChecksRequest(), mapHealthCheck(), SupabasePingResult (+2 more)

### Community 111 - "normalizeError"
Cohesion: 0.14
Nodes (26): useBatalkan(), useRefund(), useReimburse(), useRekonsiliasi(), useTransfer(), batalkanRequest(), newIdempotencyKey(), refundRequest() (+18 more)

### Community 112 - "article-drawer.tsx"
Cohesion: 0.33
Nodes (8): useUpdateAdminArticle(), ArticleStatus, getArticleBySlugRequest(), ArticleDrawer(), FormValues, UploadCredentials, uploadImageToCdn(), mapRelatedWireToForm()

### Community 113 - "encyclopedia-api.ts"
Cohesion: 0.14
Nodes (18): useArticleRevisions(), useCreateAdminArticle(), useDeleteAdminArticle(), useRestoreArticleRevision(), AdminArticleDetail, AdminArticleListItem, ArticlePayloadValues, ListAdminArticlesParams (+10 more)

### Community 114 - "sponsorships-page.tsx"
Cohesion: 0.22
Nodes (20): useCreateSponsorship(), useDeleteSponsorship(), useSponsorshipList(), useUpdateSponsorship(), Sponsorship, SPONSORSHIP_KIND_OPTIONS, SPONSORSHIP_TIER_OPTIONS, SponsorshipInput (+12 more)

### Community 115 - "system-whatsapp-page.tsx"
Cohesion: 0.40
Nodes (9): useWaLogs(), useWaTemplates(), EVENT_LABELS, eventLabel(), QuotaTab(), SystemWhatsAppPage(), Tab, TemplateTab() (+1 more)

### Community 116 - "legal-page.tsx"
Cohesion: 0.21
Nodes (19): docsKey(), settingsKey, useLegalDocuments(), useLegalMutations(), useLegalSettings(), AppSettingItem, AppSettingType, LegalDocument (+11 more)

### Community 117 - "encyclopedia-categories-page.tsx"
Cohesion: 0.31
Nodes (9): ARTICLE_STATUS_COLOR, ARTICLE_STATUS_LABEL, EncyclopediaCategoryItem, createCategoryRequest(), listCategoriesRequest(), updateCategoryRequest(), EncyclopediaCategoriesPage(), FormValues (+1 more)

### Community 118 - "periksa-kata-stats-api.ts"
Cohesion: 0.46
Nodes (5): usePeriksaKataStats(), PeriksaKataStatsDays, PeriksaKataStatsSummaryWire, PeriksaKataStatsWire, getPeriksaKataStats()

### Community 119 - "@tanstack/react-query"
Cohesion: 0.12
Nodes (20): @tanstack/react-query, queryClient, router, useDiscussionList(), DiscussionStatus, listDiscussionsRequest(), useWordReport(), useWordReportList() (+12 more)

### Community 120 - "culinary-views-page.tsx"
Cohesion: 0.26
Nodes (10): CuisineViewsKpis, fillTrendDays(), toCuisineViewsKpis(), useCuisineViews(), useCuisineViewsReport(), CuisineViewsReport, getCuisineViewsReportRequest(), listCuisineViewsRequest() (+2 more)

### Community 121 - "usaha-api.ts"
Cohesion: 0.19
Nodes (11): useUsahaViews(), useUsahaViewsReport(), getUsahaViewsReportRequest(), listUsahaViewsRequest(), UsahaViewsReportWire, CONTENT_LINK_KINDS, ContentLinkKind, DEFAULT_ADD (+3 more)

### Community 122 - "TrendChart"
Cohesion: 0.20
Nodes (16): @ant-design/plots, ActivityDailyChart(), formatDayLabel(), formatFullDate(), SERIES, SeriesKey, formatYmd(), dayLabel() (+8 more)

### Community 123 - "comment-api.ts"
Cohesion: 0.19
Nodes (16): useUncensorComment(), UncensorCommentResult, AdminExploreCommentItem, approveExploreCommentImageRequest(), censorExploreCommentImageRequest(), ExploreCommentModule, ListExploreCommentsParams, listExploreCommentsRequest() (+8 more)

### Community 124 - "contribution.ts"
Cohesion: 0.12
Nodes (14): ChildEntityView, CONTRIBUTION_STATUSES, ContributionDetailPayload, ContributionDetailView, ContributionReview, ListContributionsParams, ReviewDecisionResult, WordMeaningExampleView (+6 more)

### Community 125 - "ApiError"
Cohesion: 0.23
Nodes (10): useLogin(), useLogout(), AuthSessionResult, LoginCredentials, loginRequest(), logoutRequest(), LoginPage(), ApiError (+2 more)

### Community 126 - "event-contribution-api.ts"
Cohesion: 0.19
Nodes (12): EventContribution, EventContributionPayload, EventContributionStatus, EVENT_REJECT_REASON_OPTIONS, EVENT_SOURCE_TYPE_OPTIONS, EventContributionRejectReasonCode, EventContributionWire, listEventContributionsRequest() (+4 more)

### Community 127 - "leaderboard-exclusions-page.tsx"
Cohesion: 0.27
Nodes (14): key, systemKey, useLeaderboardExclusionMutations(), useLeaderboardExclusions(), useLeaderboardSystemExclusionMutations(), useLeaderboardSystemUsers(), addLeaderboardExclusion(), LeaderboardExclusionMutationWire (+6 more)

### Community 128 - "cashflow-api.ts"
Cohesion: 0.14
Nodes (15): CashflowSummary, DonaturTipe, KewajibanRecurrence, LookupItem, RekeningJenis, Rekonsiliasi, Envelope, KeluarBody (+7 more)

### Community 129 - "notification-campaigns-page.tsx"
Cohesion: 0.28
Nodes (12): useCampaignList(), AUDIENCE_LABELS, CAMPAIGN_STATUS_COLORS, CAMPAIGN_STATUS_LABELS, CampaignDetail, DEEP_LINK_KIND_LABELS, isSendAtInFuture(), NotificationCampaign (+4 more)

### Community 130 - "use-api-clients.ts"
Cohesion: 0.24
Nodes (13): listKey, useApiClientMutations(), useApiClients(), ALL_SCOPES, ApiClient, ApiClientChannel, ApiClientScope, ApiClientStatus (+5 more)

### Community 131 - "notification-templates-page.tsx"
Cohesion: 0.29
Nodes (11): useCreateTemplate(), useDeleteTemplate(), useTemplateList(), useUpdateTemplate(), NotificationTemplate, uploadCampaignImage(), CampaignImageField(), Props (+3 more)

### Community 132 - "comment.ts"
Cohesion: 0.27
Nodes (9): UseCommentListArgs, AdminCommentImage, COMMENT_IMAGE_STATUSES, COMMENT_STATUS_LABELS, COMMENT_STATUS_TAG_COLOR, COMMENT_STATUSES, CommentImageStatus, CommentStatus (+1 more)

### Community 133 - "user.ts"
Cohesion: 0.20
Nodes (7): CONSOLE_ACCESS_DENIED_MESSAGE, CONSOLE_ALLOWED_ROLES, ConsoleAllowedRole, ROLE_LABELS, ROLES, User, UserRole

### Community 134 - "session.ts"
Cohesion: 0.25
Nodes (7): derivePrimaryRole(), EMPTY_SESSION, listeners, ROLE_RANK, SessionState, SessionUser, userFromJwtClaims()

### Community 135 - "place-images-field.tsx"
Cohesion: 0.33
Nodes (8): uploadPlaceImage(), ACCEPTED, PlaceImagesField(), censorExplorePhotoRequest(), ExplorePhotoModule, takedownExplorePhotoRequest(), ExplorePhotoModerationActions(), ExplorePhotoModerationActionsProps

### Community 136 - "image-censor-editor.tsx"
Cohesion: 0.36
Nodes (7): react-dom, BrushCursorOverlay(), CensorBrushMode, ImageCensorEditor(), ImageCensorEditorProps, isTypingTarget(), loadSourceCanvas()

### Community 137 - "encyclopedia-contributions-page.tsx"
Cohesion: 0.32
Nodes (7): ArticleContribution, CONTRIBUTION_STATUS_COLOR, CONTRIBUTION_STATUS_LABEL, ContributionStatus, listAdminContributionsRequest(), reviewContributionRequest(), EncyclopediaContributionsPanel()

### Community 138 - "use-resolve-word-report.ts"
Cohesion: 0.46
Nodes (7): useDismissWordReport(), useInvalidateReports(), useMarkWordReportCorrected(), useTakedownFromReport(), dismissWordReportRequest(), markWordReportCorrectedRequest(), takedownFromReportRequest()

### Community 139 - "place-proposal-drawer.tsx"
Cohesion: 0.38
Nodes (6): PlaceProposal, reviewProposal(), PlaceProposalDrawer(), REJECT_REASONS, textOrDash(), TYPE_LABEL

## Knowledge Gaps
- **741 isolated node(s):** `name`, `version`, `description`, `type`, `private` (+736 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 793 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `antd` connect `antd` to `notifications-page.tsx`, `dashboard-page.tsx`, `failover.ts`, `word-form-blocks.tsx`, `create-word-page.tsx`, `describe-suggestion-changes.ts`, `abuse-page.tsx`, `search-miss-api.ts`, `PageHeader`, `places-page.tsx`, `web-analytics.ts`, `top-pending-contributions-panel.tsx`, `layanan-api.ts`, `play-analytics-page.tsx`, `contribution-review-panel.tsx`, `users-page.tsx`, `vote-moderation-page.tsx`, `import-words-drawer.tsx`, `audit-logs-page.tsx`, `audio-capture-ui.tsx`, `discussion-detail-page.tsx`, `tutur-adat-api.ts`, `word-groups-page.tsx`, `word-api.ts`, `comments-page.tsx`, `package.json`, `announcements-page.tsx`, `review-submit-queue.ts`, `usaha-page.tsx`, `@tanstack/react-router`, `map-picker.tsx`, `place-categories-page.tsx`, `web-analytics-page.tsx`, `console-layout.tsx`, `comment-blocklist-page.tsx`, `karya-api.ts`, `community-page.tsx`, `cashflow-page.tsx`, `encyclopedia.ts`, `cashflow-dialogs.tsx`, `place-drawer.tsx`, `events-page.tsx`, `bug-reports-page.tsx`, `import-sheet.tsx`, `system-email-page.tsx`, `achievements-page.tsx`, `catat-transaksi-dialog.tsx`, `categories-page.tsx`, `lemma-merge-detail-page.tsx`, `system-database-page.tsx`, `culinary-page.tsx`, `word-vote-count.tsx`, `baleho-page.tsx`, `word-of-day-manage-page.tsx`, `culinary-api.ts`, `culinary-proposal-drawer.tsx`, `word-detail-page.tsx`, `culinary-categories-page.tsx`, `import-attribution-fields.tsx`, `place-views-page.tsx`, `encyclopedia-page.tsx`, `content-reports-page.tsx`, `event-drawer.tsx`, `jinye-reports-page.tsx`, `profile-covers-page.tsx`, `word-views-mappers.ts`, `search-tab.tsx`, `word-images-field.tsx`, `transaksi-tab.tsx`, `usaha-categories-page.tsx`, `usaha-drawer.tsx`, `chat-moderation-page.tsx`, `article-drawer.tsx`, `sponsorships-page.tsx`, `system-whatsapp-page.tsx`, `legal-page.tsx`, `encyclopedia-categories-page.tsx`, `@tanstack/react-query`, `culinary-views-page.tsx`, `usaha-api.ts`, `TrendChart`, `comment-api.ts`, `ApiError`, `event-contribution-api.ts`, `leaderboard-exclusions-page.tsx`, `notification-campaigns-page.tsx`, `notification-templates-page.tsx`, `place-images-field.tsx`, `image-censor-editor.tsx`, `encyclopedia-contributions-page.tsx`, `place-proposal-drawer.tsx`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **Why does `react` connect `antd` to `notifications-page.tsx`, `dashboard-page.tsx`, `failover.ts`, `word-form-blocks.tsx`, `create-word-page.tsx`, `describe-suggestion-changes.ts`, `abuse-page.tsx`, `search-miss-api.ts`, `PageHeader`, `places-page.tsx`, `web-analytics.ts`, `layanan-api.ts`, `play-analytics-page.tsx`, `contribution-review-panel.tsx`, `users-page.tsx`, `vote-moderation-page.tsx`, `import-words-drawer.tsx`, `audit-logs-page.tsx`, `audio-capture-ui.tsx`, `discussion-detail-page.tsx`, `tutur-adat-api.ts`, `word-groups-page.tsx`, `word-api.ts`, `comments-page.tsx`, `package.json`, `announcements-page.tsx`, `review-submit-queue.ts`, `usaha-page.tsx`, `@tanstack/react-router`, `map-picker.tsx`, `place-categories-page.tsx`, `web-analytics-page.tsx`, `console-layout.tsx`, `comment-blocklist-page.tsx`, `karya-api.ts`, `community-page.tsx`, `cashflow-page.tsx`, `encyclopedia.ts`, `cashflow-dialogs.tsx`, `place-drawer.tsx`, `events-page.tsx`, `bug-reports-page.tsx`, `import-sheet.tsx`, `system-email-page.tsx`, `compress-image.ts`, `achievements-page.tsx`, `catat-transaksi-dialog.tsx`, `categories-page.tsx`, `lemma-merge-detail-page.tsx`, `system-database-page.tsx`, `culinary-page.tsx`, `word-vote-count.tsx`, `baleho-page.tsx`, `word-of-day-manage-page.tsx`, `culinary-api.ts`, `culinary-proposal-drawer.tsx`, `word-detail-page.tsx`, `culinary-categories-page.tsx`, `import-attribution-fields.tsx`, `place-views-page.tsx`, `encyclopedia-page.tsx`, `content-reports-page.tsx`, `event-drawer.tsx`, `jinye-reports-page.tsx`, `profile-covers-page.tsx`, `word-views-mappers.ts`, `word-images-field.tsx`, `transaksi-tab.tsx`, `usaha-categories-page.tsx`, `usaha-drawer.tsx`, `chat-moderation-page.tsx`, `article-drawer.tsx`, `sponsorships-page.tsx`, `system-whatsapp-page.tsx`, `legal-page.tsx`, `encyclopedia-categories-page.tsx`, `@tanstack/react-query`, `culinary-views-page.tsx`, `usaha-api.ts`, `TrendChart`, `comment-api.ts`, `event-contribution-api.ts`, `leaderboard-exclusions-page.tsx`, `notification-campaigns-page.tsx`, `notification-templates-page.tsx`, `place-images-field.tsx`, `image-censor-editor.tsx`, `encyclopedia-contributions-page.tsx`, `place-proposal-drawer.tsx`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Why does `@tanstack/react-query` connect `@tanstack/react-query` to `notifications-page.tsx`, `dashboard-page.tsx`, `word-form-blocks.tsx`, `use-campaigns.ts`, `create-word-page.tsx`, `describe-suggestion-changes.ts`, `abuse-page.tsx`, `search-miss-api.ts`, `places-page.tsx`, `top-pending-contributions-panel.tsx`, `layanan-api.ts`, `play-analytics-page.tsx`, `use-cashflow.ts`, `contribution-review-panel.tsx`, `users-page.tsx`, `vote-moderation-page.tsx`, `import-words-drawer.tsx`, `audio-capture-ui.tsx`, `discussion-detail-page.tsx`, `wa-api.ts`, `tutur-adat-api.ts`, `word-groups-page.tsx`, `vitest`, `word-api.ts`, `use-lookup-lemma-definition.ts`, `comments-page.tsx`, `package.json`, `announcements-page.tsx`, `review-submit-queue.ts`, `usaha-page.tsx`, `place-categories-page.tsx`, `web-analytics-page.tsx`, `karya-api.ts`, `community-page.tsx`, `use-regions.ts`, `verifier-application-api.ts`, `encyclopedia.ts`, `contribution-mappers.ts`, `events-page.tsx`, `bug-reports-page.tsx`, `system-email-page.tsx`, `achievements-page.tsx`, `categories-page.tsx`, `lemma-merge-detail-page.tsx`, `system-database-page.tsx`, `culinary-page.tsx`, `word-vote-count.tsx`, `use-culinary.ts`, `use-public-profile.ts`, `baleho-page.tsx`, `word-of-day-manage-page.tsx`, `word-detail-page.tsx`, `pantun-report-api.ts`, `culinary-categories-page.tsx`, `pantun-api.ts`, `mobile-release-api.ts`, `encyclopedia-page.tsx`, `content-reports-page.tsx`, `jinye-reports-page.tsx`, `profile-covers-page.tsx`, `use-blocklist-mutations.ts`, `word-views-mappers.ts`, `use-change-password.ts`, `sticker-api.ts`, `search-tab.tsx`, `jinye-api.ts`, `translation-api.ts`, `usaha-categories-page.tsx`, `chat-moderation-page.tsx`, `supabase-health-api.ts`, `encyclopedia-api.ts`, `sponsorships-page.tsx`, `legal-page.tsx`, `encyclopedia-categories-page.tsx`, `periksa-kata-stats-api.ts`, `culinary-views-page.tsx`, `usaha-api.ts`, `comment-api.ts`, `ApiError`, `leaderboard-exclusions-page.tsx`, `use-api-clients.ts`, `encyclopedia-contributions-page.tsx`, `use-resolve-word-report.ts`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _741 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notifications-page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05232755691471288 - nodes in this community are weakly interconnected._
- **Should `dashboard-page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06442307692307692 - nodes in this community are weakly interconnected._
- **Should `failover.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07744107744107744 - nodes in this community are weakly interconnected._