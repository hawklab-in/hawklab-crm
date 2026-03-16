'use client'

import Image, { ImageProps } from 'next/image'
import { useState } from 'react'
import { ImageOff } from 'lucide-react'

interface SafeImageProps extends Omit<ImageProps, 'src'> {
  src?: string | null
  fallbackIcon?: boolean
}

export function SafeImage({
  src,
  alt,
  fallbackIcon = true,
  className,
  ...props
}: SafeImageProps) {
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)

  // No src or broken src → show placeholder
  if (!src || error) {
    return (
      <div
        className={`flex items-center justify-center bg-[var(--bg-card)]
                    border border-[var(--border)] ${className ?? ''}`}
        aria-label={alt}
      >
        {fallbackIcon && (
          <ImageOff
            size={24}
            className="text-[var(--text-3)]"
            strokeWidth={1.5}
          />
        )}
      </div>
    )
  }

  return (
    <div className={`relative ${className ?? ''}`}>
      {/* Shimmer while loading */}
      {loading && (
        <div className="absolute inset-0 bg-[var(--bg-card)] animate-pulse
                        rounded-[inherit] z-10" />
      )}
      <Image
        src={src}
        alt={alt}
        onLoad={() => setLoading(false)}
        onError={() => { setError(true); setLoading(false) }}
        className={`transition-opacity duration-300 ${loading ? 'opacity-0' : 'opacity-100'}`}
        {...props}
      />
    </div>
  )
}
