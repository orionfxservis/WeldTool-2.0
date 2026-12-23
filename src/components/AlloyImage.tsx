import { useState } from 'react';
import { Layers } from 'lucide-react';

interface AlloyImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  tone?: 'default' | 'cool' | 'warm' | 'slate';
  aspect?: '4/3' | '16/9' | 'auto';
}

export function AlloyImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  tone = 'default',
  aspect = 'auto',
}: AlloyImageProps) {
  const [failed, setFailed] = useState(false);

  const aspectClass =
    aspect === '4/3'
      ? 'aspect-[4/3]'
      : aspect === '16/9'
        ? 'aspect-[16/9]'
        : '';

  const toneFilter =
    tone === 'cool'
      ? 'saturate-[0.85] contrast-[1.04] brightness-[0.99]'
      : tone === 'warm'
        ? 'saturate-[1.12] contrast-[1.03]'
        : tone === 'slate'
          ? 'grayscale-[0.28] contrast-[1.06]'
          : '';

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#10243A] via-[#1B3A57] to-[#244B68] text-white/85 ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="h-8 w-8 text-[#F28C28] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium px-4 text-center line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F3F6F8] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${toneFilter} ${imgClassName}`}
      />
    </div>
  );
}
