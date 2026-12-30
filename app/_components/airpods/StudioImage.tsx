"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type ImageStatus = "loading" | "ready" | "error";

type StudioImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  surface?: "black" | "elevated";
};

/**
 * Progressive monochromatic media image for non-critical sections.
 * Keeps a subtle dark-studio skeleton visible until the underlying image has
 * loaded and decoded, then reveals with a soft transition. Degrades cleanly
 * on failure without broken-image icons or layout shifts.
 */
export default function StudioImage({
  src,
  alt,
  sizes,
  className = "",
  surface = "black",
}: StudioImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const mountedRef = useRef(true);
  const [status, setStatus] = useState<ImageStatus>("loading");

  const decodeAndReveal = useCallback((img: HTMLImageElement) => {
    const isUsable = () =>
      img.complete && img.naturalWidth > 0 && img.naturalHeight > 0;

    if (!isUsable()) {
      if (mountedRef.current) setStatus("error");
      return;
    }

    if (typeof img.decode === "function") {
      img.decode().then(
        () => {
          if (mountedRef.current) {
            setStatus(isUsable() ? "ready" : "error");
          }
        },
        () => {
          if (mountedRef.current) {
            setStatus(isUsable() ? "ready" : "error");
          }
        },
      );
    } else if (mountedRef.current) {
      setStatus("ready");
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        decodeAndReveal(img);
      } else {
        setStatus("error");
      }
    }
    return () => {
      mountedRef.current = false;
    };
  }, [decodeAndReveal, src]);

  const handleLoad = useCallback(
    (event: React.SyntheticEvent<HTMLImageElement>) => {
      decodeAndReveal(event.currentTarget);
    },
    [decodeAndReveal],
  );

  const handleError = useCallback(() => {
    if (mountedRef.current) {
      setStatus("error");
    }
  }, []);

  const surfaceClass =
    surface === "elevated"
      ? "studio-media-skeleton--elevated"
      : "studio-media-skeleton--black";

  return (
    <div
      className="studio-media-shell"
      data-media-state={status}
    >
      <div
        aria-hidden="true"
        className={`skeleton-block studio-media-skeleton ${surfaceClass}`}
      />

      {status === "error" ? (
        <div
          role="img"
          aria-label={alt}
          className="studio-media-fallback"
        >
          <span className="studio-media-fallback-label">
            Preview unavailable
          </span>
        </div>
      ) : (
        <Image
          ref={imgRef}
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          onLoad={handleLoad}
          onError={handleError}
          className={`studio-media-img ${className}`.trim()}
        />
      )}
    </div>
  );
}
