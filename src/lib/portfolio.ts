import spendwise from '@/assets/spendwise.asset.json';
import skillbridge from '@/assets/skillbridge.asset.json';

export const identity = {
  name: 'Gertrude Eiban',
  email: 'eibangertrude@gmail.com',
  role: 'ICT Technician | Aspiring Full-Stack Software Engineer',
  github: 'https://github.com/eibangertrude-dotcom',
  phone: '0743838904',
  phoneHref: 'tel:+254743838904',
};
export const projects = [
  { name: 'SpendWise', subtitle: 'Personal Budget Tracker', description: 'A web-based budgeting application that helps users manage expenses, track spending, and organize their finances.', tags: ['HTML', 'CSS', 'JavaScript'], image: spendwise.url, demo: 'https://pennypilotbudget-tracker.netlify.app/', category: 'Web development' },
  { name: 'SkillBridge', subtitle: 'Credential Compass', description: 'A digital platform concept connecting credential recognition with legal and financial access to help people navigate opportunities.', tags: ['Credential recognition', 'Digital access'], image: skillbridge.url, demo: 'https://skillbridge-credential-compass.lovable.app', category: 'Digital solutions' },
  { name: 'PostgreSQL', subtitle: 'Backup, Recovery & Replication', description: 'A practical database learning project exploring PostgreSQL administration, backup, recovery, and replication concepts.', tags: ['PostgreSQL', 'Database administration'], image: null, demo: null, category: 'Databases' },
];
export const skillGroups = [
  { title: 'Programming & Web', icon: 'code', skills: ['HTML', 'CSS', 'JavaScript', 'Python', 'SQL'] },
  { title: 'Databases', icon: 'database', skills: ['MySQL', 'PostgreSQL', 'MongoDB'] },
  { title: 'ICT & Technical Support', icon: 'monitor', skills: ['Computer troubleshooting', 'Software installation & configuration', 'Operating system support', 'Hardware maintenance', 'Networking fundamentals', 'Data entry & management', 'Computer systems support'] },
  { title: 'Tools & Technologies', icon: 'terminal', skills: ['Git & GitHub', 'Visual Studio Code', 'MySQL Workbench', 'MongoDB Compass', 'Docker', 'Microsoft Office Suite'] },
];

export const education = [
  {
    eyebrow: 'ACADEMIC BACKGROUND',
    qualification: 'Diploma in Information Communication Technology (ICT)',
    school: 'Lodwar Technical and Vocational College',
    year: '2025',
    description: 'An academic foundation in ICT, computer systems, and the practical application of technology.',
    icon: 'graduation',
  },
  {
    eyebrow: 'SECONDARY EDUCATION',
    qualification: 'Kenya Certificate of Secondary Education (KCSE)',
    school: "St Stephen's High School",
    year: '2021',
    description: 'Secondary schooling that built the discipline and curiosity behind the move into technology.',
    icon: 'graduation',
  },
  {
    eyebrow: 'PRIMARY EDUCATION',
    qualification: 'Kenya Certificate of Primary Education (KCPE)',
    school: 'Kanamkemer Primary School',
    year: '2016',
    description: 'Primary schooling that started the learning journey.',
    icon: 'graduation',
  },
  {
    eyebrow: 'ONGOING LEARNING',
    qualification: 'Software Engineering Program',
    school: 'Power Learn Project (PLP)',
    year: 'Ongoing',
    description: 'Ongoing learning and practical development through coding, projects, and continuous practice.',
    icon: 'code',
  },
];

export function portfolioHead(title: string, description: string) {
  return { meta: [{ title: `${title} | Gertrude Eiban` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | Gertrude Eiban` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}