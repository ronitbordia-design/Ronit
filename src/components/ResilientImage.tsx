import React, { useState } from 'react';
import { Coffee } from 'lucide-react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  ...rest
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F6F0E6] via-[#EAE1D3] to-[#9BAA8A]/25 text-[#202A35] p-6 text-center ${className}`}
      >
        <Coffee className="w-7 h-7 text-[#E56A4F] mb-2" aria-hidden="true" />
        <span className="font-display text-sm font-medium">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
