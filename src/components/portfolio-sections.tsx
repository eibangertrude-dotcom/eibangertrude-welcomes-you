import { Link } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Code2, Database, ExternalLink, Github, GraduationCap, Heart, Linkedin, Mail, MapPin, Monitor, Send, Terminal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { identity, projects, skillGroups } from '@/lib/portfolio';
import { contactSchema } from '@/lib/contact-schema';
import { supabase } from '@/integrations/supabase/client';
import workspace from '@/assets/workspace.asset.json';
import portrait from '@/assets/portrait.asset.json';

export function SocialLinks() {
  return <div className="social-links"><Button variant="ghost" size="icon" asChild><a href={identity.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" title="GitHub profile"><Github /></a></Button><Button variant="ghost" size="icon" disabled title="LinkedIn profile coming soon" aria-label="LinkedIn profile coming soon"><Linkedin /></Button><Button variant="ghost" size="icon" asChild><a href={`mailto:${identity.email}`} aria-label="Email Gertrude" title="Email Gertrude"><Mail /></a></Button></div>;
}
export function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}
export function Hero() {
  return <section className="hero"><img className="hero-image" src={workspace.url} alt="A laptop and a thoughtfully arranged technology workspace" fetchPriority="high" /><div className="hero-shade" /><div className="container hero-inner"><div className="hero-content"><div className="hero-eyebrow"><span /> TECHNOLOGY. CREATIVITY. POSSIBILITY.</div><p className="hello">Hello, I’m</p><h1>Gertrude <span>Eiban.</span></h1><p className="hero-role">ICT Technician <span>/</span><br className="mobile-break" /> Aspiring Full-Stack Software Engineer</p><p className="hero-description">I transform ideas into practical digital solutions through technology, creativity, and continuous learning.</p><div className="hero-actions"><Button size="lg" asChild><Link to="/projects">View My Projects <ArrowUpRight /></Link></Button><Button variant="heroOutline" size="lg" asChild><Link to="/contact">Get In Touch <ArrowRight /></Link></Button></div><div className="hero-meta"><img className="hero-portrait" src={portrait.url} alt="Gertrude Eiban" /><SocialLinks /><span className="meta-divider" /><span><MapPin size={15} /> Based in Kenya</span></div></div><div className="workspace-caption"><Code2 size={16} /><span>Curiosity drives the next line of code.</span></div><Link to="/about" className="hero-bottom"><ArrowDown size={15} /> Discover my journey</Link><span className="hero-number">01 / THE INTRODUCTION</span></div></section>;
}
export function AboutSection({ compact = false }: { compact?: boolean }) {
  return <section className="section"><div className="container about-grid"><div><SectionTitle eyebrow="A LITTLE ABOUT ME" title="An ICT foundation. A developer’s mindset." /><div className="about-intro"><p>I’m Gertrude, an ICT professional based in Kenya with an academic background in Information Communication Technology and a growing passion for software engineering.</p><p>From troubleshooting computer systems to building for the web, I enjoy understanding how things work — and finding practical ways to make them better.</p>{!compact && <p>I’m continuously developing my skills through hands-on projects, independent learning, and the Power Learn Project (PLP) Software Engineering program. My interests span technical support, database management, web development, digital transformation, and technology innovation.</p>}</div>{compact && <Button variant="link" asChild className="section-link"><Link to="/about">More about me <ArrowRight /></Link></Button>}</div><div className="about-visual"><div className="profile-placeholder"><img className="profile-photo" src={portrait.url} alt="Gertrude Eiban" loading="lazy" /></div><div className="profile-note"><span className="status-dot" /> Always learning. Always building.</div></div></div></section>;
}
export function SkillsSection() {
  const icons = { code: Code2, database: Database, monitor: Monitor, terminal: Terminal };
  return <section className="section section-tinted"><div className="container"><SectionTitle eyebrow="MY TOOLKIT" title="Skills that turn ideas into solutions." text="A growing toolkit, grounded in practical learning and hands-on experience." /><div className="skills-grid">{skillGroups.map(group => { const Icon = icons[group.icon as keyof typeof icons]; return <article className="skill-card" key={group.title}><div className="skill-icon"><Icon size={23} /></div><h3>{group.title}</h3><div className="skill-list">{group.skills.map(skill => <span key={skill}><Check size={13} />{skill}</span>)}</div></article>; })}</div></div></section>;
}
export function ProjectsSection({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState('All projects');
  const displayed = compact ? projects.slice(0, 2) : projects.filter(p => filter === 'All projects' || p.category === filter);
  return <section className="section"><div className="container"><div className="section-top"><SectionTitle eyebrow="SELECTED WORK" title="Ideas put into practice." text="Real projects. Practical challenges. A little more learning with every build." />{compact && <Button variant="outline" asChild><Link to="/projects">All projects <ArrowUpRight /></Link></Button>}</div>{!compact && <div className="filter-tabs" role="group" aria-label="Filter projects">{['All projects', 'Web development', 'Digital solutions', 'Databases'].map(f => <Button variant={filter === f ? 'default' : 'ghost'} key={f} onClick={() => setFilter(f)}>{f}</Button>)}</div>}<div className="projects-grid">{displayed.map((project, i) => <article className="project-card" key={project.name}><div className={`project-image ${project.image ? '' : 'database-preview'}`}>{project.image ? <img src={project.image} alt={`${project.name} live website preview`} loading="lazy" /> : <><Database size={64} strokeWidth={1} /><span>PostgreSQL</span><small>BACKUP · RECOVERY · REPLICATION</small></>}<span className="project-index">0{i + 1}</span></div><div className="project-body"><div className="project-category">{project.category}</div><h3>{project.name} <span>— {project.subtitle}</span></h3><p>{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.demo && <Button variant="link" asChild><a href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <ExternalLink /></a></Button>}<Button variant="ghost" disabled title="Repository link coming soon"><Github /> Repository coming soon</Button></div></div></article>)}</div></div></section>;
}
export function ExperienceSection() {
  return <section className="section section-tinted"><div className="container"><SectionTitle eyebrow="HANDS-ON EXPERIENCE" title="Technology in a real-world setting." /><div className="timeline"><div className="timeline-label"><span className="eyebrow">ICT ATTACHMENT</span><p>Practical workplace experience</p></div><article className="timeline-content"><span className="timeline-dot" /><h3>Lodwar County Referral Hospital</h3><p className="timeline-role">ICT Attachment</p><p>A practical introduction to supporting information management and daily operations in a healthcare environment.</p><ul>{['Data entry and information management', 'Filing and record organization', 'Computer-based administrative tasks', 'Teamwork and professional communication', 'Supporting daily office operations'].map(item => <li key={item}><Check size={15} />{item}</li>)}</ul></article></div></div></section>;
}
export function EducationSection() {
  return <section className="section"><div className="container"><SectionTitle eyebrow="EDUCATION & DEVELOPMENT" title="Learning is part of the journey." text="Building a strong foundation while exploring what comes next." /><div className="education-grid"><article className="education-item"><GraduationCap /><span className="eyebrow">ACADEMIC BACKGROUND</span><h3>Diploma in Information Communication Technology</h3><p>An academic foundation in ICT, computer systems, and the practical application of technology.</p></article><article className="education-item"><Code2 /><span className="eyebrow">ONGOING LEARNING</span><h3>Power Learn Project (PLP)</h3><p>Software Engineering Program — ongoing learning and practical development through coding and projects.</p></article></div><div className="future-learning"><span><GraduationCap size={18} /> Certifications, training & achievements</span><p>More milestones to come as my learning journey continues.</p></div></div></section>;
}
export function ContactSection() {
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const result = contactSchema.safeParse(fields);
    if (!result.success) { setStatus({ type: 'error', text: result.error.issues[0]?.message ?? 'Please check your entries.' }); return; }
    setBusy(true); setStatus(null);
    try {
      const { website: _website, ...message } = result.data;
      const { error } = await supabase.from('contact_messages').insert(message);
      if (error) throw error;
      setStatus({ type: 'success', text: 'Your message has been saved securely. For a direct reply, you can also email Gertrude.' });
      form.reset();
    } catch { setStatus({ type: 'error', text: 'Your message could not be saved. Please try again or email Gertrude directly.' }); }
    finally { setBusy(false); }
  }
  return <section className="section"><div className="container contact-grid"><div><SectionTitle eyebrow="LET’S CONNECT" title="Good things start with a conversation." text="Have a project in mind, an opportunity to share, or just want to say hello? I’d love to hear from you." /><a className="contact-detail" href={`mailto:${identity.email}`}><Mail /><div><small>EMAIL ME</small><span>{identity.email}</span></div><ArrowUpRight size={17} /></a><div className="contact-detail"><MapPin /><div><small>BASED IN</small><span>Kenya</span></div></div><a className="contact-detail" href={identity.phoneHref}><Monitor /><div><small>PHONE</small><span>{identity.phone}</span></div><ArrowUpRight size={17} /></a><SocialLinks /></div><form className="contact-form" onSubmit={submit} noValidate><h3>Send me a message</h3><div className="form-row"><label htmlFor="name">Full name<Input id="name" name="name" placeholder="Your full name" required maxLength={100} autoComplete="name" /></label><label htmlFor="email">Email address<Input id="email" name="email" type="email" placeholder="you@example.com" required maxLength={254} autoComplete="email" /></label></div><label htmlFor="subject">Subject<Input id="subject" name="subject" placeholder="What would you like to talk about?" required maxLength={200} /></label><label htmlFor="message">Message<Textarea id="message" name="message" placeholder="Tell me a little more…" rows={5} required maxLength={5000} /></label><div className="honeypot" aria-hidden="true"><label htmlFor="website">Website<Input id="website" name="website" tabIndex={-1} autoComplete="off" /></label></div>{status && <p role={status.type === 'error' ? 'alert' : 'status'} className={`form-status ${status.type}`}>{status.text}</p>}<Button type="submit" size="lg" disabled={busy}>{busy ? 'Sending…' : 'Send Message'}<Send /></Button></form></div></section>;
}
export function ContactBanner() {
  return <section className="contact-banner"><div className="container"><div><span className="eyebrow">LET’S BUILD SOMETHING MEANINGFUL</span><h2>Your next idea. Our next conversation.</h2></div><Button size="lg" asChild><Link to="/contact">Get In Touch <ArrowUpRight /></Link></Button></div></section>;
}
export function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-top"><div><Link to="/" className="wordmark">Gertrude<span>.</span></Link><p>{identity.role}</p></div><SocialLinks /></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Gertrude Eiban. All rights reserved.</span><span>Designed with <Heart size={12} /> passion for technology</span></div></div></footer>;
}