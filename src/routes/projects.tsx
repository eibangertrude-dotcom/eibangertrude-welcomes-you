import { createFileRoute } from '@tanstack/react-router';
import { ProjectsSection, ContactBanner } from '@/components/portfolio-sections';
import { portfolioHead } from '@/lib/portfolio';
export const Route = createFileRoute('/projects')({ head: () => portfolioHead('Projects', 'Explore SpendWise, SkillBridge, and PostgreSQL learning projects by Gertrude Eiban, with real live demos.'), component: Projects });
function Projects() { return <><ProjectsSection /><ContactBanner /></>; }