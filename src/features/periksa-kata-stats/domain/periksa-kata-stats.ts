export type PeriksaKataStatsDays = 7 | 28 | 30 | 90;

export interface PeriksaKataStatsSummaryWire {
  meanings_verified_by_warga: number;
  distinct_words_with_warga_meaning: number;
  words_fully_attributed_warga: number;
  pending_unverified_meanings: number;
  pending_with_any_vote: number;
  meanings_rejected_by_warga: number;
  total_meaning_vote_rows: number;
  unique_voters_on_meanings: number;
}

export interface PeriksaKataStatsWire {
  days: number;
  summary: PeriksaKataStatsSummaryWire;
  thresholds: {
    auto_verify_by_vote_enabled: boolean;
    net_threshold: number;
    unique_voters_threshold: number;
  };
  daily_verified: { date_wib: string; count: number }[];
  recent_verified: {
    word_id: string;
    meaning_id: string;
    lemma: string;
    verified_at: string;
  }[];
}