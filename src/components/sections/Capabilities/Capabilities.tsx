import { skillCategories } from '@/content';
import { Container } from '@/components/ui/Container/Container';
import { SectionHeader } from '@/components/ui/SectionHeader/SectionHeader';
import { Reveal } from '@/components/motion/Reveal';
import styles from './Capabilities.module.scss';

export function Capabilities() {
  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title" data-section="skills">
      <Container>
        <SectionHeader
          id="skills-title"
          index="04"
          label="Skills"
          title="What I work with."
          intro="In bright text: tools I use at work. After “also”: tools I know less well or have used less."
        />

        <Reveal as="ul" className={styles.list} each>
          {skillCategories.map((category) => {
            const daily = category.skills.filter((skill) => skill.context === 'professional');
            const also = category.skills.filter((skill) => skill.context !== 'professional');
            return (
              <li key={category.id} className={styles.row}>
                <h3 className={styles.title}>{category.title}</h3>
                <div className={styles.skills}>
                  <p>{daily.map((skill) => skill.name).join(', ')}</p>
                  {also.length > 0 ? (
                    <p className={styles.also}>Also {also.map((skill) => skill.name).join(', ')}</p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
