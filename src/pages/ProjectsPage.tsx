import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IMAGES, PROJECTS } from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { MediaFrame } from '../components/MediaFrame';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ProjectsPage() {
  useDocumentMeta({
    title: 'Project Portfolio',
    description:
      'Review completed Fortech Engineering projects for Valterra Platinum Mine including heavy truck bumper fabrication, slope stabilisation ground support, and 1,200 m² workshop improvements.',
  });

  return (
    <div>
      <PageHeader
        kicker="Portfolio"
        title="Delivered Mining & Industrial Projects"
        description="Selected engineering, steel fabrication, geotechnical, and civil infrastructure work executed for Valterra Platinum Mine in Limpopo."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
        backgroundImage={IMAGES.slopeStabilisation}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] divide-y divide-[#D8DCE2] px-4 sm:px-6 lg:px-8">
          {PROJECTS.map((project) => (
            <article key={project.slug} className="py-16 lg:py-20">
              <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-6">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group block overflow-hidden border border-[#D8DCE2]"
                  >
                    <MediaFrame
                      src={project.image}
                      alt={project.imageAlt}
                      aspectClassName="aspect-[4/3]"
                      imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                </div>

                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 text-xs font-mono text-[#5B6778]">
                      <span className="text-[#D95D1E]">Project {project.number}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                    </div>

                    <h2 className="mt-3 text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#11161D]">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="transition-colors hover:text-[#D95D1E]"
                      >
                        {project.title}
                      </Link>
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-[#424F61]">
                      {project.description}
                    </p>

                    <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-b border-[#D8DCE2] py-5 text-sm">
                      <div>
                        <dt className="text-xs font-mono uppercase text-[#7B8797]">Client</dt>
                        <dd className="mt-1 font-semibold text-[#11161D]">{project.client}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-mono uppercase text-[#7B8797]">Discipline</dt>
                        <dd className="mt-1 font-semibold text-[#11161D]">{project.category}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-2 bg-[#11161D] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#D95D1E]"
                    >
                      <span>View Technical Details</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex min-h-[44px] items-center gap-2 border border-[#D8DCE2] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.05em] text-[#11161D] transition-colors hover:border-[#11161D]"
                    >
                      <span>Discuss Similar Scope</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
