import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  IMAGES,
  type GalleryCategory,
} from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { MediaFrame } from '../components/MediaFrame';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useDocumentMeta({
    title: 'Engineering & Site Gallery',
    description:
      'Browse Fortech Engineering photography covering mining environments, steel fabrication, structural installations, civil construction, electrical systems, and geotechnical slope stabilisation.',
  });

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    setLightboxIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div>
      <PageHeader
        kicker="Visual Documentation"
        title="Engineering & Site Gallery"
        description="Representative photography across steel fabrication, mechanical piping, electrical distribution, civil infrastructure, and geotechnical slope stabilisation."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
        backgroundImage={IMAGES.truckBumper}
      />

      {/* Category Filter Tabs */}
      <div className="border-b border-[#D8DCE2] bg-[#F5F6F8]">
        <div className="mx-auto max-w-[1360px] px-4 py-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter gallery by engineering discipline"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] whitespace-nowrap shrink-0 px-4 py-2 text-xs font-semibold uppercase tracking-[0.04em] transition-colors ${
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
        </div>
      </div>

      {/* Gallery Grid */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          {filteredItems.length === 0 ? (
            <div className="border border-[#D8DCE2] bg-[#F5F6F8] p-12 text-center">
              <p className="text-base font-semibold text-[#11161D]">
                No gallery images match this category yet.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="mt-4 bg-[#11161D] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.05em] text-white hover:bg-[#D95D1E]"
              >
                Show All Disciplines
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item, idx) => (
                <figure
                  key={item.id}
                  className="group flex flex-col border border-[#D8DCE2] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2"
                    aria-label={`Open full view of ${item.title}`}
                  >
                    <MediaFrame
                      src={item.image}
                      alt={item.imageAlt}
                      aspectClassName="aspect-[4/3]"
                      imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center bg-[#0A0E14]/80 text-white transition-colors group-hover:bg-[#D95D1E]"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </button>

                  <figcaption className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#7B8797]">
                      <span className="text-[#D95D1E]">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                    </div>
                    <h2 className="mt-2.5 text-lg font-bold leading-snug text-[#11161D]">
                      {item.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#424F61]">
                      {item.caption}
                    </p>
                    {item.relatedProjectSlug && (
                      <Link
                        to={`/projects/${item.relatedProjectSlug}`}
                        className="mt-4 inline-flex text-xs font-semibold uppercase tracking-[0.05em] text-[#11161D] underline decoration-[#D8DCE2] underline-offset-4 transition-colors hover:text-[#D95D1E] hover:decoration-[#D95D1E]"
                      >
                        View Related Project
                      </Link>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          <p className="mt-12 border-t border-[#D8DCE2] pt-6 text-xs leading-relaxed text-[#5B6778]">
            Note: Where original Fortech Engineering site archive photographs were unavailable during redesign, representative industrial engineering imagery has been prepared to match the documented scope and disciplines. Original photography can be substituted at any time.
          </p>
        </div>
      </section>

      {/* Keyboard-Accessible Lightbox */}
      {currentItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0A0E14]/95 p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col border border-[#2B3543] bg-[#11161D] text-white"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#2B3543] px-5 py-3.5">
              <div className="flex items-center gap-2 text-xs font-mono text-[#B4BCC6]">
                <span className="text-[#EA7336]">{currentItem.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#2B3543] text-white transition-colors hover:border-[#D95D1E] hover:bg-[#D95D1E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative bg-[#0A0E14]">
              <img
                src={currentItem.image}
                alt={currentItem.imageAlt}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[62vh] w-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[#0A0E14]/80 text-white transition-colors hover:bg-[#D95D1E]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label="Next image"
                    className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[#0A0E14]/80 text-white transition-colors hover:bg-[#D95D1E]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-[#2B3543] px-6 py-5">
              <h3 className="text-lg font-bold text-white">
                {currentItem.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#B4BCC6]">
                {currentItem.caption}
              </p>
              <p className="mt-2 text-xs font-mono text-[#7B8797]">
                {currentItem.location}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
