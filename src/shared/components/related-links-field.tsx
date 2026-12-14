import type { ReactNode } from 'react';
import { Button, Form, Input, Select, Space, Typography } from 'antd';
import type { FormListFieldData } from 'antd';
import { client } from '@/shared/api/client';
import type { ApiOkEnvelope } from '@/shared/api/types';

/** Selaras CONTENT_LINK_KINDS di API (mesh #468). */
export const CONTENT_LINK_KINDS = [
  'word',
  'article',
  'place',
  'event',
  'usaha',
  'karya',
  'kreator',
  'cuisine',
  'layanan',
] as const;

export type ContentLinkKind = (typeof CONTENT_LINK_KINDS)[number];

export interface ContentLinkRef {
  kind: ContentLinkKind;
  slug?: string | null;
  id?: string | null;
}

export const RELATED_KIND_OPTIONS: Array<{ value: ContentLinkKind; label: string }> = [
  { value: 'word', label: 'Kata' },
  { value: 'article', label: 'Artikel' },
  { value: 'place', label: 'Tempat' },
  { value: 'event', label: 'Acara' },
  { value: 'usaha', label: 'Usaha' },
  { value: 'karya', label: 'Karya' },
  { value: 'kreator', label: 'Kreator' },
  { value: 'cuisine', label: 'Kuliner' },
  { value: 'layanan', label: 'Layanan' },
];

const DEFAULT_ADD: ContentLinkRef = { kind: 'place', slug: '', id: '' };

function listNamePath(name: string | (string | number)[]): (string | number)[] {
  return Array.isArray(name) ? name : [name];
}

export function mapRelatedWireToForm(
  rows: Array<{ kind: string; slug?: string | null; id?: string | null }>,
): ContentLinkRef[] {
  return rows
    .filter((r) => CONTENT_LINK_KINDS.includes(r.kind as ContentLinkKind))
    .map((r) => ({
      kind: r.kind as ContentLinkKind,
      slug: r.slug ?? '',
      id: r.id ?? '',
    }));
}

/** Hanya kirim baris yang punya slug atau id (setelah trim). */
export function sanitizeRelatedForApi(
  rows: ContentLinkRef[] | undefined,
): ContentLinkRef[] {
  return (rows ?? [])
    .map((r) => {
      const slug = r.slug?.trim();
      const id = r.id?.trim();
      return {
        kind: r.kind,
        ...(slug ? { slug } : {}),
        ...(id ? { id } : {}),
      };
    })
    .filter((r) => r.slug || r.id);
}

type RelatedWireRow = { kind: string; slug?: string | null; id?: string | null };

/** Ambil `related[]` dari detail publik (untuk isi form edit admin). */
export async function fetchPublicContentRelated(
  path: string,
  signal?: AbortSignal,
): Promise<ContentLinkRef[]> {
  const res = await client.get<ApiOkEnvelope<{ related?: RelatedWireRow[] }>>(path, {
    signal,
  });
  return mapRelatedWireToForm(res.data.data.related ?? []);
}

function slugOrIdRule(listName: (string | number)[], field: FormListFieldData) {
  return ({ getFieldValue }: { getFieldValue: (n: (string | number)[]) => unknown }) => ({
    validator(_: unknown, value: string | undefined) {
      const slug = (value ?? '').trim();
      const id = String(getFieldValue([...listName, field.name, 'id']) ?? '').trim();
      if (slug || id) return Promise.resolve();
      return Promise.reject(new Error('Isi slug atau ID dulu'));
    },
  });
}

export interface RelatedLinksFieldProps {
  /** Nama Form.List, default `related`. */
  name?: string | (string | number)[];
  /** Judul di atas daftar (opsional). */
  sectionTitle?: string;
  sectionExtra?: string;
  addLabel?: string;
}

export function RelatedLinksField({
  name = 'related',
  sectionTitle = 'Terkait konten',
  sectionExtra = 'Tautan ke kata, artikel, wisata, acara, usaha, karya, kreator, kuliner, atau layanan. Isi slug publik atau ID.',
  addLabel = 'Tambah terkait',
}: RelatedLinksFieldProps) {
  const listName = listNamePath(name);

  return (
    <RelatedSection title={sectionTitle} extra={sectionExtra}>
      <Form.List name={listName}>
        {(fields, { add, remove }) => (
          <>
            {fields.map((field) => (
              <Space
                key={field.key}
                align="baseline"
                wrap
                style={{ display: 'flex', marginBottom: 8 }}
              >
                <Form.Item
                  {...field}
                  name={[field.name, 'kind']}
                  label="Jenis"
                  rules={[{ required: true, message: 'Pilih jenis' }]}
                >
                  <Select options={RELATED_KIND_OPTIONS} style={{ width: 140 }} />
                </Form.Item>
                <Form.Item
                  {...field}
                  name={[field.name, 'slug']}
                  label="Slug"
                  rules={[slugOrIdRule(listName, field)]}
                >
                  <Input style={{ width: 200 }} placeholder="slug publik" />
                </Form.Item>
                <Form.Item {...field} name={[field.name, 'id']} label="ID">
                  <Input style={{ width: 220 }} placeholder="opsional jika slug ada" />
                </Form.Item>
                <Button type="link" danger onClick={() => remove(field.name)}>
                  Hapus
                </Button>
              </Space>
            ))}
            <Button type="dashed" onClick={() => add({ ...DEFAULT_ADD })} block>
              {addLabel}
            </Button>
          </>
        )}
      </Form.List>
    </RelatedSection>
  );
}

function RelatedSection({
  title,
  extra,
  children,
}: {
  title: string;
  extra?: string;
  children: ReactNode;
}) {
  return (
    <div style={{ marginTop: 16 }}>
      <Typography.Title level={5} style={{ marginTop: 0 }}>
        {title}
      </Typography.Title>
      {extra ? (
        <Typography.Paragraph type="secondary" style={{ marginTop: -8 }}>
          {extra}
        </Typography.Paragraph>
      ) : null}
      {children}
    </div>
  );
}