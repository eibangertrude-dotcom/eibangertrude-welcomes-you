import { describe, expect, it } from 'vitest';
import { education, identity, projects, skillGroups } from '@/lib/portfolio';
import { contactSchema } from '@/lib/contact-schema';
describe('Portfolio rules', () => {
  it('names the diploma college and its year on the Education page', () => {
    const diploma = education.find(e => e.qualification.includes('Diploma'));
    expect(diploma?.school).toBe('Lodwar Technical and Vocational College');
    expect(diploma?.year).toBe('2025');
  });
  it('names the secondary school and its year on the Education page', () => {
    const kcse = education.find(e => e.qualification.includes('KCSE'));
    expect(kcse?.school).toBe("St Stephen's High School");
    expect(kcse?.year).toBe('2021');
  });
  it('names the primary school and its year on the Education page', () => {
    const kcpe = education.find(e => e.qualification.includes('KCPE'));
    expect(kcpe?.school).toBe('Kanamkemer Primary School');
    expect(kcpe?.year).toBe('2016');
  });
  it('links the GitHub button to Gertrude\'s profile', () => { expect(identity.github).toBe('https://github.com/eibangertrude-dotcom'); });
  it('shows the phone number from Gertrude\'s CV on the contact page', () => { expect(identity.phone).toBe('0743838904'); expect(identity.phoneHref).toBe('tel:+254743838904'); });
  it('links SpendWise to the supplied live demo', () => { expect(projects.find(p => p.name === 'SpendWise')?.demo).toBe('https://pennypilotbudget-tracker.netlify.app/'); });
  it('links SkillBridge to the supplied live demo', () => { expect(projects.find(p => p.name === 'SkillBridge')?.demo).toBe('https://skillbridge-credential-compass.lovable.app'); });
  it('does not invent proficiency percentages', () => { expect(skillGroups.flatMap(g => g.skills).some(skill => /\d+%/.test(skill))).toBe(false); });
  it('accepts a complete valid contact message', () => { expect(contactSchema.safeParse({ name: 'Test Visitor', email: 'visitor@example.com', subject: 'Project enquiry', message: 'I would like to discuss a project.', website: '' }).success).toBe(true); });
  it('rejects invalid email addresses', () => { expect(contactSchema.safeParse({ name: 'Test Visitor', email: 'invalid', subject: 'Project enquiry', message: 'I would like to discuss a project.', website: '' }).success).toBe(false); });
  it('rejects incomplete messages', () => { expect(contactSchema.safeParse({ name: '', email: 'visitor@example.com', subject: '', message: '', website: '' }).success).toBe(false); });
});