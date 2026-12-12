import type { ReactNode } from 'react';
import { Reveal } from '@/components/ui/reveal';

/**
 * Editorial section opener.
 *
 * A rule across the full width, a numbered marker on the left and a short
 * mono note on the right, then the title set large in the serif with the
 * supporting sentence beside it rather than beneath it. The asymmetry is the
 * point: a centred stack of heading-plus-paragraph is what every generated
 * page does, and it reads as filler.
 */
export function SectionHeading({
  index,
  eyebrow,
  note,
  title,
  lead,
  action,
}: {
  /** Chapter number: 1 renders "01 / EXPERIENCE". */
  index?: number;
  eyebrow: string;
  /** Short line set against the right edge of the rule. */
  note?: string;
  title: ReactNode;
  lead?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-s5 md:mb-s6">
      {/* Marker row, sitting on its own rule. */}
      <Reveal>
        <div className="flex items-center justify-between gap-s3 border-t border-[var(--line)] pt-s2">
          <p className="chapter">
            {index !== undefined && (
              <>
                <span className="chapter-mark" aria-hidden />
                <span className="chapter-no">{String(index).padStart(2, '0')}</span>
                <span aria-hidden>/</span>
              </>
            )}
            <span>{eyebrow}</span>
          </p>
          {note && <p className="chapter chapter-note">{note}</p>}
        </div>
      </Reveal>

      {/* Title left, supporting sentence right. */}
      <div className="mt-s4 grid gap-s3 md:mt-s5 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-s5">
        <Reveal>
          <h2 className="section-title">{title}</h2>
        </Reveal>

        {(lead || action) && (
          <div className="flex flex-col items-start gap-s3 lg:pb-1">
            {lead && (
              <Reveal>
                <p className="section-lead">{lead}</p>
              </Reveal>
            )}
            {action && <Reveal>{action}</Reveal>}
          </div>
        )}
      </div>
    </div>
  );
}
