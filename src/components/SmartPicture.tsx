"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SmartPictureProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: "eager" | "lazy";
  useJxl?: boolean;
}

/**
 * Entrega JPEG XL (.jxl) para navegadores com suporte nativo (ex.: Safari)
 * e usa automaticamente o JPEG ou PNG original como backup nos demais navegadores.
 */
export default function SmartPicture({
  src,
  alt,
  className,
  imgClassName,
  loading = "lazy",
  useJxl = true,
}: SmartPictureProps) {
  const withoutExt = src.replace(/\.(jpe?g|png|webp)$/i, "");
  let jxlSrc: string | null = null;

  if (useJxl && src.startsWith("/images/")) {
    jxlSrc = `${withoutExt.replace(/^\/images\//, "/images/optimized/")}.jxl`;
  } else if (useJxl && src.startsWith("/videos/covers/")) {
    jxlSrc = `${withoutExt.replace(/^\/videos\/covers\//, "/videos/covers/optimized/")}.jxl`;
  }

  return (
    <picture className={cn("block", className)}>
      {jxlSrc && <source srcSet={jxlSrc} type="image/jxl" />}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className={cn("w-full h-full object-cover", imgClassName)}
      />
    </picture>
  );
}
