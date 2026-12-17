import Link from 'next/link';
import { getProjectBySlug, problems } from '@/content';
import { Container } from '@/components/ui/Container/Container';
import { SectionHeader } from '@/components/ui/SectionHeader/SectionHeader';
import { Tag } from '@/components/ui/Tag/Tag';
import { Reveal } from '@/components/motion/Reveal';
import styles from './Problems.module.scss';

export function Problems() {
  return (
    <section id="problems" className={styles.section} aria-labelledby="problems-title" data-section="problems">
      <Container>
        <SectionHeader
          id="problems-title"
          index="02"
          label="Problem solving"
          title="Common problems, and how I handle them."
        />

        <Reveal as="ul" className={styles.list} each>
          {problems.map((item) => {
            const project = getProjectBySlug(item.project);
            return (
              <li key={item.id} className={styles.item}>
                <h3 className={styles.problem}>{item.problem}</h3>
                <p className={styles.approach}>{item.approach}</p>
                <div className={styles.foot}>
                  <ul className={styles.tags} aria-label="Techniques">
                    {item.techniques.map((technique) => (
                      <li key={technique}>
                        <Tag>{technique}</Tag>
                      </li>
                    ))}
                  </ul>
                  {project ? (
                    <Link href={`/work/${project.slug}`} className={styles.link}>
                      Used in {project.title}
                    </Link>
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
