import { useHomeCopy } from '../components/content/HomeCopyContext';
import { TeamProfileCard } from '../components/content/TeamProfileCard';

export function Founder() {
  const copy = useHomeCopy('founder');
  return <TeamProfileCard name="Pragyesh Kumar Behera" role={copy.role || 'Founder & CEO, Paisaro'}
    photo="" href="/founder/"
    socials={{linkedInUrl:'https://www.linkedin.com/in/pragyesh-kumar-behera-4a7357200/'}} />;
}
