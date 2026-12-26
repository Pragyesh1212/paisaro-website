import { ArrowUpRight } from 'lucide-react';
import { ProfileSocialLinks } from './ProfileSocialLinks';
import type { SocialSource } from './profileSocials';

export function TeamProfileCard({ name, role, photo, photoAlt, href, socials }: {
  name: string; role: string; photo: string; photoAlt?: string; href: string; socials: SocialSource;
}) {
  const initials = name.trim().split(/\s+/).slice(0,2).map(part => part[0]).join('').toUpperCase();
  return <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#DCE5DE] bg-white transition-shadow hover:shadow-[0_12px_36px_rgba(16,62,48,0.08)]">
    <a href={href} aria-label={'View profile of ' + name} className="block aspect-[4/5] overflow-hidden bg-[#E4EEE5] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#103E30]">
      {photo ? <img src={photo} alt={photoAlt ?? name} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" /> :
        <div aria-hidden="true" className="grid h-full place-items-center font-display text-5xl font-bold text-[#367055]">{initials}</div>}
    </a>
    <div className="flex flex-1 flex-col p-5">
      <h2 className="font-display text-lg font-bold leading-snug text-[#103E30]">
        <a href={href} className="inline-flex items-start gap-2 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">
          <span>{name}</span><ArrowUpRight size={16} className="mt-1 shrink-0" aria-hidden="true"/>
        </a>
      </h2>
      {role && <p className="mt-1 text-sm font-medium text-[#4A5A51]">{role}</p>}
      <div className="mt-auto"><ProfileSocialLinks data={socials} name={name}/></div>
    </div>
  </article>;
}
