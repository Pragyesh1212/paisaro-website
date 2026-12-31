import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { BlogCard, TeamRoster } from '../sections/PublicCmsSections';
import { HomeCopyProvider, useHomeCopy } from '../components/content/HomeCopyContext';
import { CmsContentView } from '../components/content/CmsContentView';
import BlogEngagement from '../components/content/BlogEngagement';
import { blogRecords, teamRecords, usePublic, validSlug } from '../services/publicCms';
import type { PublicTeam, PublicBlog, PublicPage } from '../services/publicCms';

type Kind = 'team' | 'blog' | 'page';
type Detail = PublicTeam | PublicBlog | PublicPage;
const container = 'mx-auto w-full max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-20';

function usePageMetadata(title: string, description: string, path: string, indexable: boolean) {
  useEffect(() => {
    const previousTitle = document.title;
    const previous: Array<() => void> = [];
    document.title = title;
    function setAttribute(selector: string, tag: 'meta' | 'link', attrs: Record<string,string>) {
      let element = document.head.querySelector(selector);
      const created = !element;
      if (!element) { element = document.createElement(tag); document.head.append(element); }
      const target = element;
      const old = Object.entries(attrs).map(([name]) => [name, target.getAttribute(name)] as const);
      for (const [name,value] of Object.entries(attrs)) target.setAttribute(name,value);
      previous.push(() => {
        if (created) target.remove();
        else for (const [name,value] of old) value === null ? target.removeAttribute(name) : target.setAttribute(name,value);
      });
    }
    setAttribute('meta[name="description"]','meta',{name:'description',content:description});
    setAttribute('meta[name="robots"]','meta',{name:'robots',content:indexable ? 'index,follow' : 'noindex,follow'});
    setAttribute('link[rel="canonical"]','link',{rel:'canonical',href:'https://paisaro.co.in' + path});
    setAttribute('meta[property="og:title"]','meta',{property:'og:title',content:title});
    setAttribute('meta[property="og:description"]','meta',{property:'og:description',content:description});
    setAttribute('meta[property="og:url"]','meta',{property:'og:url',content:'https://paisaro.co.in' + path});
    return () => { document.title = previousTitle; previous.reverse().forEach(restore => restore()); };
  }, [title,description,path,indexable]);
}

