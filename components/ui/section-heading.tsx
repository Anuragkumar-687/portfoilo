import type { ReactNode } from 'react';
import { Reveal } from '@/components/ui/reveal';

/**
 * Every section opens exactly the same way: eyebrow, title, optional lead.
 * Guidebook §4 — alignment builds trust, consistency makes design feel premium.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
  action,
}: {
  /** Chapter number: 1 renders "01 / EXPERIENCE" with a rule to the edge. */
  index?: number;
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  /** Optional right-aligned link (e.g. "All repositories"). */
  action?: ReactNode;
}) {
  return (
    // Side-by-side only at lg. At md the title and the action both fit in
    // theory and overflowed in practice, pushing the page 10px wide at 768.
    <div className="mb-s5 flex flex-col gap-s3 md:mb-s6 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0 flex-1">
        {index !== undefined ? (
          <Reveal>
            <p className="chapter">
              <span className="chapter-no">{String(index).padStart(2, '0')}</span>
              <span aria-hidden>/</span>
              <span>{eyebrow}</span>
            </p>
          </Reveal>
        ) : (
          <Reveal>
            <p className="section-eyebrow">{eyebrow}</p>
          </Reveal>
        )}
        <Reveal>
          <h2 className="section-title">{title}</h2>
        </Reveal>
        {lead && (
          <Reveal>
            <p className="section-lead">{lead}</p>
          </Reveal>
        )}
      </div>
      {action && (
        <Reveal>
          <div className="shrink-0">{action}</div>
        </Reveal>
      )}
    </div>
  );
}
