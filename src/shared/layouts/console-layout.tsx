import { useEffect, useMemo, useState } from 'react';
import { Outlet, useLocation, useNavigate } from '@tanstack/react-router';
import {
  AndroidOutlined,
  AuditOutlined,
  BarChartOutlined,
  BookOutlined,
  CalendarOutlined,
  CommentOutlined,
  DashboardOutlined,
  EditOutlined,
  MergeCellsOutlined,
  EnvironmentOutlined,
  FileTextOutlined,
  FlagOutlined,
  InboxOutlined,
  LikeOutlined,
  LineChartOutlined,
  LogoutOutlined,
  MessageOutlined,
  MobileOutlined,
  NotificationOutlined,
  SafetyCertificateOutlined,
  SearchOutlined,
  SendOutlined,
  SettingOutlined,
  SoundOutlined,
  StopOutlined,
  TagsOutlined,
  TeamOutlined,
TranslationOutlined,
TrophyOutlined,
UserOutlined,
  WarningOutlined,
  FileProtectOutlined,
  ApiOutlined,
  AppstoreOutlined,
  PictureOutlined,
  CloudServerOutlined,
  CloudUploadOutlined,
  CompassOutlined,
  DatabaseOutlined,
  KeyOutlined,
  ShopOutlined,
  PhoneOutlined,
  CoffeeOutlined,
  PlayCircleOutlined,
  ReadOutlined,
  WhatsAppOutlined,
  MailOutlined,
  WalletOutlined,
} from '@ant-design/icons';
import { Avatar, Badge, Breadcrumb, Button, Dropdown, Layout, Menu, Space, Tag, Typography, theme } from 'antd';
import type { MenuProps } from 'antd';
import { useAuth } from '@/shared/auth/use-auth';
import { ROLE_LABELS, type UserRole } from '@/features/auth/domain/user';
import { useLogout } from '@/features/auth/application/use-logout';
import { ApiTierBanner } from '@/shared/components/api-tier-banner';
import { ApiHostSwitcher } from '@/shared/components/api-host-switcher';
import { App as AntdApp } from 'antd';
import { useOpenContentReportCount } from '@/features/content-reports/application/use-content-reports';

const { Sider, Header, Content } = Layout;

/** Leaf routes di bawah grup Analitik. */
const ANALYTICS_ROUTES = {
  '/dashboard': { icon: <DashboardOutlined />, label: 'Ringkasan' },
  '/dashboard/traffic': { icon: <LineChartOutlined />, label: 'Trafik Web' },
  '/dashboard/mobile': { icon: <MobileOutlined />, label: 'Trafik Mobile' },
  '/dashboard/play': { icon: <AndroidOutlined />, label: 'Play Store' },
  '/places/views': { icon: <EnvironmentOutlined />, label: 'Wisata' },
  '/words/views': { icon: <TranslationOutlined />, label: 'Kata' },
  '/usaha/views': { icon: <ShopOutlined />, label: 'Usaha' },
  '/culinary/views': { icon: <CoffeeOutlined />, label: 'Kuliner' },
  '/encyclopedia/views': { icon: <ReadOutlined />, label: 'Ensiklopedia' },
  '/karya/views': { icon: <PlayCircleOutlined />, label: 'Karya' },
  '/layanan/views': { icon: <PhoneOutlined />, label: 'Layanan Publik' },
  '/statistics/views': { icon: <BarChartOutlined />, label: 'Data & Statistik' },
} as const;

/** Leaf routes di bawah grup Kamus - selectedKeys + auto-expand parent. */
const KAMUS_ROUTES = {
  '/words': { icon: <TranslationOutlined />, label: 'Kata' },
  '/word-of-day': { icon: <CalendarOutlined />, label: 'Kata Hari Ini' },
  '/contributions': { icon: <InboxOutlined />, label: 'Review' },
  '/discussions': { icon: <MessageOutlined />, label: 'Diskusi' },
  '/jinye': { icon: <MessageOutlined />, label: 'Jinye' },
  '/translations': { icon: <TranslationOutlined />, label: 'Usulan terjemahan' },
  '/word-suggestions': { icon: <EditOutlined />, label: 'Usul Edit' },
  '/lemma-merges': { icon: <MergeCellsOutlined />, label: 'Gabung kata' },
  '/comment-blocklist': { icon: <StopOutlined />, label: 'Blocklist' },
  '/search-misses': { icon: <SearchOutlined />, label: 'Pencarian' },
  '/vote-moderation': { icon: <LikeOutlined />, label: 'Vote' },
  '/periksa-kata-stats': { icon: <LikeOutlined />, label: 'Periksa Kata' },
  '/categories': { icon: <BookOutlined />, label: 'Kategori' },
  // PRD relasi-lemma: kelompok makna (lema bermakna sama/berdekatan).
  '/word-groups': { icon: <TeamOutlined />, label: 'Kelompok makna' },
} as const;

