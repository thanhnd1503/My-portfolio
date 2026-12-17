import type { CSSProperties } from 'react';
import type { Result } from '@/types/content';
import { Container } from '@/components/ui/Container/Container';
import { SectionHeader } from '@/components/ui/SectionHeader/SectionHeader';
import { Reveal } from '@/components/motion/Reveal';
import styles from './Results.module.scss';

interface ResultsProps {
  items: readonly Result[];
  index: string;
}

/** Before/after load times. All bars share one scale, so lengths compare across rows. */
export function Results({ items, index }: ResultsProps) {
  const longest = Math.max(...items.map((result) => result.before));
  const width = (seconds: number) => ({ '--w': `${(seconds / longest) * 100}%` }) as CSSProperties;

  return (
    <section className={styles.section} aria-labelledby="results-title">
      <Container>
        <SectionHeader
          id="results-title"
          index={index}
          label="Performance"
          title="Less waiting, same data."
          intro="How long four slow screens took to load, before and after I worked on them."
        />

        <Reveal as="ul" className={styles.list} each>
          {items.map((result) => {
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
      </Container>
    </section>
  );
}
