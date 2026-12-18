import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClass?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  caption,
  className = '',
  aspectClass = 'aspect-[4/3]',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="w-full">
      <div className={`relative w-full overflow-hidden rounded-lg bg-[#EFECE6] border border-[#DED6C8] ${aspectClass} ${className}`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EFECE6] to-[#E3DDD2] text-[#57534E]">
            <ImageIcon className="w-7 h-7 mb-2 text-[#7C3F12]" aria-hidden="true" />
            <p className="font-serif text-base font-medium text-[#1C1917] max-w-xs">{alt}</p>
            <p className="text-xs text-[#78716C] mt-1">Arsip Visual Wiraga Nusantara</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs font-serif italic text-[#57534E] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
