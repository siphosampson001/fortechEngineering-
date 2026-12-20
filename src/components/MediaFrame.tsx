import { useState } from 'react';
import { Compass } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  imgClassName?: string;
  eager?: boolean;
  fallbackTitle?: string;
}

export function MediaFrame({
  src,
  alt,
  aspectClassName = 'aspect-[4/3]',
  imgClassName = '',
  eager = false,
  fallbackTitle,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#1A222C] ${aspectClassName}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="schematic-grid-dark flex h-full w-full flex-col items-center justify-center p-6 text-center text-white/80">
          <Compass className="mb-3 h-8 w-8 text-[#D95D1E]" strokeWidth={1.5} />
          <p className="max-w-xs text-sm font-medium text-white">
            {fallbackTitle ?? alt}
          </p>
        </div>
      )}
    </div>
  );
}