/** Leaf routes di bawah grup Eksplorasi. */
const EKSPLORASI_ROUTES = {
  '/encyclopedia': { icon: <ReadOutlined />, label: 'Ensiklopedia' },
  '/encyclopedia/categories': { icon: <TagsOutlined />, label: 'Kategori ensiklopedia' },
  '/tutur-adat': { icon: <BookOutlined />, label: 'Tutur Adat' },
  '/place-categories': { icon: <TagsOutlined />, label: 'Kategori tempat' },
  '/regions': { icon: <CompassOutlined />, label: 'Wilayah' },
  '/statistics': { icon: <LineChartOutlined />, label: 'Data & Statistik' },
  '/places': { icon: <EnvironmentOutlined />, label: 'Wisata' },
  '/events': { icon: <CalendarOutlined />, label: 'Acara' },
  '/usaha': { icon: <ShopOutlined />, label: 'Usaha' },
  '/layanan': { icon: <PhoneOutlined />, label: 'Layanan Publik' },
  '/layanan/kategori': { icon: <AppstoreOutlined />, label: 'Kategori layanan' },
  '/karya': { icon: <PlayCircleOutlined />, label: 'Karya' },
  '/pantun': { icon: <ReadOutlined />, label: 'Pantun' },
  '/baleho': { icon: <AppstoreOutlined />, label: 'Baleho' },
  '/leaderboard': { icon: <TrophyOutlined />, label: 'Papan peringkat' },
  '/usaha-categories': { icon: <AppstoreOutlined />, label: 'Kategori usaha' },
  '/usaha-claims': { icon: <KeyOutlined />, label: 'Klaim usaha' },
  '/culinary': { icon: <CoffeeOutlined />, label: 'Kuliner' },
  '/community': { icon: <TeamOutlined />, label: 'Komunitas' },
  '/culinary-categories': { icon: <AppstoreOutlined />, label: 'Kategori kuliner' },
  '/culinary-claims': { icon: <KeyOutlined />, label: 'Klaim kuliner' },
} as const;

/** Leaf routes di bawah grup Laporan - semua antrean laporan terpusat. */
const LAPORAN_ROUTES = {
  '/content-reports': { icon: <WarningOutlined />, label: 'UGC' },
  '/word-reports': { icon: <WarningOutlined />, label: 'Entri' },
  '/jinye-reports': { icon: <WarningOutlined />, label: 'Jinye' },
  '/encyclopedia/reports': { icon: <WarningOutlined />, label: 'Ensiklopedia' },
  '/tutur-adat/reports': { icon: <WarningOutlined />, label: 'Tutur Adat' },
  '/usaha-reports': { icon: <WarningOutlined />, label: 'Usaha' },
  '/culinary-reports': { icon: <WarningOutlined />, label: 'Kuliner' },
  '/pantun-reports': { icon: <WarningOutlined />, label: 'Pantun' },
  '/bug-reports': { icon: <FlagOutlined />, label: 'Kritik, Masukan atau Saran' },
} as const;

/** Leaf routes di bawah grup Notifikasi. */
const NOTIFICATION_ROUTES = {
  '/notification-templates': { icon: <FileTextOutlined />, label: 'Template' },
  '/notification-campaigns': { icon: <SendOutlined />, label: 'Campaign' },
  '/announcements': { icon: <SoundOutlined />, label: 'Pengumuman' },
} as const;

/** Leaf routes di bawah grup System. */
const SYSTEM_ROUTES = {
  '/system/database': { icon: <DatabaseOutlined />, label: 'Database' },
  '/system/supabase': { icon: <CloudUploadOutlined />, label: 'Supabase' },
  '/system/config': { icon: <SettingOutlined />, label: 'Konfigurasi' },
  '/system/mobile-release': { icon: <MobileOutlined />, label: 'Mobile Release' },
  '/system/whatsapp': { icon: <WhatsAppOutlined />, label: 'WhatsApp' },
  '/system/email': { icon: <MailOutlined />, label: 'Email' },
} as const;

