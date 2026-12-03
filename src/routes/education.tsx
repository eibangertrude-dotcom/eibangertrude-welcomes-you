import { createFileRoute } from '@tanstack/react-router';
import { EducationSection, ContactBanner } from '@/components/portfolio-sections';
import { portfolioHead } from '@/lib/portfolio';
export const Route = createFileRoute('/education')({ head: () => portfolioHead('Education & Development', 'Gertrude Eiban’s Diploma in ICT academic background and ongoing Power Learn Project software engineering learning.'), component: Education });
function Education() { return <><EducationSection /><ContactBanner /></>; }