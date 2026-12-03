import { createFileRoute } from '@tanstack/react-router';
import { AboutSection, ContactBanner, Hero, ProjectsSection, SkillsSection } from '@/components/portfolio-sections';
import { portfolioHead } from '@/lib/portfolio';
export const Route = createFileRoute('/')({ head: () => portfolioHead('ICT Technician & Aspiring Software Engineer', 'Meet Gertrude Eiban, an ICT professional in Kenya building practical digital solutions through web development, databases, and continuous learning.'), component: Index });
function Index() { return <><Hero /><AboutSection compact /><SkillsSection /><ProjectsSection compact /><ContactBanner /></>; }
