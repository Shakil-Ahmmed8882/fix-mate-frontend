"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface BaseImageProps extends Omit<ImageProps, "src" | "alt"> {
  src?: string | null;
  alt?: string;
  /** Shown when `src` is missing or fails to load. */
  fallbackSrc?: string;
  className?: string;
  imgClass?: string;
}

/**
 * next/image wrapper that handles loading, missing and broken sources.
 * Always use this instead of a raw <img>.
 *
 * The parent must establish size — this fills it:
 *   <div className="size-24"><BaseImage src={url} className="size-full" /></div>
 */
export function BaseImage(props: BaseImageProps) {
  const { src, alt, fallbackSrc, className, imgClass, ...rest } = props;

  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const isFallback = hasError || !src;
  const finalSrc = isFallback ? fallbackSrc : src;

  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      {isLoading && !isFallback && (
        <div className="absolute inset-0 animate-pulse bg-muted" />
      )}

      {finalSrc ? (
        <Image
          key={finalSrc}
          src={finalSrc}
          alt={alt ?? ""}
          fill
          unoptimized
          {...rest}
          className={cn(
            isFallback ? "object-contain p-6 opacity-40" : "object-cover",
            imgClass,
          )}
          onError={() => setHasError(true)}
          onLoad={() => setIsLoading(false)}
        />
      ) : (
        // No src and no fallback provided — render a neutral placeholder box.
        <div aria-hidden="true" className="absolute inset-0 bg-muted" />
      )}
    </div>
  );
}
