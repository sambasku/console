import { describe, expect, it } from 'vitest';
import {
  avgDauFromTrend,
  fmtDuration,
  sessionsPerDau,
  stickinessRatio,
  trendToCsv,
} from '../../presentation/engagement-metrics';

describe('engagement-metrics', () => {
  it('avgDauFromTrend', () => {
    expect(avgDauFromTrend([])).toBe(0);
    expect(
      avgDauFromTrend([
        { date: '2026-01-01', active_users: 10, sessions: 0, event_count: 0 },
        { date: '2026-01-02', active_users: 20, sessions: 0, event_count: 0 },
      ]),
    ).toBe(15);
  });

  it('stickiness dan sesi per DAU', () => {
    const trend = [
      { date: '2026-01-01', active_users: 100, sessions: 0, event_count: 0 },
    ];
    const totals = {
      active_users: 1000,
      total_users: 0,
      new_users: 0,
      sessions: 3000,
      event_count: 0,
      engagement_rate: 0.3,
      avg_session_duration_sec: 120,
    };
    expect(stickinessRatio(trend, totals)).toBeCloseTo(0.1);
    expect(sessionsPerDau(totals)).toBe(3);
  });

  it('fmtDuration dan CSV', () => {
    expect(fmtDuration(45)).toBe('45 d');
    expect(fmtDuration(125)).toBe('2 m 5 d');
    const csv = trendToCsv([
      { date: '2026-01-01', active_users: 1, sessions: 2, event_count: 3 },
    ]);
    expect(csv).toContain('2026-01-01,1,2,3');
  });
});