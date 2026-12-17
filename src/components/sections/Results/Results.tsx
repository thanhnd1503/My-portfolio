import type { CSSProperties } from 'react';
import { results } from '@/content';
import { Container } from '@/components/ui/Container/Container';
import { SectionHeader } from '@/components/ui/SectionHeader/SectionHeader';
import { Reveal } from '@/components/motion/Reveal';
import styles from './Results.module.scss';

/** Before/after load times. All bars share one scale, so lengths compare across rows. */
export function Results() {
  const longest = Math.max(...results.map((result) => result.before));
  const width = (seconds: number) => ({ '--w': `${(seconds / longest) * 100}%` }) as CSSProperties;

  return (
    <section id="results" className={styles.section} aria-labelledby="results-title" data-section="results">
      <Container>
        <SectionHeader
          id="results-title"
          index="01"
          label="Results"
          title="Less waiting, same data."
          intro="Four slow screens in a live dealer system, and how long each took to load before and after I worked on it."
        />

        <Reveal as="ul" className={styles.list} each>
          {results.map((result) => {
            const about = result.approximate ? 'about ' : '';
            return (
              <li key={result.id} className={styles.row}>
                <div className={styles.text}>
                  <h3 className={styles.title}>{result.title}</h3>
                  <p className={styles.how}>{result.how}</p>
                </div>

                <div className={styles.chart}>
                  <p className="visually-hidden">
                    From {result.before} seconds to {about}
                    {result.after} {result.after === 1 ? 'second' : 'seconds'}.
                  </p>
                  <div className={styles.line} aria-hidden="true">
                    <span className={styles.bar} style={width(result.before)} />
                    <span className={styles.value}>{result.before} s before</span>
                  </div>
                  <div className={styles.line} aria-hidden="true">
                    <span className={styles.bar} data-after style={width(result.after)} />
                    <span className={styles.value} data-after>
                      {result.approximate ? '~' : ''}
                      {result.after} s after
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </Reveal>

        <p className={styles.note}>Times noted in my work reports in May 2026, when each change was made.</p>
      </Container>
    </section>
  );
}
