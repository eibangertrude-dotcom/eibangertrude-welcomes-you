import { createFileRoute } from '@tanstack/react-router';
import { ContactSection } from '@/components/portfolio-sections';
import { portfolioHead } from '@/lib/portfolio';
export const Route = createFileRoute('/contact')({ head: () => portfolioHead('Contact', 'Contact Gertrude Eiban in Kenya about ICT opportunities, software projects, and collaboration.'), component: Contact });
function Contact() { return <ContactSection />; }