type AnalyticsRoute = keyof typeof ANALYTICS_ROUTES;
type KamusRoute = keyof typeof KAMUS_ROUTES;
type EksplorasiRoute = keyof typeof EKSPLORASI_ROUTES;
type LaporanRoute = keyof typeof LAPORAN_ROUTES;
type NotificationRoute = keyof typeof NOTIFICATION_ROUTES;
type SystemRoute = keyof typeof SYSTEM_ROUTES;
type TopRoute =
  | '/comments'
  | '/chat-moderation'
  | '/achievements'
  | '/stickers'
  | '/profile-covers'
  | '/users'
  | '/sponsorships'
  | '/cashflow'
  | '/audit-logs'
  | '/verifier-applications'
  | '/legal'
  | '/oauth';
type MenuRoute =
  | AnalyticsRoute
  | KamusRoute
  | EksplorasiRoute
  | LaporanRoute
  | NotificationRoute
  | SystemRoute
  | TopRoute;

const ANALYTICS_GROUP_KEY = 'analitik';
const KAMUS_GROUP_KEY = 'kamus';
const EKSPLORASI_GROUP_KEY = 'eksplorasi';
const LAPORAN_GROUP_KEY = 'laporan';
const NOTIFICATION_GROUP_KEY = 'notifikasi';
const SYSTEM_GROUP_KEY = 'system';

const BREADCRUMB_LABELS: Record<string, string> = {
  dashboard: 'Analitik',
  words: 'Kata',
  'word-of-day': 'Kata Hari Ini',
  contributions: 'Review',
  'discussions': 'Ruang Diskusi',
  jinye: 'Jinye',
  'jinye-reports': 'Jinye',
  'content-reports': 'UGC',
  translations: 'Usulan terjemahan',
  'word-suggestions': 'Usul Edit',
  'lemma-merges': 'Gabung kata',
  'word-reports': 'Entri',
  comments: 'Komentar',
  'comment-blocklist': 'Blocklist',
  'chat-moderation': 'Moderasi chat',
  'search-misses': 'Pencarian',
  'vote-moderation': 'Vote',
  'periksa-kata-stats': 'Periksa Kata',
  'audit-logs': 'Audit Log',
  'bug-reports': 'Kritik, Masukan atau Saran',
  users: 'Pengguna',
  abuse: 'Abuse',
  'verifier-applications': 'Pengajuan verifikator',
  'notification-campaigns': 'Campaign',
  'notification-templates': 'Template',
  announcements: 'Pengumuman',
  achievements: 'Pencapaian',
  stickers: 'Stiker',
  cashflow: 'Keuangan',
  'profile-covers': 'Cover Profil',
  encyclopedia: 'Ensiklopedia',
  'tutur-adat': 'Tutur Adat',
  categories: 'Kategori',
  regions: 'Wilayah',
  statistics: 'Data & Statistik',
  places: 'Wisata',
  events: 'Acara',
  'usaha-categories': 'Kategori usaha',
  'usaha-claims': 'Klaim usaha',
  'usaha-reports': 'Usaha',
  usaha: 'Usaha',
  layanan: 'Layanan Publik',
  kategori: 'Kategori layanan',
  karya: 'Karya',
  culinary: 'Kuliner',
  'culinary-categories': 'Kategori kuliner',
  'culinary-claims': 'Klaim kuliner',
  'culinary-reports': 'Kuliner',
  pantun: 'Pantun',
  'pantun-reports': 'Pantun',
  profile: 'Profil',
  legal: 'Legal',
  oauth: 'OAuth',
  system: 'System',
  database: 'Database',
  supabase: 'Supabase',
  config: 'Konfigurasi',
  whatsapp: 'WhatsApp',
};

function topPath(pathname: string): string {
  return '/' + (pathname.split('/').filter(Boolean)[0] ?? '');
}

