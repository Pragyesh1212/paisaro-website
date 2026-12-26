import { useHomeCopy } from '../components/content/HomeCopyContext';
import { TeamProfileCard } from '../components/content/TeamProfileCard';

export function Founder() {
  const copy = useHomeCopy('founder');
  return <TeamProfileCard name="Pragyesh Kumar Behera" role={copy.role || 'Founder & Developer, Paisaro'}
    photo="/pragyesh-kumar-behera.webp" photoAlt="AI-generated portrait of Pragyesh Kumar Behera" href="/founder/"
    socials={{linkedInUrl:'https://www.linkedin.com/in/pragyesh-kumar-behera-4a7357200/'}} />;
}
