import { readingMinutes } from '../components/content/articleReadingTime';
import { useHomeCopy, useHomepage } from '../components/content/HomeCopyContext';
import { isLayoutSection } from '../components/content/homeCopy';
import { Heart, MessageCircle, ArrowUpRight, RefreshCw } from 'lucide-react';
import { TeamProfileCard } from '../components/content/TeamProfileCard';
import { blogRecords, safeImage, usePublic } from '../services/publicCms';
import type { PublicBlog, PublicTeam } from '../services/publicCms';
import { CmsContentView } from '../components/content/CmsContentView';

const wrap = 'mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24';
const title = 'font-display text-3xl font-bold tracking-tight text-[#103E30] sm:text-4xl';
const card = 'group flex h-full flex-col overflow-hidden rounded-xl border border-[#DCE5DE] bg-white transition-colors hover:border-[#83A892]';
const link = 'inline-flex items-center gap-2 font-semibold text-[#103E30] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4';

function founderProfile(member: PublicTeam) {
  return member.slug === 'pragyesh-kumar-behera' || member.fullName.trim().toLowerCase() === 'pragyesh kumar behera';
}

export function TeamCard({ member }: { member: PublicTeam }) {
  const founder = member.founderStatus === 'FOUNDER' ? 'Founder' : member.founderStatus === 'CO_FOUNDER' ? 'Co-founder' : '';
  const position = [member.designation, founder && !member.designation?.toLowerCase().includes(founder.toLowerCase()) ? founder : ''].filter(Boolean).join(' · ');
  return <TeamProfileCard name={member.fullName} role={position} photo={safeImage(member.photoUrl)} href={'/team/' + member.slug} socials={member}/>;
}

export function BlogCard({ post }: { post: PublicBlog }) {
  const image = safeImage(post.coverImageUrl);
  const date = post.publishedAt ? new Date(post.publishedAt) : null;
  const minutes = readingMinutes(post.content);
  return <article className={image ? card : card.replace('h-full', 'h-fit self-start')}>
    {image && <img src={image} alt="" loading="lazy" decoding="async" width={640} height={360} className="aspect-video w-full object-cover" />}
    <div className={'flex flex-1 flex-col p-6'+(!image?' border-t-4 border-[#347656]':'')}>
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-[#367055]">
        {post.category?.name && <span>{post.category.name}</span>}
        {minutes && <span>{minutes} min read</span>}
        {date && !Number.isNaN(date.getTime()) && <time dateTime={date.toISOString()}>{date.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</time>}
      </div>
      <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[#103E30]"><a href={'/blog/' + post.slug} className="hover:underline">{post.title}</a></h3>
      {post.excerpt && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#4A5A51]">{post.excerpt}</p>}
      {typeof post.likeCount==='number'&&<div className="mt-4 flex flex-wrap gap-4 text-sm text-[#4A5A51]"><span className="inline-flex items-center gap-1"><Heart size={16} aria-hidden="true"/>{post.likeCount} {post.likeCount===1?'like':'likes'}</span>{post.commentsEnabled!==false&&typeof post.commentCount==='number'&&<span className="inline-flex items-center gap-1"><MessageCircle size={16} aria-hidden="true"/>{post.commentCount} {post.commentCount===1?'comment':'comments'}</span>}</div>}
      <div className="mt-auto pt-5"><a className={link+' min-h-[44px] text-sm'} href={'/blog/'+post.slug} aria-label={'Read '+post.title}>Read article <ArrowUpRight size={16} aria-hidden="true"/></a></div>
    </div>
  </article>;
}

export function TeamRoster({ members }: { members: PublicTeam[] }) {
  const ordered = [...members].sort((a, b) => Number(founderProfile(b)) - Number(founderProfile(a)));
  return <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    {ordered.map(member => <TeamCard key={member.id || member.slug} member={member} />)}
  </div>;
}

export function BlogSection() {
  const copy = useHomeCopy('blog');
  const { data, loading, error, reload } = usePublic<PublicBlog[]>('blogs');
  const posts = blogRecords(data);
  return <section id="blog" aria-labelledby="blog-heading" className={wrap + ' scroll-mt-24' + (!posts.length ? ' hy-blog-empty' : '')}>
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div><h2 id="blog-heading" className={title}>{copy.heading}</h2>
        <p className="mt-3 max-w-2xl text-[#4A5A51]">{copy.intro}</p></div>
      <a href="/blog" className={link}>{copy.link} <ArrowUpRight size={18} aria-hidden="true" /></a>
    </div>
    {posts.length > 0 ? <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{posts.slice(0,3).map(post => <BlogCard key={post.id || post.slug} post={post} />)}</div> :
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#DCE5DE] bg-white px-5 py-3">
        <p className="text-sm text-[#4A5A51]" role="status">{loading ? 'Loading articles…' : error ? 'Articles are temporarily unavailable.' : 'Our first articles are coming soon.'}</p>
        {error ? <button type="button" className={link+' min-h-[44px] text-sm'} onClick={reload}><RefreshCw size={16} aria-hidden="true"/>Try again</button> : !loading && <a className={link+' min-h-[44px] text-sm'} href="/#safe-to-spend">Try our spending calculator <ArrowUpRight size={16} aria-hidden="true"/></a>}
      </div>}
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
