import { Linkedin, Instagram, Github, Facebook, Globe2 } from 'lucide-react';
import { profileSocialLinks } from './profileSocials';
import type { SocialSource } from './profileSocials';
import './cms-content.css';

const icons = { linkedin: Linkedin, instagram: Instagram, github: Github, facebook: Facebook, website: Globe2 };
export function ProfileSocialLinks({ data, name, interactive = true }: {data: SocialSource; name: string; interactive?: boolean}) {
  const links = profileSocialLinks(data);
  if (!links.length) return null;
  return <div className="cms-profile-socials" aria-label={name + ' social profiles'}>
    {links.map(({ key, label, url }) => {
      const description = name + ' on ' + label;
      const Icon = key === 'x' ? null : icons[key];
      const content = Icon ? <Icon size={19} strokeWidth={1.8} aria-hidden="true" /> : <span aria-hidden="true" className="cms-profile-x">X</span>;
      return interactive ? <a key={key} className="cms-profile-social" href={url} aria-label={description} title={label} target="_blank" rel="noopener noreferrer">{content}</a>
        : <span key={key} className="cms-profile-social" title={label} aria-label={description}>{content}</span>;
    })}
  </div>;
}
