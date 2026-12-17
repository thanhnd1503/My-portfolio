import { skillCategories } from '@/content';
import type { SkillContext } from '@/types/content';
import { Container } from '@/components/ui/Container/Container';
import { SectionHeader } from '@/components/ui/SectionHeader/SectionHeader';
import { Reveal } from '@/components/motion/Reveal';
import styles from './Capabilities.module.scss';

/** Where each skill was used, most proven first. */
const GROUPS: readonly { context: SkillContext | null; label: string }[] = [
  { context: 'professional', label: 'At work' },
  { context: 'personal', label: 'Own project' },
  { context: 'training', label: 'Training' },
  { context: 'learning', label: 'Learning' },
  { context: null, label: 'Also' },
];

export function Capabilities() {
  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title" data-section="skills">
      <Container>
        <SectionHeader
          id="skills-title"
          index="03"
          label="Skills"
          title="What I work with."
          intro="Grouped by where I have used each one."
        />

        <Reveal as="ul" className={styles.list} each>
          {skillCategories.map((category) => {
            return (
              <li key={category.id} className={styles.row}>
                <h3 className={styles.title}>{category.title}</h3>
                <div className={styles.skills}>
                  {GROUPS.map(({ context, label }) => {
                    const names = category.skills.filter((skill) => skill.context === context).map((skill) => skill.name);
                    if (names.length === 0) return null;
                    return (
                      <p key={label} className={styles.group}>
                        <span className={styles.label}>{label}</span>
                        <span data-work={context === 'professional' ? 'true' : undefined}>{names.join(', ')}</span>
                      </p>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
