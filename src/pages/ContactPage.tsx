import { useState, useEffect, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { COMPANY_INFO, IMAGES, SERVICES } from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

interface FormState {
  fullName: string;
  company: string;
  email: string;
  telephone: string;
  service: string;
  projectLocation: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  const [form, setForm] = useState<FormState>({
    fullName: '',
    company: '',
    email: '',
    telephone: '',
    service: initialService,
    projectLocation: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'preparing' | 'ready' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  useDocumentMeta({
    title: 'Contact Us & Request a Quote',
    description:
      'Contact Fortech Engineering at 67 Sussex Street, Mokopane, 0600, Limpopo. Call +27 73 208 6659, email info@fortechengineering.co.za, or prepare a detailed engineering enquiry.',
  });

  useEffect(() => {
    if (initialService) {
      setForm((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (values.company.trim().length < 2) {
      nextErrors.company = 'Please enter your company or organisation.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.telephone.trim().replace(/[^\d+]/g, '').length < 9) {
      nextErrors.telephone = 'Please enter a valid telephone number.';
    }
    if (!values.service.trim()) {
      nextErrors.service = 'Please select the service required.';
    }
    if (values.projectLocation.trim().length < 2) {
      nextErrors.projectLocation = 'Please provide the project location.';
    }
    if (values.message.trim().length < 15) {
      nextErrors.message = 'Please enter at least 15 characters describing your scope.';
    }

    return nextErrors;
  };

  const buildSummaryText = () => {
    return [
      `Full Name: ${form.fullName.trim()}`,
      `Company: ${form.company.trim()}`,
      `Email: ${form.email.trim()}`,
      `Telephone: ${form.telephone.trim()}`,
      `Service Required: ${form.service}`,
      `Project Location: ${form.projectLocation.trim()}`,
      '',
      'Project Details:',
      form.message.trim(),
    ].join('\n');
  };

  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Enquiry: ${form.service || 'Engineering Services'} – ${form.company || form.fullName}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      return;
    }

    setStatus('preparing');
    setTimeout(() => {
      setStatus('ready');
    }, 450);
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'ready' || status === 'error') {
      setStatus('idle');
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const fieldBase =
    'mt-1.5 w-full border border-[#D8DCE2] bg-white px-3.5 py-2.5 text-sm text-[#11161D] transition-colors placeholder:text-[#7B8797] focus:border-[#D95D1E] focus:outline-none';

  return (
    <div>
      <PageHeader
        kicker="Get in Touch"
        title="Contact Fortech Engineering"
        description="Speak directly with our team regarding engineering services, fabrication tenders, site support, or technical quotations."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
        backgroundImage={IMAGES.heroMining}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Details & Map */}
            <div className="lg:col-span-5">
              <p className="text-xs font-mono uppercase tracking-[0.1em] text-[#D95D1E]">
                Direct Contact
              </p>
              <h2 className="mt-2.5 text-2xl font-bold text-[#11161D]">
                Office &amp; Operating Details
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#424F61]">
                {COMPANY_INFO.legalName} operates from 67 Sussex Street, Mokopane, 0600, Limpopo, supporting mining and heavy industrial clients across the region and South Africa.
              </p>

              <dl className="mt-8 space-y-6 border-t border-b border-[#D8DCE2] py-8">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D95D1E]" />
                  <div>
                    <dt className="text-xs font-mono uppercase text-[#7B8797]">
                      Physical Address
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#11161D]">
                      {COMPANY_INFO.addressLine1}
                      <br />
                      {COMPANY_INFO.addressLine2}
                      <br />
                      {COMPANY_INFO.region}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D95D1E]" />
                  <div>
                    <dt className="text-xs font-mono uppercase text-[#7B8797]">
                      Telephone Numbers
                    </dt>
                    <dd className="mt-1 space-y-1 text-sm font-medium tabular-nums">
                      <a
                        href={COMPANY_INFO.phonePrimaryHref}
                        className="block text-[#11161D] transition-colors hover:text-[#D95D1E]"
                      >
                        {COMPANY_INFO.phonePrimary}
                      </a>
                      <a
                        href={COMPANY_INFO.phoneSecondaryHref}
                        className="block text-[#424F61] transition-colors hover:text-[#D95D1E]"
                      >
                        {COMPANY_INFO.phoneSecondary}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#D95D1E]" />
                  <div>
                    <dt className="text-xs font-mono uppercase text-[#7B8797]">
                      Email
                    </dt>
                    <dd className="mt-1 text-sm font-medium">
                      <a
                        href={COMPANY_INFO.emailHref}
                        className="break-all text-[#11161D] transition-colors hover:text-[#D95D1E]"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D95D1E]" />
                  <div>
                    <dt className="text-xs font-mono uppercase text-[#7B8797]">
                      Operating Hours
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#11161D]">
                      {COMPANY_INFO.hours}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Map Location Section */}
              <div className="mt-8">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-[0.08em] text-[#5B6778]">
                    Mokopane · Limpopo Location
                  </span>
                  <a
                    href="https://www.openstreetmap.org/?mlat=-24.1944&mlon=29.0097#map=14/-24.1944/29.0097"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#11161D] transition-colors hover:text-[#D95D1E]"
                  >
                    <span>Open Map</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <div className="overflow-hidden border border-[#D8DCE2] bg-[#F5F6F8]">
                  <iframe
                    title="67 Sussex Street, Mokopane, Limpopo location map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=28.94%2C-24.24%2C29.08%2C-24.14&layer=mapnik"
                    loading="lazy"
                    className="h-64 w-full border-0"
                  />
                </div>
                <p className="mt-2 text-xs text-[#7B8797]">
                  Map centered on Mokopane, 0600, Limpopo. Contact our office for directions prior to site visits.
                </p>
              </div>
            </div>

            {/* Right Column: Validated Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="border border-[#D8DCE2] bg-[#F5F6F8] p-7 sm:p-10">
                <p className="text-xs font-mono uppercase tracking-[0.1em] text-[#D95D1E]">
                  Project Enquiry
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#11161D]">
                  Request a Quote
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#424F61]">
                  Complete the fields below to prepare a structured quotation request. Note: direct automated email delivery is not connected on this server, so validated enquiries generate a ready-to-send email draft addressed to {COMPANY_INFO.email}.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-[0.04em] text-[#2B3543]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder="e.g. Thabo Mokoena"
                        className={`${fieldBase} ${
                          errors.fullName ? 'border-[#B91C1C]' : ''
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block text-xs font-semibold uppercase tracking-[0.04em] text-[#2B3543]"
                      >
                        Company / Organisation *
                      </label>
                      <input
                        id="company"
                        type="text"
                        required
                        autoComplete="organization"
                        value={form.company}
                        onChange={(e) => handleChange('company', e.target.value)}
                        placeholder="Company name"
                        className={`${fieldBase} ${
                          errors.company ? 'border-[#B91C1C]' : ''
                        }`}
                      />
                      {errors.company && (
                        <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                          {errors.company}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-[0.04em] text-[#2B3543]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="name@company.co.za"
                        className={`${fieldBase} ${
                          errors.email ? 'border-[#B91C1C]' : ''
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="telephone"
                        className="block text-xs font-semibold uppercase tracking-[0.04em] text-[#2B3543]"
                      >
                        Telephone *
                      </label>
                      <input
                        id="telephone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.telephone}
                        onChange={(e) => handleChange('telephone', e.target.value)}
                        placeholder="+27 XX XXX XXXX"
                        className={`${fieldBase} ${
                          errors.telephone ? 'border-[#B91C1C]' : ''
                        }`}
                      />
                      {errors.telephone && (
                        <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                          {errors.telephone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="service"
                        className="block text-xs font-semibold uppercase tracking-[0.04em] text-[#2B3543]"
                      >
                        Service Required *
                      </label>
                      <select
                        id="service"
                        required
                        value={form.service}
                        onChange={(e) => handleChange('service', e.target.value)}
                        className={`${fieldBase} ${
                          errors.service ? 'border-[#B91C1C]' : ''
                        }`}
                      >
                        <option value="">Select a service...</option>
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Multiple / Multidisciplinary Scope">
                          Multiple / Multidisciplinary Scope
                        </option>
                      </select>
                      {errors.service && (
                        <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                          {errors.service}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="projectLocation"
                        className="block text-xs font-semibold uppercase tracking-[0.04em] text-[#2B3543]"
                      >
                        Project Location *
                      </label>
                      <input
                        id="projectLocation"
                        type="text"
                        required
                        value={form.projectLocation}
                        onChange={(e) =>
                          handleChange('projectLocation', e.target.value)
                        }
                        placeholder="e.g. Mokopane / Limpopo"
                        className={`${fieldBase} ${
                          errors.projectLocation ? 'border-[#B91C1C]' : ''
                        }`}
                      />
                      {errors.projectLocation && (
                        <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                          {errors.projectLocation}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-[0.04em] text-[#2B3543]"
                    >
                      Project Scope &amp; Message *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Outline your technical requirements, approximate dimensions or quantities, and desired timeline."
                      className={`${fieldBase} resize-y ${
                        errors.message ? 'border-[#B91C1C]' : ''
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 border border-[#B91C1C]/30 bg-[#FEF2F2] p-4 text-sm text-[#991B1B]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>
                        Please review and correct the highlighted fields above before preparing your enquiry.
                      </span>
                    </div>
                  )}

                  {status === 'ready' && (
                    <div
                      role="status"
                      className="border border-[#1D3B5C]/30 bg-white p-5 text-sm text-[#11161D]"
                    >
                      <div className="flex items-start gap-3">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#1D3B5C]" />
                        <div>
                          <p className="font-bold text-[#11161D]">
                            Enquiry Validated — Ready to Send via Email
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#424F61]">
                            Your message has <strong>not</strong> been transmitted automatically because no backend mail service is configured on this host. Click below to open your email client with the pre-filled enquiry addressed to {COMPANY_INFO.email}, or copy the summary text directly.
                          </p>
                          <div className="mt-4 flex flex-wrap gap-3">
                            <a
                              href={mailtoHref}
                              className="inline-flex min-h-[40px] items-center gap-2 bg-[#D95D1E] px-5 py-2 text-xs font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#B84A14]"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              <span>Open Email Draft</span>
                            </a>
                            <button
                              type="button"
                              onClick={handleCopySummary}
                              className="inline-flex min-h-[40px] items-center gap-2 border border-[#11161D] px-5 py-2 text-xs font-semibold uppercase tracking-[0.05em] text-[#11161D] transition-colors hover:bg-[#11161D] hover:text-white"
                            >
                              <Copy className="h-3.5 w-3.5" />
                              <span>{copied ? 'Copied to Clipboard' : 'Copy Enquiry Text'}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={status === 'preparing'}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#11161D] px-8 py-3 text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#D95D1E] disabled:opacity-60"
                    >
                      {status === 'preparing' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Validating Enquiry...</span>
                        </>
                      ) : (
                        <span>Prepare Enquiry</span>
                      )}
                    </button>
                    <p className="text-xs text-[#5B6778]">
                      Required fields marked with *
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
