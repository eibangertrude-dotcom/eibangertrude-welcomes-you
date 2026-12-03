import { createFileRoute } from '@tanstack/react-router';
import { SkillsSection, ContactBanner } from '@/components/portfolio-sections';
import { portfolioHead } from '@/lib/portfolio';
export const Route = createFileRoute('/skills')({ head: () => portfolioHead('Technical Skills', 'Explore Gertrude Eiban’s growing toolkit in programming, web development, databases, ICT support, and developer tools.'), component: Skills });
function Skills() { return <><SkillsSection /><ContactBanner /></>; }