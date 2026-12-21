import { useState } from "react";
import { ImageOff } from "lucide-react";

function PropertyImage({ src, alt, loading = "lazy" }) {
  const [hasError, setHasError] = useState(false);
  if (hasError || !src) {
    return (
      <div
        className="property-image-fallback"
        role="img"
        aria-label={`${alt}: Image unavailable`}
      >
        <ImageOff size={32} aria-hidden="true" />
        <span>Image unavailable</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setHasError(true)}
    />
  );
}

export default PropertyImage;