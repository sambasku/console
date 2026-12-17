import { createRootRoute, createRoute, createRouter, redirect } from '@tanstack/react-router';
import { sessionStore } from '@/shared/auth/session';
import { tryRestoreSession } from '@/features/auth/application/try-restore-session';
import { revokeUnauthorizedConsoleSession } from '@/features/auth/application/revoke-unauthorized-console-session';
import { isConsoleAllowedRole } from '@/features/auth/domain/user';
import { BaseLayout } from '@/shared/layouts/base-layout';
import { ConsoleLayout } from '@/shared/layouts/console-layout';
import { LoginPage } from '@/features/auth/presentation/login-page';
import { DashboardPage } from '@/features/dashboard/presentation/dashboard-page';
import { WebAnalyticsPage } from '@/features/web-analytics/presentation/web-analytics-page';
import { parseTrafficSearch } from '@/features/web-analytics/domain/date-range';
import { PlayAnalyticsPage, parsePlaySearch } from '@/features/play-analytics/presentation/play-analytics-page';
import { NotificationsPage, parseNotificationsSearch } from '@/features/fcm-analytics/presentation/notifications-page';
import { WordsPage } from '@/features/words/presentation/words-page';
import { CreateWordPage } from '@/features/words/presentation/create-word-page';
import { EditWordPage } from '@/features/words/presentation/edit-word-page';
import { WordDetailPage } from '@/features/words/presentation/word-detail-page';
import { ImportHistoryPage } from '@/features/words/presentation/import-history-page';
import { ImportHistoryDetailPage } from '@/features/words/presentation/import-history-detail-page';
import { ContributionsPage } from '@/features/contributions/presentation/contributions-page';
import { CommentsPage } from '@/features/comments/presentation/comments-page';
import { CommentBlocklistPage } from '@/features/comment-blocklist/presentation/comment-blocklist-page';
import { ChatModerationPage } from '@/features/chat-moderation/presentation/chat-moderation-page';
import { SearchMissesPage } from '@/features/search-miss/presentation/search-misses-page';
import { VoteModerationPage } from '@/features/vote-moderation/presentation/vote-moderation-page';
import { PeriksaKataStatsPage } from '@/features/periksa-kata-stats/presentation/periksa-kata-stats-page';
import { WordSuggestionsPage } from '@/features/word-suggestions/presentation/word-suggestions-page';
import { WordSuggestionDetailPage } from '@/features/word-suggestions/presentation/word-suggestion-detail-page';
import { LemmaMergesPage } from '@/features/lemma-merges/presentation/lemma-merges-page';
import { LemmaMergeDetailPage } from '@/features/lemma-merges/presentation/lemma-merge-detail-page';
import { AuditLogsPage } from '@/features/audit/presentation/audit-logs-page';
import { BugReportsPage } from '@/features/bug-reports/presentation/bug-reports-page';
import { WordReportsPage } from '@/features/word-reports/presentation/word-reports-page';
import { WordReportDetailPage } from '@/features/word-reports/presentation/word-report-detail-page';
import { DiscussionsPage } from '@/features/discussions/presentation/discussions-page';
import { DiscussionDetailPage } from '@/features/discussions/presentation/discussion-detail-page';
import { UsersPage } from '@/features/users/presentation/users-page';
import { SponsorshipsPage } from '@/features/sponsorships/presentation/sponsorships-page';
import { CashflowPage } from '@/features/cashflow/presentation/cashflow-page';
import { AbusePage } from '@/features/abuse/presentation/abuse-page';
import { VerifierApplicationsPage } from '@/features/verifier-applications/presentation/verifier-applications-page';
import { VerifierApplicationDetailPage } from '@/features/verifier-applications/presentation/verifier-application-detail-page';
import { NotificationCampaignsPage } from '@/features/notification-campaigns/presentation/notification-campaigns-page';
import { NotificationCampaignDetailPage } from '@/features/notification-campaigns/presentation/notification-campaign-detail-page';
import { NotificationTemplatesPage } from '@/features/notification-campaigns/presentation/notification-templates-page';
import { AnnouncementsPage } from '@/features/announcements/presentation/announcements-page';
import { AchievementsPage } from '@/features/achievements/presentation/achievements-page';
import { StickersPage } from '@/features/stickers/presentation/stickers-page';
import { ProfileCoversPage } from '@/features/profile-covers/presentation/profile-covers-page';
import { WordOfDayManagePage } from '@/features/word-of-day/presentation/word-of-day-manage-page';
import { CategoriesPage } from '@/features/categories/presentation/categories-page';
import { PlacesPage } from '@/features/places/presentation/places-page';
import { PlaceViewsPage } from '@/features/places/presentation/place-views-page';
import { WordViewsPage } from '@/features/words/presentation/word-views-page';
import { EventsPage } from '@/features/events/presentation/events-page';
import { UsahaPage } from '@/features/usaha/presentation/usaha-page';
import { UsahaViewsPage } from '@/features/usaha/presentation/usaha-views-page';
import { LayananPage } from '@/features/layanan/presentation/layanan-page';
import { LayananViewsPage } from '@/features/layanan/presentation/layanan-views-page';
import { LayananCategoriesPage } from '@/features/layanan/presentation/layanan-categories-page';
import { KaryaPage } from '@/features/karya/presentation/karya-page';
import { KaryaViewsPage } from '@/features/karya/presentation/karya-views-page';
import { BalehoPage } from '@/features/baleho/presentation/baleho-page';
import { LeaderboardExclusionsPage } from '@/features/leaderboard/presentation/leaderboard-exclusions-page';
import { UsahaClaimsPage } from '@/features/usaha/presentation/usaha-claims-page';
import { UsahaReportsPage } from '@/features/usaha/presentation/usaha-reports-page';
import { UsahaCategoriesPage } from '@/features/usaha/presentation/usaha-categories-page';
import { CulinaryPage } from '@/features/culinary/presentation/culinary-page';
import { CulinaryViewsPage } from '@/features/culinary/presentation/culinary-views-page';
import { CulinaryClaimsPage } from '@/features/culinary/presentation/culinary-claims-page';
import { CulinaryReportsPage } from '@/features/culinary/presentation/culinary-reports-page';
import { CommunityPage } from '@/features/community/presentation/community-page';
import { PantunModerationPage } from '@/features/pantun/presentation/pantun-moderation-page';
import { PantunReportsPage } from '@/features/pantun-reports/presentation/pantun-reports-page';
import { JinyeModerationPage } from '@/features/jinye/presentation/jinye-moderation-page';
import { JinyeReportsPage } from '@/features/jinye-reports/presentation/jinye-reports-page';
import { ContentReportsPage } from '@/features/content-reports/presentation/content-reports-page';
import { TranslationsPage } from '@/features/translations/presentation/translations-page';
import { CulinaryCategoriesPage } from '@/features/culinary/presentation/culinary-categories-page';
import { EncyclopediaPage } from '@/features/encyclopedia/presentation/encyclopedia-page';
import { EncyclopediaViewsPage } from '@/features/encyclopedia/presentation/encyclopedia-views-page';
import { EncyclopediaCategoriesPage } from '@/features/encyclopedia/presentation/encyclopedia-categories-page';
import { EncyclopediaReportsPage } from '@/features/encyclopedia/presentation/encyclopedia-reports-page';
import { TuturAdatPage } from '@/features/tutur-adat/presentation/tutur-adat-page';
import { TuturAdatReportsPage } from '@/features/tutur-adat/presentation/tutur-adat-reports-page';
import { RegionsPage } from '@/features/regions/presentation/regions-page';
import { PlaceCategoriesPage } from '@/features/place-categories/presentation/place-categories-page';
import { StatisticsPage } from '@/features/statistics/presentation/statistics-page';
import { StatisticViewsPage } from '@/features/statistics/presentation/statistic-views-page';
import { WordGroupsPage } from '@/features/word-groups/presentation/word-groups-page';
import { ProfilePage } from '@/features/profile/presentation/pages/profile-page';
import { LegalPage } from '@/features/legal/presentation/legal-page';
import { OauthPage } from '@/features/oauth/presentation/oauth-page';
import { SystemDatabasePage } from '@/features/system/presentation/system-database-page';
import { SystemSupabasePage } from '@/features/system/presentation/system-supabase-page';
import { SystemConfigPage } from '@/features/system/presentation/system-config-page';
import { MobileReleasePage } from '@/features/mobile-release/presentation/mobile-release-page';
import { SystemWhatsAppPage } from '@/features/wa/presentation/system-whatsapp-page';
import { SystemEmailPage } from '@/features/email/presentation/system-email-page';
import { NotFoundPage } from '@/shared/layouts/not-found-page';

