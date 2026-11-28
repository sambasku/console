import type { AdminUserWire } from '../infrastructure/user-admin-api';
import type { AdminUserListItem, AdminUserRole } from '../domain/user-admin';

export function normalizeAdminUserListItem(wire: AdminUserWire): AdminUserListItem {
  return {
    id: wire.id,
    username: wire.username,
    displayName: wire.display_name?.trim() || wire.username,
    email: wire.email,
    phone: wire.phone ?? null,
    role: wire.role as AdminUserRole,
  avatarUrl: wire.avatar_url?.trim() ? wire.avatar_url : null,
  authProviders: wire.auth_providers ?? [],
  isActive: wire.is_active,
  canContribute: wire.can_contribute ?? true,
  contributeMutedUntil: wire.contribute_muted_until ?? null,
  emailVerified: wire.email_verified ?? false,
  emailVerifiedAt: wire.email_verified_at ?? null,
  otpExpiresAt: wire.otp?.expires_at ?? null,
  isTeam: wire.is_team ?? false,
  teamFullName: wire.team_full_name ?? null,
  teamAs: wire.team_as ?? null,
  teamNote: wire.team_note ?? null,
  teamSortOrder: wire.team_sort_order ?? null,
  isSponsor: wire.is_sponsor ?? false,
  createdAt: wire.created_at,
    updatedAt: wire.updated_at,
  };
}
