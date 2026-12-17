import type { Project } from '@/types/content';
import { Container } from '@/components/ui/Container/Container';
import { SectionHeader } from '@/components/ui/SectionHeader/SectionHeader';
import { Tag } from '@/components/ui/Tag/Tag';
import { Reveal } from '@/components/motion/Reveal';
import styles from './CaseOverview.module.scss';

interface CaseOverviewProps {
  project: Project;
  index: string;
}

/** Problem, contribution and outcome first; then what was built, then the stack. */
export function CaseOverview({ project, index }: CaseOverviewProps) {
  const { problem, contribution, outcome } = project.brief;
  const brief = [
    { label: 'The problem', text: problem },
    { label: 'My part', text: contribution },
    { label: 'Outcome', text: outcome },
  ];

  return (
    <section className={styles.section} aria-labelledby="overview-title">
      <Container>
        <Reveal as="dl" className={styles.brief}>
          {brief.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </Reveal>

        <SectionHeader id="overview-title" index={index} label="Scope" title="What I built." />

        <div className={styles.blocks}>
          {project.sections.map((section) => (
            <Reveal key={section.title} className={styles.block}>
              <h3 className={styles.blockTitle}>{section.title}</h3>
              <ul className={styles.items}>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}

          {project.stack.length > 0 ? (
            <Reveal className={styles.block}>
              <h3 className={styles.blockTitle}>Built with</h3>
              <ul className={styles.tags}>
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <Tag>{tech}</Tag>
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