/**
 * Route tree (didefinisikan manual, bukan file-based) - satu-satunya tempat
 * pemetaan path → halaman. Prinsip:
 *
 * - Root route: `beforeLoad` menjalankan session restore (hard reload) &
 *   seluruh navigasi lewat sini duluan.
 * - Dua layout :
 *   - `base-layout`   - publik / pra-auth (login). Guard: kalau sudah login,
 *     tidak boleh mampir ke sini (redirect /dashboard).
 *   - `console-layout` - area terproteksi. Guard: kalau belum login,
 *     dilempar ke /login.
 * - `/` (index) tidak menampilkan halaman apa pun - hanya redirect cerdas
 *   berdasarkan status sesi.
 */
const rootRoute = createRootRoute({
  beforeLoad: async () => {
    await tryRestoreSession();
  },
  notFoundComponent: NotFoundPage,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => {
    throw redirect({ to: sessionStore.isAuthenticated() ? '/dashboard' : '/login' });
  },
});

// ---- Base layout (publik / pra-auth) ----
const baseLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'base-layout',
  component: BaseLayout,
});

const loginRoute = createRoute({
  getParentRoute: () => baseLayoutRoute,
  path: '/login',
  component: LoginPage,
  beforeLoad: async () => {
    // Sesi staff aktif → konsol. Role non-staff (cookie sisa) → revoke dulu.
    if (!sessionStore.isAuthenticated()) return;
    if (isConsoleAllowedRole(sessionStore.getSnapshot().user)) {
      throw redirect({ to: '/dashboard' });
    }
    await revokeUnauthorizedConsoleSession();
  },
});

