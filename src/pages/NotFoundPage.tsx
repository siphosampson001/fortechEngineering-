import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found on the Fortech Engineering website.',
  });

  return (
    <section className="mx-auto max-w-[1360px] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#D95D1E]">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-[-0.02em] text-[#11161D]">
        The Requested Page Does Not Exist
      </h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-[#424F61]">
        The link may be outdated or moved. Return to our homepage or browse our engineering services and project portfolio.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 bg-[#11161D] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#D95D1E]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>
        <Link
          to="/contact"
          className="inline-flex min-h-[44px] items-center gap-2 border border-[#D8DCE2] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.05em] text-[#11161D] transition-colors hover:border-[#11161D]"
        >
          <span>Contact Us</span>
        </Link>
      </div>
    </section>
  );
}
