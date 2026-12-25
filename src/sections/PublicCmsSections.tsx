import { useHomeCopy, useHomepage } from '../components/content/HomeCopyContext';
import { isLayoutSection } from '../components/content/homeCopy';
import { ArrowUpRight } from 'lucide-react';
import { Founder } from './Founder';
import { blogRecords, safeImage, teamRecords, usePublic } from '../services/publicCms';
import type { PublicBlog, PublicTeam } from '../services/publicCms';
import { CmsContentView } from '../components/content/CmsContentView';

const wrap = 'mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24';
const title = 'font-display text-3xl font-bold tracking-tight text-[#103E30] sm:text-4xl';
const card = 'group overflow-hidden rounded-2xl border border-[#DCE5DE] bg-white transition-shadow hover:shadow-[0_12px_36px_rgba(16,62,48,0.08)]';
const link = 'inline-flex items-center gap-2 font-semibold text-[#103E30] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4';

function founderProfile(member: PublicTeam) {
  return member.slug === 'pragyesh-kumar-behera' || member.fullName.trim().toLowerCase() === 'pragyesh kumar behera';
}

export function TeamCard({ member }: { member: PublicTeam }) {
  const photo = safeImage(member.photoUrl);
  const founder = member.founderStatus === 'FOUNDER' ? 'Founder' : member.founderStatus === 'CO_FOUNDER' ? 'Co-founder' : '';
  const position = [member.designation, founder && founder !== member.designation ? founder : ''].filter(Boolean).join(' · ');
  return <article className={card}>
    <div className="aspect-[5/4] overflow-hidden bg-[#E4EEE5]">
      {photo ? <img src={photo} alt={member.fullName} loading="lazy" decoding="async" className="h-full w-full object-cover object-center" /> :
        <div className="grid h-full place-items-center text-4xl font-bold text-[#103E30]">{member.fullName.trim().split(/\s+/).slice(0,2).map(name => name[0]).join('').toUpperCase()}</div>}
    </div>
    <div className="p-6">
      <h3 className="font-display text-xl font-bold text-[#103E30]">{member.fullName}</h3>
      {position && <p className="mt-1 text-sm font-semibold text-[#367055]">{position}</p>}
      {member.shortBio && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#4A5A51]">{member.shortBio}</p>}
      <a className={link + ' mt-4 text-sm'} href={'/team/' + member.slug}>View profile <ArrowUpRight size={16} aria-hidden="true" /></a>
      {founderProfile(member) && <a href="/founder/" className="mt-3 block text-sm text-[#367055] underline underline-offset-4">Founder story</a>}
    </div>
  </article>;
}

export function BlogCard({ post }: { post: PublicBlog }) {
  const image = safeImage(post.coverImageUrl);
  const date = post.publishedAt ? new Date(post.publishedAt) : null;
  return <article className={card}>
    {image ? <img src={image} alt="" loading="lazy" decoding="async" className="aspect-video w-full object-cover" /> :
      <div className="grid aspect-video place-items-center bg-[#103E30] p-5"><img src="/paisaro-logo-rounded.png" alt="Paisaro" width={68} height={68} /></div>}
    <div className="p-6">
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-[#367055]">
        {post.category?.name && <span>{post.category.name}</span>}
        {date && !Number.isNaN(date.getTime()) && <time dateTime={date.toISOString()}>{date.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</time>}
      </div>
      <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[#103E30]"><a href={'/blog/' + post.slug} className="hover:underline">{post.title}</a></h3>
      {post.excerpt && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#4A5A51]">{post.excerpt}</p>}
      <a className={link + ' mt-4 text-sm'} href={'/blog/' + post.slug}>Read article <ArrowUpRight size={16} aria-hidden="true" /></a>
    </div>
  </article>;
}

export function TeamSection() {
  const copy = useHomeCopy('team');
  const { data } = usePublic<PublicTeam[]>('team');
  const members = teamRecords(data);
  const hasFounder = members.some(founderProfile);
  return <div id="team" className="scroll-mt-24">
    {!hasFounder && <Founder />}
    {members.length > 0 && <section aria-labelledby="team-heading" className={wrap}>
      <h2 id="team-heading" className={title}>{copy.heading}</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{members.map(member => <TeamCard key={member.id || member.slug} member={member} />)}</div>
      <a className={link + ' mt-8'} href="/team">{copy.link} <ArrowUpRight size={18} aria-hidden="true" /></a>
    </section>}
  </div>;
}

export function BlogSection() {
  const copy = useHomeCopy('blog');
  const { data, loading, error } = usePublic<PublicBlog[]>('blogs');
  const posts = blogRecords(data);
  return <section id="blog" aria-labelledby="blog-heading" className={wrap + ' scroll-mt-24'}>
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div><h2 id="blog-heading" className={title}>{copy.heading}</h2>
        <p className="mt-3 max-w-2xl text-[#4A5A51]">{copy.intro}</p></div>
      <a href="/blog" className={link}>{copy.link} <ArrowUpRight size={18} aria-hidden="true" /></a>
    </div>
    {posts.length > 0 ? <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{posts.slice(0,3).map(post => <BlogCard key={post.id || post.slug} post={post} />)}</div> :
      <p className="mt-8 text-sm text-[#4A5A51]">{loading ? 'Loading articles...' : error ? 'Articles are temporarily unavailable.' : 'Our first articles are coming soon.'}</p>}
  </section>;
}

// Published custom home sections are additive; existing product sections remain intact.
export function HomeCmsSections() {
  const data = useHomepage();
  if (!data || !Array.isArray(data.sections) || !data.sections.some(s => s.isVisible !== false && !isLayoutSection(s))) return null;
  return <section className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
    <div className="cms-public-viewport"><CmsContentView kind="page" data={data} interactive hidePageTitle /></div>
  </section>;
}
