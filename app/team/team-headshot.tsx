"use client";

import Image from "next/image";
import { useState } from "react";

export function TeamHeadshot({ name, src, eager }: { name: string; src?: string; eager: boolean }) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const initials = name.trim().split(/\s+/)
    .filter((_, index, words) => index === 0 || index === words.length - 1)
    .map((word) => Array.from(word)[0])
    .join("")
    .toUpperCase();

  return (
    <div className="team-headshot" aria-hidden="true">
      {src && src !== failedSrc ? (
        <Image
          src={src}
          alt=""
          fill
          unoptimized
          loading={eager ? "eager" : "lazy"}
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <span className="team-initials">{initials}</span>
      )}
    </div>
  );
}
