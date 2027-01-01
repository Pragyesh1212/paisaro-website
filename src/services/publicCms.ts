import { useEffect, useState } from 'react';

type CmsCategory = { name: string; slug: string };
export type PublicTeam = {
  id: string; slug: string; fullName: string; founderStatus?: string;
  designation?: string | null; department?: string | null; shortBio?: string | null;
  biography?: unknown; photoUrl?: string | null; linkedInUrl?: string | null;
  websiteUrl?: string | null; socialLinks?: unknown; isFeatured?: boolean; sortOrder?: number;
  seoTitle?: string | null; seoDescription?: string | null; publishedAt?: string;
};
export type PublicBlog = {
  id: string; slug: string; title: string; excerpt?: string | null; content?: unknown;
  likeCount?: number; commentCount?: number; commentsEnabled?: boolean;
  authorName?: string; category?: CmsCategory | null; coverImageUrl?: string | null;
  isFeatured?: boolean; publishedAt?: string; seoTitle?: string | null;
  seoDescription?: string | null; canonicalUrl?: string | null;
};
export type PublicPage = {
  id: string; slug: string; title: string; description?: string | null; sections?: Record<string, unknown>[];
  seoTitle?: string | null; seoDescription?: string | null; canonicalUrl?: string | null; isIndexable?: boolean;
};

export const validSlug = (value: unknown): value is string =>
  typeof value === 'string' && value.length <= 250 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);

export const safeImage = (value: unknown) => {
  if (typeof value !== 'string') return '';
  try { const url = new URL(value); return url.protocol === 'https:' ? url.href : ''; }
  catch { return ''; }
};

export class PublicCmsError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

export async function fetchPublic<T>(route: string, signal?: AbortSignal): Promise<T> {
  // The production Worker shares its published-content cache with SSR and the sitemap.
  // Local development and other CMS endpoints retain the existing API configuration.
  if (!import.meta.env.DEV && window.location.origin === 'https://paisaro.co.in' &&
      /^(team|blogs)(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?$/.test(route) &&
      (route.split('/')[1]?.length ?? 0) <= 250) {
    const res = await fetch('/__paisaro/public/' + route, {
      signal: signal ?? null, credentials: 'omit', cache: 'no-store', headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new PublicCmsError(res.status, 'CMS request failed');
    return res.json() as Promise<T>;
  }
  const configured = String(import.meta.env.VITE_CMS_API_URL ?? '').trim().replace(/\/+$/, '');
  const base = configured || (import.meta.env.DEV ? 'http://127.0.0.1:3100/api/v1' : '');
  if (!base) throw new PublicCmsError(503, 'CMS not configured');
  const url = new URL(base + '/public/' + route, window.location.origin);
  if (url.protocol !== 'https:' && !(import.meta.env.DEV && ['localhost','127.0.0.1'].includes(url.hostname))) {
    throw new PublicCmsError(503, 'CMS requires HTTPS');
  }
  const res = await fetch(url, { signal: signal ?? null, credentials: 'omit', cache: 'no-cache', headers: { Accept: 'application/json' } });
  if (!res.ok) throw new PublicCmsError(res.status, 'CMS request failed');
  return res.json() as Promise<T>;
}

function readPublicBootstrap<T>(route: string): T | null {
  if (typeof document === 'undefined') return null;
  const el = document.getElementById('paisaro-public-bootstrap');
  if (!el?.textContent) return null;
  try {
    const value = JSON.parse(el.textContent);
    return value && value.route === route && value.data && typeof value.data === 'object'
      ? value.data as T : null;
  } catch { return null; }
}

export function usePublic<T>(route: string) {
  const [state, setState] = useState<{ data: T | null; loading: boolean; error: number | null }>(() => {
    const data = readPublicBootstrap<T>(route);
    return { data, loading: data === null, error: null };
  });
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    if (retry === 0) {
      const seeded = readPublicBootstrap<T>(route);
      if (seeded !== null) {
        setState({ data: seeded, loading: false, error: null });
        return undefined;
      }
    }
    const controller = new AbortController();
    let current = true;
    const timer = window.setTimeout(() => controller.abort(), 60000);
    setState({ data: null, loading: true, error: null });
    fetchPublic<T>(route, controller.signal).then(data => {
      if (current) setState({ data, loading: false, error: null });
    }).catch(error => {
      if (current) setState({ data: null, loading: false, error: error instanceof PublicCmsError ? error.status : 503 });
    }).finally(() => window.clearTimeout(timer));
    return () => { current = false; controller.abort(); window.clearTimeout(timer); };
  }, [route, retry]);
  return { ...state, reload: () => setRetry(n => n + 1) };
}

export function teamRecords(data: unknown): PublicTeam[] {
  return Array.isArray(data) ? data.filter((x): x is PublicTeam => x && validSlug(x.slug) && typeof x.fullName === 'string')
    .sort((a,b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.fullName.localeCompare(b.fullName)) : [];
}
export function blogRecords(data: unknown): PublicBlog[] {
  return Array.isArray(data) ? data.filter((x): x is PublicBlog => x && validSlug(x.slug) && typeof x.title === 'string')
    .sort((a,b) => (Date.parse(b.publishedAt || '') || 0) - (Date.parse(a.publishedAt || '') || 0)) : [];
}