function groupKeyForPath(pathname: string): string | null {
  const top = topPath(pathname);
  if (
    top === '/dashboard' ||
    pathname === '/places/views' ||
    pathname === '/words/views' ||
    pathname === '/usaha/views' ||
    pathname === '/culinary/views' ||
    pathname === '/encyclopedia/views' ||
    pathname === '/statistics/views'
  ) {
    return ANALYTICS_GROUP_KEY;
  }
  // Laporan dulu: /encyclopedia/reports & /tutur-adat/reports jangan tertelan grup Eksplorasi.
  if (pathname in LAPORAN_ROUTES || top in LAPORAN_ROUTES) return LAPORAN_GROUP_KEY;
  if (top in KAMUS_ROUTES) return KAMUS_GROUP_KEY;
  if (pathname in EKSPLORASI_ROUTES || top in EKSPLORASI_ROUTES) return EKSPLORASI_GROUP_KEY;
  if (top in NOTIFICATION_ROUTES) return NOTIFICATION_GROUP_KEY;
  if (pathname.startsWith('/system')) return SYSTEM_GROUP_KEY;
  return null;
}

/**
 * Console layout - dipakai SEMUA halaman yang sudah ter-autentikasi.
 * Berisi: sider menu navigasi, header (breadcrumb + profil user), content
 * (Outlet). Guard utama (redirect saat belum login) dilakukan di router
 * `beforeLoad`; di sini cuma guard reaktif untuk momen logout/sesi mati.
 */
