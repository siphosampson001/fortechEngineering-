import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { PROJECTS, SERVICES } from '../data/siteData';
import { MediaFrame } from '../components/MediaFrame';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;

  useDocumentMeta({
    title: project ? `${project.title} – Projects` : 'Project Not Found',
    description: project
      ? `${project.title} at ${project.location} (${project.year}) for ${project.client}. ${project.summary}`
      : 'The requested project could not be found.',
  });

  if (!project) {
    return (
      <section className="mx-auto max-w-[1360px] px-4 py-24 sm:px-6 lg:px-8">
        <p className="text-xs font-mono uppercase tracking-[0.1em] text-[#D95D1E]">
          404 · Not Found
        </p>
        <h1 className="mt-3 text-3xl font-bold text-[#11161D]">
          Project Not Found
        </h1>
        <p className="mt-4 max-w-lg text-base text-[#424F61]">
          The project you requested is not listed in our portfolio. Return to the project index to view our featured engineering work.
        </p>
        <Link
          to="/projects"
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 bg-[#11161D] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.05em] text-white hover:bg-[#D95D1E]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>
      </section>
    );
  }

  const relatedServices = SERVICES.filter((s) =>
    project.relatedServiceIds.includes(s.id)
  );
  const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <div>
      {/* Dark Header */}
      <section className="border-b border-[#2B3543] bg-[#0A0E14] text-white">
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#B4BCC6] transition-colors hover:text-[#EA7336]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Projects</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-x-2.5 text-xs font-mono text-[#EA7336]">
            <span>Project {project.number}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.location}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#D8DCE2]">{project.client}</span>
          </div>

          <h1 className="mt-3 max-w-4xl text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D8DCE2] sm:text-lg">
            {project.summary}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="overflow-hidden border border-[#D8DCE2]">
                <MediaFrame
                  src={project.image}
                  alt={project.imageAlt}
                  aspectClassName="aspect-[4/3]"
                  eager
                />
              </div>

              <div className="mt-10">
                <h2 className="text-2xl font-bold text-[#11161D]">
                  Project Overview
                </h2>
                <p className="mt-4 text-base leading-[1.75] text-[#424F61]">
                  {project.description}
                </p>
              </div>

              <div className="mt-10 border-t border-[#D8DCE2] pt-8">
                <h2 className="text-xl font-bold text-[#11161D]">
                  Scope of Work
                </h2>
                <ul className="mt-5 space-y-3">
                  {project.scopeOfWork.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#2B3543] sm:text-base"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#D95D1E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="border border-[#D8DCE2] bg-[#F5F6F8] p-7 sm:p-8">
                <h2 className="text-xs font-mono uppercase tracking-[0.1em] text-[#5B6778]">
                  Technical Details
                </h2>
                <dl className="mt-5 divide-y divide-[#D8DCE2]">
                  {project.technicalDetails.map((detail) => (
                    <div
                      key={detail.label}
                      className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="text-xs font-medium uppercase tracking-[0.04em] text-[#5B6778]">
                        {detail.label}
                      </dt>
                      <dd className="text-sm font-semibold text-[#11161D] tabular-nums sm:text-right">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <Link
                  to={`/contact?service=${encodeURIComponent(
                    relatedServices[0]?.title || 'Steel Fabrication'
                  )}`}
                  className="mt-8 flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#D95D1E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#B84A14]"
                >
                  <span>Request a Quote for Similar Work</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {relatedServices.length > 0 && (
                <div className="mt-8 border border-[#D8DCE2] bg-white p-7 sm:p-8">
                  <h2 className="text-xs font-mono uppercase tracking-[0.1em] text-[#5B6778]">
                    Disciplines Involved
                  </h2>
                  <ul className="mt-4 divide-y divide-[#ECEEF2]">
                    {relatedServices.map((service) => (
                      <li key={service.id}>
                        <Link
                          to={`/services#${service.slug}`}
                          className="flex items-center justify-between py-3 text-sm font-semibold text-[#11161D] transition-colors hover:text-[#D95D1E]"
                        >
                          <span>{service.title}</span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#7B8797]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>

          {/* Next / Previous Project Navigation */}
          <div className="mt-16 grid grid-cols-1 gap-6 border-t border-[#D8DCE2] pt-10 sm:grid-cols-2">
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group border border-[#D8DCE2] p-6 transition-colors hover:border-[#11161D]"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-[#7B8797]">
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous Project
              </span>
              <span className="mt-2 block text-lg font-bold text-[#11161D] group-hover:text-[#D95D1E]">
                {prevProject.title}
              </span>
            </Link>

            <Link
              to={`/projects/${nextProject.slug}`}
              className="group border border-[#D8DCE2] p-6 text-left transition-colors hover:border-[#11161D] sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-[#7B8797] sm:justify-end">
                Next Project
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-2 block text-lg font-bold text-[#11161D] group-hover:text-[#D95D1E]">
                {nextProject.title}
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
