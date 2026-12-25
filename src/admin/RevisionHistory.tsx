import { ArrowLeft, History } from 'lucide-react';
import { useEffect, useState } from 'react';

type Props = {
  entity: string;
  recordId: string;
  title: string;
  request: (path: string, method?: string, body?: unknown) => Promise<any>;
  onClose: () => void;
};

export default function RevisionHistory({
  entity, recordId, title, request, onClose,
}: Props) {
  const [revisions, setRevisions] = useState<any[]>([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    request(`publishing/${entity}/${recordId}/revisions`)
      .then(data => {
        if (!Array.isArray(data)) {
          throw new Error('Unexpected API response');
        }
        if (!cancelled) setRevisions(data);
      })
      .catch(err => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setBusy(false);
      });

    return () => { cancelled = true; };
  }, [entity, recordId]);

  return (
    <div className="cms-panel">
      <div className="cms-toolbar">
        <div>
          <h2>Revision History</h2>
          <p className="cms-muted">{title}</p>
        </div>

        <button className="cms-secondary"
          onClick={onClose}><ArrowLeft size={16}/> Back</button>
      </div>

      {error && <p className="cms-error" role="alert">{error}</p>}
      {busy && <p>Loading revisions...</p>}

      {!busy && !error && revisions.length === 0 && (
        <div className="cms-empty">
          <h3>No published revisions</h3>
          <p>Revisions appear after content is published.</p>
        </div>
      )}

      {revisions.map(revision => (
        <details className="cms-revision" key={revision.id}>
          <summary>
            <History size={16}/> <strong>Version {revision.version}</strong>
            {' - '}
            {new Date(revision.createdAt).toLocaleString()}
          </summary>

          <p>{revision.changeNote || 'Published content snapshot'}</p>

          <pre>{JSON.stringify(revision.snapshot, null, 2)}</pre>
        </details>
      ))}
    </div>
  );
}
