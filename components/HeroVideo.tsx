"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * Immediate SSR machinery backdrop (/img/line-pithampur-clean.jpg) for instant LCP
 * on both desktop and mobile (eliminates black load voids). On desktop non-reduced-motion
 * viewports, overlays silent Composite Tech CT6 production footage via YouTube IFrame API.
 */
const VIDEO_ID = "W1ywFzQaqHU";

declare global {
  interface Window {
    YT?: {
      Player: new (el: HTMLElement, opts: Record<string, unknown>) => { destroy?: () => void };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export default function HeroVideo() {
  const [mountVideo, setMountVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<{ destroy?: () => void } | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 861px)").matches;
    if (!reduce && wide) setMountVideo(true);
  }, []);

  useEffect(() => {
    if (!mountVideo || !hostRef.current) return;

    function create() {
      if (!hostRef.current || !window.YT) return;
      playerRef.current = new window.YT.Player(hostRef.current, {
        videoId: VIDEO_ID,
        playerVars: {
          autoplay: 1,
          mute: 1,
          loop: 1,
          playlist: VIDEO_ID,
          controls: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          iv_load_policy: 3,
          disablekb: 1,
          fs: 0,
        },
        events: {
          onReady: (e: { target: { mute: () => void; playVideo: () => void } }) => {
            e.target.mute();
            e.target.playVideo();
          },
          onStateChange: (e: { data: number }) => {
            if (e.data === 1) setVideoReady(true);
          },
        },
      });
    }

    if (window.YT?.Player) {
      create();
    } else {
      const existing = document.getElementById("yt-iframe-api");
      if (!existing) {
        const tag = document.createElement("script");
        tag.id = "yt-iframe-api";
        tag.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(tag);
      }
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        create();
      };
    }

    return () => {
      playerRef.current?.destroy?.();
    };
  }, [mountVideo]);

  return (
    <div className="heroMedia" aria-hidden="true">
      <Image
        src="/img/line-pithampur-clean.jpg"
        alt="Composite Tech continuous GFRP rebar pultrusion line operating at Pithampur"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="heroPoster"
      />
      {mountVideo && (
        <div className={`heroVideo ${videoReady ? "is-playing" : ""}`}>
          <div ref={hostRef} />
        </div>
      )}
    </div>
  );
}
