import { ArrowUpRight, GitPullRequest, Star } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { openSource, siteConfig } from '@/lib/constants';

/**
 * Open source is the strongest differentiator on the résumé: contributing to
 * infrastructure that other companies run in production is a much harder
 * signal to fake than a personal project. It gets its own section for that reason.
 */
export function OpenSourceSection() {
  return (
    <section id="open-source" className="section">
      {/* Tonal shift so this section reads as a distinct chapter. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 80% 0%, var(--secondary-soft), transparent 70%)',
        }}
      />

      <div className="container-page relative">
        <SectionHeading
          index={4}
          eyebrow="Open source"
          note="Code in repositories I do not own."
          title="Contributing to infrastructure others run in production"
          lead="Merged and ongoing pull requests to distributed-systems and cloud-native projects, written inside codebases I do not own, to standards I did not set."
          action={
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <GitPullRequest className="h-4 w-4" /> GitHub
            </a>
          }
        />

        <div className="grid gap-s3 md:grid-cols-2 lg:grid-cols-3">
          {openSource.map((project) => (
            <Reveal key={project.name}>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="card card-interactive group flex h-full flex-col p-s3 md:p-s4"
              >
                <div className="flex items-start justify-between gap-s2">
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold">
                      {project.name}
                      {project.org && (
                        <span className="ml-1.5 text-sm font-normal text-[var(--text-muted)]">
                          {project.org}
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-x-s2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      <span className="text-[var(--primary)]">{project.prs}</span>
                      {project.stars !== undefined && (
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3 fill-current" aria-hidden />
                          {project.stars.toLocaleString('en-US')}
                        </span>
                      )}
                      {project.repos && <span>{project.repos}</span>}
                      <span>{project.period}</span>
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--primary)]" />
                </div>

                <p className="mt-s2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.description}
                </p>

                {/* The specific fixes, not a summary of them. A reviewer can
                    tell real upstream work from a drive-by at a glance. */}
                <ul className="mt-s3 space-y-s2">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-s1 text-sm leading-relaxed text-[var(--text)]">
                      <GitPullRequest className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--primary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-s3">
                  {project.areas.map((area) => (
                    <span key={area} className="pill">
                      {area}
                    </span>
                  ))}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
