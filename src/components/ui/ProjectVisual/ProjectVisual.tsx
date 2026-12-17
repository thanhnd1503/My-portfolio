import type { ReactNode } from 'react';
import type { DiagramKind, Project } from '@/types/content';
import styles from './ProjectVisual.module.scss';

interface ProjectVisualProps {
  project: Project;
  className?: string;
}

interface BoxProps {
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  /** The part of the system the owner worked on most. */
  focus?: boolean;
}

function Box({ x, y, w, h = 60, label, focus }: BoxProps) {
  return (
    <g className={styles.box} data-focus={focus ? 'true' : undefined}>
      <rect x={x} y={y} width={w} height={h} rx={2} />
      <text x={x + w / 2} y={y + h / 2} dominantBaseline="central" textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

/** Orthogonal connector with an arrowhead at its end. `dir` is the direction of travel there. */
function Flow({ d, x, y, dir }: { d: string; x: number; y: number; dir: 'right' | 'left' | 'down' | 'up' }) {
  const angle = { right: 0, down: 90, left: 180, up: 270 }[dir];
  return (
    <g>
      <path d={d} className={styles.flow} />
      <path d="M-9 -5 L0 0 L-9 5" className={styles.head} transform={`translate(${x} ${y}) rotate(${angle})`} />
    </g>
  );
}

const diagrams: Record<DiagramKind, { alt: string; art: ReactNode }> = {
  renewal: {
    alt: 'Schematic: staff screens, company approvals and the manufacturer’s system connect to one API. Contract changes go to a queue, which refreshes stored totals.',
    art: (
      <>
        <Flow d="M240 95 H318" x={318} y={95} dir="right" />
        <Flow d="M240 225 H280 V112 H318" x={318} y={112} dir="right" />
        <Flow d="M240 355 H300 V129 H318" x={318} y={129} dir="right" />
        <Flow d="M480 112 H558" x={558} y={112} dir="right" />
        <Flow d="M660 142 V193" x={660} y={193} dir="down" />
        <Flow d="M660 257 V323" x={660} y={323} dir="down" />
        <Flow d="M560 355 H400 V144" x={400} y={144} dir="up" />
        <Box x={40} y={65} w={200} label="Staff screens" />
        <Box x={40} y={195} w={200} label="Approvals" />
        <Box x={40} y={325} w={200} label="Manufacturer" />
        <Box x={320} y={82} w={160} label="API" focus />
        <Box x={560} y={82} w={200} label="Contracts" />
        <Box x={560} y={195} w={200} label="Change queue" focus />
        <Box x={560} y={325} w={200} label="Ready totals" focus />
      </>
    ),
  },
  agents: {
    alt: 'Schematic: company data feeds calculations done in code, which feed three agents. Their answers are checked; failed answers go back to the agents, and passed ones reach the report.',
    art: (
      <>
        <Flow d="M170 225 H208" x={208} y={225} dir="right" />
        <Flow d="M370 225 H428" x={428} y={225} dir="right" />
        <Flow d="M395 225 V120 H428" x={428} y={120} dir="right" />
        <Flow d="M395 225 V330 H428" x={428} y={330} dir="right" />
        <Flow d="M590 120 H615 V210" x={638} y={210} dir="right" />
        <Flow d="M590 225 H615" x={638} y={210} dir="right" />
        <Flow d="M590 330 H615 V210 H638" x={638} y={210} dir="right" />
        <Flow d="M700 180 V45 H510 V88" x={510} y={88} dir="down" />
        <Flow d="M700 240 V298" x={700} y={298} dir="down" />
        <Box x={40} y={195} w={130} label="Data" />
        <Box x={210} y={195} w={160} label="Calculations" focus />
        <Box x={430} y={90} w={160} label="Statements" />
        <Box x={430} y={195} w={160} label="Valuation" />
        <Box x={430} y={300} w={160} label="Risk" />
        <Box x={640} y={180} w={120} label="Checks" focus />
        <Box x={640} y={300} w={120} label="Report" />
      </>
    ),
  },
  commerce: {
    alt: 'Schematic: the website, the CRM and the rental system all read and write the same customers and cars.',
    art: (
      <>
        <Flow d="M270 95 H400 V160 H498" x={498} y={160} dir="right" />
        <Flow d="M270 225 H360 V175 H498" x={498} y={175} dir="right" />
        <Flow d="M360 225 V275 H498" x={498} y={275} dir="right" />
        <Flow d="M270 355 H400 V290 H498" x={498} y={290} dir="right" />
        <Box x={70} y={65} w={200} label="Website" focus />
        <Box x={70} y={195} w={200} label="CRM" focus />
        <Box x={70} y={325} w={200} label="Rental" />
        <Box x={500} y={130} w={230} h={75} label="Customers" />
        <Box x={500} y={245} w={230} h={75} label="Cars" />
      </>
    ),
  },
  accounting: {
    alt: 'Schematic: tax invoices, company cards, expenses and cash go through approval and end as a transfer slip.',
    art: (
      <>
        <Flow d="M250 85 H290 V210 H328" x={328} y={210} dir="right" />
        <Flow d="M250 178 H290" x={290} y={178} dir="right" />
        <Flow d="M250 271 H290" x={290} y={271} dir="right" />
        <Flow d="M250 364 H290 V238 H328" x={328} y={238} dir="right" />
        <Flow d="M500 224 H558" x={558} y={224} dir="right" />
        <Box x={40} y={58} w={210} h={54} label="Tax invoices" focus />
        <Box x={40} y={151} w={210} h={54} label="Company cards" focus />
        <Box x={40} y={244} w={210} h={54} label="Expenses" focus />
        <Box x={40} y={337} w={210} h={54} label="Cash" />
        <Box x={330} y={184} w={170} h={80} label="Approval" />
        <Box x={560} y={184} w={200} h={80} label="Transfer slip" />
      </>
    ),
  },
  analytics: {
    alt: 'Schematic: a database or a file becomes a filtered dataset, which feeds bar, line and doughnut charts.',
    art: (
      <>
        <Flow d="M220 145 H260 V210 H298" x={298} y={210} dir="right" />
        <Flow d="M220 305 H260 V240 H298" x={298} y={240} dir="right" />
        <Flow d="M500 225 H578" x={578} y={225} dir="right" />
        <Box x={40} y={115} w={180} label="Database" />
        <Box x={40} y={275} w={180} label="File" />
        <Box x={300} y={185} w={200} h={80} label="Dataset" focus />
        <g className={styles.chart}>
          <rect x={580} y={55} width={180} height={100} />
          <path d="M610 135 V105 M640 135 V85 M670 135 V95 M700 135 V72 M730 135 V112" strokeWidth={14} />
          <rect x={580} y={175} width={180} height={100} />
          <path d="M600 250 L640 222 L675 236 L740 195" strokeWidth={2.5} />
          <rect x={580} y={295} width={180} height={100} />
          <circle cx={670} cy={345} r={28} strokeWidth={13} strokeDasharray="118 58" />
        </g>
      </>
    ),
  },
};

/** Original schematic of the project's shape. Never a client screenshot. */
export function ProjectVisual({ project, className }: ProjectVisualProps) {
  const { alt, art } = diagrams[project.diagram];
  return (
    <div className={className ? `${styles.frame} ${className}` : styles.frame}>
      <svg viewBox="0 0 800 450" role="img" aria-label={alt}>
        {art}
      </svg>
    </div>
  );
}
