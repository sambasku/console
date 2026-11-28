import { useCallback, useMemo, useState } from 'react';
import { createColumnHelper, useTable } from '@tanstack/react-table';
import { tableFeatureSet } from '../../../shared/components/table-features';
import { AlertOutlined, EditOutlined, PlusOutlined, ReloadOutlined, SaveOutlined, UserOutlined } from '@ant-design/icons';
import {
  Alert,
  App as AntdApp,
  Avatar,
  Button,
  Col,
  Flex,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Result,
  Row,
  Select,
  Space,
  Switch,
  Tabs,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import { formatDateTime } from '@/shared/utils/format-datetime';
import { DataTable } from '@/shared/components/data-table';
import { PageHeader } from '@/shared/components/page-header';
import { normalizeError } from '@/shared/api/error';
import { useAuth } from '@/shared/auth/use-auth';
import { useDebouncedValue } from '@/shared/hooks/use-debounced-value';
import { useUserAdminList, type UseUserAdminListArgs } from '../application/use-user-admin-list';
import {
  useSetCanContribute,
  useSetUserActive,
  useSetUserSponsor,
  useUpdateUserRole,
  useUpdateUserTeam,
  useVerifyUserEmail,
} from '../application/use-update-user-role';
import { CreateUserDrawer } from './create-user-drawer';
import { UserAbuseDrawer } from '@/features/abuse/presentation/user-abuse-drawer';
import { isMutedNow } from '@/features/abuse/domain/abuse';
import {
  CHANGEABLE_ROLES,
  PROVIDER_LABELS,
  PROVIDER_TAG_COLOR,
  ROLE_LABELS,
  ROLE_OPTIONS_SELECT,
  ROLE_TAG_COLOR,
  type AdminUserListItem,
  type AdminUserRole,
} from '../domain/user-admin';

type PendingRoleMap = Record<string, AdminUserRole | undefined>;

const columnHelper = createColumnHelper<typeof tableFeatureSet, AdminUserListItem>();

const allRoleFilterOptions: { value: AdminUserRole; label: string }[] = [
  ...(ROLE_OPTIONS_SELECT as unknown as { value: AdminUserRole; label: string }[]),
  { value: 'root', label: ROLE_LABELS.root },
];

export function UsersPage() {
  const { user } = useAuth();
  const canManage = user?.role === 'admin' || user?.role === 'root';
  const { message } = AntdApp.useApp();
  const [searchInput, setSearchInput] = useState('');
  const [filterRole, setFilterRole] = useState<AdminUserRole | undefined>();
  const [userTab, setUserTab] = useState<'all' | 'blocked'>('all');
  const [createOpen, setCreateOpen] = useState(false);
  const [pendingRoles, setPendingRoles] = useState<PendingRoleMap>({});
  const [teamModalUser, setTeamModalUser] = useState<AdminUserListItem | null>(null);
  const [teamForm] = Form.useForm<{
    team_full_name: string;
    team_as: string;
    team_note: string;
    team_sort_order: number | null;
  }>();
  const q = useDebouncedValue(searchInput, 300);
  const updateRole = useUpdateUserRole();
  const setContribute = useSetCanContribute();
  const setActive = useSetUserActive();
  const verifyEmail = useVerifyUserEmail();
  const updateTeam = useUpdateUserTeam();
  const setSponsor = useSetUserSponsor();

  const openTeamModal = useCallback((row: AdminUserListItem) => {
    setTeamModalUser(row);
    teamForm.setFieldsValue({
      team_full_name: row.teamFullName ?? '',
      team_as: row.teamAs ?? '',
      team_note: row.teamNote ?? '',
      team_sort_order: row.teamSortOrder ?? null,
    });
  }, [teamForm]);

  const saveTeamModal = useCallback(async () => {
    if (!teamModalUser) return;
    const values = await teamForm.validateFields();
    const teamFullName = (values.team_full_name ?? '').trim();
    const teamAs = values.team_as.trim();
    const note = values.team_note.trim();
    await updateTeam.mutateAsync({
      id: teamModalUser.id,
      username: teamModalUser.username,
      is_team: true,
      team_full_name: teamFullName.length > 0 ? teamFullName : null,
      team_as: teamAs.length > 0 ? teamAs : null,
      team_note: note.length > 0 ? note : null,
      team_sort_order: values.team_sort_order ?? null,
    });
    setTeamModalUser(null);
  }, [teamForm, teamModalUser, updateTeam]);
  const listArgs: UseUserAdminListArgs = {
    q,
    role: filterRole,
    canContribute: userTab === 'blocked' ? false : undefined,
  };
  const { items, hasMore, loadMore, isLoading, isFetching, isFetchingNextPage, isError, error, refetch } =
    useUserAdminList(listArgs);
  const [abuseUserId, setAbuseUserId] = useState<string | null>(null);
  const abuseUser = abuseUserId ? items.find((u) => u.id === abuseUserId) : undefined;

  const ensurePending = (row: AdminUserListItem) => {
    setPendingRoles((prev) => {
      if (prev[row.id] !== undefined) return prev;
      if (!CHANGEABLE_ROLES.includes(row.role as (typeof CHANGEABLE_ROLES)[number])) return prev;
      return { ...prev, [row.id]: row.role as AdminUserRole };
    });
  };

  const onChangePending = (id: string, next: AdminUserRole) => {
    setPendingRoles((prev) => ({ ...prev, [id]: next }));
  };

  const onSaveRole = useCallback(
    async (row: AdminUserListItem) => {
      const pending = pendingRoles[row.id];
      if (!pending || pending === row.role) return;
      if (!CHANGEABLE_ROLES.includes(pending as (typeof CHANGEABLE_ROLES)[number])) return;
      try {
        await updateRole.mutateAsync(
          {
            id: row.id,
            role: pending as Exclude<AdminUserRole, 'root'>,
            username: row.username,
            prevRole: row.role,
          },
          {
            onError: (err) => message.warning(normalizeError(err).message || 'Gagal ubah role'),
          },
        );
        setPendingRoles((prev) => {
          const next = { ...prev };
          delete next[row.id];
          return next;
        });
      } catch {
        // Handled via onError above & onError hook.
      }
    },
    [pendingRoles, updateRole, message],
  );

  const columns = useMemo(
    () => columnHelper.columns([
      columnHelper.accessor('username', {
        header: 'Pengguna',
        size: 280,
        meta: { fixed: 'left' },
        cell: (info) => {
          const row = info.row.original;
          return (
            <Flex gap={10} align="center">
              <Avatar
                size={32}
                shape="circle"
                src={row.avatarUrl ?? undefined}
                icon={<UserOutlined />}
                alt={row.displayName}
                style={{ flexShrink: 0 }}
              />
              <div>
                <Typography.Text strong>{row.displayName}</Typography.Text>
                <br />
                <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                  @{row.username}
                </Typography.Text>
                <br />
                <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                  {row.email}
                </Typography.Text>
              </div>
            </Flex>
          );
        },
      }),
      columnHelper.display({
        id: 'contribute',
        header: 'Kontribusi',
        size: 230,
        cell: (info) => {
          const row = info.row.original;
          const pending = setContribute.isPending && setContribute.variables?.id === row.id;
          return (
            <Flex gap={8} align="center" wrap>
              <Switch
                checked={row.canContribute}
                size="small"
                loading={pending}
                onChange={(next) =>
                  setContribute.mutate({
                    id: row.id,
                    canContribute: next,
                    username: row.username,
                  })
                }
              />
              {row.canContribute && isMutedNow(row.contributeMutedUntil) ? (
                <Tag color="orange">Dibatasi s/d {formatDateTime(row.contributeMutedUntil)}</Tag>
              ) : null}
            </Flex>
          );
        },
      }),
        columnHelper.accessor('role', {
          header: 'Peran',
          size: 160,
          cell: (info) => (
            <Tag color={ROLE_TAG_COLOR[info.getValue()]}>{ROLE_LABELS[info.getValue()]}</Tag>
          ),
        }),
        columnHelper.accessor('phone', {
        header: 'Nomor HP',
        size: 150,
        cell: (info) => info.getValue() ?? '-',
      }),
      columnHelper.accessor('authProviders', {
          header: 'Onboard',
          size: 140,
          cell: (info) => {
            const providers = info.getValue();
            if (providers.length === 0) return <Tag>Email</Tag>;
            return (
              <Flex gap={4} wrap>
                {providers.map((p) => (
                  <Tag key={p} color={PROVIDER_TAG_COLOR[p] ?? 'default'}>
                    {PROVIDER_LABELS[p] ?? p}
                  </Tag>
                ))}
              </Flex>
            );
          },
        }),
      columnHelper.accessor('emailVerified', {
        header: 'Verifikasi email',
        size: 230,
        cell: (info) => {
          const row = info.row.original;
          if (row.emailVerified) {
            return (
              <Tooltip title={row.emailVerifiedAt ? `Terverifikasi ${formatDateTime(row.emailVerifiedAt)}` : undefined}>
                <Tag color="green">Terverifikasi</Tag>
              </Tooltip>
            );
          }
          // ponytail: label pakai keberadaan OTP, bukan hitung Date.now() saat render
          // (aturan react-hooks/purity). Admin lihat tanggal kadaluarsa langsung.
          const otpExpiresAt = row.otpExpiresAt;
          return (
            <Flex gap={6} align="center" wrap>
              {otpExpiresAt ? (
                <Tag color="orange">Menunggu OTP s/d {formatDateTime(otpExpiresAt)}</Tag>
              ) : (
                <Tag color="red">Belum verifikasi</Tag>
              )}
              <Popconfirm
                title={`Verifikasi email "${row.username}" manual?`}
                description={
                  <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                    Dipakai kalau email OTP gagal terkirim. Email user langsung ditandai
                    terverifikasi, OTP tertunda dihapus, dan user bisa login.
                  </Typography.Text>
                }
                okText="Verifikasi"
                okButtonProps={{ type: 'primary' }}
                cancelText="Batal"
                onConfirm={() => verifyEmail.mutate({ id: row.id, username: row.username })}
              >
                <Button
                  type="link"
                  size="small"
                  loading={verifyEmail.isPending && verifyEmail.variables?.id === row.id}
                >
                  Verifikasi manual
                </Button>
              </Popconfirm>
            </Flex>
          );
        },
      }),
      columnHelper.accessor('isActive', {
        header: 'Status',
        size: 140,
        cell: (info) => {
          const row = info.row.original;
          const isSelf = row.id === user?.id;
          const locked = row.role === 'root' || isSelf;
          const reason = row.role === 'root'
            ? 'Status root hanya dapat diatur via SQL seed'
            : isSelf
              ? 'Tidak bisa mengubah status akun sendiri'
              : undefined;
          const control = (
            <Switch
              checked={row.isActive}
              size="small"
              disabled={locked}
              loading={setActive.isPending && setActive.variables?.id === row.id}
              onChange={(next) => {
                if (locked) return;
                setActive.mutate({ id: row.id, isActive: next, username: row.username });
              }}
            />
          );
          return reason ? <Tooltip title={reason}>{control}</Tooltip> : control;
        },
      }),
      columnHelper.accessor('isTeam', {
        header: 'Tim Kami',
        size: 140,
        cell: (info) => {
          const row = info.row.original;
          const tip = [row.teamAs, row.teamNote].filter(Boolean).join(' · ') || 'Atur Tim Kami';
          return (
            <Space size={4}>
              <Tooltip title={tip}>
                <Switch
                  checked={row.isTeam}
                  size="small"
                  loading={updateTeam.isPending && updateTeam.variables?.id === row.id}
                  onChange={(next) => {
                    if (next) {
                      openTeamModal(row);
                      return;
                    }
                    updateTeam.mutate({
                      id: row.id,
                      username: row.username,
                      is_team: false,
                    });
                  }}
                />
              </Tooltip>
              {row.isTeam ? (
                <Tooltip title={row.teamNote ? `Edit: ${row.teamNote}` : 'Isi keterangan Tim Inti'}>
                  <Button
                    type="link"
                    size="small"
                    icon={<EditOutlined />}
                    onClick={() => openTeamModal(row)}
                  />
                </Tooltip>
              ) : null}
            </Space>
          );
        },
      }),
      columnHelper.accessor('isSponsor', {
        header: 'Sponsor',
        size: 100,
        cell: (info) => {
          const row = info.row.original;
          return (
            <Tooltip title="Checkbox: masuk/keluar tabel sponsorships">
              <Switch
                checked={row.isSponsor}
                size="small"
                loading={setSponsor.isPending && setSponsor.variables?.id === row.id}
                onChange={(next) =>
                  setSponsor.mutate({
                    id: row.id,
                    username: row.username,
                    isSponsor: next,
                  })
                }
              />
            </Tooltip>
          );
        },
      }),
      columnHelper.accessor('createdAt', {
        header: 'Bergabung',
        size: 180,
        meta: { responsive: ['md'] },
        cell: (info) => formatDateTime(info.getValue()),
      }),
      columnHelper.display({
        id: 'abuse',
        header: 'Abuse',
        size: 110,
        cell: (info) => (
          <Button type="link" size="small" icon={<AlertOutlined />} onClick={() => setAbuseUserId(info.row.original.id)}>
            Riwayat
          </Button>
        ),
      }),
      columnHelper.display({
        id: 'actions',
        header: 'Aksi',
        size: 320,
        meta: { fixed: 'right' },
        cell: (info) => {
          const row = info.row.original;
          const isMutationThisRow = updateRole.variables?.id === row.id;
          if (row.role === 'root') {
            return (
              <Tooltip title="Role root hanya dapat diatur via SQL seed (keamanan)">
                <Typography.Text type="secondary">-</Typography.Text>
              </Tooltip>
            );
          }
          const pending = pendingRoles[row.id] ?? row.role;
          const changed = pending !== row.role && CHANGEABLE_ROLES.includes(pending as (typeof CHANGEABLE_ROLES)[number]);
          ensurePending(row);
          return (
            <Flex gap={8} wrap={false} align="center" key={`user-action-${row.id}-${changed}`}>
              <Select
                size="small"
                style={{ minWidth: 140 }}
                value={pending}
                disabled={isMutationThisRow}
                options={ROLE_OPTIONS_SELECT as { value: typeof pending; label: string }[]}
                onChange={(val) => onChangePending(row.id, val as AdminUserRole)}
              />
              <Popconfirm
                title={`Ubah role user "${row.username}"?`}
                description={
                  <div>
                    <div>
                      Dari <Tag color={ROLE_TAG_COLOR[row.role]}>{ROLE_LABELS[row.role]}</Tag>
                      {' → '}
                      <Tag color={ROLE_TAG_COLOR[pending as AdminUserRole]}>
                        {ROLE_LABELS[pending as AdminUserRole]}
                      </Tag>
                    </div>
                    <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                      Semua perangkat login user akan logout otomatis setelah peran diubah.
                    </Typography.Text>
                  </div>
                }
                okText="Ubah Peran"
                okButtonProps={{ type: 'primary' }}
                cancelText="Batal"
                disabled={!changed}
                onConfirm={() => onSaveRole(row)}
              >
                <Tooltip title={changed ? 'Simpan perubahan peran' : 'Pilih peran baru terlebih dahulu'}>
                  <Button
                    type="link"
                    icon={<SaveOutlined />}
                    loading={isMutationThisRow}
                    disabled={!changed || updateRole.isPending}
                  />
                </Tooltip>
              </Popconfirm>
            </Flex>
          );
        },
      }),
    ]),
      [
        pendingRoles,
        updateRole.variables,
        updateRole.isPending,
        onSaveRole,
        setContribute,
        setActive,
        verifyEmail,
        updateTeam,
        setSponsor,
        openTeamModal,
        user?.id,
      ],
  );

  const table = useTable({
    features: tableFeatureSet,
    data: items,
    columns,
    getRowId: (row) => String(row.id),
    manualPagination: true,
  });

  if (!canManage) {
    return (
      <Result
        status="403"
        title="Akses ditolak"
        subTitle="Halaman kelola pengguna hanya untuk role admin dan root."
        extra={
          <Button icon={<ReloadOutlined />} onClick={() => refetch()}>
            Muat ulang
          </Button>
        }
      />
    );
  }

  return (
    <>
      <PageHeader
        title={<Space size={8}><UserOutlined /> <span>Pengguna</span></Space>}
        subtitle="Kelola akun dan peran pengguna. Halaman ini khusus admin dan root. Verifikator memeriksa antrean, sedangkan Admin, Editor, dan Root juga bisa memeriksa dengan wewenang tambahan - jabatan mereka tetap."
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setCreateOpen(true)}>
            Tambah pengguna
          </Button>
        }
      />
      <Tabs
        activeKey={userTab}
        onChange={(key) => setUserTab(key as 'all' | 'blocked')}
        style={{ marginBottom: 12 }}
        items={[
          { key: 'all', label: 'Semua' },
          { key: 'blocked', label: 'Tidak bisa kontribusi' },
        ]}
      />
      <Row gutter={[12, 12]} style={{ marginBottom: 16 }}>
        <Col xs={24} md={10}>
          <Input.Search
            allowClear
            placeholder="Cari username, email, atau nomor HP…"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            loading={isFetching && !items.length}
          />
        </Col>
        <Col xs={24} md={6}>
          <Select
            allowClear
            placeholder="Filter peran"
            style={{ width: '100%' }}
            options={allRoleFilterOptions}
            value={filterRole}
            onChange={setFilterRole}
          />
        </Col>
        <Col xs={24} md={8}>
          <Flex gap={8} align="center" wrap="wrap">
            <Button icon={<ReloadOutlined />} onClick={() => refetch()}>
              Muat ulang
            </Button>
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
              {items.length} pengguna dimuat
            </Typography.Text>
          </Flex>
        </Col>
      </Row>

      {isError ? (
        <Alert
          type="error"
          showIcon
          style={{ marginBottom: 16 }}
          message="Gagal memuat daftar pengguna"
          description={error?.message}
        />
      ) : null}

      {userTab === 'blocked' && !isLoading && items.length === 0 ? (
        <Typography.Text type="secondary">Tidak ada pengguna yang dihentikan kontribusinya.</Typography.Text>
      ) : (
        <DataTable
          table={table}
          rowKey={(record) => String(record.id)}
          loading={isLoading || (isFetching && !items.length)}
        />
      )}

      <CreateUserDrawer open={createOpen} onClose={() => setCreateOpen(false)} />
      <UserAbuseDrawer
        user={
          abuseUser
            ? {
                id: abuseUser.id,
                username: abuseUser.username,
                canContribute: abuseUser.canContribute,
                mutedUntil: abuseUser.contributeMutedUntil,
              }
            : null
        }
        onClose={() => setAbuseUserId(null)}
      />

      <Modal
        open={teamModalUser != null}
        title={teamModalUser ? `Tim Kami · ${teamModalUser.username}` : 'Tim Kami'}
        onCancel={() => setTeamModalUser(null)}
        onOk={() => void saveTeamModal()}
        confirmLoading={updateTeam.isPending}
        okText="Simpan"
        cancelText="Batal"
        destroyOnHidden
      >
        <Form form={teamForm} layout="vertical">
          <Form.Item
            name="team_full_name"
            label="Nama lengkap tim"
            extra="Opsional. Jika diisi, tampil sebagai nama utama di halaman Tim Kami. Kosongkan untuk memakai nama tampilan akun."
            rules={[{ max: 200, message: 'Maksimal 200 karakter' }]}
          >
            <Input placeholder="Kosongkan jika sama dengan nama akun" maxLength={200} autoFocus />
          </Form.Item>
          <Form.Item
            name="team_as"
            label="Peran singkat"
            extra="Satu baris di bawah nama, mis. Developer."
            rules={[{ max: 200, message: 'Maksimal 200 karakter' }]}
          >
            <Input placeholder="Developer" maxLength={200} />
          </Form.Item>
          <Form.Item
            name="team_sort_order"
            label="Urutan tampil"
            extra="Angka lebih kecil tampil lebih dulu. Kosongkan bila tidak perlu urutan khusus."
          >
            <InputNumber min={0} style={{ width: '100%' }} placeholder="Kosong = null" />
          </Form.Item>
          <Form.Item
            name="team_note"
            label="Kontribusi"
            extra="Maksimal 5 baris (satu poin per baris): apa yang dikerjakan untuk SambasKu."
            rules={[{ max: 2000, message: 'Maksimal 2000 karakter' }]}
          >
            <Input.TextArea
              placeholder={"Mis.:\nMerawat API kamus\nReview kontribusi kata"}
              maxLength={2000}
              rows={5}
            />
          </Form.Item>
        </Form>
      </Modal>

      <Flex justify="center" align="center" gap={16} style={{ marginTop: 16 }}>
        {hasMore ? (
          <Button onClick={() => loadMore()} loading={isFetchingNextPage}>
            Muat lagi
          </Button>
        ) : items.length ? (
          <Typography.Text type="secondary">Semua pengguna sudah dimuat</Typography.Text>
        ) : null}
      </Flex>
    </>
  );
}
