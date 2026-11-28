import { useMutation, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { normalizeError } from '@/shared/api/error';
import {
  createAdminUserRequest,
  setCanContributeRequest,
  setUserActiveRequest,
  setUserSponsorRequest,
  updateUserRoleRequest,
  updateUserTeamRequest,
  verifyUserEmailRequest,
  type CreateAdminUserInput,
} from '../infrastructure/user-admin-api';
import type { AdminUserRole } from '../domain/user-admin';

export interface UpdateRoleVariables {
  id: string;
  role: Exclude<AdminUserRole, 'root'>;
  username: string;
  prevRole: AdminUserRole;
}

export function useUpdateUserRole() {
  const queryClient = useQueryClient();
  const { message } = App.useApp();

  return useMutation({
    mutationKey: ['admin-users', 'update-role'],
    mutationFn: (vars: UpdateRoleVariables) => updateUserRoleRequest(vars.id, vars.role),
    onSuccess: async (_, vars) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['admin-users'] }),
        queryClient.invalidateQueries({ queryKey: ['dashboard'] }),
      ]);
      message.success(
        `Role "${vars.username}" diubah: ${vars.prevRole} → ${vars.role} (semua perangkat target logout otomatis)`,
      );
    },
    onError: (err, vars) => {
      const e = normalizeError(err);
      message.warning(
        `Gagal ubah role "${vars.username}": ${e.message || 'Kesalahan tidak diketahui'}`,
      );
    },
  });
}

export function useSetCanContribute() {
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  return useMutation({
    mutationFn: (vars: { id: string; canContribute: boolean; username: string }) =>
      setCanContributeRequest(vars.id, vars.canContribute),
    onSuccess: async (_, vars) => {
      await queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      message.success(
        vars.canContribute
          ? `${vars.username} bisa mengirim usulan lagi.`
          : `Kontribusi ${vars.username} dihentikan.`,
      );
    },
    onError: (err) => {
      message.warning(normalizeError(err).message || 'Gagal mengubah hak kontribusi');
    },
  });
}

export function useCreateAdminUser() {
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  return useMutation({
    mutationFn: (input: CreateAdminUserInput) => createAdminUserRequest(input),
    onSuccess: async (user) => {
      await queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      message.success(
        user.is_active
          ? `${user.username} ditambahkan dan bisa masuk.`
          : `${user.username} ditambahkan dalam status nonaktif.`,
      );
    },
    onError: (err) => {
      message.warning(normalizeError(err).message || 'Gagal menambah pengguna');
    },
  });
}

export function useSetUserActive() {
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  return useMutation({
    mutationFn: (vars: { id: string; isActive: boolean; username: string }) =>
      setUserActiveRequest(vars.id, vars.isActive),
    onSuccess: async (_, vars) => {
      await queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      message.success(
        vars.isActive ? `${vars.username} diaktifkan.` : `${vars.username} dinonaktifkan.`,
      );
    },
    onError: (err, vars) => {
      message.warning(
        `Gagal mengubah status "${vars.username}": ${normalizeError(err).message || 'Kesalahan tidak diketahui'}`,
      );
    },
  });
}

/** Verifikasi email manual: untuk user yang mentok karena email OTP gagal terkirim. */
export function useVerifyUserEmail() {
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  return useMutation({
    mutationFn: (vars: { id: string; username: string }) => verifyUserEmailRequest(vars.id),
    onSuccess: async (_, vars) => {
      await queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      message.success(`Email ${vars.username} ditandai terverifikasi. User bisa login sekarang.`);
    },
    onError: (err, vars) => {
      message.warning(
        `Gagal verifikasi email "${vars.username}": ${normalizeError(err).message || 'Kesalahan tidak diketahui'}`,
      );
    },
  });
}

export function useUpdateUserTeam() {
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  return useMutation({
    mutationFn: (vars: {
      id: string;
      username: string;
      is_team?: boolean;
      team_full_name?: string | null;
      team_as?: string | null;
      team_note?: string | null;
      team_sort_order?: number | null;
    }) =>
      updateUserTeamRequest(vars.id, {
        is_team: vars.is_team,
        team_full_name: vars.team_full_name,
        team_as: vars.team_as,
        team_note: vars.team_note,
        team_sort_order: vars.team_sort_order,
      }),
    onSuccess: async (_, vars) => {
      await queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      message.success(
        vars.is_team === false
          ? `${vars.username} dikeluarkan dari Tim Kami.`
          : `Tim Kami ${vars.username} diperbarui.`,
      );
    },
    onError: (err) => {
      message.warning(normalizeError(err).message || 'Gagal memperbarui Tim Kami');
    },
  });
}

export function useSetUserSponsor() {
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  return useMutation({
    mutationFn: (vars: { id: string; username: string; isSponsor: boolean }) =>
      setUserSponsorRequest(vars.id, vars.isSponsor),
    onSuccess: async (_, vars) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['admin-users'] }),
        queryClient.invalidateQueries({ queryKey: ['admin-sponsorships'] }),
      ]);
      message.success(
        vars.isSponsor
          ? `${vars.username} ditandai sebagai sponsor.`
          : `${vars.username} dihapus dari daftar sponsor.`,
      );
    },
    onError: (err) => {
      message.warning(normalizeError(err).message || 'Gagal mengubah status sponsor');
    },
  });
}
