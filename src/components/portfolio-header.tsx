import { Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navigation = [ ['Home', '/'], ['About', '/about'], ['Skills', '/skills'], ['Projects', '/projects'], ['Experience', '/experience'], ['Education', '/education'], ['Contact', '/contact'] ] as const;

export function PortfolioHeader() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [cvNotice, setCvNotice] = useState(false);
  useEffect(() => { const stored = localStorage.getItem('portfolio-theme'); const isDark = stored === 'dark'; setDark(isDark); document.documentElement.classList.toggle('dark', isDark); }, []);
  function toggleTheme() { const next = !dark; setDark(next); document.documentElement.classList.toggle('dark', next); localStorage.setItem('portfolio-theme', next ? 'dark' : 'light'); }
  return <header className="site-header"><div className="container header-inner"><Link to="/" className="wordmark" onClick={() => setOpen(false)}>Gertrude<span>.</span></Link><nav className="desktop-nav" aria-label="Main navigation">{navigation.map(([name, to]) => <Link key={name} to={to} activeProps={{ className: 'active' }} activeOptions={{ exact: true }}>{name}</Link>)}</nav><div className="header-actions"><Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'}>{dark ? <Sun /> : <Moon />}</Button><Button variant="outline" className="cv-button" onClick={() => setCvNotice(true)}><Download /> Download CV</Button><Button variant="ghost" size="icon" className="mobile-menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button></div></div>{open && <nav className="mobile-nav" aria-label="Mobile navigation">{navigation.map(([name, to]) => <Link key={name} to={to} onClick={() => setOpen(false)} activeProps={{ className: 'active' }} activeOptions={{ exact: true }}>{name}</Link>)}<Button variant="outline" onClick={() => { setCvNotice(true); setOpen(false); }}><Download /> Download CV</Button></nav>}{cvNotice && <div className="cv-notice" role="status"><span>Gertrude’s CV will be available here soon.</span><Button variant="ghost" size="icon" aria-label="Dismiss CV notice" onClick={() => setCvNotice(false)}><X /></Button></div>}</header>;
}