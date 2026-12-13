import { Reveal } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { services } from '@/lib/constants';

/**
 * Guidebook §2: "your portfolio is not a gallery — it is a personal sales page."
 * This section states the offer plainly, so a visitor with a brief knows within
 * seconds whether there is a fit.
 */
export function ServicesSection() {
  return (
    <section id="services" className="section">
      <div className="container-page">
        <SectionHeading
          index={2}
          eyebrow="Work with me"
          note="What clients hand over."
          title="What you can hand over"
          lead="Three things clients hand me most often. Each one I take from the first conversation to something running in production."
        />

        <div className="grid gap-s3 md:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title}>
              <div className="card card-interactive flex h-full flex-col pt-s3">
                {/* A boxed icon floating above a thin text column was the
                    emptiest thing on the page. The numeral marks the item
                    instead, set large in the display face beside the title. */}
                <div className="flex items-baseline gap-s2">
                  <span className="display text-3xl leading-none text-[var(--primary)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="display text-xl leading-tight">{service.title}</h3>
                </div>

                <p className="mt-s2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {service.description}
                </p>

                <ul className="mt-s3 flex flex-wrap gap-x-s2 gap-y-1">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
