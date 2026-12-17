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
  careerDirection: [
    { title: 'Backend Engineering', note: 'Current work' },
    { title: 'AI Engineering', note: 'Learning now: Python, then FastAPI, retrieval and evaluation' },
    { title: 'AI Solution Architecture', note: 'Long-term goal' },
  ],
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
    'My next step is AI engineering and, in the long term, AI solution architecture. I have started with Python and with a multi-agent project of my own. Three years of integrations, permissions and production support come with me, because an AI feature depends on all three.',
  ],
  exploring: ['Python', 'LLM applications', 'System design'],
};
