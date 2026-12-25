import SectionManager from './SectionManager';
import RevisionHistory from './RevisionHistory';
import InlineImage from './InlineImage';
import type { ImageAsset } from './InlineImage';
import DraftPreview from './DraftPreview';
import type { PreviewData } from './DraftPreview';

import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';

type RecordData = Record<string, any>;

type Field = {
  key: string;
  label: string;
  type?: string;
  required?: boolean;
  max?: number;
  source?: string;
  options?: string[];
  defaultValue?: string | boolean | number;
};

type Props = {
  path: string;
  permissions: string[];
  request: (path: string, method?: string, body?: unknown) => Promise<any>;
};

const nameField: Field = {
  key: 'name', label: 'Name', required: true, max: 120
};

const slugField: Field = {
  key: 'slug', label: 'Slug', required: true, max: 120
};

const description: Field = {
  key: 'description', label: 'Description', type: 'textarea', max: 2000
};

const active: Field = {
  key: 'isActive', label: 'Active', type: 'checkbox', defaultValue: true
};

const order: Field = {
  key: 'sortOrder', label: 'Display order', type: 'number', defaultValue: 0
};

const featured: Field = {
  key: 'isFeatured', label: 'Featured', type: 'checkbox', defaultValue: false
};

const seo: Field[] = [
  { key: 'seoTitle', label: 'SEO title', max: 70 },
  { key: 'seoDescription', label: 'SEO description', type: 'textarea', max: 160 },
];

const configurations: Record<string, {
  singular: string;
  permission: string;
  entity?: string;
  fields: Field[];
}> = {
  team: {
    singular: 'team member',
    permission: 'team',
    entity: 'TEAM_MEMBER',
    fields: [
      { key: 'fullName', label: 'Full name', required: true, max: 150 },
      { ...slugField, max: 180 },
      { key: 'departmentId', label: 'Department', type: 'select', source: 'departments' },
      { key: 'designationId', label: 'Designation', type: 'select', source: 'designations' },
      {
        key: 'founderStatus',
        label: 'Founder status',
        type: 'select',
        options: ['NEITHER', 'FOUNDER', 'CO_FOUNDER'],
        defaultValue: 'NEITHER',
      },
      { key: 'photoId', label: 'Profile photo', type: 'image' },
      { key: 'shortBio', label: 'Short biography', type: 'textarea', max: 500 },
      { key: 'biography', label: 'Full biography', type: 'textarea', max: 20000 },
      { key: 'linkedInUrl', label: 'LinkedIn URL', type: 'url', max: 2048 },
      { key: 'websiteUrl', label: 'Website URL', type: 'url', max: 2048 },
      order,
      featured,
      ...seo,
    ],
  },
  'blog/posts': {
    singular: 'blog post',
    permission: 'blogs',
    entity: 'BLOG_POST',
    fields: [
      { key: 'title', label: 'Blog title', required: true, max: 250 },
      { ...slugField, max: 250 },
      { key: 'authorName', label: 'Author name', required: true, max: 150 },
      { key: 'categoryId', label: 'Category', type: 'select', source: 'blog/categories' },
      { key: 'coverImageId', label: 'Cover image', type: 'image' },
      { key: 'excerpt', label: 'Excerpt', type: 'textarea', max: 500 },
      { key: 'content', label: 'Blog content', type: 'textarea', required: true, max: 100000 },
      featured,
      ...seo,
      { key: 'canonicalUrl', label: 'Canonical URL', type: 'url', max: 2048 },
    ],
  },
  pages: {
    singular: 'website page',
    permission: 'pages',
    entity: 'WEBSITE_PAGE',
    fields: [
      { key: 'title', label: 'Page title', required: true, max: 200 },
      { ...slugField, max: 200 },
      description,
      { key: 'isIndexable', label: 'Allow search engine indexing', type: 'checkbox', defaultValue: true },
      ...seo,
      { key: 'canonicalUrl', label: 'Canonical URL', type: 'url', max: 2048 },
    ],
  },
  departments: {
    singular: 'department',
    permission: 'team',
    fields: [nameField, slugField, description, order, active],
  },
  designations: {
    singular: 'designation',
    permission: 'team',
    fields: [
      { key: 'title', label: 'Designation title', required: true, max: 150 },
      description, order, active,
    ],
  },
  'blog/categories': {
    singular: 'category',
    permission: 'blogs',
    fields: [nameField, slugField, description, active],
  },
  'blog/tags': {
    singular: 'tag',
    permission: 'blogs',
    fields: [{ ...nameField, max: 100 }, { ...slugField, max: 100 }],
  },
};

