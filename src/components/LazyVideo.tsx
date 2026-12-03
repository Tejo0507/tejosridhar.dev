"use client";

import { useEffect, useRef, useState } from "react";

/** Muted loop that loads when near the viewport, autoplays while visible, and pauses when away. */
export function LazyVideo({ src, label, className, poster }: { src: string; label: string; className?: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [visible, setVisible] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setLoad(true);
      },
      { rootMargin: "200px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  // Runs after the src is attached, so play() has something to play.
  useEffect(() => {
    const v = ref.current;
    if (!v || !load) return;
    if (visible && !userPaused) {
      v.muted = true;
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [load, visible, userPaused]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      v.play().catch(() => {});
    } else {
      setUserPaused(true);
      v.pause();
    }
  };

  return (
    <div className="relative">
      <video
        ref={ref}
        className={className}
        src={load ? src : undefined}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay={load && !userPaused}
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        className="absolute bottom-3 right-3 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[12.5px] text-white/85 backdrop-blur hover:text-white"
      >
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
