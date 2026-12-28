import { useGlobalCopy, safeContentLink } from '../../components/content/GlobalCopy';

import { useEffect, type ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PaisaroLogo } from '../../components/common/PaisaroLogo';

interface LegalPageProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function LegalPage({
  title,
  description,
  children,
}: LegalPageProps) {
  const copy = useGlobalCopy('global-legal-layout');
  const link = (key:string) => safeContentLink(copy(key));
  useEffect(() => {
    const pageTitle = `${title} | Paisaro`;

    const pageUrl =
      `https://paisaro.co.in${window.location.pathname.replace(/\/+$/, '')}`;

    document.title = pageTitle;

    // Primary SEO metadata
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description);

    // Canonical URL
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute('href', pageUrl);

    // Open Graph metadata
    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute('content', pageUrl);

    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', pageTitle);

    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', description);

    // Twitter / X metadata
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute('content', pageTitle);

    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', description);

    window.scrollTo(0, 0);
  }, [title, description]);

  return (
    <div className="min-h-screen bg-[#F6F8F4] text-[#101C16]">
      <header className="border-b border-[#E1E7E1] bg-[#F6F8F4]">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
          <a href={link("f0")} aria-label="Paisaro home">
            <PaisaroLogo variant="dark" size="md" />
          </a>

          <a
            href={link("f1")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#103E30] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />{copy("f2")}</a>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-16">
        <div className="rounded-3xl border border-[#E1E7E1] bg-white p-6 shadow-sm sm:p-12">
          <div className="mb-10 border-b border-[#E1E7E1] pb-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#278674]">{copy("f3")}</p>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#103E30] sm:text-5xl">
              {title}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-[#66756C]">
              {description}
            </p>

            <p className="mt-4 text-xs font-medium text-[#66756C]">{copy("f4")}</p>
          </div>

          <article className="space-y-8 text-sm leading-7 text-[#4A5A51] sm:text-base">
            {children}
          </article>
        </div>
      </main>

      <footer className="bg-[#0B2D23] px-5 py-8 text-center text-xs text-[#CDE0D7]">
        <div className="mb-4 flex flex-wrap justify-center gap-6">
          <a href={link("f5")} className="hover:text-white">{copy("f6")}</a>
          <a href={link("f7")} className="hover:text-white">{copy("f8")}</a>
          <a href={link("f9")} className="hover:text-white">{copy("f10")}</a>
          <a
            href={link("f11")}
            className="hover:text-white"
          >{copy("f12")}</a>
        </div>

        <p>{copy("f13")} {new Date().getFullYear()}{copy("f14")}</p>
      </footer>
    </div>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-xl font-bold text-[#103E30]">
        {title}
      </h2>
      {children}
    </section>
  );
}
