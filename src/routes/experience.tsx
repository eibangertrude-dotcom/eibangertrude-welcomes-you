import { createFileRoute } from '@tanstack/react-router';
import { ExperienceSection, ContactBanner } from '@/components/portfolio-sections';
import { portfolioHead } from '@/lib/portfolio';
export const Route = createFileRoute('/experience')({ head: () => portfolioHead('Attachment Experience', 'Gertrude Eiban’s practical ICT attachment experience at Lodwar County Referral Hospital.'), component: Experience });
function Experience() { return <><ExperienceSection /><ContactBanner /></>; }