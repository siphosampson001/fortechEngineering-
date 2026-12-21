import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
} from 'lucide-react';
import {
  ACCREDITATIONS,
  COMPANY_INFO,
  IMAGES,
  PROJECTS,
  SECTORS,
  SERVICES,
  WHY_CHOOSE,
} from '../data/siteData';
import { MediaFrame } from '../components/MediaFrame';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const HERO_SLIDES: {
  src: string;
  alt: string;
  label: string;
  position?: string;
  fit?: 'cover' | 'contain';
}[] = [
  {
    src: IMAGES.nylonNetWide,
    alt: 'Yellow nylon rockfall protection net installed across a steep mining high wall',
    label: 'High-Wall Nylon Rockfall Net',
    position: 'object-[50%_38%]',
    fit: 'cover',
  },
  {
    src: IMAGES.nylonNetRopeAccess,
    alt: 'Rope-access technicians installing yellow nylon rockfall protection netting on a steep high wall',
    label: 'Rope-Access High-Wall Net Installation',
    position: 'object-center',
    fit: 'contain',
  },
  {
    src: IMAGES.heroMining,
    alt: 'Open-pit platinum mining operation and structural steel processing infrastructure in South Africa at golden hour',
    label: 'Open-Pit Mining Infrastructure',
    position: 'object-center',
    fit: 'cover',
  },
  {
    src: IMAGES.slopeStabilisation,
    alt: 'Open-pit mine high-wall rock slope stabilized with galvanized steel mesh netting and rock bolts',
    label: 'Slope Stabilisation & Ground Support',
    position: 'object-center',
    fit: 'cover',
  },
  {
    src: IMAGES.truckBumper,
    alt: 'Custom-welded heavy steel mining haul truck bumper and impact shield fabrication inside workshop',
    label: 'Heavy Truck Bumper Fabrication',
    position: 'object-center',
    fit: 'cover',
  },
  {
    src: IMAGES.workshopPortal,
    alt: 'Completed 1,200 square metre dark steel portal frame workshop with concrete slab and V-drain',
    label: 'Structural Steel Portal Frame Workshop',
    position: 'object-[50%_40%]',
    fit: 'cover',
  },
  {
    src: IMAGES.mechanicalPiping,
    alt: 'Industrial process piping manifold, flanged valves, and galvanized HVAC ductwork',
    label: 'Process Piping & Mechanical Systems',
    position: 'object-center',
    fit: 'cover',
  },
  {
    src: IMAGES.electricalSwitchgear,
    alt: 'Industrial electrical switchgear and power distribution room with overhead galvanized cable trays',
    label: 'Power Distribution & Switchgear',
    position: 'object-center',
    fit: 'cover',
  },
];

