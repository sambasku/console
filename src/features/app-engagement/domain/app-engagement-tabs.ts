export const APP_ENGAGEMENT_SECTIONS = ['internal', 'top_users'] as const;
export type AppEngagementSection = (typeof APP_ENGAGEMENT_SECTIONS)[number];

export const APP_ENGAGEMENT_SECTION_LABELS: Record<AppEngagementSection, string> = {
  internal: 'Data internal',
  top_users: 'Pengguna teratas',
};