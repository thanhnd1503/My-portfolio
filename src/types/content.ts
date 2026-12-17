/**
 * Content models for the portfolio.
 *
 * Rule: any field whose real value has not been provided by the owner is typed
 * as `T | null` (or an empty array) instead of being filled with invented data.
 * Presentation components must render `null` fields as omitted or as an
 * explicit placeholder, never as fabricated content.
 */

/** A value that may still be awaiting the owner's input. */
export type Pending<T> = T | null;

/** A period such as "Dec 2023 – Present". */
export interface Period {
  start: string;
  end: string | 'present';
}

export interface Profile {
  /** Preferred display name. `null` renders the placeholder label. */
  name: Pending<string>;
  /** Shown wherever `name` is still null. */
  namePlaceholder: string;
  title: string;
  /** Short split title used in the hero (e.g. two lines) and Open Graph card. */
  titleLines: readonly string[];
  positioning: string;
  location: string;
  /** Career path, current step first. `note` is shown in About only. */
  careerDirection: readonly { title: string; note: string }[];
  /** Spoken languages with a self-assessed level, e.g. { name: 'English', level: 'Intermediate' }. */
  languages: readonly { name: string; level: string }[];
}

/** A before/after measurement. Only figures recorded at the time of the work. */
export interface Result {
  id: string;
  title: string;
  /** What changed technically, in one sentence. */
  how: string;
  /** Seconds. */
  before: number;
  after: number;
  /** True when the recorded "after" value was approximate. */
  approximate?: boolean;
}

/** A common backend problem and the owner's way of handling it. */
export interface Problem {
  id: string;
  problem: string;
  approach: string;
  techniques: readonly string[];
  /** Slug of a project where this was used. */
  project: string;
}

/**
 * How a technology has been used. Kept deliberately honest:
 * - professional: used in paid, production work (supported by the experience data)
 * - training:     learned through formal training (e.g. bootcamp)
 * - personal:     used in personal projects
 * - learning:     currently being learned
 * `null` = not yet classified by the owner; rendered without a label.
 */
export type SkillContext = 'professional' | 'training' | 'personal' | 'learning';

export interface Skill {
  name: string;
  context: Pending<SkillContext>;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: readonly Skill[];
}

export interface ExperienceYear {
  year: string;
  title: string;
  body: string;
  /** A figure taken from Git, with its scope stated. */
  fact: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  /** Employer name. `null` until the owner chooses to publish it. */
  organization: Pending<string>;
  period: Period;
  focus: string;
  years: readonly ExperienceYear[];
  responsibilities: readonly string[];
  technologies: readonly string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  programme: string;
  /** e.g. "2020 – 2022". `null` = not shown. */
  period: Pending<string>;
  /** Plain-language status, e.g. "Completed" or "Completed core coursework". */
  status: string;
  /** Explicitly whether a credential was awarded. Never inferred. */
  credentialAwarded: boolean;
}

/** Whether a project was professional work or a personal/learning project. */
export type ProjectContext = 'professional' | 'personal';

export interface ArchitectureLayer {
  id: string;
  title: string;
  items: readonly string[];
}

export interface ArchitectureMigration {
  from: readonly string[];
  to: readonly string[];
  description: string;
}

/**
 * A simplified, verified overview of the technical landscape, grouped by layer.
 * Deliberately not a topology: it does not claim how components connect.
 */
export interface ArchitectureShowcase {
  intro: string;
  layers: readonly ArchitectureLayer[];
  migration: Pending<ArchitectureMigration>;
  disclaimer: string;
}

export interface ProjectSection {
  title: string;
  items: readonly string[];
}

/** The three things a reader needs before any detail. */
export interface ProjectBrief {
  problem: string;
  contribution: string;
  outcome: string;
}

/** One design decision, explained as steps plus what it costs. */
export interface ProjectDecision {
  id: string;
  title: string;
  status: 'shipped' | 'in development' | 'prototype';
  context: string;
  steps: readonly string[];
  tradeoff: string;
}

/** Which original schematic illustrates the project (see ui/ProjectVisual). */
export type DiagramKind = 'renewal' | 'agents' | 'commerce' | 'accounting' | 'analytics';

export interface Project {
  slug: string;
  index: string;
  title: string;
  /** Project-specific dates. `null` when only the employment period is known. */
  period: Pending<Period>;
  /** Client / organisation the work was delivered for. */
  client: Pending<string>;
  context: Pending<ProjectContext>;
  /** One-line description used on cards. */
  summary: string;
  /** Owner-provided role on the project, if any. */
  role: Pending<string>;
  /** Verified technologies only. Empty = not yet provided. */
  stack: readonly string[];
  /** Verified focus areas / highlights. Empty = not yet provided. */
  highlights: readonly string[];
  /** Additional verified detail sections for the case page. */
  sections: readonly ProjectSection[];
  diagram: DiagramKind;
  brief: ProjectBrief;
  decisions: readonly ProjectDecision[];
  /** Load times before and after. Empty = section omitted. */
  results: readonly Result[];
  /** Verified technical overview for the case page. `null` = section omitted. */
  architecture: Pending<ArchitectureShowcase>;
  /** Public URL of the live project, if the owner wants to share one. */
  url: Pending<string>;
}

export interface AboutContent {
  heading: string;
  paragraphs: readonly string[];
  exploring: readonly string[];
}

export type ContactKind = 'email' | 'github' | 'linkedin';

export interface ContactLink {
  kind: ContactKind;
  label: string;
  /** Raw value (email address or URL). `null` renders the placeholder. */
  value: Pending<string>;
  placeholder: string;
}

export interface ContactContent {
  heading: string;
  body: string;
  links: readonly ContactLink[];
}

export interface NavItem {
  label: string;
  href: string;
}