export function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);

  useDocumentMeta({
    title: 'Fortech Engineering – Precision Mining & Industrial Engineering',
    description:
      'Fortech Engineering t/a Dilekedi (Pty) Ltd delivers multidisciplinary mechanical, structural, civil, electrical, steel fabrication, and geotechnical solutions for South African mining and heavy industry.',
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const featuredServices = SERVICES.filter((s) => Boolean(s.image)).slice(0, 6);
  const featuredIds = new Set(featuredServices.map((s) => s.id));
  const secondaryServices = SERVICES.filter((s) => !featuredIds.has(s.id));

  return (
    <div>
      {/* 1. Full-Width Rotating Industrial Showcase */}
      <section
        className="relative h-[420px] w-full overflow-hidden bg-[#0A0E14] sm:h-[520px] md:h-[620px] lg:h-[740px]"
        aria-roledescription="carousel"
        aria-label="Fortech Engineering showcase"
      >
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeSlide;
          const isPortraitContain = slide.fit === 'contain';
          return (
            <div
              key={slide.src}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {isPortraitContain ? (
                <>
                  {/* Full-bleed bright ambient fill so portrait photo spans the entire banner harmoniously */}
                  <img
                    src={slide.src}
                    alt=""
                    aria-hidden="true"
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding={index === 0 ? 'sync' : 'async'}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full scale-110 object-cover object-center opacity-70 blur-xl"
                  />
                  <div className="relative flex h-full w-full items-center justify-center">
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding={index === 0 ? 'sync' : 'async'}
                      referrerPolicy="no-referrer"
                      className="h-full w-auto max-w-full object-contain"
                    />
                  </div>
                </>
              ) : (
                <img
                  src={slide.src}
                  alt={slide.alt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding={index === 0 ? 'sync' : 'async'}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${slide.position ?? 'object-center'}`}
                />
              )}
            </div>
          );
        })}

      </section>

      {/* 2. Company Introduction */}
      <section className="border-b border-[#D8DCE2] bg-white">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-xs font-mono tracking-[0.1em] uppercase text-[#D95D1E]">
                Company Profile
              </p>
              <h1 className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#11161D]">
                Reliable Solutions Built for Heavy Industry
              </h1>
            </div>

            <div className="lg:col-span-7">
              <p className="text-base leading-[1.75] text-[#424F61] sm:text-lg">
                {COMPANY_INFO.legalName} is a South African multidisciplinary engineering contractor focused on mining operations, industrial plants, and civil infrastructure. From technical drafting and steel fabrication to slope stabilisation and workshop expansions, our work bridges sound engineering design with disciplined on-site execution.
              </p>
              <p className="mt-5 text-base leading-[1.75] text-[#424F61]">
                Based in Mokopane, Limpopo, we support active operations with practical solutions designed around safety, durability, and compliance with South African National Standards (SANS).
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#D8DCE2] pt-6">
                <div>
                  <span className="block font-mono text-xs uppercase text-[#7B8797]">
                    Disciplines
                  </span>
                  <span className="mt-0.5 block font-[var(--font-display)] text-xl font-bold tabular-nums text-[#11161D]">
                    12 Core Capabilities
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-xs uppercase text-[#7B8797]">
                    Primary Client Site
                  </span>
                  <span className="mt-0.5 block font-[var(--font-display)] text-xl font-bold text-[#11161D]">
                    Valterra Platinum Mine
                  </span>
                </div>
                <Link
                  to="/about"
                  className="ml-auto inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] uppercase text-[#11161D] transition-colors hover:text-[#D95D1E]"
                >
                  <span>About Fortech</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Engineering Capabilities */}
      <section className="bg-[#F5F6F8]">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-6 border-b border-[#D8DCE2] pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-mono tracking-[0.1em] uppercase text-[#D95D1E]">
                What We Do
              </p>
              <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#11161D]">
                Engineering Capabilities
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.06em] uppercase text-[#11161D] transition-colors hover:text-[#D95D1E]"
            >
              <span>View All 12 Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <Link
                key={service.id}
                to={`/services#${service.slug}`}
                className="group flex flex-col border border-[#D8DCE2] bg-white transition-colors duration-150 hover:border-[#11161D]"
              >
                <div className="overflow-hidden">
                  <MediaFrame
                    src={service.image!}
                    alt={service.imageAlt || service.title}
                    aspectClassName="aspect-[4/3]"
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs font-mono text-[#7B8797]">
                    <span>{service.number}</span>
                    <span>{service.category}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-[#11161D] transition-colors group-hover:text-[#D95D1E]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#424F61]">
                    {service.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.05em] uppercase text-[#11161D] transition-colors group-hover:text-[#D95D1E]">
                    <span>Explore Scope</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Clean index for remaining 5 services */}
          <div className="mt-10 border-t border-[#D8DCE2] pt-8">
            <p className="mb-5 text-xs font-mono uppercase tracking-[0.08em] text-[#5B6778]">
              Additional Specialised Capabilities
            </p>
            <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {secondaryServices.map((service) => (
                <Link
                  key={service.id}
                  to={`/services#${service.slug}`}
                  className="group flex items-baseline justify-between gap-4 border-b border-[#D8DCE2] pb-3.5 transition-colors hover:border-[#D95D1E]"
                >
                  <span className="text-sm font-semibold text-[#11161D] transition-colors group-hover:text-[#D95D1E]">
                    <span className="mr-2 font-mono text-xs font-normal text-[#7B8797]">
                      {service.number}.
                    </span>
                    {service.title}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7B8797] transition-colors group-hover:text-[#D95D1E]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Projects (Dark Architectural Band) */}
      <section className="bg-[#11161D] text-white">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-6 border-b border-[#2B3543] pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-mono tracking-[0.1em] uppercase text-[#EA7336]">
                Project Portfolio
              </p>
              <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
                Featured Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.06em] uppercase text-white transition-colors hover:text-[#EA7336]"
            >
              <span>All Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group flex flex-col border border-[#2B3543] bg-[#161D26] transition-colors duration-150 hover:border-[#D95D1E]"
              >
                <div className="overflow-hidden">
                  <MediaFrame
                    src={project.image}
                    alt={project.imageAlt}
                    aspectClassName="aspect-[4/3]"
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs font-mono text-[#B4BCC6]">
                    <span className="tabular-nums text-[#EA7336]">{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#EA7336]">
                    {project.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#B4BCC6]">
                    {project.summary}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-[#2B3543] pt-4 text-xs">
                    <span className="text-[#B4BCC6]">Client: {project.client}</span>
                    <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.05em] text-white group-hover:text-[#EA7336]">
                      Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Fortech */}
      <section className="border-b border-[#D8DCE2] bg-white">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-[0.1em] uppercase text-[#D95D1E]">
              Why Fortech Engineering
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#11161D]">
              Accountable Execution Across Critical Disciplines
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 border-t border-l border-[#D8DCE2] md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE.map((item) => (
              <div
                key={item.number}
                className="border-r border-b border-[#D8DCE2] p-7 sm:p-8"
              >
                <span className="font-mono text-xs font-medium text-[#D95D1E]">
                  {item.number}
                </span>
                <h3 className="mt-3 text-lg font-bold leading-snug text-[#11161D]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#424F61]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5B. Integrated Multidisciplinary Advantage */}
      <section className="border-b border-[#2B3543] bg-[#0A0E14] text-white">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-[0.12em] uppercase text-[#EA7336]">
                Competitive Advantage
              </p>
              <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
                Beyond Single-Discipline Contracting
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#B4BCC6] sm:text-base">
                Specialist contractors cover one task at a time. Fortech Engineering pairs high-wall geotechnical execution with full mechanical, structural, civil, fabrication, and electrical capability under one accountable BBBEE Level 1 vendor.
              </p>
            </div>
          </div>

          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-t border-b border-[#2B3543] text-xs font-mono uppercase tracking-[0.08em]">
                  <th className="py-4 pr-6 text-[#7B8797]">Operational Factor</th>
                  <th className="py-4 pr-6 text-[#B4BCC6]">Single-Trade Specialist</th>
                  <th className="py-4 text-[#EA7336]">Fortech Engineering</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A222C]">
                <tr>
                  <td className="py-5 pr-6 font-semibold text-white">
                    Geotechnical &amp; High-Wall Work
                  </td>
                  <td className="py-5 pr-6 text-[#B4BCC6]">
                    Slope netting, scaling, or rock bolting only
                  </td>
                  <td className="py-5 font-medium text-white">
                    Rope-access scaling, nylon rockfall netting, rock bolting, mining plant silo &amp; bin cleaning, plus integrated fabrication and dewatering support
                  </td>
                </tr>
                <tr>
                  <td className="py-5 pr-6 font-semibold text-white">
                    Fabrication &amp; Infrastructure
                  </td>
                  <td className="py-5 pr-6 text-[#B4BCC6]">
                    Requires separate structural, civil, and mechanical vendors
                  </td>
                  <td className="py-5 font-medium text-white">
                    Custom haul truck bumpers, steel portal frames, concrete slabs, V-drains, piping &amp; electrical under one contract
                  </td>
                </tr>
                <tr>
                  <td className="py-5 pr-6 font-semibold text-white">
                    Site Coordination &amp; Risk
                  </td>
                  <td className="py-5 pr-6 text-[#B4BCC6]">
                    Multiple inductions, handovers, and interface gaps
                  </td>
                  <td className="py-5 font-medium text-white">
                    Unified site supervision, SANS-aligned technical drafting, and single-point accountability
                  </td>
                </tr>
                <tr>
                  <td className="py-5 pr-6 font-semibold text-white">
                    Regional Presence
                  </td>
                  <td className="py-5 pr-6 text-[#B4BCC6]">
                    Dispatched from regional offices outside the pit belt
                  </td>
                  <td className="py-5 font-medium text-white">
                    Operating directly from 67 Sussex Street, Mokopane, 0600, Limpopo with active Valterra Platinum Mine delivery
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-[#2B3543] pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-mono text-[#7B8797]">
              One contractor · Twelve engineering disciplines · Direct leadership accountability
            </p>
            <Link
              to="/projects/slope-stabilisation-net-ground-support"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] uppercase text-[#EA7336] transition-colors hover:text-white"
            >
              <span>Inspect Our Sandsloot Pit Ground Support Project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Industry Sectors & Saint-Gobain Partnership */}
      <section className="bg-[#F5F6F8]">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-xs font-mono tracking-[0.1em] uppercase text-[#D95D1E]">
                Industry Sectors
              </p>
              <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#11161D]">
                Engineered for Demanding Environments
              </h2>
              <div className="mt-8 divide-y divide-[#D8DCE2] border-t border-b border-[#D8DCE2]">
                {SECTORS.map((sector) => (
                  <div key={sector.title} className="py-5">
                    <h3 className="text-base font-bold text-[#11161D]">
                      {sector.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#424F61]">
                      {sector.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between border border-[#D8DCE2] bg-[#11161D] p-8 text-white sm:p-10 lg:col-span-6">
              <div>
                <p className="text-xs font-mono tracking-[0.1em] uppercase text-[#EA7336]">
                  Systems Integration
                </p>
                <h2 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Saint-Gobain Architectural &amp; Industrial Systems
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#D8DCE2] sm:text-base">
                  Listed on the existing Fortech Engineering website as a Saint-Gobain preferred integration partner, supporting specification and installation of architectural insulation, thermal lining, acoustic insulation, Gyproc and Isover systems, dry-lining, and passive fire protection.
                </p>

                <ul className="mt-7 grid grid-cols-1 gap-3 border-t border-[#2B3543] pt-6 text-sm text-[#ECEEF2] sm:grid-cols-2">
                  <li>Thermal &amp; acoustic insulation</li>
                  <li>Gyproc dry-lining assemblies</li>
                  <li>Isover insulation systems</li>
                  <li>Passive fire protection</li>
                </ul>
              </div>

              <div className="mt-8 border-t border-[#2B3543] pt-5">
                <p className="text-xs leading-relaxed text-[#B4BCC6]">
                  Partner status is retained as listed on the existing company website, subject to verification. Specific manufacturer guarantees and performance ratings are provided only where confirmed for the project scope.
                </p>
                <Link
                  to="/accreditations"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] uppercase text-[#EA7336] transition-colors hover:text-white"
                >
                  <span>View Credentials &amp; Verification Notes</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Certifications & Credentials */}
      <section className="border-t border-[#D8DCE2] bg-white">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-mono tracking-[0.1em] uppercase text-[#D95D1E]">
                Governance &amp; Compliance
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#11161D] sm:text-3xl">
                Certifications &amp; Credentials
              </h2>
            </div>
            <Link
              to="/accreditations"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] uppercase text-[#11161D] transition-colors hover:text-[#D95D1E]"
            >
              <span>Full Accreditation Profile</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ACCREDITATIONS.map((item) => (
              <div
                key={item.id}
                className="border border-[#D8DCE2] bg-[#F5F6F8] p-6"
              >
                <p className="text-xs font-mono text-[#5B6778]">
                  {item.statusLabel}
                </p>
                <h3 className="mt-2.5 text-base font-bold text-[#11161D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#424F61]">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact Call-To-Action */}
      <section className="bg-[#0A0E14] text-white">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-[0.12em] uppercase text-[#EA7336]">
                Discuss Your Project
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.02em] text-white">
                Need a Reliable Multidisciplinary Engineering Partner?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#B4BCC6]">
                Share your scope, site location, and schedule requirements with our team in Limpopo for engineering, fabrication, or infrastructure tenders.
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
              <Link
                to="/contact"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 bg-[#D95D1E] px-8 py-3.5 text-xs font-semibold tracking-[0.06em] uppercase text-white transition-colors hover:bg-[#B84A14] sm:w-auto"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#D8DCE2]">
                <a
                  href={COMPANY_INFO.phonePrimaryHref}
                  className="inline-flex items-center gap-2 tabular-nums transition-colors hover:text-[#EA7336]"
                >
                  <Phone className="h-4 w-4 text-[#D95D1E]" />
                  <span>{COMPANY_INFO.phonePrimary}</span>
                </a>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#EA7336]"
                >
                  <Mail className="h-4 w-4 text-[#D95D1E]" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
