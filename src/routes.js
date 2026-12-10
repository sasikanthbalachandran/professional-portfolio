import { insights } from './data/insights';
import { profile } from './data/profile';
import { projects } from './data/projects';

export const siteUrl = 'https://sasikanthbalachandran.github.io/professional-portfolio/';
export const socialImage = 'assets/social-preview.jpg';

export const routes = [
  { kind: 'home', path: '', heading: profile.name, title: `${profile.name} | ${profile.role}`, description: profile.description },
  {
    kind: 'work', path: 'work/', anchor: 'projects', heading: 'Architecture case studies',
    title: `Architecture Case Studies | ${profile.name}`, backLabel: 'Back to featured projects',
    description: 'Explore enterprise AI design, retail prototypes, integration modernization and release engineering. Each case study describes the architecture, delivery status and trade-offs.',
  },
  ...projects.map((project) => ({
    kind: 'project', path: `work/${project.id}/`, heading: project.title,
    title: `${project.title} | ${profile.name}`, description: project.summary, project,
  })),
  {
    kind: 'experience', path: 'experience/', anchor: 'experience', heading: 'Professional Experience',
    backLabel: 'Back to experience overview',
    title: `Professional Experience | ${profile.name}`,
    description: 'Career progression in enterprise integration, architecture and technical delivery across retail, financial services and consulting.',
  },
  {
    kind: 'credentials', path: 'credentials/', anchor: 'certifications', heading: 'Professional Credentials',
    backLabel: 'Back to credentials',
    title: `Professional Credentials | ${profile.name}`,
    description: 'Professional credentials in AI architecture, machine learning, integration and messaging, plus engineering education.',
  },
  ...insights.map((insight) => ({
    kind: 'insight', path: `insights/${insight.id}/`, anchor: 'insights',
    backLabel: 'Back to insights',
    heading: insight.title, title: `${insight.title} | ${profile.name}`, description: insight.description, insight,
  })),
];