function makeSlug(value: string) {
  return value.toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default function ContentManager({ path, permissions, request }: Props) {
  const config = configurations[path] ?? (() => {
    throw new Error(`Unsupported CMS module: ${path}`);
  })();
  const [records, setRecords] = useState<RecordData[]>([]);
  const [choices, setChoices] = useState<Record<string, RecordData[]>>({});
  const [form, setForm] = useState<RecordData>({});
  const [editing, setEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [search, setSearch] = useState('');
  const [sectionPage, setSectionPage] = useState<RecordData | null>(null);
  const [revisionRecord, setRevisionRecord] = useState<RecordData | null>(null);
  const [formImage, setFormImage] = useState<ImageAsset | null>(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<PreviewData | null>(null);

  const can = (permission: string) => permissions.includes(permission);

  async function refresh() {
    const data = await request(path);
    if (!Array.isArray(data)) throw new Error('Unexpected API response');
    setRecords(data);
  }

  useEffect(() => {
    let cancelled = false;

    async function initialize() {
      try {
        const data = await request(path);
        if (!Array.isArray(data)) throw new Error('Unexpected API response');
        if (!cancelled) setRecords(data);

        const sources = [...new Set(
          config.fields.map(f => f.source).filter(Boolean)
        )] as string[];

        const results = await Promise.all(sources.map(async source => {
          const result = await request(source);
          return [source, Array.isArray(result) ? result : []] as const;
        }));

        if (!cancelled) setChoices(Object.fromEntries(results));
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Loading failed');
      } finally {
        if (!cancelled) setBusy(false);
      }
    }

    initialize();
    return () => { cancelled = true; };
  }, [path]);

  function openForm(record?: RecordData) {
    const values: RecordData = {};

    config.fields.forEach(field => {
      values[field.key] =
        record?.[field.key] ?? field.defaultValue ??
        (field.type === 'checkbox' ? false : '');
    });

    setFormImage(record?.photo ?? record?.coverImage ?? null);
    setForm(values);
    setEditing(record?.id ?? null);
    setShowForm(true);
    setError('');
    setSuccess('');
  }

  function change(key: string, value: unknown) {
    setForm(previous => {
      const next = { ...previous, [key]: value };

      if (
        !editing &&
        ['name', 'title', 'fullName'].includes(key) &&
        config.fields.some(f => f.key === 'slug')
      ) {
        next.slug = makeSlug(String(value));
      }

      return next;
    });
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (uploading || busy) return;
    setBusy(true);
    setError('');
    setSuccess('');

    try {
      const payload: RecordData = {};

      for (const field of config.fields) {
        const value = form[field.key];

        if (field.type === 'checkbox') {
          payload[field.key] = Boolean(value);
        } else if (field.type === 'number') {
          payload[field.key] = Number(value || 0);
        } else if (value !== '' && value !== undefined && value !== null) {
          payload[field.key] = String(value).trim();
        } else if (editing) {
          if (field.source || field.type === 'url' || field.type === 'image') {
            payload[field.key] = null;
          } else if (!field.required) {
            payload[field.key] = '';
          }
        }
      }

      await request(
        editing ? `${path}/${editing}` : path,
        editing ? 'PATCH' : 'POST',
        payload,
      );

      setShowForm(false);
      setSuccess(editing ? 'Changes saved successfully.' : 'Record created successfully.');
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setBusy(false);
    }
  }

  async function openPreview(record?: RecordData) {
    if (!config.entity || busy || uploading) return;
    setBusy(true);
    setError('');
    try {
      const data: RecordData = record
        ? { ...record, ...(await request(path + '/' + record.id)) }
        : { ...form };
      if (path === 'team') {
        if (!record) {
          data.photo = formImage;
          data.designation = choices.designations?.find(item => item.id === form.designationId);
          data.department = choices.departments?.find(item => item.id === form.departmentId);
        }
        setPreview({ kind: 'team', data });
      } else if (path === 'blog/posts') {
        if (!record) {
          data.coverImage = formImage;
          data.category = choices['blog/categories']?.find(item => item.id === form.categoryId);
        }
        setPreview({ kind: 'blog', data });
      } else {
        const pageId = record?.id || editing;
        data.sections = pageId ? await request('pages/' + pageId + '/sections') : [];
        if (!Array.isArray(data.sections)) throw new Error('Unexpected sections response.');
        setPreview({ kind: 'page', data });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Preview failed.');
    } finally { setBusy(false); }
  }

  async function publishAction(record: RecordData, action: string) {
    if (!window.confirm(`Confirm ${action} for this record?`)) return;

    setBusy(true);
    setError('');
    setSuccess('');

    try {
      await request(`publishing/${record.id}/${action}`, 'POST', {
        entityType: config.entity,
      });

      setSuccess(`Action completed: ${action}`);
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Publishing action failed');
    } finally {
      setBusy(false);
    }
  }

  if (sectionPage) {
    return (
      <SectionManager
        pageId={sectionPage.id}
        pageTitle={sectionPage.title}
        pageDescription={sectionPage.description}
        permissions={permissions}
        request={request}
        onClose={() => {
          setSectionPage(null);
          refresh().catch(err => setError(err.message));
        }}
      />
    );
  }

  if (revisionRecord && config.entity) {
    return (
      <RevisionHistory
        entity={config.entity}
        recordId={revisionRecord.id}
        title={revisionRecord.fullName || revisionRecord.title || revisionRecord.name}
        request={request}
        onClose={() => setRevisionRecord(null)}
      />
    );
  }

  const filtered = records.filter(record =>
    String(record.fullName || record.title || record.name || '')
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="cms-panel">
      <div className="cms-toolbar">
        <div>
          <strong>{records.length} records</strong>
          <p className="cms-muted">Manage your {config.singular} records</p>
        </div>

        {can(`${config.permission}.create`) && (
          <button className="cms-primary" disabled={busy || showForm}
            onClick={() => openForm()}>
            + Add {config.singular}
          </button>
        )}
      </div>

      {error && <p className="cms-error" role="alert">{error}</p>}
      {success && <p className="cms-success" role="status">{success}</p>}

      {showForm && (
        <form className="cms-editor" onSubmit={save}>
          <h2>{editing ? 'Edit' : 'Add'} {config.singular}</h2>

          <div className="cms-form-grid">
            {config.fields.map(field => field.type === 'image' ? (
              <InlineImage key={field.key} label={field.label} asset={formImage}
                assetId={form[field.key] || undefined} permissions={permissions} request={request}
                disabled={busy} onBusyChange={setUploading}
                onChange={asset => { setFormImage(asset); change(field.key, asset?.id ?? ''); }} />
            ) : (
              <label key={field.key}
                className={field.type === 'textarea' ? 'cms-field cms-wide' : 'cms-field'}>

                <span>{field.label}{field.required ? ' *' : ''}</span>

                {field.type === 'checkbox' ? (
                  <input type="checkbox" checked={Boolean(form[field.key])}
                    onChange={e => change(field.key, e.target.checked)} />
                ) : field.type === 'textarea' ? (
                  <textarea
                    rows={field.key === 'content' ? 14 : 4}
                    value={form[field.key] ?? ''}
                    required={field.required}
                    maxLength={field.max}
                    onChange={e => change(field.key, e.target.value)}
                  />
                ) : field.type === 'select' ? (
                  <select value={form[field.key] ?? ''}
                    onChange={e => change(field.key, e.target.value)}>
                    {field.source && <option value="">Not selected</option>}

                    {field.options?.map(option => (
                      <option key={option} value={option}>
                        {option.replace(/_/g, ' ')}
                      </option>
                    ))}

                    {field.source && choices[field.source]?.filter(
                      item => item.isActive !== false || item.id === form[field.key]
                    ).map(item => (
                      <option key={item.id} value={item.id}>
                        {item.name || item.title}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type || 'text'}
                    value={form[field.key] ?? ''}
                    required={field.required}
                    maxLength={field.max}
                    minLength={field.required ? (field.key === 'content' ? 1 : 2) : undefined}
                    min={field.type === 'number' ? 0 : undefined}
                    max={field.type === 'number' ? 10000 : undefined}
                    step={field.type === 'number' ? 1 : undefined}
                    pattern={field.key === 'slug' ? '[a-z0-9]+(-[a-z0-9]+)*' : undefined}
                    onChange={e => change(field.key, e.target.value)}
                  />
                )}
              </label>
            ))}
          </div>

          <div className="cms-actions">
            <button type="button" className="cms-secondary" disabled={busy || uploading}
              onClick={() => setShowForm(false)}>Cancel</button>

            {config.entity && <button type="button" className="cms-secondary" disabled={busy || uploading}
              onClick={() => openPreview()}>Preview changes</button>}

            <button type="submit" className="cms-primary" disabled={busy || uploading}>
              {busy ? 'Saving...' : config.entity ? 'Save draft' : 'Save record'}
            </button>
          </div>
        </form>
      )}

      <input className="cms-search" type="search"
        placeholder={`Search ${config.singular} records...`}
        value={search} onChange={e => setSearch(e.target.value)} />

      {busy && <p className="cms-muted">Processing...</p>}

      {!busy && filtered.length === 0 && (
        <div className="cms-empty">
          <h3>No records found</h3>
          <p>Add a record to get started.</p>
        </div>
      )}

      {filtered.map(record => (
        <div className="cms-record" key={record.id}>
          <div>
            <strong>{record.fullName || record.title || record.name}</strong>
            <p className="cms-muted">{record.slug || ''}</p>
            <span className="cms-status">
              {record.status || (record.isActive === false ? 'INACTIVE' : 'ACTIVE')}
            </span>
          </div>

          <div className="cms-actions">
            {config.entity && <button className="cms-secondary" disabled={busy || showForm}
              onClick={() => openPreview(record)}>Preview</button>}
            {path === 'pages' && (
              <button className="cms-secondary"
                disabled={busy || showForm}
                onClick={() => setSectionPage(record)}>
                Manage sections
              </button>
            )}

            {config.entity && (
              <button className="cms-secondary"
                disabled={busy || showForm}
                onClick={() => setRevisionRecord(record)}>
                Revision history
              </button>
            )}

            {can(`${config.permission}.update`) && record.status !== 'ARCHIVED' && (
              <button className="cms-secondary" disabled={busy || showForm}
                onClick={() => openForm(record)}>Edit</button>
            )}

            {config.entity && record.status === 'DRAFT' && can('content.review') && (
              <button className="cms-secondary" disabled={busy || showForm}
                onClick={() => publishAction(record, 'review')}>Submit for review</button>
            )}

            {config.entity && record.status === 'IN_REVIEW' && can('content.approve') && (
              <button className="cms-secondary" disabled={busy || showForm}
                onClick={() => publishAction(record, 'approve')}>Approve</button>
            )}

            {config.entity && record.status === 'APPROVED' && can('content.publish') && (
              <button className="cms-primary" disabled={busy || showForm}
                onClick={() => publishAction(record, 'publish')}>Publish</button>
            )}

            {config.entity && (record.publishedAt || record.status === 'PUBLISHED') && can('content.unpublish') && (
              <button className="cms-secondary" disabled={busy || showForm}
                onClick={() => publishAction(record, 'unpublish')}>Unpublish</button>
            )}
          </div>
        </div>
      ))}
      {preview && <DraftPreview preview={preview} onClose={() => setPreview(null)} />}
    </div>
  );
}
