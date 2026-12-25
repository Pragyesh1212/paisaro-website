import { Monitor, Smartphone, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CmsContentView } from '../components/content/CmsContentView';

export type PreviewData = { kind: 'team' | 'blog' | 'page'; data: Record<string, any> };

export default function DraftPreview({ preview, onClose }: { preview: PreviewData; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    return () => { if (element?.open) element.close(); };
  }, []);

  return <dialog ref={dialog} className="cms-preview-dialog" aria-labelledby="cms-preview-title"
    onCancel={event => { event.preventDefault(); onClose(); }}>
    <div className="cms-preview-header">
      <div><h2 id="cms-preview-title">Draft preview</h2><p className="cms-muted">Not published · Paisaro content layout</p></div>
      <div className="cms-actions">
        <button type="button" className="cms-secondary" aria-pressed={device === 'desktop'} onClick={() => setDevice('desktop')}><Monitor size={16}/> Desktop</button>
        <button type="button" className="cms-secondary" aria-pressed={device === 'mobile'} onClick={() => setDevice('mobile')}><Smartphone size={16}/> Mobile</button>
        <button type="button" className="cms-primary" onClick={onClose}><X size={16}/> Close preview</button>
      </div>
    </div>
    <div className="cms-preview-scroll">
      <div className={'cms-preview-viewport ' + (device === 'mobile' ? 'cms-preview-mobile' : '')}>
        <div className="cms-site-brand"><img src="/paisaro-logo-rounded.png" alt="" /> Paisaro</div>
        <CmsContentView {...preview} />
      </div>
    </div>
  </dialog>;
}
