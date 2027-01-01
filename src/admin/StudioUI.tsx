import { MessageCircle, House, FileText, Globe2, UsersRound, Building2, BriefcaseBusiness, FolderTree, Tags, File, Image as ImageIcon, CheckCircle2, Clock3, CircleDot, Archive, CircleOff, ShieldCheck, Activity } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const studioModules: { name: string; short: string; path: string; permission: string; icon: LucideIcon; group: 'Content' | 'Growth' | 'Organisation' | 'Classification' | 'Access' | 'Website Management'; description: string }[] = [
  { name: 'Homepage', short: 'Homepage', path: 'homepage-layout', permission: 'pages', icon: House, group: 'Content', description: 'Edit the copy of your existing landing page.' },
  { name: 'Website Content', short: 'Website content', path: 'website-content', permission: 'pages', icon: Globe2, group: 'Website Management', description: 'Edit navigation, footer, legal pages and shared website copy.' },
  { name: 'Blog Posts', short: 'Articles', path: 'blog/posts', permission: 'blogs', icon: FileText, group: 'Content', description: 'Create articles and manage publishing.' },
  { name: 'Comments', short: 'Comments', path: 'blog/comments', permission: 'blogs', icon: MessageCircle, group: 'Content', description: 'Review and moderate blog comments.' },
  { name: 'Website Pages', short: 'Pages', path: 'pages', permission: 'pages', icon: Globe2, group: 'Content', description: 'Manage your website pages and sections.' },
  { name: 'Team & Leadership', short: 'Team members', path: 'team', permission: 'team', icon: UsersRound, group: 'Content', description: 'Manage team profiles and leadership.' },
  { name: 'Website Analytics', short: 'Analytics', path: 'analytics', permission: 'waitlist', icon: Activity, group: 'Growth', description: 'Explore website traffic, audience geography and page performance.' },
  { name: 'Early Access', short: 'Waitlist', path: 'waitlist', permission: 'waitlist', icon: UsersRound, group: 'Growth', description: 'Review early access registrations and acquisition sources.' },
  { name: 'Departments', short: 'Departments', path: 'departments', permission: 'team', icon: Building2, group: 'Organisation', description: 'Organise your team by department.' },
  { name: 'Designations', short: 'Designations', path: 'designations', permission: 'team', icon: BriefcaseBusiness, group: 'Organisation', description: 'Manage roles and job titles.' },
  { name: 'Blog Categories', short: 'Categories', path: 'blog/categories', permission: 'blogs', icon: FolderTree, group: 'Classification', description: 'Organise articles by topic.' },
  { name: 'Blog Tags', short: 'Tags', path: 'blog/tags', permission: 'blogs', icon: Tags, group: 'Classification', description: 'Manage article tags.' },
  { name:'Administrators', short:'Administrators', path:'access', permission:'admins', icon:ShieldCheck, group:'Access', description:'Manage administrator access and invitations.' },
  { name:'Audit Logs', short:'Audit logs', path:'audit-logs', permission:'audit_logs', icon:Activity, group:'Access', description:'Review recorded changes and administrator activity.' },
];
export type StudioModule = typeof studioModules[number];
export type StudioRecord = Record<string, any>;

export function initials(name: string) {
  return name.trim().split(/\s+/).slice(0,2).map(s => s[0] || '').join('').toUpperCase() || 'P';
}
export function recordName(record: StudioRecord): string {
  return String(record.fullName || record.title || record.name || 'Untitled');
}
export function recordStatus(record: StudioRecord): string {
  if (record.status === 'APPROVED' && record.scheduledAt) return 'SCHEDULED';
  return String(record.status || (record.isActive === false ? 'INACTIVE' : 'ACTIVE'));
}
export function formatDate(value: unknown) {
  if (typeof value !== 'string') return '—';
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? '—' : date.toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
}

const statusMeta: Record<string, { label: string; icon: LucideIcon; tone: string }> = {
  DRAFT: { label:'Draft', icon: CircleDot, tone:'neutral' },
  IN_REVIEW: { label:'In review', icon: Clock3, tone:'amber' },
  APPROVED: { label:'Approved', icon: CheckCircle2, tone:'blue' },
  PUBLISHED: { label:'Published', icon: CheckCircle2, tone:'green' },
  ACTIVE: { label:'Active', icon: CheckCircle2, tone:'green' },
  INACTIVE: { label:'Inactive', icon: CircleOff, tone:'neutral' },
  ARCHIVED: { label:'Archived', icon: Archive, tone:'neutral' },
  PENDING: { label:'Pending', icon:Clock3, tone:'amber' },
  ACCEPTED: { label:'Accepted', icon:CheckCircle2, tone:'green' },
  SUSPENDED: { label:'Suspended', icon:CircleOff, tone:'amber' },
  SCHEDULED: { label:'Scheduled', icon: Clock3, tone:'blue' },
};
export function StatusPill({ status }: { status: string }) {
  const meta = statusMeta[status] ?? { label: status.toLowerCase().replace(/_/g,' '), icon: CircleDot, tone:'neutral' };
  const Icon = meta.icon;
  return <span className={'cms-status cms-status-' + meta.tone}><Icon size={13} aria-hidden="true"/>{meta.label}</span>;
}
export function RecordAvatar({ record, type }: { record: StudioRecord; type: string }) {
  const raw = record.photo?.publicUrl || record.coverImage?.publicUrl || record.photoUrl || record.coverImageUrl;
  let src = '';
  try { if (typeof raw === 'string' && new URL(raw).protocol === 'https:') src = raw; } catch { /* invalid URL */ }
  const Icon = type === 'team' ? UsersRound : type === 'blog/posts' ? ImageIcon : File;
  return <span className={'cms-record-avatar ' + (type === 'team' ? 'cms-record-avatar-person' : '')}>{src ? <img src={src} alt="" loading="lazy" /> : type === 'team' ? initials(recordName(record)) : <Icon size={19} aria-hidden="true"/>}</span>;
}
