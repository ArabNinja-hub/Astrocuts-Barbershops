import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

/**
 * Image with a fade-in loading state. Handles the cached-image edge case
 * (where `onLoad` can fire before React attaches the handler) so photos
 * never stay invisible.
 */
export function SmartImage({ className = "", ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <img
      ref={ref}
      onLoad={() => setLoaded(true)}
      className={`img-load ${loaded ? "is-loaded" : ""} ${className}`}
      {...props}
    />
  );
}
