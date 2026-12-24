import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';

type Section = {
  id: string;
  sectionKey: string;
  sectionType: string;
  title: string | null;
  content: Record<string, unknown>;
  isVisible: boolean;
  sortOrder: number;
};

type Props = {
  pageId: string;
  pageTitle: string;
  permissions: string[];
  request: (path: string, method?: string, body?: unknown) => Promise<any>;
  onClose: () => void;
};

const emptyForm = {
  sectionKey: '',
  sectionType: 'text',
  title: '',
  content: '{}',
  isVisible: true,
  sortOrder: 0,
};

export default function SectionManager({
  pageId, pageTitle, permissions, request, onClose,
}: Props) {
  const path = `pages/${pageId}/sections`;
  const canEdit = permissions.includes('pages.update');

  const [sections, setSections] = useState<Section[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function refresh() {
    const result = await request(path);
    if (!Array.isArray(result)) {
      throw new Error('Unexpected API response');
    }
    setSections(result);
  }

  useEffect(() => {
    refresh()
      .catch(err => setError(err.message))
      .finally(() => setBusy(false));
  }, [pageId]);

  function openForm(section?: Section) {
    setEditing(section?.id ?? null);
    setForm(section ? {
      sectionKey: section.sectionKey,
      sectionType: section.sectionType,
      title: section.title ?? '',
      content: JSON.stringify(section.content, null, 2),
      isVisible: section.isVisible,
      sortOrder: section.sortOrder,
    } : { ...emptyForm });

    setError('');
    setSuccess('');
    setShowForm(true);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setSuccess('');

    try {
      const content = JSON.parse(form.content);

      if (!content || typeof content !== 'object' || Array.isArray(content)) {
        throw new Error('Content must be a valid JSON object.');
      }

      const payload = {
        ...form,
        title: form.title.trim() || null,
        content,
      };

      await request(
        editing ? `${path}/${editing}` : path,
        editing ? 'PATCH' : 'POST',
        payload,
      );

      setShowForm(false);
      setSuccess('Section saved. Page returned to draft status.');
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="cms-panel">
      <div className="cms-toolbar">
        <div>
          <h2>Manage Sections</h2>
          <p className="cms-muted">{pageTitle}</p>
        </div>

        <div className="cms-actions">
          <button className="cms-secondary" disabled={busy}
            onClick={onClose}>Back to pages</button>

          {canEdit && (
            <button className="cms-primary" disabled={busy || showForm}
              onClick={() => openForm()}>+ Add section</button>
          )}
        </div>
      </div>

      {error && <p className="cms-error" role="alert">{error}</p>}
      {success && <p className="cms-success" role="status">{success}</p>}

      {showForm && (
        <form className="cms-editor" onSubmit={save}>
          <h2>{editing ? 'Edit section' : 'Add section'}</h2>

          <div className="cms-form-grid">
            <label className="cms-field">
              <span>Section title</span>
              <input value={form.title} maxLength={200}
                onChange={e => setForm(p => ({
                  ...p,
                  title: e.target.value,
                }))} />
            </label>

            <label className="cms-field">
              <span>Section key *</span>
              <input required minLength={2} maxLength={120}
                pattern="[a-z0-9]+(-[a-z0-9]+)*"
                placeholder="hero-section"
                value={form.sectionKey}
                onChange={e => setForm(p => ({
                  ...p, sectionKey: e.target.value,
                }))} />
            </label>

            <label className="cms-field">
              <span>Section type *</span>
              <input required minLength={2} maxLength={120}
                pattern="[a-z0-9]+(-[a-z0-9]+)*"
                value={form.sectionType}
                onChange={e => setForm(p => ({
                  ...p, sectionType: e.target.value,
                }))} />
            </label>

            <label className="cms-field">
              <span>Display order</span>
              <input type="number" min={0} max={10000} step={1}
                required value={form.sortOrder}
                onChange={e => setForm(p => ({
                  ...p, sortOrder: Number(e.target.value),
                }))} />
            </label>

            <label className="cms-field cms-wide">
              <span>Section content (JSON) *</span>
              <textarea required rows={10} maxLength={100000}
                value={form.content}
                onChange={e => setForm(p => ({
                  ...p, content: e.target.value,
                }))} />
            </label>

            <label className="cms-field">
              <span>Visible on website</span>
              <input type="checkbox" checked={form.isVisible}
                onChange={e => setForm(p => ({
                  ...p, isVisible: e.target.checked,
                }))} />
            </label>
          </div>

          <div className="cms-actions">
            <button type="button" className="cms-secondary"
              disabled={busy}
              onClick={() => setShowForm(false)}>Cancel</button>

            <button type="submit" className="cms-primary"
              disabled={busy}>
              {busy ? 'Saving...' : 'Save section'}
            </button>
          </div>
        </form>
      )}

      {busy && <p>Processing...</p>}

      {!busy && sections.length === 0 && (
        <div className="cms-empty">
          <h3>No sections available</h3>
          <p>Add your first website section.</p>
        </div>
      )}

      {sections.map(section => (
        <div className="cms-record" key={section.id}>
          <div>
            <strong>{section.title || section.sectionKey}</strong>
            <p className="cms-muted">
              {section.sectionType} | Order: {section.sortOrder}
            </p>
            <span className="cms-status">
              {section.isVisible ? 'VISIBLE' : 'HIDDEN'}
            </span>
          </div>

          {canEdit && (
            <button className="cms-secondary"
              disabled={busy || showForm}
              onClick={() => openForm(section)}>Edit</button>
          )}
        </div>
      ))}
    </div>
  );
}
