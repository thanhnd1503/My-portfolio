import { incidents } from '@/content';
import { Container } from '@/components/ui/Container/Container';
import { SectionHeader } from '@/components/ui/SectionHeader/SectionHeader';
import { Reveal } from '@/components/motion/Reveal';
import styles from './Incidents.module.scss';

export function Incidents() {
  return (
    <section id="incidents" className={styles.section} aria-labelledby="incidents-title" data-section="incidents">
      <Container>
        <SectionHeader
          id="incidents-title"
          index="03"
          label="Incidents"
          title="What went wrong, and why."
          intro="Four production problems I traced to their cause. Client names are left out."
        />

        <Reveal as="ul" className={styles.list} each>
          {incidents.map((incident) => (
            <li key={incident.id} className={styles.incident}>
              <h3 className={styles.symptom}>{incident.symptom}</h3>
              <dl className={styles.facts}>
                <div>
                  <dt>Cause</dt>
                  <dd>{incident.cause}</dd>
                </div>
                <div>
                  <dt>Fix</dt>
                  <dd>{incident.fix}</dd>
                </div>
              </dl>
              <p className={styles.lesson}>{incident.lesson}</p>
            </li>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
