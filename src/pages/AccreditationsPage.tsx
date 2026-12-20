import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info, Mail } from 'lucide-react';
import { ACCREDITATIONS, COMPANY_INFO, IMAGES } from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function AccreditationsPage() {
  useDocumentMeta({
    title: 'Accreditations & Partnerships',
    description:
      'Transparency on Fortech Engineering’s BBBEE Level 1 status, SANS compliance, ISO 9001:2015 listing, and Saint-Gobain preferred integration partner profile.',
  });

  return (
    <div>
      <PageHeader
        kicker="Compliance & Governance"
        title="Accreditations & Strategic Partnerships"
        description="Committed to transparent representation of our company credentials, standards compliance, and systems partnerships."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Accreditations' }]}
        backgroundImage={IMAGES.electricalSwitchgear}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mb-12 flex items-start gap-4 border border-[#D8DCE2] bg-[#F5F6F8] p-6">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1D3B5C]" />
            <div className="text-sm leading-relaxed text-[#2B3543]">
              <p className="font-semibold text-[#11161D]">
                Verification Transparency Notice
              </p>
              <p className="mt-1">
                In line with procurement integrity, no unverified certificate numbers, audit expiry dates, or third-party logos are published on this website. Items retained from the existing Fortech Engineering website that remain subject to formal verification are clearly marked below. Current supporting documentation can be requested directly from our office.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {ACCREDITATIONS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between border border-[#D8DCE2] bg-white p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECEEF2] pb-4">
                    <span className="font-mono text-xs text-[#D95D1E]">
                      {item.code}
                    </span>
                    <span
                      className={`text-xs font-mono uppercase tracking-[0.04em] ${
                        item.verificationPending
                          ? 'text-[#B84A14]'
                          : 'text-[#1D3B5C]'
                      }`}
                    >
                      {item.statusLabel}
                    </span>
                  </div>

                  <h2 className="mt-5 text-2xl font-bold leading-snug text-[#11161D]">
                    {item.title}
                  </h2>

                  <p className="mt-3 text-sm leading-[1.7] text-[#424F61] sm:text-base">
                    {item.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {item.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm text-[#2B3543]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D95D1E]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-7 border-t border-[#ECEEF2] pt-4 text-xs leading-relaxed text-[#5B6778]">
                  {item.note}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-16 border border-[#2B3543] bg-[#11161D] p-8 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-mono uppercase tracking-[0.1em] text-[#EA7336]">
                  Vendor Onboarding &amp; Tenders
                </p>
                <h2 className="mt-2.5 text-2xl font-bold text-white">
                  Request Current Compliance Documentation
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#B4BCC6]">
                  Procurement teams may request verified BBBEE, ISO 9001:2015, SANS compliance statements, and partner verification letters directly from our office.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                    'Compliance & Accreditation Documentation Request'
                  )}`}
                  className="inline-flex min-h-[46px] items-center gap-2 border border-white/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:border-white hover:bg-white hover:text-[#11161D]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Office</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#D95D1E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#B84A14]"
                >
                  <span>Go to Enquiry Form</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
