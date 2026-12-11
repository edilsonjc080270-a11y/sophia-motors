import {useState} from 'react';
import {Leaf} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#E6EFEA] via-[#EDF2EF] to-[#DCE7E1] px-6 text-center text-[#165B43] ${className}`}
      >
        <Leaf className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
        <span className="font-display text-sm font-semibold tracking-tight text-[#111C17]">
          {title || 'SOPHIA Motors'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
