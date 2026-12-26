export const SOCIAL_FIELDS = [
  { key: 'instagram', label: 'Instagram' },
  { key: 'github', label: 'GitHub' },
  { key: 'x', label: 'X' },
  { key: 'facebook', label: 'Facebook' },
] as const;

type SocialKind = 'linkedin' | 'website' | typeof SOCIAL_FIELDS[number]['key'];
export type SocialSource = { linkedInUrl?: unknown; websiteUrl?: unknown; socialLinks?: unknown };
const hosts: Record<Exclude<SocialKind, 'website'>, readonly string[]> = {
  linkedin: ['linkedin.com', 'www.linkedin.com', 'in.linkedin.com'],
  instagram: ['instagram.com', 'www.instagram.com'],
  github: ['github.com', 'www.github.com'],
  x: ['x.com', 'www.x.com', 'twitter.com', 'www.twitter.com'],
  facebook: ['facebook.com', 'www.facebook.com', 'm.facebook.com'],
};

export function profileUrl(kind: SocialKind, value: unknown): string | null {
  if (typeof value !== 'string' || value.length > 2048) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    if (kind !== 'website' && (url.port || url.pathname === '/' || !hosts[kind].includes(url.hostname))) return null;
    return url.href;
  } catch { return null; }
}

export function profileSocialLinks(data: SocialSource) {
  const social = data.socialLinks && typeof data.socialLinks === 'object' && !Array.isArray(data.socialLinks)
    ? data.socialLinks as Record<string, unknown> : {};
  const list: { key: SocialKind; label: string; url: string }[] = [];
  const add = (key: SocialKind, label: string, value: unknown) => {
    const url = profileUrl(key, value);
    if (url && !list.some(link => link.url === url)) list.push({key,label,url});
  };
  add('linkedin', 'LinkedIn', data.linkedInUrl);
  for (const { key, label } of SOCIAL_FIELDS) add(key,label,social[key]);
  add('website', 'Website', data.websiteUrl);
  return list;
}