function Frame({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#F6F8F4] text-[#101C16]">
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-[#103E30] focus:px-4 focus:py-2.5 focus:text-white">Skip to content</a>
    <Navbar />
    <main id="main-content" className="min-h-[58vh]">{children}</main>
    <Footer />
  </div>;
}

function Back({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#103E30] hover:underline"><ArrowLeft size={16} aria-hidden="true" />{children}</a>;
}

function Problem({ notFound = false, reload }: { notFound?: boolean; reload?: () => void }) {
  return <div className="rounded-2xl border border-[#DCE5DE] bg-white p-8">
    <h1 className="font-display text-2xl font-bold text-[#103E30]">{notFound ? 'Content not found' : 'Content temporarily unavailable'}</h1>
    <p className="mt-3 text-[#4A5A51]">{notFound ? 'This content may not be published or may have been removed.' : 'Please try again in a moment.'}</p>
    {!notFound && reload && <button type="button" className="mt-5 rounded-xl bg-[#103E30] px-5 py-3 font-semibold text-white" onClick={reload}>Try again</button>}
  </div>;
}

function Directory({ kind }: { kind: 'team' | 'blog' }) {
  const { data, loading, error, reload } = usePublic<unknown>(kind === 'team' ? 'team' : 'blogs');
  const members = kind === 'team' ? teamRecords(data) : [];
  const blog = kind === 'blog' ? blogRecords(data) : [];
  const [query,setQuery] = useState('');
  const [category,setCategory] = useState('');
  const categories = Array.from(new Map(blog.filter(p => p.category?.slug && p.category?.name).map(p => [p.category!.slug,p.category!.name])).entries());
  const search = query.trim().toLowerCase();
  const filtered = blog.filter(p => (!category || p.category?.slug === category) && [p.title,p.excerpt,p.authorName].some(v => String(v ?? '').toLowerCase().includes(search)));
  const teamCopy = useHomeCopy('team');
  const heading = kind === 'team' ? (teamCopy.heading || 'Meet the Paisaro team') : 'The Paisaro blog';
  usePageMetadata(heading + ' | Paisaro',kind === 'team' ? 'Meet the people building Paisaro.' : 'Read money management articles and updates from Paisaro.', '/' + kind, !loading && !error && (kind==='team'||blog.length>0));
  return <Frame><div className={container}>
    <Back href="/">Back to home</Back>
    <h1 className="font-display text-4xl font-bold tracking-tight text-[#103E30] sm:text-5xl">{heading}</h1>
    {kind === 'team' ? <p className="mt-4 max-w-2xl text-lg text-[#4A5A51]">Meet the people building Paisaro and learn more about their roles.</p> : <p className="mt-4 max-w-2xl text-lg text-[#4A5A51]">Practical money management, product updates and stories from Paisaro.</p>}
    {loading && <p className="mt-8 text-[#4A5A51]" role="status">Loading...</p>}
    {error && <div className="mt-8"><Problem reload={reload} /></div>}
    {kind === 'team' && members.length > 0 && <TeamRoster members={members} />}
    {kind === 'team' && !loading && !error && members.length === 0 && <p className="mt-8 text-[#4A5A51]">No team profiles are currently published.</p>}
    {kind === 'blog' && blog.length > 0 && <div className="mt-8 flex flex-wrap gap-3">
      <label className="sr-only" htmlFor="blog-search">Search articles</label>
      <input id="blog-search" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search articles" className="w-full max-w-md rounded-xl border border-[#C8D7CC] bg-white px-4 py-3" />
      {categories.length > 0 && <><label className="sr-only" htmlFor="blog-category">Category</label><select id="blog-category" value={category} onChange={e => setCategory(e.target.value)} className="rounded-xl border border-[#C8D7CC] bg-white px-4 py-3"><option value="">All categories</option>{categories.map(([slug,name]) => <option key={slug} value={slug}>{name}</option>)}</select></>}
    </div>}
    {kind === 'blog' && !loading && !error && (filtered.length > 0 ?
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(post => <BlogCard key={post.id || post.slug} post={post} />)}</div> :
      <p className="mt-8 text-[#4A5A51]">{blog.length ? 'No articles match your search.' : 'Our first articles are coming soon.'}</p>)}
  </div></Frame>;
}

function DetailPage({ kind, slug }: { kind: Kind; slug: string }) {
  const route = (kind === 'blog' ? 'blogs' : kind === 'page' ? 'pages' : 'team') + '/' + encodeURIComponent(slug);
  const { data, loading, error, reload } = usePublic<Detail>(route);
  const heading = data ? ('fullName' in data ? data.fullName : data.title) : 'Paisaro';
  const path = '/' + (kind === 'page' ? 'pages' : kind) + '/' + slug;
  const description = data ? data.seoDescription || ('shortBio' in data ? data.shortBio : 'excerpt' in data ? data.excerpt : 'description' in data ? data.description : '') || '' : '';
  usePageMetadata((data?.seoTitle || heading) + ' | Paisaro', description, path, Boolean(data && !error && !(kind === 'page' && ['home','website-global'].includes(slug)) && (!('isIndexable' in data) || data.isIndexable !== false)));
  return <Frame><div className={container}>
    <Back href={kind === 'page' ? '/' : '/' + kind}>{kind === 'page' ? 'Back to home' : kind === 'team' ? 'Back to team' : 'Back to blog'}</Back>
    {loading ? <p role="status">Loading...</p> : error || !data ? <Problem notFound={error === 404} reload={reload} /> :
      <><div className="cms-public-viewport rounded-2xl border border-[#DCE5DE] bg-[#F6F8F4]"><CmsContentView kind={kind} data={data} interactive /></div>{kind==='blog'&&<BlogEngagement key={slug} slug={slug}/>}</>}
  </div></Frame>;
}

export default function PublicCmsPage({ pathname }: { pathname: string }) {
  const parts = pathname.split('/').filter(Boolean);
  const [base,slug] = parts;
  if (parts.length === 1 && base === 'team') return <HomeCopyProvider><Directory kind="team" /></HomeCopyProvider>;
  if (parts.length === 1 && base === 'blog') return <Directory kind="blog" />;
  if (parts.length === 2 && validSlug(slug) && ['team','blog','pages'].includes(base ?? '')) return <DetailPage kind={base === 'pages' ? 'page' : base as 'team' | 'blog'} slug={slug} />;
  return <Frame><div className={container}><Back href="/">Back to home</Back><Problem notFound /></div></Frame>;
}