export function ConsoleLayout() {
  const { user, isAuthenticated } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { message } = AntdApp.useApp();
  const logoutMutation = useLogout();
  const {
    token: { colorBgContainer, borderRadiusLG, colorFillAlter },
  } = theme.useToken();

  const isLoggedIn = isAuthenticated || !!user;
  const openUgcReports = useOpenContentReportCount();
  const openUgcCount = openUgcReports.data ?? 0;

  const menuItems = useMemo((): MenuProps['items'] => {
    const canModerateContent =
      user?.role === 'root' || user?.role === 'admin' || user?.role === 'reviewer';
    const canManageUsers = user?.role === 'root' || user?.role === 'admin';

    const kamusChildren = (Object.entries(KAMUS_ROUTES) as [KamusRoute, (typeof KAMUS_ROUTES)[KamusRoute]][])
      .filter(([key]) =>
        key === '/discussions'
          ? canModerateContent || user?.role === 'editor'
          : key === '/vote-moderation' ||
              key === '/periksa-kata-stats' ||
              key === '/word-suggestions' ||
              key === '/lemma-merges' ||
              key === '/jinye' ||
              key === '/translations'
            ? canModerateContent
            : key === '/comment-blocklist'
              ? canManageUsers
              : true,
      )
      .map(([key, { icon, label }]) => ({ key, icon, label }));

    const laporanChildren = (
      Object.entries(LAPORAN_ROUTES) as [LaporanRoute, (typeof LAPORAN_ROUTES)[LaporanRoute]][]
    )
      .filter(([key]) =>
        key === '/bug-reports'
          ? canManageUsers
          : key === '/word-reports'
            ? canModerateContent || user?.role === 'editor'
            : canModerateContent,
      )
      .map(([key, { icon, label }]) => ({
        key,
        icon,
        label:
          key === '/content-reports' && openUgcCount > 0 ? (
            <span>
              {label}{' '}
              <Badge count={openUgcCount} size="small" overflowCount={99} />
            </span>
          ) : (
            label
          ),
      }));

    const analyticsChildren = (
      Object.entries(ANALYTICS_ROUTES) as [AnalyticsRoute, (typeof ANALYTICS_ROUTES)[AnalyticsRoute]][]
    )
      .filter(
        ([key]) =>
          key === '/dashboard'
            ? user?.role === 'admin' || user?.role === 'root'
            : key !== '/dashboard/traffic' && key !== '/dashboard/play' && key !== '/dashboard/mobile'
              ? true
              : canManageUsers,
      )
      .map(([key, { icon, label }]) => ({ key, icon, label }));

    const items: MenuProps['items'] = [
      {
        key: ANALYTICS_GROUP_KEY,
        icon: <BarChartOutlined />,
        label: 'Analitik',
        children: analyticsChildren,
      },
      {
        key: KAMUS_GROUP_KEY,
        icon: <BookOutlined />,
        label: 'Kamus',
        children: kamusChildren,
      },
      { key: '/comments', icon: <CommentOutlined />, label: 'Komentar' },
    ];
    // Endpoint salinan moderasi chat = admin/root saja.
    if (canManageUsers) {
      items.push({ key: '/chat-moderation', icon: <MessageOutlined />, label: 'Moderasi chat' });
    }
    if (canModerateContent) {
      items.push({
        key: EKSPLORASI_GROUP_KEY,
        icon: <CompassOutlined />,
        label: 'Eksplorasi',
        children: (
          Object.entries(EKSPLORASI_ROUTES) as [
            EksplorasiRoute,
            (typeof EKSPLORASI_ROUTES)[EksplorasiRoute],
          ][]
        )
          .filter(([key]) =>
            (key === '/baleho' || key === '/leaderboard' || key === '/statistics') ? canManageUsers : true,
          )
          .map(([key, { icon, label }]) => ({ key, icon, label })),
      });
    }
    if (laporanChildren.length > 0) {
      items.push({
        key: LAPORAN_GROUP_KEY,
        icon: <WarningOutlined />,
        label: 'Laporan',
        children: laporanChildren,
      });
    }
    // Pencapaian: katalog border/badge/stiker reward + evaluasi otomatis (root menu).
    items.push({ key: '/achievements', icon: <TrophyOutlined />, label: 'Pencapaian' });
    // Katalog stiker chat/komentar (beda dari reward achievement).
    items.push({ key: '/stickers', icon: <AppstoreOutlined />, label: 'Stiker' });
    items.push({ key: '/profile-covers', icon: <PictureOutlined />, label: 'Cover Profil' });
    if (canManageUsers) {
      items.push({ key: '/users', icon: <UserOutlined />, label: 'Pengguna' });
      items.push({
        key: '/sponsorships',
        icon: <ShopOutlined />,
        label: 'Sponsor & Mitra',
      });
      items.push({ key: '/cashflow', icon: <WalletOutlined />, label: 'Keuangan' });
      items.push({
        key: '/verifier-applications',
        icon: <SafetyCertificateOutlined />,
        label: 'Pengajuan verifikator',
      });
      items.push({
        key: NOTIFICATION_GROUP_KEY,
        icon: <NotificationOutlined />,
        label: 'Notifikasi',
        children: (
          Object.entries(NOTIFICATION_ROUTES) as [
            NotificationRoute,
            (typeof NOTIFICATION_ROUTES)[NotificationRoute],
          ][]
        ).map(([key, { icon, label }]) => ({ key, icon, label })),
      });
      items.push({ key: '/legal', icon: <FileProtectOutlined />, label: 'Legal' });
      items.push({ key: '/oauth', icon: <ApiOutlined />, label: 'OAuth' });
      items.push({
        key: SYSTEM_GROUP_KEY,
        icon: <CloudServerOutlined />,
        label: 'System',
        children: (
          Object.entries(SYSTEM_ROUTES) as [SystemRoute, (typeof SYSTEM_ROUTES)[SystemRoute]][]
        ).map(([key, { icon, label }]) => ({ key, icon, label })),
      });
    }
    items.push({ key: '/audit-logs', icon: <AuditOutlined />, label: 'Audit Log' });
    return items;
  }, [user?.role, openUgcCount]);

  const breadcrumbItems = useMemo(() => {
    const segments = pathname.split('/').filter(Boolean);
    const label = BREADCRUMB_LABELS[segments[0]] ?? 'Halaman';
    const inNotificationGroup = groupKeyForPath(pathname) === NOTIFICATION_GROUP_KEY;
    const inEksplorasiGroup = groupKeyForPath(pathname) === EKSPLORASI_GROUP_KEY;
    const inLaporanGroup = groupKeyForPath(pathname) === LAPORAN_GROUP_KEY;
    const inSystemGroup = groupKeyForPath(pathname) === SYSTEM_GROUP_KEY;
    const items = [
      { title: 'Konsol' },
      ...(inNotificationGroup ? [{ title: 'Notifikasi' }] : []),
      ...(inEksplorasiGroup ? [{ title: 'Eksplorasi' }] : []),
      ...(inLaporanGroup ? [{ title: 'Laporan' }] : []),
      ...(inSystemGroup
        ? [
            { title: 'System' },
            ...(segments[1] ? [{ title: BREADCRUMB_LABELS[segments[1]] ?? segments[1] }] : []),
          ]
        : segments.length
          ? [{ title: label }]
          : []),
    ];
    const subLabel =
      segments[0] === 'system'
        ? undefined
        : segments[0] === 'dashboard'
        ? segments[1] === 'traffic'
          ? 'Trafik Web'
          : segments[1] === 'play'
          ? 'Play Store'
          : 'Ringkasan'
        : segments[0] === 'words'
        ? segments[1] === 'new'
          ? 'Tambah Kata'
          : segments[1] === 'import-history'
            ? segments[2]
              ? 'Detail impor'
              : 'Riwayat impor'
            : segments[2] === 'edit'
              ? 'Edit Kata'
              : segments[1]
                ? 'Detail Kata'
                : undefined
        : segments[0] === 'contributions' && segments[1]
          ? 'Detail Kontribusi'
          : segments[0] === 'discussions' && segments[1]
            ? 'Detail'
            : segments[0] === 'verifier-applications' && segments[1]
              ? 'Detail pengajuan'
              : segments[0] === 'notification-campaigns' && segments[1]
                ? 'Detail campaign'
                : undefined;
    if (subLabel) {
      items.push({ title: subLabel });
    }
    return items;
  }, [pathname]);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate({ to: '/login' });
    }
  }, [isLoggedIn, navigate]);

  const currentMenuKey =
    pathname in ANALYTICS_ROUTES ||
    pathname in KAMUS_ROUTES ||
    pathname in EKSPLORASI_ROUTES ||
    pathname in LAPORAN_ROUTES ||
    pathname in NOTIFICATION_ROUTES ||
    pathname in SYSTEM_ROUTES ||
    pathname.startsWith('/system/') ||
    pathname.startsWith('/dashboard/')
      ? pathname
      : topPath(pathname) === '/'
        ? '/dashboard'
        : topPath(pathname);
  const activeGroupKey = groupKeyForPath(pathname);

  // Controlled openKeys: route di bawah grup → parent tetap expand;
  // user boleh collapse manual, tapi navigasi ke child me-expand lagi.
  // Sesuaikan saat render (bukan effect) supaya tidak cascade commit.
  const [openKeys, setOpenKeys] = useState<string[]>(() =>
    activeGroupKey ? [activeGroupKey] : [],
  );
  const [expandedForMenuKey, setExpandedForMenuKey] = useState(currentMenuKey);
  if (activeGroupKey && expandedForMenuKey !== currentMenuKey) {
    setExpandedForMenuKey(currentMenuKey);
    if (!openKeys.includes(activeGroupKey)) {
      setOpenKeys([...openKeys, activeGroupKey]);
    }
  }

  return (
    <Layout className="console-layout">
      <Sider collapsible collapsedWidth={56} breakpoint="lg" width={220} theme="dark">
        <div className="console-layout__sider-brand">
          <img
            className="console-layout__sider-logo"
            src="/logo_white.webp"
            alt="SambasKu"
            width={512}
            height={678}
            decoding="async"
          />
        </div>
        <div className="console-layout__sider-menu">
          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[currentMenuKey]}
            openKeys={openKeys}
            onOpenChange={setOpenKeys}
            items={menuItems}
            onClick={({ key }) => {
              // Parent group key ('kamus') tidak navigate - hanya leaf path
              if (key.startsWith('/')) {
                navigate({ to: key as MenuRoute });
              }
            }}
          />
        </div>
      </Sider>
      <Layout>
        <Header
          style={{
            background: colorBgContainer,
            paddingInline: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: `1px solid ${colorFillAlter}`,
          }}
        >
          <Breadcrumb items={breadcrumbItems} />
          <Space size={16} align="center">
            {user?.role === 'root' || user?.role === 'admin' ? <ApiHostSwitcher /> : null}
            <Dropdown
              menu={{
                items: [
                  { key: 'profile', icon: <UserOutlined />, label: 'Profil' },
                  { key: 'logout', icon: <LogoutOutlined />, label: 'Keluar', danger: true },
                ],
                onClick: async ({ key }) => {
                  if (key === 'profile') {
                    navigate({ to: '/profile' });
                    return;
                  }
                  if (key !== 'logout') return;
                  await logoutMutation.mutateAsync(undefined, {
                    onError: () => message.warning('Gagal logout di server, tetapi sesi lokal dibersihkan'),
                  });
                },
              }}
              trigger={['click']}
            >
              <Button type="text" style={{ height: '100%' }}>
                <Space size={8}>
                  <Avatar size="small" icon={<UserOutlined />} />
                  <Typography.Text strong>
                    {user?.display_name?.trim() || user?.username || 'Pengguna'}
                  </Typography.Text>
                  {user ? <Tag color="blue">{ROLE_LABELS[user.role as UserRole] ?? user.role}</Tag> : null}
                </Space>
              </Button>
            </Dropdown>
          </Space>
        </Header>
        <Content className="console-layout__content">
          <ApiTierBanner />
          <div
            className="console-layout__card"
            style={{
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}