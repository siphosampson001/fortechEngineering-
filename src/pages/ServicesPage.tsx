import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  IMAGES,
  PROJECTS,
  SERVICES,
  type GalleryCategory,
} from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { MediaFrame } from '../components/MediaFrame';
import { ServiceSchematic } from '../components/ServiceSchematic';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const { hash } = useLocation();

  useDocumentMeta({
    title: 'Engineering Services & Capabilities',
    description:
      'Explore Fortech Engineering’s 12 multidisciplinary services: mechanical engineering, structural, electrical, project management, steel fabrication, geotechnical, civil, corrosion protection, dewatering, safety products, and Saint-Gobain systems.',
  });

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
  }, [hash]);

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === selectedCategory);

  return (
    <div>
      <PageHeader
        kicker="Capabilities"
        title="Multidisciplinary Engineering Services"
        description="Twelve integrated disciplines supporting active mines, processing plants, workshops, and heavy industrial infrastructure across South Africa."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        backgroundImage={IMAGES.mechanicalPiping}
      />

      {/* Interactive Discipline Filter Bar */}
      <div className="border-b border-[#D8DCE2] bg-[#F5F6F8]">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div
            role="tablist"
            aria-label="Filter services by discipline"
            className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] whitespace-nowrap shrink-0 px-4 py-2 text-xs font-semibold tracking-[0.04em] uppercase transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#11161D] text-white'
                      : 'border border-[#D8DCE2] bg-white text-[#2B3543] hover:border-[#11161D]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="shrink-0 font-mono text-xs text-[#5B6778] tabular-nums">
            Showing {filteredServices.length} of {SERVICES.length} capabilities
          </p>
        </div>
      </div>

      {/* Service Detail Sections */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] divide-y divide-[#D8DCE2] px-4 sm:px-6 lg:px-8">
          {filteredServices.map((service, index) => {
            const isEven = index % 2 === 1;
            const relatedProjects = PROJECTS.filter((p) =>
              service.relatedProjectSlugs.includes(p.slug)
            );

            return (
              <article
                key={service.id}
                id={service.slug}
                className="scroll-mt-24 py-16 lg:py-20"
              >
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
                  <div
                    className={`lg:col-span-5 ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {service.image ? (
                      <MediaFrame
                        src={service.image}
                        alt={service.imageAlt || service.title}
                        aspectClassName="aspect-[4/3]"
                      />
                    ) : (
                      <ServiceSchematic
                        type={service.schematicType || 'project-management'}
                        number={service.number}
                        title={service.title}
                      />
                    )}
                  </div>

                  <div
                    className={`lg:col-span-7 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-x-2 text-xs font-mono text-[#7B8797]">
                      <span className="text-[#D95D1E]">{service.number}</span>
                      <span aria-hidden="true">/</span>
                      <span>{service.category}</span>
                    </div>

                    <h2 className="mt-2.5 text-[clamp(1.5rem,2.6vw,2.15rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#11161D]">
                      {service.title}
                    </h2>

                    <p className="mt-4 text-base leading-[1.7] text-[#424F61]">
                      {service.description}
                    </p>

                    <div className="mt-6">
                      <h3 className="text-xs font-mono uppercase tracking-[0.08em] text-[#5B6778]">
                        Key Capabilities
                      </h3>
                      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {service.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2.5 text-sm text-[#2B3543]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D95D1E]" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {service.verificationNote && (
                      <p className="mt-6 border border-[#D8DCE2] bg-[#F5F6F8] p-4 text-xs leading-relaxed text-[#424F61]">
                        {service.verificationNote}
                      </p>
                    )}

                    <div className="mt-7 flex flex-col gap-4 border-t border-[#ECEEF2] pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#D95D1E] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#B84A14]"
                      >
                        <span>Enquire About This Service</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>

                      {relatedProjects.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5B6778]">
                          <span className="font-mono uppercase">Related:</span>
                          {relatedProjects.map((project) => (
                            <Link
                              key={project.slug}
                              to={`/projects/${project.slug}`}
                              className="font-semibold text-[#11161D] underline decoration-[#D8DCE2] underline-offset-4 transition-colors hover:text-[#D95D1E] hover:decoration-[#D95D1E]"
                            >
                              {project.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
