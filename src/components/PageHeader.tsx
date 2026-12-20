import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumbs: { label: string; to?: string }[];
  backgroundImage?: string;
}

export function PageHeader({
  kicker,
  title,
  description,
  breadcrumbs,
  backgroundImage,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#2B3543] bg-[#0A0E14] text-white">
      {backgroundImage && (
        <>
          <img
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A0E14] via-[#0A0E14]/90 to-[#0A0E14]/70"
          />
        </>
      )}
      {!backgroundImage && (
        <div
          aria-hidden="true"
          className="schematic-grid-dark absolute inset-0 opacity-60"
        />
      )}

      <div className="relative mx-auto max-w-[1360px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#B4BCC6]">
          {breadcrumbs.map((crumb, index) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              {index > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#7B8797]" />}
              {crumb.to ? (
                <Link to={crumb.to} className="transition-colors hover:text-white">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[#EA7336]">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <p className="text-xs font-mono tracking-[0.12em] uppercase text-[#EA7336]">
          {kicker}
        </p>
        <h1 className="mt-3 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D8DCE2] sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
