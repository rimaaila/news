import Image from "next/image";

// Story picture. The headline is always next to it, so alt is empty on purpose.
// Real photos from other websites must be allowed in next.config.mjs (images.remotePatterns).
export default function Thumb({ src, className = "", sizes = "(max-width: 860px) 100vw, 33vw", priority = false }) {
  return (
    <div className={`img ${className}`}>
      <Image src={src} alt="" fill sizes={sizes} priority={priority} style={{ objectFit: "cover" }} />
    </div>
  );
}
