import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  caption?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  caption,
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`relative overflow-hidden ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full min-h-[220px] flex flex-col items-center justify-center gap-3 p-8 text-center bg-gradient-to-br from-[#173E2B] via-[#27513B] to-[#527B50] text-[#F2EFE5]"
        >
          <Leaf className="w-8 h-8 text-[#A5BC85]" aria-hidden="true" />
          <p className="font-editorial text-lg max-w-xs">{alt}</p>
        </div>
      )}
      {caption && (
        <figcaption className="mt-2.5 text-xs text-[#667064] italic font-editorial">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
