import type { MobileTrendPoint, MobileTotals } from '../domain/mobile-analytics';

/** Rata-rata DAU harian dari titik tren (bukan MAU). */
export function avgDauFromTrend(trend: MobileTrendPoint[]): number {
  if (trend.length === 0) return 0;
  const sum = trend.reduce((a, p) => a + p.active_users, 0);
  return Math.round(sum / trend.length);
}

/** Stickiness: rata-rata DAU harian / pengguna aktif rentang (MAU proxy). */
export function stickinessRatio(trend: MobileTrendPoint[], totals: MobileTotals): number {
  const mau = totals.active_users;
  if (mau <= 0) return 0;
  return avgDauFromTrend(trend) / mau;
}

export function sessionsPerDau(totals: MobileTotals): number {
  const dau = totals.active_users;
  if (dau <= 0) return 0;
  return totals.sessions / dau;
}

/** Durasi GA4 (detik) → teks singkat. */
export function fmtDuration(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '—';
  const s = Math.round(sec);
  if (s < 60) return `${s} d`;
  const m = Math.floor(s / 60);
  const r = s % 60;
  if (m < 60) return r > 0 ? `${m} m ${r} d` : `${m} m`;
  const h = Math.floor(m / 60);
  const rm = m % 60;
  return rm > 0 ? `${h} j ${rm} m` : `${h} j`;
}

export function fmtPercentRatio(ratio: number): string {
  if (!Number.isFinite(ratio) || ratio <= 0) return '—';
  return `${(ratio * 100).toFixed(1)}%`;
}

export function trendToCsv(points: MobileTrendPoint[]): string {
  const header = 'date,active_users,sessions,event_count';
  const rows = points.map((p) => `${p.date},${p.active_users},${p.sessions},${p.event_count}`);
  return [header, ...rows].join('\n');
}

export function downloadTrendCsv(points: MobileTrendPoint[], filename: string): void {
  const blob = new Blob([trendToCsv(points)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}