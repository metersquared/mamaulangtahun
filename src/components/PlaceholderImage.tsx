import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface PlaceholderImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function PlaceholderImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: PlaceholderImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center rounded-lg border border-[#d6cbb7] bg-[#f4efe3]/90 p-3 text-center text-[#7a6855] ${className}`}
      >
        <ImageIcon className="mb-1 h-5 w-5 opacity-60" />
        <span className="text-xs leading-tight">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
      decoding="async"
    />
  );
}
