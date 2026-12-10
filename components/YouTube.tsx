"use client";

import { useState } from "react";

/**
 * Click-to-play YouTube: a plain thumbnail + play button until clicked, then the real player.
 * Keeps a grid of videos as cheap as a grid of images. href = embedding blocked: the thumbnail opens YouTube instead.
 */
export function YouTube({ id, title, href, className = "" }: { id: string; title: string; href?: string; className?: string }) {
  const [on, setOn] = useState(false);
  if (on)
    return (
      <iframe
        className={className}
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  const face = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" draggable={false} />
      <span className="yt-play" aria-hidden>
        ▶
      </span>
    </>
  );
  return href ? (
    <a className={`yt ${className}`} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${title} on YouTube`}>
      {face}
    </a>
  ) : (
    <button type="button" className={`yt ${className}`} onClick={() => setOn(true)} aria-label={`Play ${title}`}>
      {face}
    </button>
  );
}
