import { STARTER_ARTICLES, starterArticleValues } from './starterArticles';
import { SOCIAL_FIELDS, profileUrl } from '../components/content/profileSocials';
import RichTextEditor from './RichTextEditor';
import { decodeRich, hasRichContent } from '../components/content/richText';
import { ArrowLeft, Plus, Search, Pencil, Eye, MoreHorizontal, History, Layers, FileText, Send, Check, Globe2, X, RefreshCw } from 'lucide-react';
import { RecordAvatar, StatusPill, recordName, recordStatus, formatDate } from './StudioUI';
import SectionManager from './SectionManager';
import RevisionHistory from './RevisionHistory';
import InlineImage from './InlineImage';
import type { ImageAsset } from './InlineImage';
import DraftPreview from './DraftPreview';
import type { PreviewData } from './DraftPreview';
import BlogPublishDialog from './BlogPublishDialog';
import { formatScheduleIST } from './blogSchedule';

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
  onEditingChange: (editing: boolean) => void;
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
      ...SOCIAL_FIELDS.map(({key,label}): Field => ({key:'social_'+key,label:label+' URL',type:'url',max:2048})),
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
      { key: 'commentsEnabled', label: 'Allow comments', type: 'checkbox', defaultValue: true },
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

export default function ContentManager({ path, permissions, request, onEditingChange }: Props) {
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
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [menu, setMenu] = useState<string | null>(null);
  const [sectionPage, setSectionPage] = useState<RecordData | null>(null);
  const [revisionRecord, setRevisionRecord] = useState<RecordData | null>(null);
  const [formImage, setFormImage] = useState<ImageAsset | null>(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<PreviewData | null>(null);
  const [publishRecord, setPublishRecord] = useState<RecordData | null>(null);

  useEffect(() => { onEditingChange(showForm); return () => onEditingChange(false); }, [showForm, onEditingChange]);
  useEffect(() => { if (!menu) return; const close = () => setMenu(null); const escape = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); }; document.addEventListener('click', close); document.addEventListener('keydown', escape); return () => { document.removeEventListener('click', close); document.removeEventListener('keydown', escape); }; }, [menu]);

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

  function openForm(record?: RecordData, starter?: RecordData) {
    const values: RecordData = {};

    config.fields.forEach(field => {
      values[field.key] =
        (field.key.startsWith('social_') ? record?.socialLinks?.[field.key.slice(7)] : record?.[field.key]) ?? field.defaultValue ??
        (field.type === 'checkbox' ? false : '');
    });

    setFormImage(record?.photo ?? record?.coverImage ?? null);
    setForm(starter ? {...values,...starter} : values);
    setEditing(record?.id ?? null);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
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
    if (path === 'blog/posts' && editing && records.find(r => r.id === editing)?.scheduledAt &&
        !window.confirm('Saving edits cancels the scheduled publication and returns the article to draft. Continue?')) return;
    if (path === 'blog/posts') {
      const content = typeof form.content === 'string' ? form.content : '';
      const blocks = decodeRich(content);
      if (!(blocks ? hasRichContent(blocks) : content.trim())) { setError('Blog content is required. Add at least one non-empty block.'); return; }
    }
    setBusy(true);
    setError('');
    setSuccess('');

    try {
      const payload: RecordData = {};

      for (const field of config.fields) {
        const value = form[field.key];
        if (field.key.startsWith('social_')) continue;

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

      if (path === 'team') {
        const socialLinks: Record<string,string|null> = {};
        for (const {key,label} of SOCIAL_FIELDS) {
          const value = String(form['social_'+key] ?? '').trim();
          const url = profileUrl(key,value);
          if (value && !url) throw new Error('Enter a valid HTTPS '+label+' profile URL.');
          socialLinks[key] = url;
        }
        payload.socialLinks = socialLinks;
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
          data.socialLinks = Object.fromEntries(SOCIAL_FIELDS.map(({key})=>[key,form['social_'+key]]));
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

  async function submitBlogPublishing(record: RecordData, action: 'publish' | 'schedule' | 'cancel-schedule', scheduledAt?: string) {
    setBusy(true);
    setError('');
    setSuccess('');
    try {
      const result = await request(`publishing/${record.id}/${action}`, 'POST', {
        entityType: 'BLOG_POST',
        ...(action === 'schedule' ? { scheduledAt } : {}),
      });
      setPublishRecord(null);
      setStatusFilter('ALL');
      setSuccess(action === 'schedule' ? 'Publication scheduled for ' + formatScheduleIST(result.scheduledAt || scheduledAt) :
        action === 'cancel-schedule' ? 'Schedule cancelled. The approved draft is retained.' : 'Blog published successfully.');
      try { await refresh(); } catch { setError('Action completed, but the list could not refresh. Reopen Blog Posts.'); }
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
        onEditingChange={onEditingChange}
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
    (statusFilter === 'ALL' || recordStatus(record) === statusFilter) &&
    (recordName(record)+' '+(record.slug || '')).toLowerCase().includes(search.toLowerCase())
  );
  const statuses = ['ALL', ...Array.from(new Set(records.map(recordStatus)))];
  const settingsKeys = new Set(['slug','departmentId','designationId','founderStatus','categoryId','sortOrder','isFeatured','isActive','isIndexable','commentsEnabled']);
  const seoFields = config.fields.filter(f => f.key.startsWith('seo') || f.key === 'canonicalUrl');
  const settingsFields = config.fields.filter(f => settingsKeys.has(f.key));
  const mainFields = config.fields.filter(f => !settingsFields.includes(f) && !seoFields.includes(f));
  const renderField = (field: Field) => ['content','biography'].includes(field.key) ? (
              <RichTextEditor key={field.key} label={field.label} required={Boolean(field.required)} max={field.max ?? 100000} value={form[field.key]}
                disabled={busy || uploading} onChange={value => change(field.key,value)} onBusyChange={setUploading} request={request} permissions={permissions}/>
            ) : field.type === 'image' ? (
              <InlineImage key={field.key} label={field.label} asset={formImage}
                assetId={form[field.key] || undefined} permissions={permissions} request={request}
                disabled={busy || uploading} onBusyChange={setUploading}
                onChange={asset => { setFormImage(asset); change(field.key, asset?.id ?? ''); }} />
            ) : (
              <label key={field.key}
                className={field.type === 'checkbox' ? 'cms-field cms-toggle' : 'cms-field cms-wide'}>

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
                {field.key === 'slug' && <small className="cms-field-hint">URL-friendly address, without spaces.</small>}
                {field.type === 'textarea' && field.max && <small className="cms-field-hint cms-counter">{String(form[field.key] ?? '').length.toLocaleString()} / {field.max.toLocaleString()}</small>}
              </label>
            );
  const alert = <>{error && <p className="cms-error" role="alert">{error}</p>}{success && <p className="cms-success" role="status">{success}</p>}</>;
  if (showForm) return <div className="cms-editor-view">
    <div className="cms-toolbar cms-editor-toolbar"><button className="cms-text-button" onClick={() => { if (!busy && !uploading && window.confirm('Discard unsaved changes?')) setShowForm(false); }} disabled={busy || uploading}><ArrowLeft size={16}/> Back to collection</button><span className="cms-muted">{editing ? 'Editing existing record' : 'New record'}</span></div>
    <form className="cms-editor cms-editor-layout" onSubmit={save}>
      <div className="cms-editor-title"><h2>{editing ? 'Edit' : 'Create'} {config.singular}</h2>{config.entity && <StatusPill status={editing ? recordStatus(records.find(r => r.id === editing) || {status:'DRAFT'}) : 'DRAFT'}/>}</div>
      {alert}
      <div className="cms-editor-columns">
        <section className="cms-surface cms-editor-card"><div className="cms-editor-card-title"><h3>{config.entity ? 'Content' : 'Details'}</h3><p>Fill in the details for this record.</p></div><div className="cms-form-grid">{mainFields.map(renderField)}</div></section>
        <aside className="cms-editor-aside">
          {settingsFields.length > 0 && <section className="cms-surface cms-editor-card"><div className="cms-editor-card-title"><h3>Settings</h3><p>Organisation and visibility.</p></div><div className="cms-form-grid">{settingsFields.map(renderField)}</div>{path==='blog/posts'&&<p className="cms-muted">Comments are shown or hidden after publishing this draft. Existing comments are retained.</p>}</section>}
          {seoFields.length > 0 && <section className="cms-surface cms-editor-card"><div className="cms-editor-card-title"><h3>Search appearance</h3><p>Optional search engine metadata.</p></div><div className="cms-form-grid">{seoFields.map(renderField)}</div></section>}
        </aside>
      </div>
      <div className="cms-editor-footer"><span className="cms-muted">{uploading ? 'Uploading image…' : config.entity ? 'Changes are saved as a draft.' : 'Save when your details are ready.'}</span><div className="cms-actions">
        <button type="button" className="cms-secondary" disabled={busy || uploading} onClick={() => { if (window.confirm('Discard unsaved changes?')) setShowForm(false); }}>Cancel</button>
        {config.entity && <button type="button" className="cms-secondary" disabled={busy || uploading} onClick={() => openPreview()}><Eye size={16}/> Preview</button>}
        <button type="submit" className="cms-primary" disabled={busy || uploading}><Check size={16}/>{busy ? 'Processing…' : config.entity ? 'Save draft' : 'Save record'}</button>
      </div></div>
    </form>
    {preview && <DraftPreview preview={preview} onClose={() => setPreview(null)} />}
  </div>;
  return <div className="cms-collection-view">
    {alert}
    {path==='blog/posts' && !busy && can('blogs.create') && <section className="cms-surface cms-starter-panel">
      <div><h2>Ready-to-edit article drafts</h2><p className="cms-muted">Choose an original starter, review the content, add a category or cover, then save and publish using the existing workflow.</p></div>
      <div className="cms-starter-grid">{STARTER_ARTICLES.map(article=>{
        const existing=records.some(r=>r.slug===article.slug);
        return <button type="button" className="cms-starter-card" key={article.slug} disabled={existing} onClick={()=>{
          const category=choices['blog/categories']?.find(c=>c.slug===article.categorySlug && c.isActive!==false);
          openForm(undefined,{...starterArticleValues(article),...(category?{categoryId:category.id}:{})});
        }}><strong>{article.title}</strong><small>{existing?'Already in collection':'Edit starter draft'}</small></button>;
      })}</div>
    </section>}
    <section className="cms-surface cms-list-panel">
      <div className="cms-list-heading"><div><h2>All {config.singular === 'category' ? 'categories' : config.singular === 'website page' ? 'pages' : config.singular+'s'}</h2><p>{records.length} {records.length === 1 ? 'record' : 'records'}</p></div>
        {can(config.permission+'.create') && <button className="cms-primary" disabled={busy} onClick={() => openForm()}><Plus size={18}/> Add {config.singular}</button>}
      </div>
      <div className="cms-list-controls"><div className="cms-filter-tabs">{statuses.map(status => <button key={status} className={statusFilter === status ? 'active' : ''} onClick={() => setStatusFilter(status)}>{status === 'ALL' ? 'All' : status.replace(/_/g,' ').toLowerCase()} <span>{status === 'ALL' ? records.length : records.filter(r => recordStatus(r) === status).length}</span></button>)}</div>
      <label className="cms-search-wrap"><Search size={17}/><input className="cms-search" type="search" aria-label="Search records" placeholder="Search records…" value={search} onChange={e=>setSearch(e.target.value)}/>{search && <button aria-label="Clear search" onClick={()=>setSearch('')}><X size={15}/></button>}</label></div>
      {busy && <div className="cms-list-loading" role="status"><RefreshCw className="cms-spin" size={16}/> Processing content…</div>}
      {!busy && filtered.length === 0 && <div className="cms-empty"><span className="cms-empty-icon"><FileText size={26}/></span><h3>{search || statusFilter !== 'ALL' ? 'No matching records' : 'No content yet'}</h3><p>{search || statusFilter !== 'ALL' ? 'Change your search or filter.' : 'Create your first record to get started.'}</p>{!search && statusFilter==='ALL' && can(config.permission+'.create') && <button className="cms-primary" onClick={()=>openForm()}><Plus size={16}/> Add {config.singular}</button>}</div>}
      {filtered.length>0 && <div className="cms-table" role="table" aria-label="Content records">
        <div className="cms-table-head" role="row"><span role="columnheader">Name</span><span role="columnheader">Status</span><span role="columnheader">Last updated</span><span role="columnheader">Actions</span></div>
        {filtered.map(record => {
          const editable=can(config.permission+'.update') && record.status!=='ARCHIVED';
          const scheduled=path==='blog/posts' && record.status==='APPROVED' && !!record.scheduledAt;
          const workflow=config.entity && record.status==='DRAFT'&&can('content.review')?{action:'review',label:'Submit for review',Icon:Send}:config.entity&&record.status==='IN_REVIEW'&&can('content.approve')?{action:'approve',label:'Approve',Icon:Check}:config.entity&&record.status==='APPROVED'&&can('content.publish')?{action:'publish',label:'Publish',Icon:Globe2}:null;
          const unpublish=config.entity&&(record.publishedAt||record.status==='PUBLISHED')&&can('content.unpublish');
          return <div className="cms-table-row" role="row" key={record.id}>
            <div className="cms-table-name" role="cell"><RecordAvatar record={record} type={path}/><div><strong>{recordName(record)}</strong>{record.slug&&<small>/{record.slug}</small>}</div></div>
            <div role="cell" className="cms-table-status"><StatusPill status={recordStatus(record)}/>{scheduled&&<small>{formatScheduleIST(record.scheduledAt)}</small>}{record.publishedAt&&record.status!=='PUBLISHED'&&<small>Live version exists</small>}</div>
            <div className="cms-table-date" role="cell">{formatDate(record.updatedAt||record.createdAt)}</div>
            <div className="cms-row-actions" role="cell">
              {editable && <button className="cms-icon-button" title="Edit" aria-label={'Edit '+recordName(record)} disabled={busy} onClick={()=>openForm(record)}><Pencil size={17}/></button>}
              {path==='pages'&&<button className="cms-icon-button" title="Manage sections" aria-label={'Manage sections for '+recordName(record)} disabled={busy} onClick={()=>setSectionPage(record)}><Layers size={17}/></button>}
              {config.entity&&<button className="cms-icon-button" title="Preview" aria-label={'Preview '+recordName(record)} disabled={busy} onClick={()=>openPreview(record)}><Eye size={18}/></button>}
              {workflow && <button className={workflow.action==='publish'?'cms-primary cms-small-button':'cms-secondary cms-small-button'} disabled={busy} onClick={()=>path==='blog/posts'&&workflow.action==='publish'?setPublishRecord(record):publishAction(record,workflow.action)}><workflow.Icon size={14}/>{scheduled&&workflow.action==='publish'?'Manage schedule':workflow.label}</button>}
              {config.entity && <div className="cms-row-menu"><button className="cms-icon-button" title="More actions" aria-label={'More actions for '+recordName(record)} aria-expanded={menu===record.id} disabled={busy} onClick={e=>{e.stopPropagation();setMenu(menu===record.id?null:record.id);}}><MoreHorizontal size={20}/></button>
                {menu===record.id&&<div className="cms-action-menu" onClick={e=>e.stopPropagation()}>
                  {path==='pages'&&<button onClick={()=>{setMenu(null);setSectionPage(record);}}><Layers size={16}/> Manage sections</button>}
                  <button onClick={()=>{setMenu(null);setRevisionRecord(record);}}><History size={16}/> Revision history</button>
                  {unpublish&&<button className="cms-danger-text" onClick={()=>{setMenu(null);publishAction(record,'unpublish');}}><X size={16}/> Unpublish</button>}
                </div>}
              </div>}
            </div>
          </div>;
        })}
      </div>}
      <div className="cms-list-footer">Showing {filtered.length} of {records.length} records</div>
    </section>
    {preview && <DraftPreview preview={preview} onClose={() => setPreview(null)} />}
    {publishRecord && <BlogPublishDialog key={publishRecord.id} title={recordName(publishRecord)}
      scheduledAt={publishRecord.scheduledAt} hasLiveVersion={!!publishRecord.publishedAt}
      canSchedule={can('content.publish')&&can('content.schedule')} busy={busy}
      onClose={()=>setPublishRecord(null)} onSubmit={(action,when)=>submitBlogPublishing(publishRecord,action,when)} />}
  </div>;
}
