import { ImagePlus, Upload, X } from 'lucide-react';
import { useId, useRef, useState } from 'react';

export type ImageAsset = { id: string; publicUrl?: string | null; altText?: string | null; fileName?: string };
export type CmsRequest = (path: string, method?: string, body?: unknown) => Promise<any>;

// Only use normal web URLs for user-controlled image and link attributes.
export function safeImageUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : '';
  } catch { return ''; }
}

export default function InlineImage({ asset, assetId, onChange, onBusyChange, request, permissions, disabled, label = 'Image' }: {
  asset: ImageAsset | null;
  assetId?: string;
  onChange: (asset: ImageAsset | null) => void;
  onBusyChange: (busy: boolean) => void;
  request: CmsRequest;
  permissions: string[];
  disabled?: boolean;
  label?: string;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const inFlight = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [alt, setAlt] = useState(asset?.altText || '');
  const canUpload = permissions.includes('media.upload');
  const url = safeImageUrl(asset?.publicUrl);
  const hasImage = Boolean(assetId || asset);

  async function upload(file: File) {
    if (inFlight.current || disabled || !canUpload) return;
    setError('');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024 || file.size === 0) {
      setError('Choose a JPEG, PNG or WebP image, up to 5 MB.');
      return;
    }
    inFlight.current = true;
    setBusy(true);
    onBusyChange(true);
    try {
      const data = new FormData();
      data.append('file', file);
      if (alt.trim()) data.append('altText', alt.trim());
      const result = await request('media/upload', 'POST', data);
      if (!result?.id || !safeImageUrl(result.publicUrl)) throw new Error('The upload did not return a valid image.');
      onChange(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      inFlight.current = false;
      setBusy(false);
      onBusyChange(false);
      if (input.current) input.current.value = '';
    }
  }

  return (
    <div className="cms-image-field cms-wide">
      <strong>{label} (optional)</strong>
      <div className="cms-image-box">
        {url ? <img src={url} alt={asset?.altText || label} /> :
          <div className="cms-image-placeholder"><ImagePlus size={26}/><span>{hasImage ? 'Image attached' : 'No image selected'}</span></div>}
        <div className="cms-image-controls">
          {canUpload && <>
            <label htmlFor={id + '-alt'}>Image description (optional)</label>
            <input id={id + '-alt'} maxLength={500} value={alt} onChange={e => setAlt(e.target.value)}
              disabled={busy || disabled} placeholder="Describe the image before uploading" />
            <input id={id} ref={input} type="file" accept="image/jpeg,image/png,image/webp" hidden
              disabled={busy || disabled}
              onChange={e => { const file = e.target.files?.[0]; e.target.value = ''; if (file) void upload(file); }} />
            <button type="button" className="cms-secondary" disabled={busy || disabled}
              onClick={() => input.current?.click()}><Upload size={16}/>{busy ? 'Uploading...' : hasImage ? 'Replace image' : 'Upload image'}</button>
          </>}
          {hasImage && <button type="button" className="cms-secondary" disabled={busy || disabled}
            onClick={() => { onChange(null); setAlt(''); setError(''); }}><X size={15}/> Remove image</button>}
          <p className="cms-muted">{canUpload ? 'JPEG, PNG or WebP, up to 5 MB. Images are stored in Cloudinary; do not upload confidential files.' : 'You do not have image upload permission.'}</p>
        </div>
      </div>
      {error && <p className="cms-error" role="alert">{error}</p>}
    </div>
  );
}
