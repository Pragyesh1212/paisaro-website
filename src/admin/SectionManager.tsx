import { ArrowLeft, Eye, Plus, Pencil, Layers } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import InlineImage from './InlineImage';
import type { CmsRequest, ImageAsset } from './InlineImage';
import DraftPreview from './DraftPreview';
import type { PreviewData } from './DraftPreview';

type Data = Record<string, any>;
type Props = { pageId: string; pageTitle: string; pageDescription?: string; permissions: string[]; request: CmsRequest; onClose: () => void; onEditingChange: (editing: boolean) => void };
const blank = () => ({ sectionKey: '', sectionType: 'text', title: '', content: {} as Data, isVisible: true, sortOrder: 0 });
function slug(value: string) { return value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }

export default function SectionManager({ pageId, pageTitle, pageDescription, permissions, request, onClose, onEditingChange }: Props) {
  const path = 'pages/' + pageId + '/sections';
  const canEdit = permissions.includes('pages.update');
  const [sections, setSections] = useState<Data[]>([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [preview, setPreview] = useState<PreviewData | null>(null);
  const [advanced, setAdvanced] = useState(false);
  const [raw, setRaw] = useState('');
  const locked = busy || uploading;
  useEffect(() => { onEditingChange(showForm); return () => onEditingChange(false); }, [showForm, onEditingChange]);
  async function refresh() {
    const data = await request(path);
    if (!Array.isArray(data)) throw new Error('Unexpected section response');
    setSections(data);
  }
  useEffect(() => {
    let cancelled = false;
    request(path).then(data => {
      if (!Array.isArray(data)) throw new Error('Unexpected section response');
      if (!cancelled) setSections(data);
    }).catch(err => { if (!cancelled) setError(err.message); })
      .finally(() => { if (!cancelled) setBusy(false); });
    return () => { cancelled = true; };
  }, [path]);

  function open(record?: Data) {
    setForm(record ? { sectionKey: record.sectionKey, sectionType: record.sectionType,
      title: record.title ?? '', content: record.content && typeof record.content === 'object' && !Array.isArray(record.content) ? record.content : {},
      isVisible: record.isVisible !== false, sortOrder: record.sortOrder ?? 0 } : blank());
    setEditing(record?.id ?? null); setShowForm(true); setAdvanced(false); setError(''); setSuccess('');
  }
  function field(key: string, value: unknown) {
    setForm(prev => ({ ...prev, [key]: value, ...(!editing && key === 'title' ? { sectionKey: slug(String(value)) } : {}) }));
  }
  function contentField(key: string, value: unknown) {
    setForm(prev => ({ ...prev, content: { ...prev.content, [key]: value } }));
  }
  function imageChanged(asset: ImageAsset | null) {
    setForm(prev => {
      const content = { ...prev.content };
      if (asset) { content.imageId = asset.id; content.imageUrl = asset.publicUrl; content.imageAlt = asset.altText || ''; }
      else { delete content.imageId; delete content.imageUrl; delete content.imageAlt; }
      return { ...prev, content };
    });
  }
  function readContent(): Data {
    if (!advanced) return form.content;
    const value = JSON.parse(raw);
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Advanced content must be a JSON object.');
    return value;
  }
  function closeAdvanced() {
    try { const content = readContent(); setForm(prev => ({ ...prev, content })); setAdvanced(false); setError(''); }
    catch (err) { setError(err instanceof Error ? err.message : 'Invalid content'); }
  }
  function showPreview(includeDraft: boolean) {
    try {
      let list = sections;
      if (includeDraft) {
        const draft = { ...form, content: readContent(), id: editing || 'unsaved' };
        list = [...sections.filter(s => s.id !== editing), draft];
      }
      setPreview({ kind: 'page', data: { title: pageTitle, description: pageDescription, sections: list } });
    } catch (err) { setError(err instanceof Error ? err.message : 'Preview failed'); }
  }
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked || !canEdit) return;
    setError(''); setSuccess(''); setBusy(true);
    try {
      await request(editing ? path + '/' + editing : path, editing ? 'PATCH' : 'POST', {
        ...form, title: form.title.trim() || null, content: readContent(), sectionKey: form.sectionKey.trim(),
        sectionType: form.sectionType.trim(), sortOrder: Number(form.sortOrder),
      });
      setShowForm(false); setSuccess('Section saved. Review and publish the page to make changes live.');
      await refresh();
    } catch (err) { setError(err instanceof Error ? err.message : 'Save failed'); }
    finally { setBusy(false); }
  }
  const bodyKey = ['description', 'body', 'text', 'content'].find(k => typeof form.content[k] === 'string') || 'description';
  const image = form.content.imageId || form.content.imageUrl ? { id: form.content.imageId || '', publicUrl: form.content.imageUrl, altText: form.content.imageAlt } : null;
  return <div className="cms-panel">
    <div className="cms-toolbar">
      <div><h2>{pageTitle} · Sections</h2><p className="cms-muted">Edit page sections and preview before publishing.</p></div>
      <div className="cms-actions">
        <button className="cms-secondary" disabled={locked} onClick={() => { if (!showForm || window.confirm('Discard unsaved section changes?')) onClose(); }}><ArrowLeft size={16}/> Back to pages</button>
        <button className="cms-secondary" disabled={locked} onClick={() => showPreview(showForm)}><Eye size={16}/> Preview page</button>
        {canEdit && <button className="cms-primary" disabled={locked || showForm} onClick={() => open()}><Plus size={16}/> Add section</button>}
      </div>
    </div>
    {error && <p className="cms-error" role="alert">{error}</p>}
    {success && <p className="cms-success" role="status">{success}</p>}
    {showForm && <form className="cms-editor" onSubmit={save}>
      <h2>{editing ? 'Edit section' : 'Add section'}</h2>
      <div className="cms-form-grid">
        <label className="cms-field cms-wide">Section name<input value={form.title} maxLength={200} onChange={e => field('title', e.target.value)} /></label>
        <label className="cms-field">Section key<input required minLength={2} maxLength={120} pattern="[a-z0-9]+(-[a-z0-9]+)*" value={form.sectionKey} onChange={e => field('sectionKey', e.target.value)} /></label>
        <label className="cms-field">Section type<select value={form.sectionType} onChange={e => field('sectionType', e.target.value)}>
          {Array.from(new Set(['text','hero','image','features','cta','faq',form.sectionType])).map(type => <option key={type}>{type}</option>)}
        </select></label>
        {!advanced && <>
          <label className="cms-field cms-wide">Heading<input value={typeof form.content.heading === 'string' ? form.content.heading : ''} onChange={e => contentField('heading', e.target.value)} /></label>
          <label className="cms-field cms-wide">Text<textarea rows={6} value={typeof form.content[bodyKey] === 'string' ? form.content[bodyKey] : ''} onChange={e => contentField(bodyKey, e.target.value)} /></label>
          <InlineImage asset={image} assetId={image?.id} label="Section image" request={request} permissions={permissions}
            disabled={busy} onBusyChange={setUploading} onChange={imageChanged} />
          <label className="cms-field">Button text (optional)<input value={typeof form.content.buttonText === 'string' ? form.content.buttonText : ''} onChange={e => contentField('buttonText', e.target.value)} /></label>
          <label className="cms-field">Button link (optional)<input value={typeof form.content.buttonUrl === 'string' ? form.content.buttonUrl : ''} onChange={e => contentField('buttonUrl', e.target.value)} /></label>
        </>}
        <div className="cms-wide">
          {advanced ? <>
            <label className="cms-field">Advanced section content (JSON)<textarea rows={10} value={raw} onChange={e => setRaw(e.target.value)} /></label>
            <button type="button" className="cms-secondary" disabled={locked} onClick={closeAdvanced}>Return to visual editor</button>
          </> : <button type="button" className="cms-secondary" disabled={locked} onClick={() => { setRaw(JSON.stringify(form.content, null, 2)); setAdvanced(true); }}>Advanced settings</button>}
        </div>
        <label className="cms-field">Display order<input required type="number" min={0} max={10000} value={form.sortOrder} onChange={e => field('sortOrder', Number(e.target.value))} /></label>
        <label className="cms-field">Visible<input type="checkbox" checked={form.isVisible} onChange={e => field('isVisible', e.target.checked)} /></label>
      </div>
      <div className="cms-actions">
        <button type="button" className="cms-secondary" disabled={locked} onClick={() => setShowForm(false)}>Cancel</button>
        <button type="button" className="cms-secondary" disabled={locked} onClick={() => showPreview(true)}>Preview changes</button>
        <button type="submit" className="cms-primary" disabled={locked}>{busy ? 'Saving...' : 'Save draft'}</button>
      </div>
    </form>}
    {busy && <p className="cms-muted">Loading...</p>}
    {!busy && sections.length === 0 && <p className="cms-empty">No sections yet.</p>}
    {sections.map(section => <div key={section.id} className="cms-record">
      <div className="cms-section-name"><span className="cms-record-avatar"><Layers size={19}/></span><div><strong>{section.title || section.sectionKey}</strong><p className="cms-muted">{section.sectionType} · {section.isVisible ? 'Visible' : 'Hidden'}</p></div></div>
      {canEdit && <button className="cms-secondary" disabled={locked || showForm} onClick={() => open(section)}><Pencil size={15}/> Edit</button>}
    </div>)}
    {preview && <DraftPreview preview={preview} onClose={() => setPreview(null)} />}
  </div>;
}
