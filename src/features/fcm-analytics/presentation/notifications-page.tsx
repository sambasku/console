import { useState } from 'react';
import { ReloadOutlined } from '@ant-design/icons';
import { useIsFetching, useQueryClient } from '@tanstack/react-query';
import { getRouteApi, useNavigate } from '@tanstack/react-router';
import { Button, DatePicker, Result, Segmented, Tabs } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import { PageHeader } from '@/shared/components/page-header';
import { useAuth } from '@/shared/auth/use-auth';
import { RANGE_PRESET_LABELS } from '@/features/web-analytics/domain/date-range';
import {
  MOBILE_SECTIONS,
  MOBILE_SECTION_LABELS,
  type MobileSection,
} from '@/features/mobile-analytics/domain/mobile-analytics';
import { MobileTab } from '@/features/mobile-analytics/presentation/mobile-tab';
import {
  APP_ENGAGEMENT_SECTION_LABELS,
  APP_ENGAGEMENT_SECTIONS,
  type AppEngagementSection,
} from '@/features/app-engagement/domain/app-engagement-tabs';
import { InternalStatsTab, daysFromTrafficRange } from '@/features/app-engagement/presentation/internal-stats-tab';
import { TopUsersTab } from '@/features/app-engagement/presentation/top-users-tab';
import { FCM_SECTION_LABELS, FCM_SECTIONS, type FcmSection, type RangePreset } from '../domain/fcm-analytics';
import { DeliveryTab } from './components/delivery-tab';
import { EngagementTab } from './components/engagement-tab';

const routeApi = getRouteApi('/console-layout/dashboard/mobile');

/** Batas rentang custom - selaras validasi API. */
const MAX_CUSTOM_DAYS = 366;

const ALL_TABS = [...MOBILE_SECTIONS, ...APP_ENGAGEMENT_SECTIONS, ...FCM_SECTIONS] as const;
type NotificationsTab = MobileSection | AppEngagementSection | FcmSection;

export interface NotificationsSearch {
  tab: NotificationsTab;
  range: RangePreset;
  start?: string;
  end?: string;
}

const YMD = /^\d{4}-\d{2}-\d{2}$/;

/** Search params `/dashboard/mobile` - nilai asing jatuh ke default. */
export function parseNotificationsSearch(search: Record<string, unknown>): NotificationsSearch {
  const tab = ALL_TABS.includes(search.tab as NotificationsTab) ? (search.tab as NotificationsTab) : 'overview';
  const start = typeof search.start === 'string' && YMD.test(search.start) ? search.start : undefined;
  const end = typeof search.end === 'string' && YMD.test(search.end) ? search.end : undefined;
  const preset = (['7d', '28d', '90d', 'custom'] as const).includes(search.range as RangePreset)
    ? (search.range as RangePreset)
    : '28d';
  if (preset === 'custom' && (!start || !end || start > end)) return { tab, range: '28d' };
  return preset === 'custom' ? { tab, range: preset, start, end } : { tab, range: preset };
}

/** Halaman Trafik Mobile - analitik app mobile (notifikasi push + engagement). */
export function NotificationsPage() {
  const search = routeApi.useSearch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const isFetching =
    useIsFetching({ queryKey: ['fcm-analytics'] }) +
      useIsFetching({ queryKey: ['mobile-analytics'] }) +
      useIsFetching({ queryKey: ['app-engagement'] }) >
    0;
  const { user } = useAuth();
  const [customOpen, setCustomOpen] = useState(search.range === 'custom');

  if (user?.role !== 'root' && user?.role !== 'admin') {
    return (
      <Result
        status="403"
        title="Khusus admin"
        subTitle="Halaman Trafik Mobile cuma bisa dibuka admin dan root."
      />
    );
  }

  const setSearch = (next: NotificationsSearch) => void navigate({ to: '/dashboard/mobile', search: next });
  const query =
    search.range === 'custom'
      ? { range: 'custom' as const, start: search.start, end: search.end }
      : { range: search.range };

  const onPresetChange = (value: RangePreset) => {
    if (value === 'custom') {
      setCustomOpen(true);
      return;
    }
    setCustomOpen(false);
    setSearch({ tab: search.tab, range: value });
  };

  const onCustomChange = (dates: [Dayjs | null, Dayjs | null] | null) => {
    const [start, end] = dates ?? [];
    if (!start || !end) return;
    setSearch({ tab: search.tab, range: 'custom', start: start.format('YYYY-MM-DD'), end: end.format('YYYY-MM-DD') });
  };

  const yesterday = dayjs().subtract(1, 'day').endOf('day');

  return (
    <div className="dashboard">
      <PageHeader
        title="Trafik Mobile"
        subtitle="GA4 mobile, data sesi internal (WIB), ranking user login, dan notifikasi push."
        extra={
          <Button
            icon={<ReloadOutlined />}
            loading={isFetching}
            onClick={() => {
              void queryClient.invalidateQueries({ queryKey: ['fcm-analytics'] });
              void queryClient.invalidateQueries({ queryKey: ['mobile-analytics'] });
              void queryClient.invalidateQueries({ queryKey: ['app-engagement'] });
            }}
          >
            Muat ulang
          </Button>
        }
      />

      <div className="traffic__toolbar">
        <Segmented<RangePreset>
          value={customOpen ? 'custom' : search.range}
          onChange={onPresetChange}
          options={(['7d', '28d', '90d', 'custom'] as const).map((p) => ({ value: p, label: RANGE_PRESET_LABELS[p] }))}
        />
        {customOpen ? (
          <DatePicker.RangePicker
            allowClear={false}
            format="D MMM YYYY"
            value={search.start && search.end ? [dayjs(search.start), dayjs(search.end)] : null}
            onChange={onCustomChange}
            disabledDate={(current, info) =>
              current.isAfter(yesterday) ||
              (info.from ? Math.abs(current.diff(info.from, 'day')) >= MAX_CUSTOM_DAYS : false)
            }
          />
        ) : null}
        <span className="traffic__toolbar-note">Data delivery tersedia dari sekitar 14 hari terakhir.</span>
      </div>

      <Tabs
        activeKey={search.tab}
        onChange={(tab) => setSearch({ ...search, tab: tab as NotificationsSearch['tab'] })}
        items={[
          ...MOBILE_SECTIONS.map((s) => ({ key: s, label: MOBILE_SECTION_LABELS[s] })),
          ...APP_ENGAGEMENT_SECTIONS.map((s) => ({
            key: s,
            label: APP_ENGAGEMENT_SECTION_LABELS[s],
          })),
          ...FCM_SECTIONS.map((s) => ({ key: s, label: FCM_SECTION_LABELS[s] })),
        ]}
        className="traffic__tabs"
      />

      {MOBILE_SECTIONS.includes(search.tab as MobileSection) ? (
        <MobileTab section={search.tab as MobileSection} query={query} />
      ) : null}
      {APP_ENGAGEMENT_SECTIONS.includes(search.tab as AppEngagementSection) ? (
        (() => {
          const days = daysFromTrafficRange(search.range, search.start, search.end);
          return search.tab === 'internal' ? (
            <InternalStatsTab days={days} />
          ) : (
            <TopUsersTab days={days} />
          );
        })()
      ) : null}
      {search.tab === 'delivery' ? <DeliveryTab query={query} /> : null}
      {search.tab === 'engagement' ? <EngagementTab query={query} /> : null}
    </div>
  );
}
