import type { Profile, AboutContent } from '@/types/content';

/** Identity & positioning. Sources: the owner's resume (Nov 2026) and work reports 2024–2026. */
export const profile: Profile = {
  name: 'NGUYEN DAT THANH',
  namePlaceholder: 'Your Name',
  title: 'Backend Engineer | Node.js · TypeScript · System Architecture',
  titleLines: ['Backend Engineer', 'Node.js · TypeScript · System Architecture'],
  positioning:
    'A backend engineer designing RESTful APIs, optimizing enterprise databases, securing systems with RBAC and SSO, and keeping production stable through careful troubleshooting and root cause analysis.',
  location: 'Ho Chi Minh City, Vietnam',
  careerDirection: ['Backend Engineering', 'Platform Engineering', 'Solution Architecture'],
  languages: [
    { name: 'Vietnamese', level: 'Native' },
    { name: 'English', level: 'Intermediate' },
  ],
};

export const about: AboutContent = {
  heading: 'How things work, underneath.',
  paragraphs: [
    'What holds my attention is what happens after a button is pressed: where a request is validated, how the data is stored, and what is left behind when a step fails halfway.',
    'I started by maintaining PHP systems that other people had written, which taught me to read before changing anything. Since then I have moved to building new services, and I still work on both sides: the API and the screen that uses it. I write incident reports in Vietnamese and English, and I use AI tools such as Claude Code in daily work.',
    'Next I want to go deeper into platform engineering and, over time, solution architecture.',
  ],
  exploring: ['Platform engineering', 'System design', 'Observability'],
};
