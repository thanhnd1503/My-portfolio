import type { ProjectDecision } from '@/types/content';
import { Container } from '@/components/ui/Container/Container';
import { SectionHeader } from '@/components/ui/SectionHeader/SectionHeader';
import { Reveal } from '@/components/motion/Reveal';
import styles from './Decisions.module.scss';

/** Shipped work needs no label. */
const STATUS_LABEL: Record<ProjectDecision['status'], string | null> = {
  shipped: null,
  'in development': 'In development, not live yet',
  prototype: 'Working prototype',
};

interface DecisionsProps {
  items: readonly ProjectDecision[];
  index: string;
}

/** Design decisions: the situation, the steps taken, and what the choice costs. */
export function Decisions({ items, index }: DecisionsProps) {
  return (
    <section className={styles.section} aria-labelledby="decisions-title">
      <Container>
        <SectionHeader id="decisions-title" index={index} label="Design" title="How I approached it." />

        {items.map((item) => (
          <article key={item.id} className={styles.decision} aria-labelledby={`decision-${item.id}`}>
            <header className={styles.header}>
              <h3 id={`decision-${item.id}`} className={styles.title}>
                {item.title}
              </h3>
              {STATUS_LABEL[item.status] ? <p className={styles.status}>{STATUS_LABEL[item.status]}</p> : null}
            </header>

            <div className={styles.body}>
              <p className={styles.context}>{item.context}</p>
              <Reveal as="ol" className={styles.steps}>
                {item.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </Reveal>
              <div className={styles.tradeoff}>
                <h4>Trade-off</h4>
                <p>{item.tradeoff}</p>
              </div>
            </div>
          </article>
        ))}
      </Container>
    </section>
  );
}