// ---- Console layout (area terproteksi) ----
const consoleLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'console-layout',
  component: ConsoleLayout,
  beforeLoad: async () => {
    if (!sessionStore.isAuthenticated()) throw redirect({ to: '/login' });
    if (!isConsoleAllowedRole(sessionStore.getSnapshot().user)) {
      await revokeUnauthorizedConsoleSession();
      throw redirect({ to: '/login' });
    }
  },
});

const dashboardRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/dashboard',
  component: DashboardPage,
});

const dashboardTrafficRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/dashboard/traffic',
  validateSearch: parseTrafficSearch,
  component: WebAnalyticsPage,
});

const dashboardPlayRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/dashboard/play',
  validateSearch: parsePlaySearch,
  component: PlayAnalyticsPage,
});

const dashboardMobileRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/dashboard/mobile',
  validateSearch: parseNotificationsSearch,
  component: NotificationsPage,
});

const wordsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/words',
  component: WordsPage,
});

const importHistoryRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/words/import-history',
  component: ImportHistoryPage,
});

const importHistoryDetailRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/words/import-history/$id',
  component: ImportHistoryDetailPage,
});

const createWordRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/words/new',
  validateSearch: (search: Record<string, unknown>) => ({
    from_miss: typeof search.from_miss === 'string' ? search.from_miss : undefined,
    term: typeof search.term === 'string' ? search.term : undefined,
    direction:
      search.direction === 'lemma' || search.direction === 'translation'
        ? (search.direction as 'lemma' | 'translation')
        : undefined,
  }),
  component: CreateWordPage,
});

const editWordRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/words/$id/edit',
  component: EditWordPage,
});

const wordDetailRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/words/$id',
  component: WordDetailPage,
});

const contributionsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/contributions',
  validateSearch: (search: Record<string, unknown>) => ({
    id: typeof search.id === 'string' && search.id.length > 0 ? search.id : undefined,
  }),
  component: ContributionsPage,
});

const contributionDetailRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/contributions/$id',
  beforeLoad: ({ params }) => {
    throw redirect({
      to: '/contributions',
      search: { id: params.id },
      replace: true,
    });
  },
});

const commentsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/comments',
  component: CommentsPage,
});

const commentBlocklistRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/comment-blocklist',
  component: CommentBlocklistPage,
});

const chatModerationRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/chat-moderation',
  component: ChatModerationPage,
});

const searchMissesRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/search-misses',
  component: SearchMissesPage,
});

const voteModerationRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/vote-moderation',
  component: VoteModerationPage,
});

const periksaKataStatsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/periksa-kata-stats',
  component: PeriksaKataStatsPage,
});

const wordSuggestionsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/word-suggestions',
  component: WordSuggestionsPage,
});

const wordSuggestionDetailRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/word-suggestions/$id',
  component: WordSuggestionDetailPage,
});

const lemmaMergesRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/lemma-merges',
  component: LemmaMergesPage,
});

const lemmaMergeDetailRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/lemma-merges/$id',
  component: LemmaMergeDetailPage,
});

const auditLogsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/audit-logs',
  component: AuditLogsPage,
});

const bugReportsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/bug-reports',
  component: BugReportsPage,
});

const discussionsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/discussions',
  component: DiscussionsPage,
});

const discussionDetailRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/discussions/$id',
  component: DiscussionDetailPage,
});

const wordReportsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/word-reports',
  component: WordReportsPage,
});

const wordReportDetailRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/word-reports/$id',
  component: WordReportDetailPage,
});

const usersRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/users',
  component: UsersPage,
});

const sponsorshipsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/sponsorships',
  component: SponsorshipsPage,
});

const cashflowRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/cashflow',
  component: CashflowPage,
});

const abuseRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/system/abuse',
  component: AbusePage,
});

/** Bookmark lama `/abuse` sebelum menu dipindah ke System. */
const abuseLegacyRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/abuse',
  beforeLoad: () => {
    throw redirect({ to: '/system/abuse' });
  },
});

const verifierApplicationsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/verifier-applications',
  component: VerifierApplicationsPage,
});

const verifierApplicationDetailRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/verifier-applications/$id',
  component: VerifierApplicationDetailPage,
});

const notificationCampaignsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/notification-campaigns',
  component: NotificationCampaignsPage,
});

const notificationCampaignDetailRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/notification-campaigns/$id',
  component: NotificationCampaignDetailPage,
});

const notificationTemplatesRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/notification-templates',
  component: NotificationTemplatesPage,
});

const announcementsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/announcements',
  component: AnnouncementsPage,
});

const achievementsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/achievements',
  component: AchievementsPage,
});

const stickersRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/stickers',
  component: StickersPage,
});

const profileCoversRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/profile-covers',
  component: ProfileCoversPage,
});

const wordOfDayManageRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/word-of-day',
  component: WordOfDayManagePage,
});

const categoriesRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/categories',
  component: CategoriesPage,
});

const regionsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/regions',
  component: RegionsPage,
});

const statisticsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/statistics',
  component: StatisticsPage,
});

const placesRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/places',
  component: PlacesPage,
});

const placeViewsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/places/views',
  component: PlaceViewsPage,
});

const wordViewsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/words/views',
  component: WordViewsPage,
});

const eventsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/events',
  component: EventsPage,
});

const usahaRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/usaha',
  component: UsahaPage,
});

const usahaViewsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/usaha/views',
  component: UsahaViewsPage,
});

const layananRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/layanan',
  component: LayananPage,
});

const karyaViewsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/karya/views',
  component: KaryaViewsPage,
});

const statisticViewsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/statistics/views',
  component: StatisticViewsPage,
});

const layananViewsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/layanan/views',
  component: LayananViewsPage,
});

const layananCategoriesRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/layanan/kategori',
  component: LayananCategoriesPage,
});

const karyaRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/karya',
  component: KaryaPage,
});

const leaderboardExclusionsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/leaderboard',
  component: LeaderboardExclusionsPage,
});

const balehoRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/baleho',
  component: BalehoPage,
});

const usahaClaimsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/usaha-claims',
  component: UsahaClaimsPage,
});

const usahaReportsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/usaha-reports',
  component: UsahaReportsPage,
});

const usahaCategoriesRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/usaha-categories',
  component: UsahaCategoriesPage,
});

const culinaryRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/culinary',
  component: CulinaryPage,
});

const communityRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/community',
  component: CommunityPage,
});

const culinaryViewsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/culinary/views',
  component: CulinaryViewsPage,
});

const culinaryClaimsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/culinary-claims',
  component: CulinaryClaimsPage,
});

const culinaryReportsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/culinary-reports',
  component: CulinaryReportsPage,
});

const culinaryCategoriesRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/culinary-categories',
  component: CulinaryCategoriesPage,
});

const pantunModerationRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/pantun',
  component: PantunModerationPage,
});

const pantunReportsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/pantun-reports',
  component: PantunReportsPage,
});

const jinyeModerationRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/jinye',
  component: JinyeModerationPage,
});

const jinyeReportsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/jinye-reports',
  component: JinyeReportsPage,
});

const contentReportsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/content-reports',
  component: ContentReportsPage,
});

const translationsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/translations',
  component: TranslationsPage,
});

const placeCategoriesRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/place-categories',
  component: PlaceCategoriesPage,
});

const encyclopediaRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/encyclopedia',
  component: EncyclopediaPage,
});

const encyclopediaViewsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/encyclopedia/views',
  component: EncyclopediaViewsPage,
});

const encyclopediaContributionsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/encyclopedia/contributions',
  beforeLoad: () => {
    throw redirect({ to: '/encyclopedia' });
  },
});

const encyclopediaCategoriesRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/encyclopedia/categories',
  component: EncyclopediaCategoriesPage,
});

const encyclopediaReportsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/encyclopedia/reports',
  component: EncyclopediaReportsPage,
});

const tuturAdatRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/tutur-adat',
  component: TuturAdatPage,
});

const tuturAdatReportsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/tutur-adat/reports',
  component: TuturAdatReportsPage,
});

const wordGroupsRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/word-groups',
  component: WordGroupsPage,
});

const profileRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/profile',
  component: ProfilePage,
});

const legalRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/legal',
  component: LegalPage,
});

const oauthRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/oauth',
  component: OauthPage,
});

const systemDatabaseRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/system/database',
  component: SystemDatabasePage,
});

const systemSupabaseRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/system/supabase',
  component: SystemSupabasePage,
});

const systemWhatsAppRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/system/whatsapp',
  component: SystemWhatsAppPage,
});

const systemEmailRoute = createRoute({
  getParentRoute: () => consoleLayoutRoute,
  path: '/system/email',
  component: SystemEmailPage,
});

const systemConfigRoute = createRoute({
getParentRoute: () => consoleLayoutRoute,
path: '/system/config',
component: SystemConfigPage,
});
const systemMobileReleaseRoute = createRoute({
getParentRoute: () => consoleLayoutRoute,
path: '/system/mobile-release',
component: MobileReleasePage,
});

