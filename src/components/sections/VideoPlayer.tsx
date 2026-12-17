"use client";

import { Play } from "lucide-react";
import { useRef, useState } from "react";
import { track } from "@/lib/analytics";

type Props = { src: string; poster: string; playLabel: string; title: string };

/**
 * The launch video. Nothing downloads until the visitor taps play (the poster
 * is a 42 KB image), so the page stays fast; then it plays with sound.
 */
export function VideoPlayer({ src, poster, playLabel, title }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    track("video_play", { video: src });
    // Play inside the tap, so phones allow sound.
    void video.current?.play();
  };

  return (
    <div className="relative overflow-hidden rounded-lg border-2 border-ink bg-ink shadow-[0_24px_48px_-28px_rgb(22_32_44/0.6)]">
      <video
        ref={video}
        className="block aspect-video w-full"
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        title={title}
      />
      {started ? null : (
        <button
          type="button"
          onClick={start}
          aria-label={playLabel}
          className="group absolute inset-0 grid place-items-center bg-ink/10 transition-colors hover:bg-ink/20"
        >
          <span className="flex items-center gap-3 rounded-full bg-accent px-6 py-4 text-lg font-semibold text-accent-ink shadow-[0_6px_0_-2px_var(--accent-hover)] transition-transform group-hover:scale-105 sm:px-8 sm:py-5 sm:text-xl">
            <Play className="size-6 fill-current rtl:-scale-x-100" aria-hidden="true" />
            {playLabel}
          </span>
        </button>
      )}
    </div>
  );
}
