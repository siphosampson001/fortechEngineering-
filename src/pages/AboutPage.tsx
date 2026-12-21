import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MediaFrame } from '../components/MediaFrame';
import { COMPANY_INFO, COMPANY_VALUES, IMAGES } from '../data/siteData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function AboutPage() {
  useDocumentMeta({
    title: 'About Us',
    description:
      'Learn about Fortech Engineering t/a Dilekedi (Pty) Ltd, our leadership, mission, values, and multidisciplinary engineering capability supporting South African mining and heavy industry.',
  });

  return (
    <div>
      <PageHeader
        kicker="Company Profile"
        title="Multidisciplinary Engineering Built on Safety and Precision"
        description="Fortech Engineering t/a Dilekedi (Pty) Ltd. delivers integrated engineering, fabrication, and infrastructure support for South Africa's mining and heavy industrial sectors."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        backgroundImage={IMAGES.heroMining}
      />

      {/* Company Overview */}
      <section className="border-b border-[#D8DCE2] bg-white">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-mono tracking-[0.1em] uppercase text-[#D95D1E]">
                Who We Are
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#11161D]">
                Practical Engineering Execution From Limpopo to Heavy Industry
              </h2>
              <p className="mt-5 text-base leading-[1.75] text-[#424F61]">
                Operating from 67 Sussex Street in Mokopane, Limpopo, Fortech Engineering t/a Dilekedi (Pty) Ltd. supports active mining and industrial facilities with coordinated mechanical, structural, civil, electrical, instrumentation, fabrication, and geotechnical services.
              </p>
              <p className="mt-4 text-base leading-[1.75] text-[#424F61]">
                Rather than separating technical design from site construction, our multidisciplinary model connects engineering calculations, CAD and BIM documentation, fabrication quality control, and safe on-site execution under a single accountable team.
              </p>

              <dl className="mt-8 grid grid-cols-1 gap-5 border-t border-[#D8DCE2] pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-mono uppercase text-[#7B8797]">Registered Trading Name</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#11161D]">{COMPANY_INFO.legalName}</dd>
                </div>
                <div>
                  <dt className="text-xs font-mono uppercase text-[#7B8797]">Procurement Status</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#11161D]">BBBEE Level 1 · SANS Compliant</dd>
                </div>
                <div>
                  <dt className="text-xs font-mono uppercase text-[#7B8797]">Office Location</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#11161D]">67 Sussex Street, Mokopane, 0600</dd>
                </div>
                <div>
                  <dt className="text-xs font-mono uppercase text-[#7B8797]">Operating Hours</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#11161D]">{COMPANY_INFO.hours}</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <MediaFrame
                src={IMAGES.workshopPortal}
                alt="1,200 square metre dark steel portal frame industrial workshop completed by Fortech Engineering"
                aspectClassName="aspect-[4/3] lg:h-full lg:aspect-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#11161D] text-white">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-0 md:divide-x md:divide-[#2B3543]">
            <div className="md:pr-12">
              <p className="text-xs font-mono tracking-[0.12em] uppercase text-[#EA7336]">
                Our Mission
              </p>
              <h2 className="mt-3 text-2xl font-bold leading-snug text-white sm:text-3xl">
                Deliver Dependable Engineering Solutions That Protect People and Operations
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#D8DCE2] sm:text-base">
                To provide South Africa&apos;s mining and heavy industrial sectors with multidisciplinary engineering, steel fabrication, and infrastructure services grounded in technical accuracy, strict safety compliance, and durable workmanship.
              </p>
            </div>

            <div className="md:pl-12">
              <p className="text-xs font-mono tracking-[0.12em] uppercase text-[#EA7336]">
                Our Vision
              </p>
              <h2 className="mt-3 text-2xl font-bold leading-snug text-white sm:text-3xl">
                A Trusted South African Benchmark in Industrial Contracting
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#D8DCE2] sm:text-base">
                To be recognized by mining houses and industrial operators as a resilient, high-integrity engineering contractor combining local capacity in Limpopo with rigorous multidisciplinary execution standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-b border-[#D8DCE2] bg-[#F5F6F8]">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-[0.1em] uppercase text-[#D95D1E]">
              Guiding Principles
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-[-0.02em] text-[#11161D]">
              Values That Govern Every Site Shift
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_VALUES.map((value, index) => (
              <div key={value.title} className="border border-[#D8DCE2] bg-white p-7">
                <span className="font-mono text-xs text-[#D95D1E]">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#11161D]">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#424F61]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-[0.1em] uppercase text-[#D95D1E]">
              Key Contacts &amp; Leadership
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-[-0.02em] text-[#11161D]">
              Direct Accountability at Leadership Level
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {COMPANY_INFO.leadership.map((person) => (
              <div
                key={person.name}
                className="flex flex-col justify-between border border-[#D8DCE2] bg-[#F5F6F8] p-8"
              >
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#D95D1E]">
                    {person.role}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-[#11161D]">
                    {person.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#424F61]">
                    {person.focus}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-5 border-t border-[#D8DCE2] pt-5 text-xs text-[#2B3543]">
                  <a
                    href={COMPANY_INFO.phonePrimaryHref}
                    className="inline-flex items-center gap-1.5 tabular-nums transition-colors hover:text-[#D95D1E]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D95D1E]" />
                    <span>{COMPANY_INFO.phonePrimary}</span>
                  </a>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#D95D1E]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#D95D1E]" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-[#D8DCE2] pt-10 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-[#11161D]">
                Explore our documented project work and technical capabilities.
              </h3>
              <p className="mt-1 text-sm text-[#424F61]">
                Review our 12 multidisciplinary services or get in touch for tender enquiries.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#11161D] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.05em] text-[#11161D] transition-colors hover:bg-[#11161D] hover:text-white"
              >
                <span>View Projects</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#D95D1E] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#B84A14]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
