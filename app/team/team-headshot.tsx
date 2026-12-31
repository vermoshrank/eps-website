/* Show a team member's initials when their headshot is missing or fails to load. */

"use client";

import Image from "next/image";
import { useState } from "react";

export function TeamHeadshot({ name, src, eager }: { name: string; src?: string; eager: boolean }) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const initials = name.trim().split(/\s+/)
    // Use the first and last words, including a one-word name only once.
    .filter((_, index, words) => index === 0 || index === words.length - 1)
    // Take the first Unicode code point from each retained word.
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
          onError={
            // Remember which URL failed so a replacement can still load.
            () => setFailedSrc(src)
          }
        />
      ) : (
        <span className="team-initials">{initials}</span>
      )}
    </div>
  );
}
