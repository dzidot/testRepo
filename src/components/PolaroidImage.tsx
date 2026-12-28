import { useState } from 'react';
import { Compass } from 'lucide-react';

interface PolaroidImageProps {
  src: string;
  alt: string;
  caption?: string;
  coords?: string;
  className?: string;
  aspectClass?: string;
  imgClassName?: string;
  /** Optional variant for compact thumbnails inside modals */
  compact?: boolean;
}

/**
 * Reusable photograph component with graceful warm-parchment field-plate fallback.
 * If a photo inside /public/images/ has not been uploaded yet, renders a tactile
 * topographic placeholder card displaying the intended filename and caption.
 */
export function PolaroidImage({
  src,
  alt,
  caption,
  coords,
  className = '',
  aspectClass = 'aspect-[4/3]',
  imgClassName = '',
  compact = false,
}: PolaroidImageProps) {
  const [hasError, setHasError] = useState(false);

  // Extract clean filename for display in placeholder plate
  const filename = src.split('/').pop() || src;

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#EFE8DA] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F3ECE0] via-[#E9DFCD] to-[#DED1BC] p-4 text-center select-none"
        >
          {/* Subtle topographic contour SVG pattern */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 240"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.22]"
          >
            <g fill="none" stroke="#1E3528" strokeWidth="0.9">
              <path d="M-20 40 C 60 10, 120 90, 210 50 S 300 20, 350 60" />
              <path d="M-20 75 C 70 45, 130 120, 220 82 S 305 55, 350 95" />
              <path d="M-20 110 C 80 80, 145 150, 235 112 S 310 90, 350 130" />
              <path d="M-20 148 C 85 118, 155 185, 245 148 S 315 128, 350 165" />
              <path d="M-20 188 C 90 160, 165 215, 255 184 S 320 168, 350 205" />
              <circle cx="248" cy="68" r="24" strokeDasharray="3 3" />
              <circle cx="248" cy="68" r="12" strokeDasharray="2 2" />
            </g>
          </svg>

          {/* Subtle archival corner registration marks */}
          <span
            aria-hidden="true"
            className="absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-[#1E3528]/35"
          />
          <span
            aria-hidden="true"
            className="absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-[#1E3528]/35"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-[#1E3528]/35"
          />
          <span
            aria-hidden="true"
            className="absolute right-2.5 bottom-2.5 h-3 w-3 border-r border-b border-[#1E3528]/35"
          />

          <div className="relative z-10 flex max-w-[92%] flex-col items-center gap-1.5">
            <Compass
              className={`${compact ? 'h-4 w-4' : 'h-6 w-6'} text-[#1E3528]/55`}
              strokeWidth={1.5}
              aria-hidden="true"
            />
            {!compact && coords && (
              <span className="font-mono text-[10px] tracking-[0.08em] text-[#5E554B] tabular-nums">
                {coords}
              </span>
            )}
            <span
              className={`font-mono ${compact ? 'text-[9px]' : 'text-[11px]'} rounded-sm border border-[#1E3528]/15 bg-[#F7F3EB]/85 px-2 py-0.5 text-[#1E3528]`}
            >
              {filename}
            </span>
            {!compact && caption && (
              <p className="mt-1 font-hand text-xl leading-tight text-[#2B2B2B]/80">
                {caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
