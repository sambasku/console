export type TopUserSort = 'sessions' | 'active_days' | 'total_duration_sec';

export interface TopUserRow {
  user_id: string;
  username: string;
  display_name: string | null;
  session_count: number;
  active_days: number;
  total_duration_sec: number;
  avg_session_duration_sec: number;
}

export interface TopUsersReport {
  days: number;
  sort: TopUserSort;
  users: TopUserRow[];
}