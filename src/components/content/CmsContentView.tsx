import { isLayoutSection } from './homeCopy';
import { RichContent } from './RichContent';
import './cms-content.css';
// Shared presentation component for authenticated previews and public CMS routes.
// Rich content is rendered as validated React elements, never executable editor HTML.
type Data = Record<string, any>;

function asText(value: unknown): string {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.map(asText).filter(Boolean).join('\n');
  if (value && typeof value === 'object') {
    const item = value as Data;
    return asText(item.text ?? item.content ?? item.children ?? item.blocks ?? item.paragraphs ?? item.description ?? '');
  }
  return '';
}

function webUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  try { const url = new URL(value); return url.protocol === 'https:' ? url.href : ''; }
  catch { return ''; }
}

function buttonUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.includes('\\')) return trimmed;
  return webUrl(trimmed);
}

export function CmsContentView({ kind, data, interactive = false, hidePageTitle = false }: { kind: 'team' | 'blog' | 'page'; data: Data; interactive?: boolean; hidePageTitle?: boolean }) {
  if (kind === 'team') {
    const photo = webUrl(data.photo?.publicUrl ?? data.photoUrl);
    const role = typeof data.designation === 'string' ? data.designation : data.designation?.title;
    const department = typeof data.department === 'string' ? data.department : data.department?.name;
    const founder = data.founderStatus === 'FOUNDER' ? 'Founder' : data.founderStatus === 'CO_FOUNDER' ? 'Co-founder' : '';
    const name = data.fullName || 'Team member name';
    return <article className="cms-site-content cms-site-team">
      <div className="cms-site-portrait">
        {photo ? <img src={photo} alt={data.photo?.altText || name} /> :
          <span aria-label="No portrait">{name.split(/\s+/).slice(0, 2).map((part: string) => part[0]).join('').toUpperCase()}</span>}
      </div>
      <div>
        <h1>{name}</h1>
        {(role || founder) && <p className="cms-site-role">{[role, founder && founder !== role ? founder : ''].filter(Boolean).join(' · ')}</p>}
        {department && <p>{department}</p>}
        <p>{asText(data.shortBio)}</p>
        <RichContent value={data.biography} legacyText={asText(data.biography)} interactive={interactive}/>
        {webUrl(data.linkedInUrl) && (interactive ? <a className="cms-site-link" href={webUrl(data.linkedInUrl)} target="_blank" rel="noopener noreferrer">LinkedIn</a> : <span className="cms-site-link">LinkedIn</span>)}
        {webUrl(data.websiteUrl) && (interactive ? <a className="cms-site-link" href={webUrl(data.websiteUrl)} target="_blank" rel="noopener noreferrer">Website</a> : <span className="cms-site-link">Website</span>)}
      </div>
    </article>;
  }
  if (kind === 'blog') {
    const image = webUrl(data.coverImage?.publicUrl ?? data.coverImageUrl);
    return <article className="cms-site-content cms-site-article">
      <div className="cms-site-meta">{typeof data.category === 'string' ? data.category : data.category?.name}</div>
      <h1>{data.title || 'Blog title'}</h1>
      {data.authorName && <p className="cms-site-role">By {data.authorName}</p>}
      {data.excerpt && <p className="cms-site-intro">{asText(data.excerpt)}</p>}
      {image && <img className="cms-site-cover" src={image} alt={data.coverImage?.altText || ''} />}
      <RichContent value={data.content} legacyText={asText(data.content)} interactive={interactive}/>
    </article>;
  }
  const sections: Data[] = Array.isArray(data.sections) ? [...data.sections] : [];
  sections.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || String(a.sectionKey ?? '').localeCompare(String(b.sectionKey ?? '')));
  return <article className="cms-site-content cms-site-page">
    {!hidePageTitle && <h1>{data.title || 'Page title'}</h1>}
    {!hidePageTitle && data.description && <p className="cms-site-intro">{asText(data.description)}</p>}
    {sections.filter(s => s.isVisible !== false && !isLayoutSection(s)).map((s, i) => {
      const c = s.content && typeof s.content === 'object' ? s.content : {};
      const image = webUrl(c.imageUrl);
      const heading = asText(c.heading || s.title);
      const body = asText(c.description ?? c.body ?? c.text ?? c.content);
      return <section className="cms-site-section" key={s.id || s.sectionKey || i}>
        {heading && <h2>{heading}</h2>}
        {image && <img className="cms-site-cover" src={image} alt={asText(c.imageAlt)} />}
        {body && <div className="cms-site-body">{body}</div>}
        {c.buttonText && (interactive && buttonUrl(c.buttonUrl) ? <a className="cms-site-cta" href={buttonUrl(c.buttonUrl)}>{asText(c.buttonText)}</a> : !interactive ? <span className="cms-site-cta">{asText(c.buttonText)}</span> : null)}
        {!interactive && !heading && !body && !image && !c.buttonText && <p className="cms-muted">This section has no supported preview fields.</p>}
      </section>;
    })}
  </article>;
}