/**
 * Alias path `/console-layout/...` → path nyata (tanpa prefix layout id).
 *
 * Layout terproteksi memakai pathless `id: 'console-layout'` - id itu muncul di
 * fullRoutePath DevTools (`/console-layout/contributions`) tapi BUKAN URL.
 * Salinan ke address bar → NotFound. Splat ini strip prefix + preserve
 * search/hash. Route id otomatis `/console-layout/$` (tidak bentrok dengan
 * layout id `/console-layout`).
 */
const consoleLayoutAliasRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/console-layout/$',
  beforeLoad: ({ params, location }) => {
    const rest = (params._splat ?? '').replace(/^\/+/, '');
    const targetPath = rest ? `/${rest}` : '/dashboard';
    throw redirect({
      href: `${targetPath}${location.searchStr}${location.hash}`,
      replace: true,
    });
  },
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  baseLayoutRoute.addChildren([loginRoute]),
  consoleLayoutAliasRoute,
  consoleLayoutRoute.addChildren([
    dashboardRoute,
    dashboardTrafficRoute,
    dashboardPlayRoute,
    dashboardMobileRoute,
    wordsRoute,
    wordViewsRoute,
    importHistoryRoute,
    importHistoryDetailRoute,
    createWordRoute,
    wordDetailRoute,
    editWordRoute,
    contributionsRoute,
    contributionDetailRoute,
    discussionsRoute,
    discussionDetailRoute,
    commentsRoute,
    commentBlocklistRoute,
    chatModerationRoute,
    searchMissesRoute,
    voteModerationRoute,
    periksaKataStatsRoute,
    wordSuggestionsRoute,
    wordSuggestionDetailRoute,
    lemmaMergesRoute,
    lemmaMergeDetailRoute,
    wordReportsRoute,
    wordReportDetailRoute,
    auditLogsRoute,
    bugReportsRoute,
    usersRoute,
    sponsorshipsRoute,
    cashflowRoute,
    abuseRoute,
    abuseLegacyRoute,
    verifierApplicationsRoute,
    verifierApplicationDetailRoute,
    notificationCampaignsRoute,
    notificationCampaignDetailRoute,
    notificationTemplatesRoute,
    announcementsRoute,
    achievementsRoute,
    stickersRoute,
    profileCoversRoute,
    wordOfDayManageRoute,
    categoriesRoute,
    regionsRoute,
    statisticsRoute,
    placesRoute,
    placeViewsRoute,
    eventsRoute,
  usahaRoute,
  usahaViewsRoute,
  layananRoute,
  karyaRoute,
  karyaViewsRoute,
  layananViewsRoute,
  statisticViewsRoute,
  layananCategoriesRoute,
  balehoRoute,
  leaderboardExclusionsRoute,
  usahaClaimsRoute,
  usahaReportsRoute,
  usahaCategoriesRoute,
  culinaryRoute,
  communityRoute,
  culinaryViewsRoute,
  culinaryClaimsRoute,
  culinaryReportsRoute,
  culinaryCategoriesRoute,
  pantunModerationRoute,
  pantunReportsRoute,
  jinyeModerationRoute,
  jinyeReportsRoute,
  contentReportsRoute,
  translationsRoute,
    placeCategoriesRoute,
    encyclopediaRoute,
    encyclopediaViewsRoute,
    encyclopediaContributionsRoute,
    encyclopediaCategoriesRoute,
    encyclopediaReportsRoute,
    tuturAdatRoute,
    tuturAdatReportsRoute,
    wordGroupsRoute,
    profileRoute,
    legalRoute,
    oauthRoute,
    systemDatabaseRoute,
    systemSupabaseRoute,
    systemWhatsAppRoute,
    systemEmailRoute,
    systemConfigRoute,
  systemMobileReleaseRoute,
  ]),
]);

export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  scrollRestoration: true,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}