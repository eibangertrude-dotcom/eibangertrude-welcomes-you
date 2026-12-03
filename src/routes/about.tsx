import { createFileRoute } from '@tanstack/react-router';
import { AboutSection, ContactBanner } from '@/components/portfolio-sections';
import { portfolioHead } from '@/lib/portfolio';
export const Route = createFileRoute('/about')({ head: () => portfolioHead('About', 'Discover Gertrude Eiban’s journey from an ICT foundation toward full-stack software engineering in Kenya.'), component: About });
function About() { return <><AboutSection /><ContactBanner /></>; }