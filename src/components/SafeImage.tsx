"use client";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { blurMap } from "@/data/blur";

interface Props extends Omit<ImageProps, "onError" | "alt"> {
  alt: string;
  /** Tint for the fallback block */
  fallbackColor?: string;
  label?: string;
}

/** next/image that never breaks the layout if a file is missing. */
export default function SafeImage({ fallbackColor = "#c4161c", label, alt, className, ...rest }: Props) {
  const [failed, setFailed] = useState(false);
  const blur = typeof rest.src === "string" ? blurMap[rest.src] : undefined;
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex items-center justify-center p-4 text-center font-display text-xl text-cream/90"
        style={{ background: `linear-gradient(135deg, ${fallbackColor}, #1d0c08)` }}
      >
        {label ?? alt}
      </div>
    );
  }
  return <Image alt={alt} className={className} onError={() => setFailed(true)} placeholder={blur ? "blur" : "empty"} blurDataURL={blur} {...rest} />;
}
