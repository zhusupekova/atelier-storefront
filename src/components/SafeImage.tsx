import React, { useState } from 'react';
import { ImgAsset } from '../data/storefront';

interface SafeImageProps {
  image: ImgAsset;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export const SafeImage: React.FC<SafeImageProps> = ({ image, className = '', loading = 'lazy' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`img-fallback ${className}`} role="img" aria-label={image.alt}>
        <span>{image.alt || 'Atelier'}</span>
      </div>
    );
  }

  return (
    <img
      src={image.src}
      alt={image.alt}
      loading={loading}
      referrerPolicy="no-referrer"
      className={`${image.className || ''} ${className}`.trim()}
      onError={() => setFailed(true)}
    />
  );
};
